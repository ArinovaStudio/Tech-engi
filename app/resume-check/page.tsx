import Link from "next/link";
import { ArrowRight, FileCheck2, ShieldCheck, Clock } from "lucide-react";
import { isResumeCheckNew } from "@/lib/resumeLaunch";

export const metadata = {
  title: "Free Resume Check | TechEngi",
  description:
    "See what a recruiter sees in 7 seconds. Free ATS & proof-of-work audit for PDF and DOCX resumes.",
};

export default function PublicResumeCheckLandingPage() {
  const showNew = isResumeCheckNew();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 dark:bg-[#0a0b10] dark:text-slate-100">
      <div className="mx-auto max-w-3xl space-y-6">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#13141f] sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0b1224] text-[#ffae58]">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight">
                  Free resume check
                </h1>
                {showNew && (
                  <span className="rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    NEW
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                What a recruiter sees in 7 seconds
              </p>
            </div>
          </div>

          <Link
            href="/engineer/resume-checker"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#ffae58] px-5 py-2.5 text-sm font-bold text-slate-950 shadow-xs transition-all hover:brightness-95"
          >
            Try free
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-500" />
            Only you see the result · PDF &amp; DOCX supported
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-[#ffae58]" />
            File deleted immediately after scoring
          </span>
        </div>
      </div>
    </main>
  );
}
