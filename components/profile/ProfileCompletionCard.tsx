"use client";

import React, { useEffect, useState } from "react";
import useSWR from "swr";
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  CreditCard,
  GraduationCap,
  Link2,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { fetcher } from "@/lib/fetcher";
import type {
  ProfileChecklistSection,
  ProfileCompletionStatus,
} from "@/lib/profileCompletion";

interface CompletionApiResponse extends ProfileCompletionStatus {
  success: boolean;
}

const SECTION_ANCHORS: Record<ProfileChecklistSection, string> = {
  photo: "#profile-photo",
  personal: "#personal-info",
  professional: "#professional-details",
  payout: "#payout-details",
  verification: "#professional-details",
};

const ITEM_ICONS: Record<string, React.ReactNode> = {
  contact: <Phone size={16} />,
  bio: <Sparkles size={16} />,
  photo: <Camera size={16} />,
  qualification: <GraduationCap size={16} />,
  kyc: <ShieldCheck size={16} />,
  skills: <Code2 size={16} />,
  links: <Link2 size={16} />,
  expertise: <Code2 size={16} />,
  payout: <CreditCard size={16} />,
  verification: <UserCheck size={16} />,
};

function LargeProgressRing({
  completedPercent,
  pendingPercent,
}: {
  completedPercent: number;
  pendingPercent: number;
}) {
  const size = 84;
  const stroke = 7;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (completedPercent / 100) * circumference;

  return (
    <div className="relative w-[84px] h-[84px] shrink-0 flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-amber-200/70 dark:text-slate-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--primary)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
        <span className="text-base font-extrabold text-[var(--text-primary)]">
          {pendingPercent}%
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Pending
        </span>
      </div>
    </div>
  );
}

function triggerProfileSection(section: ProfileChecklistSection) {
  const anchor = SECTION_ANCHORS[section];
  if (anchor) {
    const el = document.querySelector(anchor);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (section !== "verification") {
    window.dispatchEvent(
      new CustomEvent("open-profile-section", { detail: { section } })
    );
  }
}

export default function ProfileCompletionCard() {
  const { data } = useSWR<CompletionApiResponse>(
    "/api/profile/completion",
    fetcher
  );
  const [showCompleted, setShowCompleted] = useState(false);

  // Support deep links from the dashboard banner (?edit=personal|professional|payout|photo)
  useEffect(() => {
    if (!data?.success || data.isComplete) return;
    const params = new URLSearchParams(window.location.search);
    const editSection = params.get("edit") as ProfileChecklistSection | null;
    if (!editSection || !(editSection in SECTION_ANCHORS)) return;

    const timer = setTimeout(() => {
      triggerProfileSection(editSection);
      window.history.replaceState({}, "", window.location.pathname);
    }, 250);

    return () => clearTimeout(timer);
  }, [data?.success, data?.isComplete]);

  if (!data?.success || data.isComplete) return null;

  const isNonVerifiedEngineer = data.role === "ENGINEER" && !data.isVerified;
  const completedItems = data.items.filter((item) => item.completed);

  const verificationBanner =
    data.verificationStatus === "REJECTED"
      ? {
          badge: "Verification Rejected",
          badgeClass:
            "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60",
          description:
            data.rejectionReason ||
            "Your verification was rejected. Update the highlighted items below so we can review your profile again.",
        }
      : data.verificationStatus === "NOT_SUBMITTED"
      ? {
          badge: "Not Verified",
          badgeClass:
            "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
          description:
            "Click any pending card below to fill in your details and submit your profile for verification.",
        }
      : {
          badge: "Pending Verification",
          badgeClass:
            "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
          description:
            data.pendingItems.length === 1 &&
            data.pendingItems[0]?.key === "verification"
              ? "All required details are complete! Our team is currently reviewing your profile for verification."
              : "Your verification is in queue. Click any pending item below to finish completing your profile.",
        };

  return (
    <div className="rounded-3xl border border-amber-200/80 dark:border-amber-500/25 bg-gradient-to-br from-[#fffaf2] via-white to-[#fff6ea] dark:from-[#191620] dark:via-card dark:to-[#1d1822] p-6 sm:p-7 shadow-sm text-[var(--text-primary)]">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-5 border-b border-[var(--border)]">
        <div className="flex items-center gap-4">
          <LargeProgressRing
            completedPercent={data.completedPercent}
            pendingPercent={data.pendingPercent}
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                Complete Your Profile
              </h4>
              {isNonVerifiedEngineer && (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${verificationBanner.badgeClass}`}
                >
                  <ShieldAlert size={12} />
                  {verificationBanner.badge}
                </span>
              )}
            </div>
            <p className="text-sm text-[var(--text-muted)] mt-1 max-w-2xl leading-relaxed">
              {isNonVerifiedEngineer
                ? verificationBanner.description
                : "Click any pending item below to jump straight to editing and reach 100% completion."}
            </p>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1 shrink-0 bg-white/80 dark:bg-[#1a1b2e] border border-[var(--border)] rounded-2xl px-4 py-2.5">
          <span className="text-sm font-bold text-[var(--text-primary)]">
            {data.completedPercent}% Completed
          </span>
          <span className="text-xs font-medium text-[var(--text-muted)]">
            {data.completedCount} of {data.totalCount} steps done
          </span>
        </div>
      </div>

      {/* Pending Action Cards */}
      <div className="mt-5">
        <div className="flex items-center justify-between mb-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
            {isNonVerifiedEngineer
              ? `Pending for Verification (${data.pendingItems.length})`
              : `Pending Steps (${data.pendingItems.length})`}
          </p>
          <span className="text-xs text-[var(--text-muted)]">
            Click an item to complete it
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {data.pendingItems.map((item) => {
            const isAwaitingReview =
              item.key === "verification" &&
              data.verificationStatus === "PENDING";

            const targetSection: ProfileChecklistSection =
              item.key === "verification" &&
              data.verificationStatus !== "PENDING"
                ? "professional"
                : item.section;

            return (
              <button
                key={item.key}
                type="button"
                onClick={() => triggerProfileSection(targetSection)}
                className="group text-left flex items-start gap-3 p-4 rounded-2xl border border-[var(--border)] bg-white/95 dark:bg-[#1a1b2e]/90 hover:border-[var(--primary)] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-[#fff4e6] dark:bg-[var(--primary)]/15 text-[var(--primary)] flex items-center justify-center shrink-0 mt-0.5">
                  {ITEM_ICONS[item.key] || <Sparkles size={16} />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors truncate">
                      {item.label}
                    </p>
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[var(--primary)] shrink-0">
                      {isAwaitingReview ? "In review" : "Complete"}
                      {!isAwaitingReview && (
                        <ArrowRight
                          size={12}
                          className="group-hover:translate-x-0.5 transition-transform"
                        />
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Completed Steps Toggle */}
        {completedItems.length > 0 && (
          <div className="mt-4 pt-4 border-t border-dashed border-[var(--border)]">
            <button
              type="button"
              onClick={() => setShowCompleted((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <CheckCircle2 size={14} />
              <span>
                {completedItems.length} step
                {completedItems.length === 1 ? "" : "s"} completed
              </span>
              {showCompleted ? (
                <ChevronUp size={14} />
              ) : (
                <ChevronDown size={14} />
              )}
            </button>

            {showCompleted && (
              <div className="mt-3 flex flex-wrap gap-2">
                {completedItems.map((item) => (
                  <span
                    key={item.key}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60"
                  >
                    <CheckCircle2 size={13} />
                    {item.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
