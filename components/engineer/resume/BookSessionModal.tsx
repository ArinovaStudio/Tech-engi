"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  ShieldCheck,
  Sparkles,
  UserCheck,
  VideoOff,
  X,
} from "lucide-react";
import type { ResumeAnalysisReport } from "@/lib/resumeAnalyzer";
import { useAuth } from "@/hooks/useAuth";
import { useTheme } from "@/components/ThemeProvider";

import { isResumeCheckNew } from "@/lib/resumeLaunch";

type ModalStep = "roadmap" | "pricing" | "slot" | "confirmed";
type SessionPlan = "SINGLE_SESSION" | "FULL_SPRINT";
type PreferredDay = "Tomorrow" | "This Sat" | "This Sun";
type TimeWindow = "10 AM – 1 PM" | "7 – 10 PM";

export interface ConfirmedSessionBooking {
  id: string;
  plan: string;
  selectedSession: number;
  amount: number;
  preferredDay: string;
  timeWindow: string;
  name: string;
  whatsapp: string;
  targetProjectIdea?: string | null;
  targetRoleLabel: string;
}

interface BookSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  report?: ResumeAnalysisReport | null;
  confirmedBooking?: ConfirmedSessionBooking | null;
  seniorsOnline?: number;
  isNewFeature?: boolean;
}

const ROADMAP_SESSIONS = [
  {
    id: 1,
    badge: "SESSION 1 · ₹870 · 3 HRS",
    title: "Live project + clean GitHub + README",
    description:
      "You can't add these alone this week. Engineer sets up the repo, you push the first commit, deploy goes live.",
    outcome: "Closes the biggest 3 of your gaps.",
    unlockBadge: "Unlocks +15 pts",
  },
  {
    id: 2,
    badge: "SESSION 2 · +3 HRS",
    title: "Core build + debugging",
    description:
      "You write the code. Engineer debugs with you, line by line.",
    outcome: null,
    unlockBadge: null,
  },
  {
    id: 3,
    badge: "SESSION 3 · +3 HRS",
    title: "Live deploy + README polish",
    description: "A URL a recruiter can click.",
    outcome: null,
    unlockBadge: null,
  },
  {
    id: 4,
    badge: "SESSION 4 · +3 HRS",
    title: "Resume rewrite + re-score",
    description: "Before/after score card to share.",
    outcome: null,
    unlockBadge: null,
  },
] as const;

const STEPS_META = [
  { key: "roadmap", num: 1, label: "Roadmap" },
  { key: "pricing", num: 2, label: "Pick how to start" },
  { key: "slot", num: 3, label: "Slot + share" },
] as const;

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (
      typeof window !== "undefined" &&
      (window as unknown as { Razorpay?: unknown }).Razorpay
    ) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function computeCalendarDateUrl(
  preferredDay: string,
  timeWindow: string,
  roleLabel: string,
  summaryText: string
) {
  const base = new Date();
  if (preferredDay === "Tomorrow") {
    base.setDate(base.getDate() + 1);
  } else {
    const targetDay = preferredDay === "This Sat" ? 6 : 0;
    const diff = (targetDay - base.getDay() + 7) % 7 || 7;
    base.setDate(base.getDate() + diff);
  }

  const startHour = timeWindow.startsWith("10 AM") ? 10 : 19;
  const endHour = startHour + 3;

  const startDate = new Date(base);
  startDate.setHours(startHour, 0, 0, 0);
  const endDate = new Date(base);
  endDate.setHours(endHour, 0, 0, 0);

  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const title = encodeURIComponent(`TechEngi Live Session (${roleLabel})`);
  const details = encodeURIComponent(
    `1-on-1 Mentorship Session (${summaryText}). Join Google Meet 5 min early. Camera stays off by default.`
  );
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(startDate)}/${fmt(endDate)}&details=${details}`;
}

export default function BookSessionModal({
  isOpen,
  onClose,
  report,
  confirmedBooking = null,
  seniorsOnline = 0,
  isNewFeature = isResumeCheckNew(),
}: BookSessionModalProps) {
  const { user } = useAuth();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<ModalStep>(
    confirmedBooking ? "confirmed" : "roadmap"
  );
  const [selectedSession, setSelectedSession] = useState<number>(1);
  const [plan, setPlan] = useState<SessionPlan>("SINGLE_SESSION");
  const [preferredDay, setPreferredDay] = useState<PreferredDay>("Tomorrow");
  const [timeWindow, setTimeWindow] = useState<TimeWindow>("10 AM – 1 PM");
  const [name, setName] = useState(user?.name || "");
  const [whatsapp, setWhatsapp] = useState("");
  const [targetProjectIdea, setTargetProjectIdea] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [paidBooking, setPaidBooking] =
    useState<ConfirmedSessionBooking | null>(confirmedBooking);

  useEffect(() => {
    scrollBodyRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [step]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !submitting) onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose, submitting]);

  if (!isOpen) return null;

  const activeBooking = confirmedBooking || paidBooking;
  const activeStep: ModalStep =
    confirmedBooking && step === "roadmap" ? "confirmed" : step;

  const roleLabel =
    activeBooking?.targetRoleLabel ||
    report?.meta.targetRoleLabel ||
    "Engineering Track";
  const overallScore = report?.overallScore ?? 0;
  const blockers = report
    ? report.fixes.length > 0
      ? report.fixes.slice(0, 3)
      : report.allTips.slice(0, 3)
    : [];

  const displayName =
    activeBooking?.name || name.trim() || user?.name || "";
  const firstName = displayName.split(/\s+/)[0] || "there";
  const selectedAmount = plan === "FULL_SPRINT" ? 2980 : 870;

  const headlineTarget = `Recruiters decide in 7 seconds. Your resume scored ${overallScore}/100.`;
  const gapCount = Math.max(3, (report?.allTips.length ?? 0) || 5);

  const activeSessionObj =
    ROADMAP_SESSIONS.find((s) => s.id === selectedSession) ||
    ROADMAP_SESSIONS[0];

  const handlePayAndConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (displayName.length < 2) {
      setSubmitError("Please enter your full name.");
      return;
    }

    const digits = whatsapp.replace(/\D/g, "");
    if (digits.length < 10) {
      setSubmitError("Please enter a valid 10-digit WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/engineer/resume-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          selectedSession,
          preferredDay,
          timeWindow,
          name: displayName,
          whatsapp: whatsapp.trim(),
          targetProjectIdea: targetProjectIdea.trim(),
          targetRole: report?.meta.targetRole || "BACKEND",
          targetRoleLabel: roleLabel,
          resumeScore: overallScore,
        }),
      });

      const checkout = await res.json();
      if (!res.ok || !checkout.success) {
        setSubmitError(
          checkout.message || "Could not start payment. Please retry."
        );
        setSubmitting(false);
        return;
      }

      if (checkout.gateway === "PAYU" && checkout.data) {
        const form = document.createElement("form");
        form.method = "POST";
        form.action = checkout.data.actionUrl;
        const fields: Record<string, string> = {
          key: checkout.data.key,
          txnid: checkout.data.txnid,
          amount: checkout.data.amount,
          productinfo: checkout.data.productinfo,
          firstname: checkout.data.firstname,
          email: checkout.data.email,
          phone: checkout.data.phone,
          hash: checkout.data.hash,
          surl: checkout.data.surl,
          furl: checkout.data.furl,
        };
        Object.entries(fields).forEach(([k, v]) => {
          const input = document.createElement("input");
          input.type = "hidden";
          input.name = k;
          input.value = v ?? "";
          form.appendChild(input);
        });
        document.body.appendChild(form);
        form.submit();
        return;
      }

      if (checkout.gateway === "RAZORPAY" && checkout.order) {
        const loaded = await loadRazorpayScript();
        if (!loaded) {
          setSubmitError(
            "Unable to load payment gateway. Check your internet connection."
          );
          setSubmitting(false);
          return;
        }

        const RazorpayCtor = (
          window as unknown as {
            Razorpay: new (opts: Record<string, unknown>) => {
              open: () => void;
              on: (ev: string, fn: () => void) => void;
            };
          }
        ).Razorpay;

        const rzp = new RazorpayCtor({
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
          order_id: checkout.order.id,
          amount: checkout.order.amount,
          currency: checkout.order.currency,
          name: "Tech Engi",
          description:
            plan === "FULL_SPRINT"
              ? "Full Sprint · All 4 Live Sessions"
              : `Session ${selectedSession} · 3-Hour Live Mentorship`,
          prefill: checkout.prefill,
          theme: { color: "#ffae58" },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            try {
              const verifyRes = await fetch(
                "/api/engineer/resume-session/verify",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    bookingId: checkout.bookingId,
                    ...response,
                  }),
                }
              );
              const verifyData = await verifyRes.json();
              if (!verifyRes.ok || !verifyData.success) {
                setSubmitError(
                  verifyData.message || "Payment verification failed."
                );
                setSubmitting(false);
                return;
              }
              setPaidBooking(verifyData.booking);
              setStep("confirmed");
              setSubmitting(false);
            } catch {
              setSubmitError(
                "Error verifying payment. Please contact support."
              );
              setSubmitting(false);
            }
          },
          modal: {
            ondismiss: () => {
              setSubmitting(false);
            },
          },
        });

        rzp.on("payment.failed", () => {
          setSubmitError("Payment failed or was cancelled. Please try again.");
          setSubmitting(false);
        });
        rzp.open();
      }
    } catch {
      setSubmitError("Network error while connecting to payment. Please retry.");
      setSubmitting(false);
    }
  };

  const confirmedSummary = activeBooking
    ? activeBooking.plan === "FULL_SPRINT"
      ? `Full sprint · All 4 sessions (₹${activeBooking.amount.toLocaleString("en-IN")})`
      : `Session ${activeBooking.selectedSession} kickoff (₹${activeBooking.amount.toLocaleString("en-IN")})`
    : plan === "FULL_SPRINT"
    ? "Full sprint · All 4 sessions (₹2,980)"
    : `Session ${selectedSession} kickoff (₹870)`;

  const confirmedDay = activeBooking?.preferredDay || preferredDay;
  const confirmedWindow = activeBooking?.timeWindow || timeWindow;
  const confirmedWhatsapp = activeBooking?.whatsapp || whatsapp;
  const startTimeShort = confirmedWindow.startsWith("10 AM")
    ? "10 AM"
    : "7 PM";

  const stepIndex =
    activeStep === "roadmap"
      ? 1
      : activeStep === "pricing"
      ? 2
      : activeStep === "slot"
      ? 3
      : 4;

  // Deterministic surface tokens driven by both CSS vars AND theme state
  const cardSurface = isDark
    ? "border-slate-800 bg-[#13141f] text-slate-100"
    : "border-slate-200 bg-white text-slate-900";
  const headerBarSurface = isDark
    ? "border-slate-800 bg-[#181a2a]"
    : "border-slate-200 bg-slate-50";
  const subtleSurface = isDark
    ? "border-slate-800 bg-[#191b2b]"
    : "border-slate-200 bg-slate-50/80";
  const secondaryBtn = isDark
    ? "border-slate-700 bg-[#1b1e30] text-slate-200 hover:bg-[#23273d]"
    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50";
  const inputSurface = isDark
    ? "border-slate-700 bg-[#1a1b2e] text-slate-100 placeholder:text-slate-500"
    : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400";
  const textMuted = isDark ? "text-slate-400" : "text-slate-600";
  const textStrong = isDark ? "text-slate-100" : "text-slate-900";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book 1-on-1 Live Mentorship Session"
      className="fixed inset-0 z-50 flex items-end justify-center overflow-hidden bg-black/75 backdrop-blur-sm p-0 sm:items-center sm:p-4 lg:p-6"
    >
      <div
        className={`relative flex h-[100dvh] w-full max-w-6xl flex-col overflow-hidden rounded-none border shadow-2xl transition-colors sm:h-auto sm:max-h-[92dvh] sm:rounded-3xl ${cardSurface}`}
      >
        {/* Sticky Header Bar with Step Progress & Close Button */}
        {activeStep !== "confirmed" && (
          <div
            className={`flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3 sm:gap-4 sm:px-6 lg:px-8 ${headerBarSurface}`}
          >
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-3">
              {STEPS_META.map((item, idx) => {
                const isDone = stepIndex > item.num;
                const isCurrent = stepIndex === item.num;
                return (
                  <React.Fragment key={item.key}>
                    <button
                      type="button"
                      disabled={!isDone}
                      onClick={() => {
                        if (isDone) setStep(item.key);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors sm:gap-2 sm:px-3 sm:text-xs ${
                        isCurrent
                          ? "bg-[#ffae58] text-slate-950 shadow-xs"
                          : isDone
                          ? isDark
                            ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 cursor-pointer"
                            : "bg-emerald-500/15 text-emerald-700 hover:bg-emerald-500/25 cursor-pointer"
                          : isDark
                          ? "bg-slate-800 text-slate-400 cursor-default"
                          : "bg-slate-200/70 text-slate-500 cursor-default"
                      }`}
                    >
                      <span>{item.num} ·</span>
                      <span>{item.label}</span>
                      {isDone && <span>✓</span>}
                    </button>
                    {idx < STEPS_META.length - 1 && (
                      <span
                        className={`hidden sm:inline ${
                          isDark ? "text-slate-600" : "text-slate-300"
                        }`}
                      >
                        ·
                      </span>
                    )}
                  </React.Fragment>
                );
              })}

              {seniorsOnline > 0 && (
                <span
                  className={`hidden md:inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                    isDark
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  senior engineer online now · next: tomorrow 10 AM
                </span>
              )}
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={onClose}
              aria-label="Close popup"
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-9 sm:w-9 ${secondaryBtn}`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {activeStep === "confirmed" && (
          <div
            className={`flex shrink-0 items-center justify-between border-b px-4 py-3 sm:px-6 ${headerBarSurface}`}
          >
            <span className={`text-xs font-semibold ${textStrong}`}>
              Booking Confirmed
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close popup"
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors sm:h-9 sm:w-9 ${secondaryBtn}`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Scrollable Modal Body */}
        <div
          ref={scrollBodyRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain"
        >

        {/* ==================== STEP 1: ROADMAP + SINGLE SESSION SELECT ==================== */}
        {activeStep === "roadmap" && (
          <div>
            {/* Hero Banner */}
            <div
              className={`px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6 ${
                isDark
                  ? "bg-[#0a0b10] border-b border-slate-800"
                  : "bg-slate-900"
              } text-white`}
            >
              <div className="flex flex-wrap items-center gap-2">
                {isNewFeature && (
                  <span className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    NEW
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#ffae58]">
                  LIVE 1-ON-1 MENTORSHIP · {roleLabel.toUpperCase()}
                </span>
              </div>
              <h2 className="mt-2 text-lg font-bold tracking-tight text-white sm:text-xl lg:text-2xl">
                {headlineTarget}
              </h2>
            </div>

            <div className="space-y-5 p-4 sm:space-y-6 sm:p-6 lg:p-8">
              {/* 7-second Opener + 74,000+ Seats Context */}
              <div className="space-y-2 text-xs leading-relaxed sm:text-sm">
                <p className={textMuted}>
                  Campus drive, off-campus apply or LinkedIn referral — all
                  three use the same 7-second resume scan. Below the
                  pass-through bar, most never reach the technical round.
                </p>
                <p className={textMuted}>
                  <strong className={textStrong}>
                    74,000+ fresher seats open across TCS, Infosys, HCL and
                    Wipro till March.
                  </strong>{" "}
                  Fix what the scan skips before your next interview.
                </p>
              </div>

              {/* Top Diagnostic Box */}
              {blockers.length > 0 && (
                <div
                  className={`rounded-2xl border p-4 ${
                    isDark
                      ? "border-red-500/30 bg-red-950/30"
                      : "border-red-200 bg-red-50/80"
                  }`}
                >
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isDark ? "text-red-400" : "text-red-700"
                    }`}
                  >
                    WHY YOUR RESUME IS BELOW THE 7-SEC BAR
                  </p>
                  <ul className="mt-2.5 space-y-2 text-xs sm:text-sm">
                    {blockers.map((fix) => (
                      <li
                        key={fix.id}
                        className={`flex flex-wrap items-baseline justify-between gap-2 ${textStrong}`}
                      >
                        <span className="flex items-start gap-2">
                          <span
                            className={`font-bold ${
                              isDark ? "text-red-400" : "text-red-600"
                            }`}
                          >
                            ×
                          </span>
                          <span>
                            <strong className="font-semibold">
                              {fix.title}
                            </strong>{" "}
                            <span className={textMuted}>
                              — {fix.description}
                            </span>
                          </span>
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            isDark
                              ? "bg-red-500/20 text-red-300"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          −{fix.potentialGain} pts
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Step 1 Instruction / Roadmap Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p
                  className={`text-[11px] font-bold uppercase tracking-wider ${textMuted}`}
                >
                  12-HOUR ROADMAP · 4 SESSIONS × 3 HRS
                </p>
                <span className={`text-xs ${textMuted}`}>
                  100% live · you write every line
                </span>
              </div>

              {/* 4 Single-Select Session Cards (Radio semantics) */}
              <div
                role="radiogroup"
                aria-label="Choose starting session"
                className="grid gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4"
              >
                {ROADMAP_SESSIONS.map((item) => {
                  const isSelected = selectedSession === item.id;
                  const outcomeLine =
                    item.id === 1
                      ? `Closes the biggest 3 of your ${gapCount} gaps.`
                      : item.outcome;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedSession(item.id)}
                      className={`group relative flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                        isSelected
                          ? isDark
                            ? "border-2 border-[#ffae58] bg-[#2c1e11]/70 shadow-md ring-2 ring-[#ffae58]/20"
                            : "border-2 border-[#ffae58] bg-amber-50/80 shadow-md ring-2 ring-[#ffae58]/20"
                          : isDark
                          ? "border-slate-800 bg-[#191b2b] hover:border-[#ffae58]/50 hover:bg-[#202338]"
                          : "border-slate-200 bg-slate-50/70 hover:border-[#ffae58]/60 hover:bg-white"
                      }`}
                    >
                      {item.unlockBadge && (
                        <span className="absolute -top-2.5 right-3 rounded-md bg-[#ffae58] px-2 py-0.5 text-[10px] font-bold text-slate-950 shadow-xs">
                          {item.unlockBadge}
                        </span>
                      )}

                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[11px] font-bold uppercase tracking-wider ${
                              isSelected
                                ? isDark
                                  ? "text-[#ffae58]"
                                  : "text-amber-700"
                                : textMuted
                            }`}
                          >
                            {item.badge}
                          </span>
                          <span
                            className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? "border-[#ffae58] bg-[#ffae58] text-slate-950"
                                : isDark
                                ? "border-slate-600 bg-[#13141f]"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {isSelected && (
                              <Check className="h-3 w-3 stroke-[3]" />
                            )}
                          </span>
                        </div>

                        <h4 className={`mt-2.5 text-sm font-bold ${textStrong}`}>
                          {item.title}
                        </h4>
                        <p className={`mt-1.5 text-xs leading-relaxed ${textMuted}`}>
                          {item.description}
                        </p>
                      </div>

                      {outcomeLine && (
                        <div
                          className={`mt-4 border-t pt-2.5 ${
                            isDark ? "border-slate-700/70" : "border-slate-200/80"
                          }`}
                        >
                          <p
                            className={`text-[11px] font-semibold ${
                              isDark ? "text-emerald-400" : "text-emerald-700"
                            }`}
                          >
                            {outcomeLine}
                          </p>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Availability Strip + Footer CTA */}
              <div
                className={`flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center ${
                  isDark ? "border-slate-800" : "border-slate-200"
                }`}
              >
                {seniorsOnline > 0 ? (
                  <div
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${
                      isDark
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>
                      senior engineer online now · next slot: tomorrow 10 AM
                    </span>
                  </div>
                ) : (
                  <div
                    className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-xs ${textMuted}`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="h-4 w-4 text-emerald-500" />
                      Aadhaar + PAN verified senior engineer
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <VideoOff className="h-4 w-4 text-amber-500" />
                      Google Meet · no camera needed
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-emerald-500" />
                      100% refund if unmatched in 24 hrs
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setStep("pricing")}
                  className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ffae58] px-6 py-3 text-sm font-bold text-slate-950 shadow-sm transition-all hover:brightness-95 sm:w-auto"
                >
                  Choose how to start
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== STEP 2: CHOOSE PLAN ==================== */}
        {activeStep === "pricing" && (
          <div className="space-y-5 p-4 sm:space-y-6 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {seniorsOnline > 0 ? (
                <div
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
                    isDark
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border-emerald-200 bg-emerald-50 text-emerald-800"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  senior engineer online now · next: tomorrow 10 AM
                </div>
              ) : (
                <p className={`text-xs font-medium ${textMuted}`}>
                  Pick your starting option below
                </p>
              )}

              <button
                type="button"
                onClick={() => setStep("roadmap")}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${secondaryBtn}`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Change session
              </button>
            </div>

            <div className="grid gap-6 pt-2 md:grid-cols-2 md:gap-5">
              {/* Plan 1: Kickoff */}
              <div
                className={`relative flex flex-col justify-between rounded-2xl border-2 border-[#ffae58] p-6 shadow-sm ${
                  isDark ? "bg-[#1a1816]" : "bg-amber-50/40"
                }`}
              >
                <span className="absolute -top-3 left-6 rounded-full bg-[#ffae58] px-3 py-0.5 text-[11px] font-bold text-slate-950">
                  Most students start here
                </span>

                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isDark ? "text-[#ffae58]" : "text-amber-700"
                    }`}
                  >
                    KICKOFF · SESSION {selectedSession} · 3 HRS
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className={`text-3xl font-extrabold ${textStrong}`}>
                      ₹870
                    </span>
                    <span className={`text-xs ${textMuted}`}>
                      then pay-as-you-go
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    Live project + clean GitHub + README. Continue only if you
                    loved Session {selectedSession}.
                  </p>

                  <ul
                    className={`mt-4 space-y-2.5 text-xs ${
                      isDark ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      Live deployment URL
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      Clean GitHub repo + README
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      Senior engineer, live Meet, no camera needed
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      ₹870 refund if not matched in 24 hrs
                    </li>
                  </ul>
                </div>

                <div className="mt-6 space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPlan("SINGLE_SESSION");
                      setStep("slot");
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffae58] px-4 py-3 text-sm font-bold text-slate-950 shadow-sm transition-all hover:brightness-95"
                  >
                    <span>Lock Session {selectedSession} · pay ₹870</span>
                    <span className="rounded-md bg-emerald-700 px-1.5 py-0.5 text-[11px] font-bold text-white">
                      +15 pts
                    </span>
                  </button>
                  <p className={`text-center text-[11px] ${textMuted}`}>
                    Total if you do all 4 this way: ₹3,480
                  </p>
                </div>
              </div>

              {/* Plan 2: Full Sprint */}
              <div
                className={`relative flex flex-col justify-between rounded-2xl border p-6 shadow-sm ${subtleSurface}`}
              >
                <span className="absolute -top-3 right-6 rounded-full bg-emerald-600 px-3 py-0.5 text-[11px] font-bold text-white">
                  Save ₹500 · +45 pts aim
                </span>

                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-wider ${textMuted}`}
                  >
                    FULL SPRINT · ALL 4 SESSIONS
                  </p>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <span className={`text-3xl font-extrabold ${textStrong}`}>
                      ₹2,980
                    </span>
                    <span className="text-sm font-medium text-slate-400 line-through">
                      ₹3,480
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    All 12 hours locked. Priority weekend/evening, first in the
                    match queue.
                  </p>

                  <ul
                    className={`mt-4 space-y-2.5 text-xs ${
                      isDark ? "text-slate-200" : "text-slate-700"
                    }`}
                  >
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      Everything in Kickoff
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      Sessions 2, 3, 4 included (₹500 off)
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      Priority slot: weekend or 7–10 PM
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-500" />
                      Before/after share card for LinkedIn
                    </li>
                  </ul>
                </div>

                <div className="mt-6 space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPlan("FULL_SPRINT");
                      setStep("slot");
                    }}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold shadow-sm transition-all ${
                      isDark
                        ? "bg-white text-slate-950 hover:bg-slate-100"
                        : "bg-slate-900 text-white hover:bg-slate-800"
                    }`}
                  >
                    <span>Lock full sprint · pay ₹2,980</span>
                    <span className="rounded-md bg-emerald-600 px-1.5 py-0.5 text-[11px] font-bold text-white">
                      +45 pts
                    </span>
                  </button>
                  <p className={`text-center text-[11px] ${textMuted}`}>
                    All milestones in escrow · released as you approve
                  </p>
                </div>
              </div>
            </div>

            <div
              className={`rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                isDark
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-emerald-200 bg-emerald-50 text-emerald-800"
              }`}
            >
              <strong className="font-semibold">Safe by default:</strong> escrow
              per session · each released only after you mark it done · rated
              below 3★ = next session free or refund
            </div>
          </div>
        )}

        {/* ==================== STEP 3: SLOT + PAYMENT ==================== */}
        {activeStep === "slot" && (
          <form onSubmit={handlePayAndConfirm} className="space-y-5 p-4 sm:space-y-6 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className={`text-lg font-bold sm:text-xl ${textStrong}`}>
                  Pick your slot &amp; complete payment
                </h2>
                <p className={`mt-1 text-xs sm:text-sm ${textMuted}`}>
                  Selected:{" "}
                  <strong className={textStrong}>
                    {plan === "FULL_SPRINT"
                      ? "Full Sprint · All 4 Sessions (₹2,980)"
                      : `Session ${selectedSession}: ${activeSessionObj.title} (₹870)`}
                  </strong>{" "}
                  · {roleLabel}
                </p>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={() => setStep("pricing")}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${secondaryBtn}`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to plans
              </button>
            </div>

            {/* Day + Time selectors */}
            <div
              className={`grid gap-5 rounded-2xl border p-4 md:grid-cols-2 ${subtleSurface}`}
            >
              <div>
                <label
                  className={`mb-2 block text-xs font-bold uppercase tracking-wider ${textMuted}`}
                >
                  Preferred Day
                </label>
                <div className="flex flex-wrap gap-2">
                  {(["Tomorrow", "This Sat", "This Sun"] as PreferredDay[]).map(
                    (day) => {
                      const active = preferredDay === day;
                      return (
                        <button
                          key={day}
                          type="button"
                          onClick={() => setPreferredDay(day)}
                          className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                            active
                              ? isDark
                                ? "border-[#ffae58] bg-[#ffae58] text-slate-950"
                                : "border-slate-900 bg-slate-900 text-white"
                              : secondaryBtn
                          }`}
                        >
                          {day}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div>
                <label
                  className={`mb-2 block text-xs font-bold uppercase tracking-wider ${textMuted}`}
                >
                  3-Hour Window (IST)
                </label>
                <div className="flex flex-wrap gap-2">
                  {(["10 AM – 1 PM", "7 – 10 PM"] as TimeWindow[]).map(
                    (win) => {
                      const active = timeWindow === win;
                      return (
                        <button
                          key={win}
                          type="button"
                          onClick={() => setTimeWindow(win)}
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                            active
                              ? isDark
                                ? "border-[#ffae58] bg-[#ffae58] text-slate-950"
                                : "border-slate-900 bg-slate-900 text-white"
                              : secondaryBtn
                          }`}
                        >
                          <Clock className="h-3.5 w-3.5" />
                          {win}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </div>

            {/* Name + WhatsApp */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className={`mb-1.5 block text-xs font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  Your Full Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-base font-medium focus:border-[#ffae58] focus:outline-none sm:text-sm ${inputSurface}`}
                />
              </div>

              <div>
                <label
                  htmlFor="booking-whatsapp"
                  className={`mb-1.5 block text-xs font-semibold ${
                    isDark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  WhatsApp Number (for Google Meet link) *
                </label>
                <input
                  id="booking-whatsapp"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10,15}"
                  maxLength={15}
                  required
                  value={whatsapp}
                  onChange={(e) =>
                    setWhatsapp(e.target.value.replace(/\D/g, "").slice(0, 15))
                  }
                  placeholder="9840123456"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-base font-medium focus:border-[#ffae58] focus:outline-none sm:text-sm ${inputSurface}`}
                />
              </div>
            </div>

            {/* Optional Target Project Idea */}
            <div>
              <label
                htmlFor="booking-project-idea"
                className={`mb-1.5 block text-xs font-semibold ${
                  isDark ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Target Project Idea (optional — we&apos;ll recommend one if
                blank)
              </label>
              <input
                id="booking-project-idea"
                type="text"
                maxLength={300}
                value={targetProjectIdea}
                onChange={(e) => setTargetProjectIdea(e.target.value)}
                placeholder={`e.g. Production ${roleLabel} project with clean architecture & live deploy`}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-base focus:border-[#ffae58] focus:outline-none sm:text-sm ${inputSurface}`}
              />
            </div>

            {/* How the session starts */}
            <div
              className={`rounded-2xl border p-4 text-xs text-slate-200 sm:p-5 ${
                isDark
                  ? "border-slate-700 bg-[#0b0d18]"
                  : "border-slate-200 bg-slate-900"
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffae58]">
                How your session starts (3 simple steps)
              </p>
              <ol className="mt-2.5 space-y-1.5 leading-relaxed">
                <li>
                  <strong className="text-white">
                    1. Both join the Google Meet:
                  </strong>{" "}
                  Join 5 minutes early. Camera stays off by default.
                </li>
                <li>
                  <strong className="text-white">
                    2. Share code before the clock starts:
                  </strong>{" "}
                  You share your GitHub repo link and the engineer shares a
                  quick sample fix in chat.
                </li>
                <li>
                  <strong className="text-white">
                    3. Tech Engi starts the timer:
                  </strong>{" "}
                  Your 3-hour timer starts only after both parties confirm
                  readiness.
                </li>
              </ol>
            </div>

            {submitError && (
              <div
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                  isDark
                    ? "border-red-500/30 bg-red-950/30 text-red-300"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffae58] px-5 py-3.5 text-sm font-bold text-slate-950 shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                  Opening secure payment...
                </>
              ) : (
                <>
                  <CreditCard className="h-4 w-4" />
                  Proceed to pay ₹{selectedAmount.toLocaleString("en-IN")} &amp;
                  confirm slot
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* ==================== STEP 4: PAYMENT CONFIRMED ==================== */}
        {activeStep === "confirmed" && (
          <div className="space-y-5 p-4 text-center sm:space-y-6 sm:p-8 lg:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <div className="space-y-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  isDark
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "bg-emerald-500/15 text-emerald-700"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Payment confirmed · Slot reserved
              </span>
              <h2 className={`text-2xl font-extrabold tracking-tight ${textStrong}`}>
                You&apos;re locked in, {firstName}.
              </h2>
              <p className={`text-sm ${textMuted}`}>
                <strong className={`font-semibold ${textStrong}`}>
                  {confirmedSummary}
                </strong>{" "}
                · {confirmedDay}, {confirmedWindow} IST
              </p>
            </div>

            <div
              className={`mx-auto max-w-2xl rounded-2xl border p-5 text-left ${subtleSurface}`}
            >
              <h3 className={`text-sm font-bold ${textStrong}`}>
                What happens next
              </h3>
              <ol
                className={`mt-3 space-y-2 text-xs leading-relaxed sm:text-sm ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                <li>
                  1. Within 30 min: WhatsApp on{" "}
                  <strong className={`font-semibold ${textStrong}`}>
                    {confirmedWhatsapp}
                  </strong>{" "}
                  with your senior engineer&apos;s profile and the Google Meet
                  link.
                </li>
                <li>
                  2. 5 min before {startTimeShort}: both of you join the Meet.{" "}
                  <strong className={`font-semibold ${textStrong}`}>
                    No camera needed.
                  </strong>
                </li>
                <li>
                  3. Share your resume PDF + repo link; the engineer shares a
                  sample fix. Tech Engi confirms, and your 3-hour clock starts.
                </li>
                <li>
                  4. After your session: re-run your resume check here to verify
                  your new score.
                </li>
              </ol>
            </div>

            <div className="mx-auto grid max-w-2xl gap-3 sm:grid-cols-2">
              <a
                href={computeCalendarDateUrl(
                  confirmedDay,
                  confirmedWindow,
                  roleLabel,
                  confirmedSummary
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${secondaryBtn}`}
              >
                <CalendarPlus className="h-4 w-4" />
                Add to Google Calendar
              </a>
              <button
                type="button"
                onClick={onClose}
                className={`inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-bold transition-all ${
                  isDark
                    ? "bg-[#ffae58] text-slate-950 hover:brightness-95"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                Back to dashboard
              </button>
            </div>

            <p className={`mx-auto max-w-lg text-[11px] leading-relaxed ${textMuted}`}>
              Need to reschedule? Free until 2 hours before start. After that,
              half the kickoff fee covers the engineer&apos;s hold.
            </p>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
