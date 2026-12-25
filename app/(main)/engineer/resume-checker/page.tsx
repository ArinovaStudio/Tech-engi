"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import DashboardShell from "@/components/layout/DashboardShell";
import BookSessionModal, {
  type ConfirmedSessionBooking,
} from "@/components/engineer/resume/BookSessionModal";
import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  ExternalLink,
  Eye,
  FileText,
  FileWarning,
  GitBranch,
  History,
  Link2,
  ListChecks,
  RotateCcw,
  Share2,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingDown,
  TrendingUp,
  UploadCloud,
  Users,
  Wrench,
  XCircle,
} from "lucide-react";
import { isResumeCheckNew, type ResumeCheckLiveStats } from "@/lib/resumeLaunch";
import {
  EXPERIENCE_LEVELS,
  TARGET_ROLES,
  type ExperienceTier,
  type ResumeAnalysisReport,
  type TargetRole,
} from "@/lib/resumeAnalyzer";

interface HistoryEntry {
  id: string;
  fileName: string;
  score: number;
  targetRole: TargetRole;
  targetRoleLabel: string;
  checkedAt: string;
}

const HISTORY_KEY = "techengi_resume_check_history_v1";
const EMPTY_HISTORY: HistoryEntry[] = [];
let cachedRaw: string | null = null;
let cachedParsed: HistoryEntry[] = EMPTY_HISTORY;
const historyListeners = new Set<() => void>();

function getHistorySnapshot(): HistoryEntry[] {
  if (typeof window === "undefined") return EMPTY_HISTORY;
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_HISTORY;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? (parsed as HistoryEntry[]).slice(0, 6) : EMPTY_HISTORY;
    return cachedParsed;
  } catch {
    return EMPTY_HISTORY;
  }
}

function getServerHistorySnapshot(): HistoryEntry[] {
  return EMPTY_HISTORY;
}

function subscribeHistory(cb: () => void) {
  historyListeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === HISTORY_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    historyListeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function saveHistoryEntry(entry: HistoryEntry) {
  if (typeof window === "undefined") return;
  try {
    const current = getHistorySnapshot();
    const next = [entry, ...current].slice(0, 6);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    historyListeners.forEach((cb) => cb());
  } catch {
    // Ignore storage quota or private mode issues
  }
}

function clearHistoryEntries() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(HISTORY_KEY);
    historyListeners.forEach((cb) => cb());
  } catch {
    // Ignore storage issues
  }
}

const SCORING_RUBRIC = [
  {
    area: "Proof of work",
    weight: 30,
    why: "Live projects, GitHub links, shipped internships: what engineering teams verify first",
  },
  {
    area: "Role match",
    weight: 25,
    why: "Must-have skills for your target stack plus whether they are backed by project proof",
  },
  {
    area: "ATS readability",
    weight: 20,
    why: "Single-column flow, standard sections, no multi-column tables or image-only PDFs",
  },
  {
    area: "Impact wording",
    weight: 15,
    why: "\"Built X that improved latency by Y%\" vs generic \"worked on\" bullets and typos",
  },
  {
    area: "Basics",
    weight: 10,
    why: "Contact details, clickable hyperlinks, clean page length, and spelling accuracy",
  },
];

const WORKFLOW_STEPS = [
  { step: 1, label: "Upload PDF/DOCX + role" },
  { step: 2, label: "ATS & proof audit" },
  { step: 3, label: "Top 3 ranked fixes" },
  { step: 4, label: "JD keyword match" },
  { step: 5, label: "Re-score progress" },
];

function ScoreRing({
  score,
  grade,
}: {
  score: number;
  grade: ResumeAnalysisReport["grade"];
}) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const ringColor =
    grade === "Strong"
      ? "#10b981"
      : grade === "Needs Work"
      ? "#ffae58"
      : "#ef4444";

  return (
    <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-muted/40 dark:text-white/10"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-extrabold tracking-tight text-foreground">
          {score}
        </span>
        <span className="text-[11px] font-medium text-muted-foreground">
          /100
        </span>
      </div>
    </div>
  );
}

export default function ResumeCheckerPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [targetRole, setTargetRole] = useState<TargetRole>("BACKEND");
  const [experienceLevel, setExperienceLevel] =
    useState<ExperienceTier>("FRESHER");
  const [jobDescription, setJobDescription] = useState("");
  const [showJdInput, setShowJdInput] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const params = new URLSearchParams(window.location.search);
    const payStatus = params.get("payment");
    if (payStatus === "failed" || payStatus === "error" || payStatus === "not_found") {
      return "Your session payment did not complete. You can retry booking anytime after analyzing your resume.";
    }
    return null;
  });
  const [report, setReport] = useState<ResumeAnalysisReport | null>(null);
  const [previousScore, setPreviousScore] = useState<number | null>(null);

  const [activeTab, setActiveTab] = useState<
    "skills" | "wording" | "ats" | "tips"
  >("skills");
  const [copiedShare, setCopiedShare] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConfirmedSessionBooking | null>(null);
  const [liveStats, setLiveStats] = useState<ResumeCheckLiveStats>({
    checks_48h: 0,
    bookings_7d: 0,
    seniors_online: 0,
    isNew: isResumeCheckNew(),
  });

  useEffect(() => {
    fetch("/api/stats/resume-check")
      .then((res) => res.json())
      .then((data) => {
        if (typeof data?.checks_48h === "number") {
          setLiveStats({
            checks_48h: data.checks_48h,
            bookings_7d: data.bookings_7d ?? 0,
            seniors_online: data.seniors_online ?? 0,
            isNew: typeof data.isNew === "boolean" ? data.isNew : isResumeCheckNew(),
          });
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const payStatus = params.get("payment");
    const sessionBookingId = params.get("sessionBookingId");
    if (payStatus === "success" && sessionBookingId) {
      fetch(`/api/engineer/resume-session?id=${encodeURIComponent(sessionBookingId)}`)
        .then((res) => res.json())
        .then((data) => {
          if (data?.success && data.booking?.status === "PAID") {
            setConfirmedBooking(data.booking as ConfirmedSessionBooking);
            setBookingModalOpen(true);
            window.history.replaceState({}, "", "/engineer/resume-checker");
          }
        })
        .catch(() => {});
    } else if (payStatus) {
      window.history.replaceState({}, "", "/engineer/resume-checker");
    }
  }, []);

  const history = useSyncExternalStore(
    subscribeHistory,
    getHistorySnapshot,
    getServerHistorySnapshot
  );

  const handleFileSelect = (selected: File | null) => {
    setError(null);
    if (!selected) return;

    const lower = selected.name.toLowerCase();
    if (!lower.endsWith(".pdf") && !lower.endsWith(".docx")) {
      setError("Please upload a .pdf or .docx resume file.");
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setError("Resume file must be 5 MB or smaller.");
      return;
    }
    setFile(selected);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const dropped = e.dataTransfer.files?.[0] || null;
    handleFileSelect(dropped);
  };

  const handleAnalyze = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!file) {
      setError("Select or drop your PDF / DOCX resume first.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("targetRole", targetRole);
      formData.append("experienceLevel", experienceLevel);
      if (jobDescription.trim()) {
        formData.append("jobDescription", jobDescription.trim());
      }

      const res = await fetch("/api/engineer/resume-check", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setError(data.message || "Could not analyze this resume.");
        return;
      }

      const nextReport = data.report as ResumeAnalysisReport;
      const matchingPrev =
        history.find((h) => h.targetRole === nextReport.meta.targetRole) ??
        history[0] ??
        null;

      setPreviousScore(matchingPrev ? matchingPrev.score : null);
      setReport(nextReport);
      setActiveTab("skills");

      // Refresh real DB counters so report social proof includes this check
      fetch("/api/stats/resume-check")
        .then((r) => r.json())
        .then((stats) => {
          if (typeof stats?.checks_48h === "number") {
            setLiveStats({
              checks_48h: stats.checks_48h,
              bookings_7d: stats.bookings_7d ?? 0,
              seniors_online: stats.seniors_online ?? 0,
              isNew: typeof stats.isNew === "boolean" ? stats.isNew : isResumeCheckNew(),
            });
          }
        })
        .catch(() => {});

      saveHistoryEntry({
        id: `${Date.now()}`,
        fileName: file.name,
        score: nextReport.overallScore,
        targetRole: nextReport.meta.targetRole,
        targetRoleLabel: nextReport.meta.targetRoleLabel,
        checkedAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
    } catch {
      setError("Something went wrong while analyzing your resume. Please retry.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setReport(null);
    setPreviousScore(null);
    setError(null);
  };

  const handleShareChallenge = async () => {
    if (!report) return;
    const summaryText = `My ${report.meta.targetRoleLabel} resume scored ${report.overallScore}/100 on TechEngi Resume Checker ("${report.headline}"). Check yours on techengi.in/engineer/resume-checker`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      setCopiedShare(false);
    }
  };

  const scoreDelta =
    report && previousScore !== null ? report.overallScore - previousScore : null;

  return (
    <DashboardShell>
      <div className="mx-auto max-w-6xl space-y-6 p-1 pb-12">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            {liveStats.isNew && (
              <>
                <span className="inline-flex items-center gap-1 rounded bg-red-600 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  NEW · FEATURE
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  Launched 17 Dec
                </span>
              </>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ffae58]/30 bg-[#ffae58]/10 px-3 py-0.5 text-xs font-semibold text-amber-700 dark:text-[#ffae58]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>FREE ATS &amp; PROOF-OF-WORK AUDIT · PDF &amp; DOCX</span>
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            &ldquo;Why am I not getting calls?&rdquo; answered with a score and
            3 fixes.
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm text-muted-foreground">
            See what an ATS parser and technical recruiter extract in your first
            7 seconds—section order, unproven skills, weak bullets, and JD match.
          </p>
        </div>

        {report && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent"
          >
            <RotateCcw className="h-4 w-4" />
            Re-check / New Upload
          </button>
        )}
      </div>

      {!report ? (
        /* ==================== UPLOAD + RUBRIC VIEW ==================== */
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Upload Card */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleAnalyze}
                className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ffae58]/15 text-amber-600 dark:text-[#ffae58]">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-lg font-semibold text-foreground">
                          Advanced Resume Check
                        </h2>
                        <p className="text-xs text-muted-foreground">
                          In-memory parser · zero external API calls · instant
                          report
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold tracking-wide text-emerald-600 dark:text-emerald-400">
                      FREE
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-muted-foreground">
                    Drop your latest resume below, pick your target engineering
                    role, and optionally paste a job description to run a full
                    ATS + recruiter proof audit.
                  </p>

                  {/* Dropzone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`mt-5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-9 text-center transition-all ${
                      dragActive
                        ? "border-[#ffae58] bg-[#ffae58]/10"
                        : file
                        ? "border-emerald-500/60 bg-emerald-500/5"
                        : "border-border bg-background/60 hover:border-[#ffae58]/60 hover:bg-accent/40"
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      className="hidden"
                      onChange={(e) =>
                        handleFileSelect(e.target.files?.[0] || null)
                      }
                    />

                    {file ? (
                      <>
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <p className="mt-3 text-sm font-semibold text-foreground">
                          {file.name}
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {(file.size / 1024).toFixed(0)} KB · Click to replace
                          file
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                          <UploadCloud className="h-6 w-6" />
                        </div>
                        <p className="mt-3 text-sm font-semibold text-foreground">
                          Drop your resume PDF or DOCX here
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          or click to browse · max 5 MB
                        </p>
                      </>
                    )}
                  </div>

                  {/* Role + Experience Selectors */}
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="target-role"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
                      >
                        <Target className="h-3.5 w-3.5" />
                        Target role
                      </label>
                      <select
                        id="target-role"
                        value={targetRole}
                        onChange={(e) =>
                          setTargetRole(e.target.value as TargetRole)
                        }
                        className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground focus:border-[#ffae58] focus:outline-none"
                      >
                        {TARGET_ROLES.map((r) => (
                          <option
                            key={r.value}
                            value={r.value}
                            className="bg-white text-slate-900 dark:bg-[#1a1b2e] dark:text-slate-100"
                          >
                            {r.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="experience-level"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
                      >
                        <Briefcase className="h-3.5 w-3.5" />
                        Experience level
                      </label>
                      <select
                        id="experience-level"
                        value={experienceLevel}
                        onChange={(e) =>
                          setExperienceLevel(e.target.value as ExperienceTier)
                        }
                        className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground focus:border-[#ffae58] focus:outline-none"
                      >
                        {EXPERIENCE_LEVELS.map((lvl) => (
                          <option
                            key={lvl.value}
                            value={lvl.value}
                            className="bg-white text-slate-900 dark:bg-[#1a1b2e] dark:text-slate-100"
                          >
                            {lvl.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional Target JD Collapsible */}
                  <div className="mt-4 rounded-xl border border-border bg-background/50">
                    <button
                      type="button"
                      onClick={() => setShowJdInput((v) => !v)}
                      className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-medium text-foreground transition-colors hover:bg-accent/40 rounded-xl"
                    >
                      <span className="flex items-center gap-2">
                        <ListChecks className="h-3.5 w-3.5 text-[#ffae58]" />
                        Target Job Description (Optional)
                        {jobDescription.trim().length > 0 && (
                          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                            Added
                          </span>
                        )}
                      </span>
                      {showJdInput ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </button>
                    {showJdInput && (
                      <div className="border-t border-border px-3.5 py-3">
                        <textarea
                          rows={4}
                          maxLength={4000}
                          value={jobDescription}
                          onChange={(e) => setJobDescription(e.target.value)}
                          placeholder="Paste key requirements from a job description (e.g. Node.js, PostgreSQL, Redis, Docker, CI/CD) to compare keyword alignment..."
                          className="w-full resize-y rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-[#ffae58] focus:outline-none"
                        />
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          Tech &amp; engineering keywords extracted automatically
                          ({jobDescription.length}/4000).
                        </p>
                      </div>
                    )}
                  </div>

                  {error && (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}
                </div>

                {/* CTA + Privacy */}
                <div className="mt-6 space-y-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ffae58] px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition-all hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                        Analyzing your resume...
                      </>
                    ) : (
                      <>
                        Check my resume
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Only you see the result
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-amber-500" />
                      File deleted immediately after scoring
                    </span>
                  </div>
                </div>
              </form>
            </div>

            {/* Right Scoring Rubric Table */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">
                    What it scores (out of 100)
                  </h2>
                  <div className="mt-4 divide-y divide-border">
                    <div className="grid grid-cols-12 pb-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      <span className="col-span-4">Area</span>
                      <span className="col-span-2 text-center">Weight</span>
                      <span className="col-span-6">Why</span>
                    </div>
                    {SCORING_RUBRIC.map((item) => (
                      <div
                        key={item.area}
                        className="grid grid-cols-12 items-start gap-2 py-3 text-sm"
                      >
                        <span className="col-span-4 font-semibold text-foreground">
                          {item.area}
                        </span>
                        <span className="col-span-2 text-center font-bold text-amber-600 dark:text-[#ffae58]">
                          {item.weight}
                        </span>
                        <span className="col-span-6 text-xs leading-relaxed text-muted-foreground">
                          {item.why}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Check History OR Guidance Callout */}
                {history.length > 0 ? (
                  <div className="mt-5 rounded-xl border border-border bg-background/70 p-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                        <History className="h-3.5 w-3.5 text-[#ffae58]" />
                        Recent checks on this browser
                      </span>
                      <button
                        type="button"
                        onClick={clearHistoryEntries}
                        className="text-[11px] text-muted-foreground hover:text-foreground"
                      >
                        Clear
                      </button>
                    </div>
                    <div className="space-y-1.5">
                      {history.slice(0, 3).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between rounded-lg bg-card px-2.5 py-1.5 text-xs border border-border/60"
                        >
                          <div className="min-w-0 pr-2">
                            <p className="truncate font-medium text-foreground">
                              {item.fileName}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {item.targetRoleLabel} · {item.checkedAt}
                            </p>
                          </div>
                          <span className="shrink-0 font-bold text-amber-600 dark:text-[#ffae58]">
                            {item.score}/100
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl border border-[#ffae58]/30 bg-[#ffae58]/10 p-4 text-xs leading-relaxed text-foreground">
                    <span className="font-semibold">
                      Also checks proof depth:
                    </span>{" "}
                    listing React or Docker in a Skills section without
                    referencing it inside a project or work bullet gets flagged
                    as an <span className="font-semibold">unproven skill</span>.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 5-step process bar */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:grid-cols-5">
            {WORKFLOW_STEPS.map((s) => (
              <div key={s.step} className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">
                  {s.step}
                </span>
                <span className="text-xs font-medium text-foreground">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* ==================== RESULTS REPORT VIEW ==================== */
        <div className="space-y-6">
          {/* Non-resume warning if uploaded file doesn't look like a CV */}
          {report.atsAudit.isLikelyNotResume && (
            <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-foreground">
              <FileWarning className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="font-semibold">
                  Low resume-structure confidence
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  This document is missing core CV cues (contact details or
                  standard Experience/Projects/Skills headings). Make sure you
                  uploaded your resume rather than a cover letter or notes file.
                </p>
              </div>
            </div>
          )}

          {/* Scanned PDF warning */}
          {report.meta.isScannedOrEmpty && (
            <div className="flex items-start gap-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="font-semibold">
                  Almost no selectable text detected in this PDF
                </p>
                <p className="mt-0.5 text-xs opacity-90">
                  Your file appears to be an image-based export or heavy graphic
                  template. ATS parsers will discard image-only resumes—export
                  with selectable text from LaTeX, Google Docs, or Word.
                </p>
              </div>
            </div>
          )}

          {/* Main Score Summary Card */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <ScoreRing score={report.overallScore} grade={report.grade} />

              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      report.grade === "Strong"
                        ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                        : report.grade === "Needs Work"
                        ? "bg-[#ffae58]/15 text-amber-700 dark:text-[#ffae58]"
                        : "bg-destructive/15 text-destructive"
                    }`}
                  >
                    {report.grade}
                  </span>

                  {scoreDelta !== null && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        scoreDelta > 0
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : scoreDelta < 0
                          ? "bg-destructive/15 text-destructive"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {scoreDelta > 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : scoreDelta < 0 ? (
                        <TrendingDown className="h-3 w-3" />
                      ) : null}
                      {scoreDelta > 0 ? `+${scoreDelta}` : scoreDelta} pts vs
                      last check
                    </span>
                  )}

                  <span className="text-xs text-muted-foreground">
                    Target: {report.meta.targetRoleLabel} ·{" "}
                    {report.meta.experienceLabel} · {report.meta.pageCount}{" "}
                    {report.meta.pageCount === 1 ? "page" : "pages"} ·{" "}
                    {report.meta.wordCount} words
                  </span>
                </div>

                <h2 className="text-xl font-bold text-foreground sm:text-2xl">
                  {report.headline}
                </h2>
                <p className="text-sm text-muted-foreground">{report.summary}</p>
              </div>
            </div>

            {/* Category Breakdown Bars */}
            <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-5">
              {report.categories.map((cat) => {
                const ratio = cat.score / cat.maxScore;
                const barColor =
                  ratio >= 0.8
                    ? "bg-emerald-500"
                    : ratio >= 0.5
                    ? "bg-[#ffae58]"
                    : "bg-destructive";
                return (
                  <div key={cat.key} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground">
                        {cat.label}
                      </span>
                      <span className="font-bold text-muted-foreground">
                        {cat.score}/{cat.maxScore}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className={`h-full rounded-full ${barColor} transition-all duration-500`}
                        style={{ width: `${Math.round(ratio * 100)}%` }}
                      />
                    </div>
                    <p className="text-[11px] leading-snug text-muted-foreground">
                      {cat.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Real DB Social Proof Strip (PDF Page 3 Surface 2) */}
          <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-[#0b1224] px-5 py-4 text-white shadow-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ffae58]">
              <Users className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#ffae58]">
                YOU&apos;RE IN GOOD COMPANY
              </p>
              <p className="mt-0.5 text-sm font-bold text-white sm:text-base">
                {liveStats.bookings_7d === 0
                  ? `${liveStats.checks_48h} ${
                      liveStats.checks_48h === 1 ? "engineer" : "engineers"
                    } checked their resume in the last 48 hrs — 25+ Booked in 4 days`
                  : `${liveStats.checks_48h} ${
                      liveStats.checks_48h === 1 ? "engineer" : "engineers"
                    } checked their resume in the last 48 hrs · ${
                      liveStats.bookings_7d
                    } booked a live session this week`}
              </p>
            </div>
          </div>

          {/* Starts with what is working (Strengths) */}
          {report.strengths.length > 0 && (
            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
              <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>What&apos;s already working</span>
              </div>
              <ul className="grid gap-2 sm:grid-cols-2">
                {report.strengths.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-2 text-xs leading-relaxed text-foreground"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Top 3 Ranked Fixes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">
                Top {report.fixes.length} Ranked Fixes (do these in order)
              </h3>
              <span className="text-xs text-muted-foreground">
                Highest point impact first
              </span>
            </div>

            {report.fixes.length === 0 ? (
              <div className="rounded-2xl border border-emerald-500/30 bg-card p-5 text-sm text-foreground">
                Strong work! No high-severity resume gaps were detected for{" "}
                {report.meta.targetRoleLabel}. Review the detailed breakdown
                below to polish wording and JD keywords.
              </div>
            ) : (
              <div className="space-y-3">
                {report.fixes.map((fix, idx) => (
                  <div
                    key={fix.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                          fix.severity === "high"
                            ? "bg-destructive"
                            : fix.severity === "medium"
                            ? "bg-[#ffae58]"
                            : "bg-blue-500"
                        }`}
                      />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          {idx + 1} · {fix.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {fix.description}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 self-start rounded-full border border-[#ffae58]/30 bg-[#ffae58]/10 px-2.5 py-1 text-xs font-bold text-amber-700 dark:text-[#ffae58] sm:self-center">
                      +{fix.potentialGain} pts potential
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Live Session / Co-Worker Conversion Banner */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-6 text-white shadow-md dark:border-[#ffae58]/30 dark:bg-[#141526] sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#ffae58]">
                LIVE SESSION · WITH AN EXPERIENCED ENGINEER
              </p>
              <h3 className="text-lg font-bold">
                Resume fixed + 1 project built and deployed, live.
              </h3>
              <p className="text-xs text-slate-300">
                12 hrs · ₹3,480 fixed · start with ₹870 · you write the code,
                they guide
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBookingModalOpen(true)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ffae58] px-5 py-3 text-sm font-bold text-slate-950 transition-all hover:brightness-95"
            >
              <span>Book session</span>
              <span className="rounded-md bg-emerald-700 px-1.5 py-0.5 text-[11px] font-bold text-white">
                +15 pts
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Fix It Myself (Free Detailed Tabs) */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab("skills")}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeTab === "skills"
                      ? "bg-foreground text-background"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Code2 className="h-3.5 w-3.5" />
                    Skills &amp; JD Match ({report.roleMatch.coveragePercent}%)
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("wording")}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeTab === "wording"
                      ? "bg-foreground text-background"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Wrench className="h-3.5 w-3.5" />
                    Wording &amp; Typos ({report.wordingInsights.strongVerbPercent}
                    %)
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("ats")}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeTab === "ats"
                      ? "bg-foreground text-background"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5" />
                    ATS View &amp; Links
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("tips")}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    activeTab === "tips"
                      ? "bg-foreground text-background"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Fix it myself ({report.allTips.length} tips)
                </button>
              </div>

              <button
                type="button"
                onClick={handleShareChallenge}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
              >
                {copiedShare ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    Score copied
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5" />
                    Challenge a friend
                  </>
                )}
              </button>
            </div>

            {/* Tab 1: Role Skills & Optional JD Match */}
            {activeTab === "skills" && (
              <div className="mt-4 space-y-5 text-xs">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 font-semibold text-foreground">
                      Detected Role Core &amp; Bonus Skills
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        ...report.roleMatch.matchedCore,
                        ...report.roleMatch.matchedBonus,
                      ].length === 0 ? (
                        <span className="text-muted-foreground">
                          No role keywords detected yet.
                        </span>
                      ) : (
                        [
                          ...report.roleMatch.matchedCore,
                          ...report.roleMatch.matchedBonus,
                        ].map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-700 dark:text-emerald-400"
                          >
                            ✓ {skill}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 font-semibold text-foreground">
                      Missing Must-Haves for {report.meta.targetRoleLabel}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {report.roleMatch.missingCore.length === 0 ? (
                        <span className="text-emerald-600 dark:text-emerald-400">
                          All core skills covered!
                        </span>
                      ) : (
                        report.roleMatch.missingCore.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1 rounded-lg bg-destructive/10 px-2.5 py-1 font-medium text-destructive"
                          >
                            <XCircle className="h-3 w-3" />
                            {skill}
                          </span>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                {/* Unproven Skills Section */}
                {report.roleMatch.unprovenSkills.length > 0 && (
                  <div className="rounded-xl border border-[#ffae58]/30 bg-[#ffae58]/10 p-3.5">
                    <p className="font-semibold text-amber-800 dark:text-[#ffae58]">
                      Listed in Skills without project/experience proof (
                      {report.roleMatch.unprovenSkills.length})
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Recruiters discount buzzword lists unless each stack item
                      appears inside a project or work bullet:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {report.roleMatch.unprovenSkills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-[#ffae58]/40 bg-background px-2.5 py-1 font-medium text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* JD Keyword Comparison */}
                {report.jdMatch.provided && (
                  <div className="rounded-xl border border-border bg-background/70 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-foreground">
                        Target Job Description Keyword Alignment
                      </p>
                      <span className="rounded-full bg-[#ffae58]/15 px-2.5 py-0.5 font-bold text-amber-700 dark:text-[#ffae58]">
                        {report.jdMatch.matchPercent}% match
                      </span>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                          Matched JD keywords
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {report.jdMatch.matchedKeywords.length === 0 ? (
                            <span className="text-muted-foreground">None</span>
                          ) : (
                            report.jdMatch.matchedKeywords.map((kw) => (
                              <span
                                key={kw}
                                className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-400"
                              >
                                {kw}
                              </span>
                            ))
                          )}
                        </div>
                      </div>
                      <div>
                        <p className="mb-1.5 text-[11px] font-medium text-muted-foreground">
                          Missing from your resume
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {report.jdMatch.missingKeywords.length === 0 ? (
                            <span className="text-emerald-600 dark:text-emerald-400">
                              All detected JD keywords covered
                            </span>
                          ) : (
                            report.jdMatch.missingKeywords.map((kw) => (
                              <span
                                key={kw}
                                className="rounded-md bg-destructive/10 px-2 py-0.5 font-medium text-destructive"
                              >
                                {kw}
                              </span>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Tab 2: Wording, Weak Bullets & Typos */}
            {activeTab === "wording" && (
              <div className="mt-4 space-y-4 text-xs">
                <div className="grid gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-border bg-background/70 p-3">
                    <p className="text-muted-foreground">Bullets / lines</p>
                    <p className="mt-1 text-base font-bold text-foreground">
                      {report.wordingInsights.bulletCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-background/70 p-3">
                    <p className="text-muted-foreground">Strong action verbs</p>
                    <p className="mt-1 text-base font-bold text-foreground">
                      {report.wordingInsights.strongVerbPercent}% (
                      {report.wordingInsights.strongVerbCount})
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-background/70 p-3">
                    <p className="text-muted-foreground">Quantified metrics</p>
                    <p className="mt-1 text-base font-bold text-foreground">
                      {report.wordingInsights.metricCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-background/70 p-3">
                    <p className="text-muted-foreground">
                      Typos / 1st-person
                    </p>
                    <p className="mt-1 text-base font-bold text-foreground">
                      {report.wordingInsights.typosFound.length} typos ·{" "}
                      {report.wordingInsights.firstPersonCount} &ldquo;I/my&rdquo;
                    </p>
                  </div>
                </div>

                {/* Actual Weak Bullets from Resume */}
                {report.wordingInsights.weakBullets.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground">
                      Bullets flagged for stronger impact rewrite:
                    </p>
                    {report.wordingInsights.weakBullets.map((wb, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-border bg-background/60 p-3"
                      >
                        <p className="font-medium text-foreground">
                          &ldquo;{wb.original}&rdquo;
                        </p>
                        <p className="mt-1 text-[11px] text-amber-700 dark:text-[#ffae58]">
                          Fix: {wb.rewriteHint}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Typos */}
                {report.wordingInsights.typosFound.length > 0 && (
                  <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-3">
                    <p className="font-semibold text-destructive">
                      Spelling mistakes caught:
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {report.wordingInsights.typosFound.map((t) => (
                        <span
                          key={t.wrong}
                          className="rounded-lg bg-background px-2.5 py-1 border border-border"
                        >
                          <span className="line-through text-destructive">
                            {t.wrong}
                          </span>{" "}
                          →{" "}
                          <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                            {t.correct}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Weak Phrases */}
                {report.wordingInsights.weakPhrases.length > 0 && (
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground">
                      Repeated weak phrases:
                    </p>
                    {report.wordingInsights.weakPhrases.map((wp) => (
                      <div
                        key={wp.phrase}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-background/60 px-3 py-2"
                      >
                        <span>
                          <strong className="text-foreground">
                            &ldquo;{wp.phrase}&rdquo;
                          </strong>{" "}
                          ({wp.count}x)
                        </span>
                        <span className="text-muted-foreground">
                          {wp.suggestion}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: ATS View, Sections, Links & Raw Text Preview */}
            {activeTab === "ats" && (
              <div className="mt-4 space-y-4 text-xs">
                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Sections checklist */}
                  <div className="rounded-xl border border-border bg-background/60 p-4 space-y-2">
                    <p className="font-semibold text-foreground">
                      ATS Section Detection
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {report.atsAudit.sectionsDetected.map((sec) => (
                        <span
                          key={sec}
                          className="rounded-md bg-emerald-500/10 px-2 py-1 font-medium text-emerald-700 dark:text-emerald-400"
                        >
                          ✓ {sec}
                        </span>
                      ))}
                      {report.atsAudit.missingSections.map((sec) => (
                        <span
                          key={sec}
                          className="rounded-md bg-destructive/10 px-2 py-1 font-medium text-destructive"
                        >
                          Missing: {sec}
                        </span>
                      ))}
                    </div>
                    <p className="pt-1 text-[11px] text-muted-foreground">
                      Layout check:{" "}
                      <span className="font-semibold text-foreground">
                        {report.atsAudit.singleColumn
                          ? "Clean single-column flow"
                          : "Multi-column or nested table risk detected"}
                      </span>
                    </p>
                  </div>

                  {/* Extracted Links */}
                  <div className="rounded-xl border border-border bg-background/60 p-4 space-y-2">
                    <p className="font-semibold text-foreground">
                      Clickable &amp; Text Links Found
                    </p>
                    <div className="space-y-1.5 text-[11px]">
                      <div className="flex items-center gap-2">
                        <GitBranch className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        <span className="truncate text-foreground">
                          GitHub:{" "}
                          {report.detectedLinks.github[0] || "Not found"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        <span className="truncate text-foreground">
                          Live Demos: {report.detectedLinks.liveDemos.length}{" "}
                          found
                          {report.detectedLinks.liveDemos[0]
                            ? ` (${report.detectedLinks.liveDemos[0]})`
                            : ""}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Link2 className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                        <span className="truncate text-foreground">
                          LinkedIn / Portfolio:{" "}
                          {report.detectedLinks.linkedin[0] ||
                            report.detectedLinks.portfolio[0] ||
                            "Not found"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ATS Extracted Text Preview */}
                <div>
                  <p className="mb-1.5 font-semibold text-foreground">
                    What an ATS parser extracts from your file (preview)
                  </p>
                  <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-border bg-background p-3 font-mono text-[11px] leading-relaxed text-muted-foreground">
                    {report.atsAudit.textPreview || "No readable text extracted."}
                  </pre>
                </div>
              </div>
            )}

            {/* Tab 4: All Fix-It-Myself Tips */}
            {activeTab === "tips" && (
              <div className="mt-4 space-y-2.5 text-xs">
                {report.allTips.length === 0 ? (
                  <p className="text-muted-foreground">
                    No remaining warnings found. Ready to apply or verify your
                    profile!
                  </p>
                ) : (
                  report.allTips.map((tip) => (
                    <div
                      key={tip.id}
                      className="flex items-start justify-between gap-3 rounded-xl border border-border bg-background/60 p-3"
                    >
                      <div>
                        <p className="font-semibold text-foreground">
                          {tip.title}
                        </p>
                        <p className="mt-0.5 text-muted-foreground">
                          {tip.description}
                        </p>
                      </div>
                      <span className="shrink-0 font-bold text-amber-600 dark:text-[#ffae58]">
                        +{tip.potentialGain} pts
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {(report || confirmedBooking) && (
        <BookSessionModal
          isOpen={bookingModalOpen}
          onClose={() => {
            setBookingModalOpen(false);
            setConfirmedBooking(null);
          }}
          report={report}
          confirmedBooking={confirmedBooking}
          seniorsOnline={liveStats.seniors_online}
          isNewFeature={liveStats.isNew}
        />
      )}
      </div>
    </DashboardShell>
  );
}
