"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

type WorkType =
  | "bug-fix"
  | "new-build"
  | "stalled"
  | "co-worker"
  | "pcb-hardware"
  | "not-sure";

type BudgetOption =
  | "under-15k"
  | "15-50k"
  | "50k-2l"
  | "2l-plus"
  | "guide-me"
  | "";

type WhenOption = "today" | "this-week" | "this-month";

const WORK_CHIPS: { value: WorkType; emoji: string; label: string }[] = [
  { value: "bug-fix", emoji: "🐞", label: "Fix a bug" },
  { value: "new-build", emoji: "🚀", label: "New build / MVP" },
  { value: "stalled", emoji: "⏸", label: "Stalled project" },
  { value: "co-worker", emoji: "👩‍💻", label: "Co-worker · 12 hrs" },
  { value: "pcb-hardware", emoji: "🔧", label: "PCB / hardware" },
  { value: "not-sure", emoji: "🤔", label: "Not sure" },
];

const BUDGET_CHIPS: { value: Exclude<BudgetOption, "">; label: string }[] = [
  { value: "under-15k", label: "Under ₹15k" },
  { value: "15-50k", label: "₹15k–50k" },
  { value: "50k-2l", label: "₹50k–2L" },
  { value: "2l-plus", label: "₹2L+" },
  { value: "guide-me", label: "Guide me" },
];

const WHEN_CHIPS: { value: WhenOption; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "this-week", label: "This week" },
  { value: "this-month", label: "This month" },
];

const COUNTRY_CODES = [
  { value: "+91", label: "🇮🇳 +91" },
  { value: "+1", label: "🇺🇸 +1" },
  { value: "+44", label: "🇬🇧 +44" },
  { value: "+971", label: "🇦🇪 +971" },
  { value: "+65", label: "🇸🇬 +65" },
];

const CATEGORY_MAP: Record<WorkType, string> = {
  "bug-fix": "software",
  "new-build": "software",
  stalled: "software",
  "co-worker": "co-worker",
  "pcb-hardware": "hardware",
  "not-sure": "software",
};

const SCAN_STEPS = [
  "Understanding the problem",
  "Matching stack & skills",
  "Checking engineers' track record",
];

const SNOOZE_KEY = "te_pop_snooze";
const AUTO_OPEN_DELAY_MS = 1200;
const SNOOZE_DAYS = 3;
const SUBMITTED_SNOOZE_DAYS = 30;
const EMAIL_RE = /^\S+@\S+\.\S+$/;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    TechEngiPopup?: {
      open: (src?: string) => void;
      close: () => void;
    };
  }
}

function readSnooze(): number {
  try {
    return Number(localStorage.getItem(SNOOZE_KEY) || 0);
  } catch {
    return 0;
  }
}

function writeSnooze(days: number): void {
  try {
    localStorage.setItem(SNOOZE_KEY, String(Date.now() + days * 86_400_000));
  } catch {
    // Ignore storage errors (private mode / restricted storage)
  }
}

function trackEvent(eventName: string, payload: Record<string, unknown>): void {
  try {
    window.gtag?.("event", eventName, payload);
    window.fbq?.("trackCustom", eventName, payload);
    window.dataLayer?.push({ event: eventName, ...payload });
  } catch {
    // Ignore analytics errors
  }
}

export default function QuickPostPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimatedIn, setIsAnimatedIn] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1 state
  const [workType, setWorkType] = useState<WorkType>("bug-fix");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState<BudgetOption>("");
  const [when, setWhen] = useState<WhenOption>("this-week");
  const [err1, setErr1] = useState("");

  // Step 2 state
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [err2, setErr2] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Step 3 scan animation state
  const [scanDoneCount, setScanDoneCount] = useState(0);
  const [isDoneVisible, setIsDoneVisible] = useState(false);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const firstChipRef = useRef<HTMLButtonElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const autoOpenedRef = useRef(false);
  const isOpenRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const openPopup = useCallback((src = "button") => {
    if (isOpenRef.current) return;
    lastFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setIsOpen(true);
    document.body.style.overflow = "hidden";
    trackEvent("popup_open", { src });
  }, []);

  const closePopup = useCallback(() => {
    setIsAnimatedIn(false);
    setIsOpen(false);
    document.body.style.overflow = "";
    writeSnooze(SNOOZE_DAYS);
    lastFocusRef.current?.focus();
    trackEvent("popup_close", {});
  }, []);

  // Trigger entrance animation and initial focus when modal opens
  useEffect(() => {
    if (!isOpen) return;
    const frameId = requestAnimationFrame(() => {
      setIsAnimatedIn(true);
    });
    const focusTimer = setTimeout(() => {
      firstChipRef.current?.focus();
    }, 50);
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(focusTimer);
    };
  }, [isOpen]);

  // Restore body scroll on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Auto-open on arrival to / (respecting snooze), ?post query param, [data-te-open], and window API
  useEffect(() => {
    window.TechEngiPopup = { open: openPopup, close: closePopup };

    const isSnoozed = () => Date.now() < readSnooze();
    const triggerAuto = (src: string) => {
      if (autoOpenedRef.current || isSnoozed()) return;
      autoOpenedRef.current = true;
      openPopup(src);
    };

    const params = new URLSearchParams(window.location.search);
    if (params.has("post")) {
      autoOpenedRef.current = true;
      const urlTimer = setTimeout(() => openPopup("url"), 0);
      return () => clearTimeout(urlTimer);
    }

    const arrivalTimer = setTimeout(() => {
      triggerAuto("arrival");
    }, AUTO_OPEN_DELAY_MS);

    const handleCtaClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-te-open]")) {
        e.preventDefault();
        openPopup("cta");
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY < 8) {
        triggerAuto("exit");
      }
    };

    const handleScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      if (window.scrollY / scrollable > 0.45) {
        triggerAuto("scroll");
      }
    };

    document.addEventListener("click", handleCtaClick);
    document.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(arrivalTimer);
      document.removeEventListener("click", handleCtaClick);
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("scroll", handleScroll);
      delete window.TechEngiPopup;
    };
  }, [openPopup, closePopup]);

  // Escape & Tab focus trap inside open dialog
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePopup();
        return;
      }

      if (e.key === "Tab" && cardRef.current) {
        const focusable = Array.from(
          cardRef.current.querySelectorAll<HTMLElement>(
            "button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href]"
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closePopup]);

  // Step 3 scan progress timers
  useEffect(() => {
    if (step !== 3) return;
    const timers: ReturnType<typeof setTimeout>[] = [];

    SCAN_STEPS.forEach((_, idx) => {
      timers.push(
        setTimeout(() => {
          setScanDoneCount(idx + 1);
        }, 500 + idx * 600)
      );
    });

    timers.push(
      setTimeout(() => {
        setIsDoneVisible(true);
        writeSnooze(SUBMITTED_SNOOZE_DAYS);
      }, 500 + SCAN_STEPS.length * 600 + 200)
    );

    return () => timers.forEach(clearTimeout);
  }, [step]);

  const selectedWorkLabel = useMemo(() => {
    return WORK_CHIPS.find((c) => c.value === workType)?.label ?? "Fix a bug";
  }, [workType]);

  const selectedBudgetLabel = useMemo(() => {
    return BUDGET_CHIPS.find((c) => c.value === budget)?.label ?? "Not set";
  }, [budget]);

  const selectedWhenLabel = useMemo(() => {
    return WHEN_CHIPS.find((c) => c.value === when)?.label ?? "—";
  }, [when]);

  const finishHref = useMemo(() => {
    if (workType === "co-worker") return "/co-worker";
    return `/start?category=${CATEGORY_MAP[workType]}`;
  }, [workType]);

  const handleNextToStep2 = () => {
    if (description.trim().length < 10) {
      setErr1(
        "Add a line or two about what you need (plain English is fine)."
      );
      return;
    }
    setErr1("");
    setStep(2);
    trackEvent("popup_step1", { type: workType });
    setTimeout(() => nameInputRef.current?.focus(), 0);
  };

  const handleSubmit = async () => {
    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, "");
    const cleanEmail = email.trim();

    if (!cleanName) {
      setErr2("Please add your name.");
      return;
    }
    if (digits.length < 8 && !EMAIL_RE.test(cleanEmail)) {
      setErr2(
        "Add a WhatsApp number or an email so the engineer can reach you."
      );
      return;
    }
    if (cleanEmail && !EMAIL_RE.test(cleanEmail)) {
      setErr2("That email looks off.");
      return;
    }
    if (digits && (digits.length < 8 || digits.length > 15)) {
      setErr2("Please enter a valid WhatsApp / phone number.");
      return;
    }

    setErr2("");
    setIsSubmitting(true);

    const formattedPhone = digits ? `${countryCode}${digits}` : "";

    try {
      const response = await fetch("/api/quick-post-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: workType,
          budget,
          when,
          description: description.trim(),
          name: cleanName,
          phone: formattedPhone,
          email: cleanEmail,
          company: company.trim(),
          page: window.location.href,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setErr2(
          typeof data?.error === "string"
            ? data.error
            : "We couldn't send your brief right now. Please try again."
        );
        return;
      }

      trackEvent("popup_lead", { type: workType, budget });
      setScanDoneCount(0);
      setIsDoneVisible(false);
      setStep(3);
    } catch {
      setErr2("Network error while sending your brief. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const summaryRows = [
    ["Work", selectedWorkLabel],
    ["Budget", selectedBudgetLabel],
    ["When", selectedWhenLabel],
    [
      "Brief",
      description.trim().length > 90
        ? `${description.trim().slice(0, 90)}…`
        : description.trim(),
    ],
  ];

  const chipClass = (active: boolean) =>
    `cursor-pointer rounded-full border-[1.5px] px-3 py-2 sm:px-3.5 sm:py-[9px] text-[13px] sm:text-[13.5px] font-semibold transition duration-150 focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2 ${
      active
        ? "border-[#050A30] bg-[#050A30] text-white"
        : "border-[#E4E6F0] bg-white text-[#141936] hover:border-[#050A30]"
    }`;

  const inputClass =
    "w-full rounded-[12px] border-[1.5px] border-[#E4E6F0] bg-white px-3.5 py-3 text-[15px] text-[#141936] placeholder:text-[#6B7290]/70 focus:border-[#050A30] focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2";

  return (
    <>
      {/* Floating side/corner launcher badge (shows on every device) */}
      <button
        type="button"
        onClick={() => openPopup("button")}
        aria-haspopup="dialog"
        className="fixed right-3 bottom-3 sm:right-5 sm:bottom-5 z-[9998] flex cursor-pointer items-center gap-2 rounded-full border border-transparent dark:border-white/20 bg-[#050A30] px-4 py-3 sm:px-[18px] sm:py-[13px] text-[14px] font-bold text-white shadow-[0_10px_30px_rgba(5,10,48,0.3)] transition hover:brightness-110 focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2"
      >
        <span>⚡ Post your project</span>
        <em className="not-italic text-[#F0B31E]">· 60 sec</em>
      </button>

      {/* Modal dialog */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="teTitle"
          className="fixed inset-0 z-[9999]"
        >
          {/* Backdrop */}
          <div
            onClick={closePopup}
            className={`absolute inset-0 bg-[#050A30]/55 backdrop-blur-[3px] transition-opacity duration-250 motion-reduce:transition-none ${
              isAnimatedIn ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Card */}
          <div
            ref={cardRef}
            data-lenis-prevent
            className={`absolute overflow-auto bg-white text-[#141936] shadow-[0_30px_80px_rgba(5,10,48,0.35)] grid grid-cols-1 lg:grid-cols-[320px_1fr] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.2,0.9,0.3,1.1)] motion-reduce:transition-none max-sm:left-0 max-sm:right-0 max-sm:top-auto max-sm:bottom-0 max-sm:w-full max-sm:max-h-[92vh] max-sm:rounded-t-[22px] max-sm:rounded-b-none sm:left-1/2 sm:top-1/2 sm:w-[min(640px,calc(100vw-40px))] lg:w-[min(880px,calc(100vw-48px))] sm:max-h-[calc(100vh-48px)] sm:rounded-[22px] ${
              isAnimatedIn
                ? "opacity-100 max-sm:translate-y-0 sm:-translate-x-1/2 sm:-translate-y-1/2"
                : "opacity-0 max-sm:translate-y-full sm:-translate-x-1/2 sm:-translate-y-[46%]"
            }`}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close"
              className="absolute right-3.5 top-3.5 z-[2] flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-[#F6F7FB] text-[20px] leading-none text-[#141936] transition hover:bg-[#E4E6F0] focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2"
            >
              ×
            </button>

            {/* LEFT: Tech Engi in 10 seconds */}
            <aside className="flex flex-col gap-3 lg:gap-[18px] rounded-t-[22px] lg:rounded-l-[22px] lg:rounded-tr-none bg-[#050A30] p-[18px_18px_14px] sm:p-[22px_24px_18px] lg:p-[28px_26px] text-white">
              <div className="font-mono text-[18px] font-extrabold leading-none tracking-[0.02em]">
                <b className="text-[#F0B31E]">{"{"}</b> TECH
                <b className="text-[#F0B31E]">·</b>ENGI{" "}
                <b className="text-[#F0B31E]">{"}"}</b>
              </div>

              <h3 className="text-[18px] sm:text-[22px] font-extrabold leading-[1.15]">
                AI matches.
                <br />
                <span className="text-[#F0B31E]">Humans fix.</span>
              </h3>

              <p className="block sm:hidden text-[12.5px] text-[#CFD4F2]">
                Tell Nashedi what you need → matched with a verified engineer in
                about 2 hours.
              </p>

              <div className="hidden sm:flex flex-row lg:flex-col gap-2.5">
                <div className="flex flex-1 flex-col lg:flex-row items-start gap-2 lg:gap-3 rounded-[14px] border border-[#232C66] bg-[#0D1440] p-2.5 lg:p-3">
                  <i className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#F0B31E] text-[13px] font-extrabold not-italic text-[#050A30]">
                    1
                  </i>
                  <p className="text-[12px] lg:text-[13px] leading-[1.35] text-[#CFD4F2]">
                    <strong className="block text-[13px] lg:text-[13.5px] text-white">
                      You describe it
                    </strong>
                    Plain English is fine. No tech words needed.
                  </p>
                </div>

                <div className="flex flex-1 flex-col lg:flex-row items-start gap-2 lg:gap-3 rounded-[14px] border border-[#232C66] bg-[#0D1440] p-2.5 lg:p-3">
                  <i className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#F0B31E] text-[13px] font-extrabold not-italic text-[#050A30]">
                    2
                  </i>
                  <p className="text-[12px] lg:text-[13px] leading-[1.35] text-[#CFD4F2]">
                    <strong className="block text-[13px] lg:text-[13.5px] text-white">
                      Nashedi AI matches
                    </strong>
                    Reads your stack and needs, checks engineers&apos; real
                    track record.
                  </p>
                </div>

                <div className="flex flex-1 flex-col lg:flex-row items-start gap-2 lg:gap-3 rounded-[14px] border border-[#232C66] bg-[#0D1440] p-2.5 lg:p-3">
                  <i className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#F0B31E] text-[13px] font-extrabold not-italic text-[#050A30]">
                    3
                  </i>
                  <p className="text-[12px] lg:text-[13px] leading-[1.35] text-[#CFD4F2]">
                    <strong className="block text-[13px] lg:text-[13.5px] text-white">
                      A verified engineer starts
                    </strong>
                    NDA first. 25% held in escrow, rest after it works.
                  </p>
                </div>
              </div>

              <div className="mt-1 lg:mt-auto flex flex-wrap gap-1.5">
                {["0% client fee", "NDA first", "Escrow", "~2 hr match"].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-full bg-[#F0B31E] px-2.5 py-[5px] text-[11.5px] font-bold text-[#050A30]"
                    >
                      {pill}
                    </span>
                  )
                )}
              </div>
            </aside>

            {/* RIGHT: 2-step quick post + Nashedi summary */}
            <section className="relative p-[18px_18px_calc(18px+env(safe-area-inset-bottom))] sm:p-[28px_28px_22px]">
              {/* Progress bar */}
              <div className="mb-4 flex gap-1.5 pr-10">
                {[1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className={`h-1 flex-1 rounded-[4px] ${
                      step >= idx ? "bg-[#F0B31E]" : "bg-[#E4E6F0]"
                    }`}
                  />
                ))}
              </div>

              {/* Step 1: The brief */}
              {step === 1 && (
                <div>
                  <h4
                    id="teTitle"
                    className="mb-1 text-[20px] font-extrabold text-[#141936]"
                  >
                    What needs building or fixing?
                  </h4>
                  <p className="mb-4 text-[13.5px] text-[#6B7290]">
                    Nashedi turns this into a clear brief for the right
                    engineer.
                  </p>

                  <span className="mt-3.5 mb-2 block text-[12.5px] font-bold text-[#141936]">
                    Type of work
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {WORK_CHIPS.map((chip, idx) => {
                      const active = workType === chip.value;
                      return (
                        <button
                          key={chip.value}
                          ref={idx === 0 ? firstChipRef : undefined}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setWorkType(chip.value)}
                          className={chipClass(active)}
                        >
                          {chip.emoji} {chip.label}
                        </button>
                      );
                    })}
                  </div>

                  <label
                    htmlFor="teDesc"
                    className="mt-3.5 mb-2 block text-[12.5px] font-bold text-[#141936]"
                  >
                    What should happen?
                  </label>
                  <textarea
                    id="teDesc"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    maxLength={600}
                    placeholder="e.g. Payment page fails after checkout on my Shopify site. Need it fixed this week."
                    className={`${inputClass} min-h-[92px] resize-y`}
                  />

                  <span className="mt-3.5 mb-2 block text-[12.5px] font-bold text-[#141936]">
                    Budget
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_CHIPS.map((chip) => {
                      const active = budget === chip.value;
                      return (
                        <button
                          key={chip.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBudget(chip.value)}
                          className={chipClass(active)}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>

                  <span className="mt-3.5 mb-2 block text-[12.5px] font-bold text-[#141936]">
                    When?
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {WHEN_CHIPS.map((chip) => {
                      const active = when === chip.value;
                      return (
                        <button
                          key={chip.value}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setWhen(chip.value)}
                          className={chipClass(active)}
                        >
                          {chip.label}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2 min-h-[16px] text-[12.5px] text-[#C0392B]">
                    {err1}
                  </p>

                  <button
                    type="button"
                    onClick={handleNextToStep2}
                    className="mt-3.5 w-full cursor-pointer rounded-[12px] border-0 bg-[#F0B31E] p-3.5 text-[15.5px] font-extrabold text-[#050A30] transition hover:brightness-95 focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2 max-sm:sticky max-sm:bottom-0 max-sm:shadow-[0_-8px_16px_#fff]"
                  >
                    Next: where should we reach you? →
                  </button>

                  <p className="mt-2.5 text-center text-[11.5px] text-[#6B7290]">
                    0% posting fee · No bidding · NDA before code access
                  </p>
                </div>
              )}

              {/* Step 2: Lead details */}
              {step === 2 && (
                <div>
                  <h4
                    id="teTitle"
                    className="mb-1 text-[20px] font-extrabold text-[#141936]"
                  >
                    Where should your engineer reach you?
                  </h4>
                  <p className="mb-4 text-[13.5px] text-[#6B7290]">
                    We&apos;ll share your matched engineer here. No spam.
                  </p>

                  <label
                    htmlFor="teName"
                    className="mt-3.5 mb-2 block text-[12.5px] font-bold text-[#141936]"
                  >
                    Your name
                  </label>
                  <input
                    ref={nameInputRef}
                    id="teName"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className={inputClass}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="tePhone"
                        className="mt-3.5 mb-2 block text-[12.5px] font-bold text-[#141936]"
                      >
                        WhatsApp / phone
                      </label>
                      <div className="flex gap-2">
                        <select
                          id="teCc"
                          aria-label="Country code"
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          className="w-[92px] flex-none rounded-[12px] border-[1.5px] border-[#E4E6F0] bg-white px-2.5 py-3 text-[14px] text-[#141936] focus:border-[#050A30] focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2"
                        >
                          {COUNTRY_CODES.map((cc) => (
                            <option key={cc.value} value={cc.value}>
                              {cc.label}
                            </option>
                          ))}
                        </select>
                        <input
                          id="tePhone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel-national"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="98765 43210"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="teEmail"
                        className="mt-3.5 mb-2 block text-[12.5px] font-bold text-[#141936]"
                      >
                        Email
                      </label>
                      <input
                        id="teEmail"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <label
                    htmlFor="teCo"
                    className="mt-3.5 mb-2 block text-[12.5px] font-bold text-[#141936]"
                  >
                    Company / startup{" "}
                    <span className="font-medium text-[#6B7290]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="teCo"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company name"
                    className={inputClass}
                  />

                  <p className="mt-1.5 text-[12px] text-[#6B7290]">
                    By continuing you agree Tech Engi may contact you about
                    this request.{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#141936]"
                    >
                      Privacy policy
                    </Link>
                  </p>

                  <p className="mt-2 min-h-[16px] text-[12.5px] text-[#C0392B]">
                    {err2}
                  </p>

                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handleSubmit}
                    className="mt-3.5 w-full cursor-pointer rounded-[12px] border-0 bg-[#F0B31E] p-3.5 text-[15.5px] font-extrabold text-[#050A30] transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2"
                  >
                    {isSubmitting
                      ? "Sending your brief…"
                      : "Let Nashedi match me →"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setErr2("");
                      setStep(1);
                    }}
                    className="mt-2.5 cursor-pointer border-0 bg-transparent text-[13px] text-[#6B7290] underline hover:text-[#141936] focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2"
                  >
                    ← Back
                  </button>
                </div>
              )}

              {/* Step 3: Nashedi summary + done */}
              {step === 3 && (
                <div>
                  <h4
                    id="teTitle"
                    className="mb-1 text-[20px] font-extrabold text-[#141936]"
                  >
                    Nashedi is reading your brief
                  </h4>

                  <div className="my-1.5 mb-1 rounded-[14px] border border-[#E4E6F0] bg-[#F6F7FB] p-3.5">
                    <dl className="grid grid-cols-[110px_1fr] gap-x-2.5 gap-y-1.5 text-[13.5px]">
                      {summaryRows.map(([dt, dd]) => (
                        <div key={dt} className="contents">
                          <dt className="text-[#6B7290]">{dt}</dt>
                          <dd className="m-0 font-semibold text-[#141936]">
                            {dd}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="my-3 flex flex-col gap-2">
                    {SCAN_STEPS.map((label, idx) => {
                      const ok = scanDoneCount > idx;
                      return (
                        <div
                          key={label}
                          className={`flex items-center gap-2.5 text-[13.5px] text-[#141936] transition-opacity duration-300 motion-reduce:transition-none ${
                            ok ? "opacity-100" : "opacity-35"
                          }`}
                        >
                          <span
                            className={`flex h-5 w-5 flex-none items-center justify-center rounded-full border-2 text-[11px] font-bold text-white transition-colors ${
                              ok
                                ? "border-[#1FA463] bg-[#1FA463]"
                                : "border-[#E4E6F0] bg-transparent"
                            }`}
                          >
                            {ok ? "✓" : ""}
                          </span>
                          <span>{label}</span>
                        </div>
                      );
                    })}
                  </div>

                  {isDoneVisible && (
                    <div className="py-2.5 text-center">
                      <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#1FA463] text-[30px] leading-[56px] text-white">
                        ✓
                      </div>
                      <h4 className="mb-1 text-[20px] font-extrabold text-[#141936]">
                        Brief received!
                      </h4>
                      <p className="mb-4 text-[13.5px] text-[#6B7290]">
                        Most projects are matched within ~2 hours. Finish
                        posting to start matching (25% goes into escrow, not a
                        fee).
                      </p>
                      <Link
                        href={finishHref}
                        onClick={() => {
                          document.body.style.overflow = "";
                        }}
                        className="mt-3.5 block w-full rounded-[12px] bg-[#F0B31E] p-3.5 text-center text-[15.5px] font-extrabold text-[#050A30] no-underline transition hover:brightness-95 focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2"
                      >
                        Finish posting on Tech Engi →
                      </Link>
                      <button
                        type="button"
                        onClick={closePopup}
                        className="mt-2.5 cursor-pointer border-0 bg-transparent text-[13px] text-[#6B7290] underline hover:text-[#141936] focus-visible:outline-[3px] focus-visible:outline-[#F0B31E] focus-visible:outline-offset-2"
                      >
                        I&apos;ll do it later
                      </button>
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      )}
    </>
  );
}
