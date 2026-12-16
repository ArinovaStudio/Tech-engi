"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  ExternalLink,
  FileCheck2,
  FileText,
  Gauge,
  GitBranch,
  Lightbulb,
  Link2,
  Loader2,
  Lock,
  Share2,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Wrench,
  X,
} from "lucide-react";
import DashboardShell from "@/components/layout/DashboardShell";
import {
  EXPERIENCE_LEVELS,
  TARGET_ROLES,
  type ExperienceTier,
  type ResumeAnalysisReport,
  type TargetRole,
} from "@/lib/resumeAnalyzer";

const RUBRIC_ITEMS = [
  {
    title: "Proof of Work",
    weight: 30,
    icon: <Code2 size={17} />,
    desc: "Live deployed projects, clickable GitHub repos, internships & shipped builds.",
  },
  {
    title: "Role Match",
    weight: 25,
    icon: <Award size={17} />,
    desc: "Core & ecosystem skills matched against your selected engineering role.",
  },
  {
    title: "ATS Readability",
    weight: 20,
    icon: <FileCheck2 size={17} />,
    desc: "Single-column structure, standard headings, clean selectable text (no Canva clutter).",
  },
  {
    title: "Impact Wording",
    weight: 15,
    icon: <Gauge size={17} />,
    desc: 'Outcome-driven verbs ("Built X that did Y") & quantified metrics vs passive phrasing.',
  },
  {
    title: "Basics",
    weight: 10,
    icon: <ClipboardCheck size={17} />,
    desc: "Email, phone, LinkedIn/portfolio links, crisp 1–2 page length & hygiene.",
  },
];

function ScoreRing({ score }: { score: number }) {
  const size = 112;
  const stroke = 9;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const ringColor =
    score >= 80 ? "#10b981" : score >= 55 ? "#ffae58" : "#ef4444";

  return (
    <div className="relative w-[112px] h-[112px] shrink-0 flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-gray-200 dark:text-slate-800"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={ringColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="text-3xl font-extrabold text-[var(--text-primary)]">
          {score}
        </span>
        <span className="text-[11px] font-semibold text-[var(--text-muted)] mt-1">
          / 100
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
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<ResumeAnalysisReport | null>(null);
  const [activeTab, setActiveTab] = useState<"skills" | "wording" | "tips">(
    "skills"
  );

  const validateAndSetFile = (candidate: File | null) => {
    if (!candidate) return;
    const lower = candidate.name.toLowerCase();
    if (!lower.endsWith(".pdf") && !lower.endsWith(".docx")) {
      toast.error("Please upload a PDF or DOCX file.");
      return;
    }
    if (candidate.size > 5 * 1024 * 1024) {
      toast.error("Resume file size must not exceed 5 MB.");
      return;
    }
    setFile(candidate);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const dropped = e.dataTransfer.files?.[0] || null;
    validateAndSetFile(dropped);
  };

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please upload your PDF or DOCX resume first.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("resume", file);
      formData.append("targetRole", targetRole);
      formData.append("experienceLevel", experienceLevel);

      const res = await fetch("/api/engineer/resume-check", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        toast.error(data.message || "Could not analyze resume.");
        return;
      }

      setReport(data.report);
      setActiveTab("skills");
      toast.success("Resume scored! Review your top fixes below.");
    } catch {
      toast.error("Failed to check resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopySummary = async () => {
    if (!report) return;
    const topFixText = report.fixes
      .map((f, i) => `${i + 1}. ${f.title} (+${f.potentialGain} pts)`)
      .join("\n");
    const text = `Tech Engi Resume Score: ${report.overallScore}/100 (${report.meta.targetRoleLabel} · ${report.meta.experienceLabel})\nDiagnosis: ${report.headline}\nTop fixes:\n${topFixText}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Score summary copied to clipboard!");
    } catch {
      toast.error("Could not copy to clipboard.");
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const getBarColor = (status: "strong" | "fair" | "weak") => {
    if (status === "strong") return "bg-emerald-500";
    if (status === "fair") return "bg-[#ffae58]";
    return "bg-rose-500";
  };

  return (
    <DashboardShell>
      <div className="space-y-6 pb-12">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">
                Resume Checker
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#fff4e6] text-[#c76a00] dark:bg-[var(--primary)]/15 dark:text-[var(--primary)] border border-[#ffae58]/30">
                <Sparkles size={12} /> Free ATS &amp; Proof Check
              </span>
            </div>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Upload your PDF or DOCX resume to get a 100-point engineering quality score and ranked fixes.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border)] bg-white dark:bg-card text-xs font-medium text-[var(--text-muted)] shrink-0">
            <Lock size={14} className="text-emerald-500 shrink-0" />
            <span>Private · File deleted immediately after scoring</span>
          </div>
        </div>

        {/* UPLOAD & RUBRIC VIEW */}
        {!report && (
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-6 items-start">
            {/* Left: Upload Form Card */}
            <form
              onSubmit={handleAnalyze}
              className="rounded-3xl border border-[var(--border)] bg-white dark:bg-card p-6 sm:p-7 shadow-sm space-y-6"
            >
              <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Upload &amp; Configure Check
                </h2>
                <p className="text-sm text-[var(--text-muted)] mt-0.5">
                  See what recruiters and ATS scanners catch in the first 7 seconds.
                </p>
              </div>

              {/* Dropzone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                className={`rounded-2xl border-2 border-dashed p-7 sm:p-9 text-center cursor-pointer transition-all ${
                  dragActive
                    ? "border-[var(--primary)] bg-[#fff4e6]/50 dark:bg-[var(--primary)]/10"
                    : file
                    ? "border-emerald-400/70 bg-emerald-50/40 dark:bg-emerald-950/20"
                    : "border-[var(--border)] bg-gray-50/60 dark:bg-[#1a1b2e]/60 hover:border-[var(--primary)]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="hidden"
                  onChange={(e) =>
                    validateAndSetFile(e.target.files?.[0] || null)
                  }
                />

                {file ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                      <FileText size={24} />
                    </div>
                    <div className="min-w-0 max-w-full">
                      <p className="text-sm font-bold text-[var(--text-primary)] truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">
                        {file.name.toLowerCase().endsWith(".docx")
                          ? "DOCX Document"
                          : "PDF Document"}{" "}
                        · {formatBytes(file.size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFile(null);
                        if (fileInputRef.current)
                          fileInputRef.current.value = "";
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border)] bg-white dark:bg-card text-xs font-semibold text-[var(--text-secondary)] hover:text-rose-500 transition-colors"
                    >
                      <X size={13} /> Change file
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2.5">
                    <div className="w-12 h-12 rounded-2xl bg-[#fff4e6] dark:bg-[var(--primary)]/15 text-[var(--primary)] flex items-center justify-center">
                      <UploadCloud size={24} />
                    </div>
                    <p className="text-sm font-bold text-[var(--text-primary)]">
                      Drop your PDF or DOCX resume here
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      Or click to browse from your device · Max 5 MB
                    </p>
                  </div>
                )}
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="target-role"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5"
                  >
                    Target Role
                  </label>
                  <select
                    id="target-role"
                    value={targetRole}
                    onChange={(e) =>
                      setTargetRole(e.target.value as TargetRole)
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-gray-50/70 dark:bg-[#1a1b2e] px-3.5 py-3 text-sm font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--primary)] cursor-pointer"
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
                    htmlFor="exp-level"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5"
                  >
                    Experience Level
                  </label>
                  <select
                    id="exp-level"
                    value={experienceLevel}
                    onChange={(e) =>
                      setExperienceLevel(e.target.value as ExperienceTier)
                    }
                    className="w-full rounded-xl border border-[var(--border)] bg-gray-50/70 dark:bg-[#1a1b2e] px-3.5 py-3 text-sm font-semibold text-[var(--text-primary)] outline-none focus:border-[var(--primary)] cursor-pointer"
                  >
                    {EXPERIENCE_LEVELS.map((exp) => (
                      <option
                        key={exp.value}
                        value={exp.value}
                        className="bg-white text-slate-900 dark:bg-[#1a1b2e] dark:text-slate-100"
                      >
                        {exp.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#ff9838] to-[#ffae58] text-white font-bold text-sm shadow-sm hover:opacity-95 active:scale-[0.99] transition-all disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Analyzing ATS readability, proof &amp; role match...</span>
                  </>
                ) : (
                  <>
                    <span>Check My Resume</span>
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

              {/* Quick workflow pills */}
              <div className="pt-2 border-t border-[var(--border)] grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-[var(--text-muted)]">
                {[
                  "1. Upload PDF / DOCX",
                  "2. Score out of 100",
                  "3. Top 3 ranked fixes",
                  "4. Re-score anytime",
                ].map((step) => (
                  <div
                    key={step}
                    className="px-2.5 py-2 rounded-lg bg-gray-50 dark:bg-background border border-[var(--border)] font-medium text-center"
                  >
                    {step}
                  </div>
                ))}
              </div>
            </form>

            {/* Right: Rubric Breakdown */}
            <div className="rounded-3xl border border-[var(--border)] bg-white dark:bg-card p-6 sm:p-7 shadow-sm space-y-5">
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  What It Scores (100 Points)
                </h3>
                <p className="text-sm text-[var(--text-muted)] mt-0.5">
                  Weighted against what engineering hiring teams look for first.
                </p>
              </div>

              <div className="space-y-3">
                {RUBRIC_ITEMS.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3.5 rounded-2xl border border-[var(--border)] bg-gray-50/70 dark:bg-background"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#fff4e6] dark:bg-[var(--primary)]/15 text-[var(--primary)] flex items-center justify-center shrink-0">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-[var(--text-primary)]">
                          {item.title}
                        </p>
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white dark:bg-card border border-[var(--border)] text-[var(--primary)]">
                          {item.weight} pts
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RESULTS REPORT VIEW */}
        {report && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-6"
          >
            {/* Top Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setReport(null);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border)] bg-white dark:bg-card text-sm font-semibold text-[var(--text-primary)] hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} />
                <span>Re-score / Upload Another</span>
              </button>

              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border)] bg-white dark:bg-card text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--primary)] transition-colors cursor-pointer"
              >
                <Share2 size={15} className="text-[var(--primary)]" />
                <span>Copy Score Summary</span>
              </button>
            </div>

            {/* Hero Score + Diagnosis Card */}
            <div className="rounded-3xl border border-[var(--border)] bg-white dark:bg-card p-6 sm:p-7 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <ScoreRing score={report.overallScore} />

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        report.grade === "Strong"
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                          : report.grade === "Needs Work"
                          ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                          : "bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"
                      }`}
                    >
                      {report.grade}
                    </span>
                    <span className="text-xs font-mono text-[var(--text-muted)]">
                      Target: {report.meta.targetRoleLabel} ·{" "}
                      {report.meta.experienceLabel} · {report.meta.pageCount}{" "}
                      page{report.meta.pageCount === 1 ? "" : "s"} ·{" "}
                      {report.meta.wordCount} words ·{" "}
                      {report.meta.fileType.toUpperCase()}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-2 tracking-tight">
                    {report.headline}
                  </h2>
                  <p className="text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed max-w-3xl">
                    {report.summary}
                  </p>

                  {/* Strengths */}
                  {report.strengths.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {report.strengths.map((str) => (
                        <span
                          key={str}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60"
                        >
                          <CheckCircle2 size={13} />
                          <span>{str}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 5 Category Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {report.categories.map((cat) => {
                const pct = Math.round((cat.score / cat.maxScore) * 100);
                return (
                  <div
                    key={cat.key}
                    className="rounded-2xl border border-[var(--border)] bg-white dark:bg-card p-5 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                          {cat.label}
                        </p>
                        <span className="text-sm font-extrabold text-[var(--text-primary)]">
                          {cat.score}/{cat.maxScore}
                        </span>
                      </div>

                      <div className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden mt-3">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${getBarColor(
                            cat.status
                          )}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <p className="text-xs text-[var(--text-muted)] mt-3 leading-snug">
                      {cat.note}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Top 3 Ranked Fixes */}
            <div className="rounded-3xl border border-[var(--border)] bg-white dark:bg-card p-6 sm:p-7 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
                    <Wrench size={18} className="text-[var(--primary)]" />
                    <span>Top {report.fixes.length || 0} Ranked Fixes</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                    Ordered by highest estimated score gain so you know what to fix first.
                  </p>
                </div>
              </div>

              {report.fixes.length === 0 ? (
                <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/60 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  No major gaps detected! Your resume is ready for technical review.
                </div>
              ) : (
                <div className="space-y-3">
                  {report.fixes.map((fix, idx) => (
                    <div
                      key={fix.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border border-[var(--border)] bg-gray-50/60 dark:bg-background"
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                            fix.severity === "high"
                              ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                              : "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                          }`}
                        >
                          {idx + 1}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-sm font-bold text-[var(--text-primary)]">
                              {fix.title}
                            </p>
                            <span className="text-[11px] font-medium text-[var(--text-muted)]">
                              · {fix.category}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                            {fix.description}
                          </p>
                        </div>
                      </div>

                      <span className="self-start sm:self-center shrink-0 px-3 py-1 rounded-full text-xs font-bold bg-[#fff4e6] text-[#c76a00] dark:bg-[var(--primary)]/15 dark:text-[var(--primary)] border border-[#ffae58]/30">
                        +{fix.potentialGain} pts potential
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Detailed "Fix It Myself" Insights */}
            <div className="rounded-3xl border border-[var(--border)] bg-white dark:bg-card p-6 sm:p-7 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-4 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)]">
                    Fix It Myself (Free Detailed Breakdown)
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                    Inspect matched vs missing keywords, wording phrasing, and detected links.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 bg-gray-100 dark:bg-background p-1 rounded-xl border border-[var(--border)]">
                  {[
                    { id: "skills" as const, label: "Role Skills" },
                    { id: "wording" as const, label: "Wording & Links" },
                    {
                      id: "tips" as const,
                      label: `More Tips (${report.allTips.length})`,
                    },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        activeTab === tab.id
                          ? "bg-[var(--primary)] text-white shadow-xs"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {activeTab === "skills" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">
                      Matched {report.meta.targetRoleLabel} Skills (
                      {report.roleMatch.matchedCore.length +
                        report.roleMatch.matchedBonus.length}
                      )
                    </p>
                    {report.roleMatch.matchedCore.length +
                      report.roleMatch.matchedBonus.length ===
                    0 ? (
                      <p className="text-sm text-[var(--text-muted)]">
                        No target role keywords detected yet.
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {report.roleMatch.matchedCore.map((sk) => (
                          <span
                            key={sk}
                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60"
                          >
                            ✓ {sk}
                          </span>
                        ))}
                        {report.roleMatch.matchedBonus.map((sk) => (
                          <span
                            key={sk}
                            className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-[var(--text-secondary)] border border-[var(--border)] dark:bg-slate-800"
                          >
                            + {sk}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3">
                      Missing Core Skills ({report.roleMatch.missingCore.length})
                    </p>
                    {report.roleMatch.missingCore.length === 0 ? (
                      <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                        All core {report.meta.targetRoleLabel} skills covered!
                      </p>
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {report.roleMatch.missingCore.map((sk) => (
                          <span
                            key={sk}
                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60"
                          >
                            {sk}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "wording" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-4">
                      <div className="flex-1 p-3.5 rounded-xl bg-gray-50 dark:bg-background border border-[var(--border)]">
                        <p className="text-xs text-[var(--text-muted)]">
                          Strong Action Verbs
                        </p>
                        <p className="text-xl font-bold text-[var(--text-primary)] mt-0.5">
                          {report.wordingInsights.strongVerbCount}
                        </p>
                      </div>
                      <div className="flex-1 p-3.5 rounded-xl bg-gray-50 dark:bg-background border border-[var(--border)]">
                        <p className="text-xs text-[var(--text-muted)]">
                          Quantified Metrics
                        </p>
                        <p className="text-xl font-bold text-[var(--text-primary)] mt-0.5">
                          {report.wordingInsights.metricCount}
                        </p>
                      </div>
                    </div>

                    {report.wordingInsights.weakPhrases.length > 0 ? (
                      <div className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-rose-500">
                          Weak Phrases Found
                        </p>
                        {report.wordingInsights.weakPhrases.map((wp) => (
                          <div
                            key={wp.phrase}
                            className="p-3 rounded-xl border border-[var(--border)] bg-gray-50/70 dark:bg-background text-xs"
                          >
                            <span className="font-bold text-[var(--text-primary)]">
                              &ldquo;{wp.phrase}&rdquo; ×{wp.count}
                            </span>
                            <p className="text-[var(--text-muted)] mt-0.5">
                              {wp.suggestion}
                            </p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                        No weak passive phrases (&ldquo;worked on&rdquo;, &ldquo;responsible for&rdquo;) detected!
                      </p>
                    )}
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Detected Proof &amp; Contact Links
                    </p>
                    <div className="space-y-2 text-xs">
                      <div className="p-3 rounded-xl border border-[var(--border)] bg-gray-50/70 dark:bg-background flex items-start gap-2.5">
                        <GitBranch
                          size={15}
                          className="text-[var(--primary)] shrink-0 mt-0.5"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-[var(--text-primary)]">
                            GitHub ({report.detectedLinks.github.length})
                          </p>
                          <p className="text-[var(--text-muted)] truncate">
                            {report.detectedLinks.github[0] ||
                              "None detected — add your GitHub profile & repo links"}
                          </p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl border border-[var(--border)] bg-gray-50/70 dark:bg-background flex items-start gap-2.5">
                        <ExternalLink
                          size={15}
                          className="text-[var(--primary)] shrink-0 mt-0.5"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-[var(--text-primary)]">
                            Live Deployed Demos (
                            {report.detectedLinks.liveDemos.length})
                          </p>
                          <p className="text-[var(--text-muted)] truncate">
                            {report.detectedLinks.liveDemos[0] ||
                              "None detected — deploy 1–2 projects on Vercel/Render/Store"}
                          </p>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl border border-[var(--border)] bg-gray-50/70 dark:bg-background flex items-start gap-2.5">
                        <Link2
                          size={15}
                          className="text-[var(--primary)] shrink-0 mt-0.5"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-[var(--text-primary)]">
                            LinkedIn / Portfolio (
                            {report.detectedLinks.linkedin.length +
                              report.detectedLinks.portfolio.length}
                            )
                          </p>
                          <p className="text-[var(--text-muted)] truncate">
                            {report.detectedLinks.linkedin[0] ||
                              report.detectedLinks.portfolio[0] ||
                              "None detected — add your LinkedIn URL"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "tips" && (
                <div className="space-y-3">
                  {report.allTips.length === 0 ? (
                    <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                      <Lightbulb size={16} className="text-[var(--primary)]" />
                      <span>
                        All high-impact recommendations are already shown in your Top 3 Fixes above.
                      </span>
                    </div>
                  ) : (
                    report.allTips.map((tip) => (
                      <div
                        key={tip.id}
                        className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-gray-50/60 dark:bg-background"
                      >
                        <div>
                          <p className="text-sm font-bold text-[var(--text-primary)]">
                            {tip.title}{" "}
                            <span className="text-xs font-normal text-[var(--text-muted)]">
                              · {tip.category}
                            </span>
                          </p>
                          <p className="text-xs text-[var(--text-muted)] mt-0.5">
                            {tip.description}
                          </p>
                        </div>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white dark:bg-card border border-[var(--border)] text-[var(--primary)] shrink-0">
                          +{tip.potentialGain} pts
                        </span>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Live Session CTA Banner (Honest framing: readable resume + live project, no job promises) */}
            <div className="rounded-3xl bg-[#0a0f2c] text-white p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 border border-[#1e2558]">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ffae58]">
                  <ShieldCheck size={14} /> Live 1-on-1 Session · With an Experienced Engineer
                </span>
                <h3 className="text-xl font-bold">
                  Get a resume recruiters can read + 1 live project deployed.
                </h3>
                <p className="text-sm text-[#c9cee6]">
                  12 hrs · ₹3,480 fixed · start with ₹870 · you write the code, an experienced engineer guides your build and resume fixes.
                </p>
              </div>

              <Link
                href="/co-worker"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#ffae58] text-[#0a0f2c] font-bold text-sm hover:brightness-95 transition-all shrink-0"
              >
                <span>Book Live Session</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </DashboardShell>
  );
}
