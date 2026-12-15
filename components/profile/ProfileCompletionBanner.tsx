"use client";

import React, { useState } from "react";
import useSWR from "swr";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Camera,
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
  X,
} from "lucide-react";
import { fetcher } from "@/lib/fetcher";
import { useAuth } from "@/hooks/useAuth";
import type { ProfileCompletionStatus } from "@/lib/profileCompletion";

interface CompletionApiResponse extends ProfileCompletionStatus {
  success: boolean;
  userId?: string;
}

const ITEM_ICONS: Record<string, React.ReactNode> = {
  contact: <Phone size={14} />,
  bio: <Sparkles size={14} />,
  photo: <Camera size={14} />,
  qualification: <GraduationCap size={14} />,
  kyc: <ShieldCheck size={14} />,
  skills: <Code2 size={14} />,
  links: <Link2 size={14} />,
  expertise: <Code2 size={14} />,
  payout: <CreditCard size={14} />,
  verification: <UserCheck size={14} />,
};

function ProgressRing({ percent }: { percent: number }) {
  const size = 56;
  const stroke = 5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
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
      <span className="absolute text-xs font-extrabold text-[var(--text-primary)]">
        {percent}%
      </span>
    </div>
  );
}

export default function ProfileCompletionBanner() {
  const { user, role, isLoading: authLoading } = useAuth();
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const [hidden, setHidden] = useState(false);

  const isProfilePage =
    pathname === "/engineer/profile" || pathname === "/client/profile";

  const shouldFetch =
    !authLoading &&
    !isProfilePage &&
    Boolean(user?.id) &&
    (role === "ENGINEER" || role === "CLIENT");

  const { data } = useSWR<CompletionApiResponse>(
    shouldFetch ? "/api/profile/completion" : null,
    fetcher
  );

  if (hidden || isProfilePage || !data?.success || data.isComplete) return null;

  const isNonVerifiedEngineer = data.role === "ENGINEER" && !data.isVerified;
  const profilePath =
    data.role === "ENGINEER" ? "/engineer/profile" : "/client/profile";
  const nextPending = data.pendingItems[0];

  const statusMeta =
    data.verificationStatus === "REJECTED"
      ? {
          badge: "Verification Rejected",
          badgeClass:
            "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60",
          subtitle:
            data.rejectionReason ||
            "Your profile verification was rejected. Update the pending details to re-apply.",
        }
      : data.verificationStatus === "NOT_SUBMITTED"
      ? {
          badge: "Not Verified",
          badgeClass:
            "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
          subtitle:
            "Complete your profile and submit verification details to unlock project matching.",
        }
      : {
          badge: "Verification Pending",
          badgeClass:
            "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
          subtitle:
            data.pendingItems.length === 1 && nextPending?.key === "verification"
              ? "All details submitted! Your profile is currently under admin review."
              : "Complete the remaining items below while your verification is in review.",
        };

  return (
    <div className="mb-6 rounded-3xl border border-amber-200/80 dark:border-amber-500/25 bg-gradient-to-r from-[#fffaf2] via-white to-[#fff5e6] dark:from-[#191620] dark:via-card dark:to-[#1d1822] p-4 sm:p-5 shadow-sm text-[var(--text-primary)] relative overflow-hidden">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        {/* Left: Progress Ring + Info */}
        <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
          <ProgressRing percent={data.completedPercent} />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)]">
                Complete Your Profile
              </h3>

              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#ffae58]/15 text-[#c76a00] dark:text-[#ffae58] border border-[#ffae58]/30">
                {data.pendingPercent}% Pending
              </span>

              {isNonVerifiedEngineer && (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusMeta.badgeClass}`}
                >
                  <ShieldAlert size={12} />
                  {statusMeta.badge}
                </span>
              )}

              <span className="text-xs font-medium text-[var(--text-muted)]">
                {data.completedCount} of {data.totalCount} done
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
              {isNonVerifiedEngineer
                ? statusMeta.subtitle
                : "Add your remaining details to get the best experience on Tech Engi."}
            </p>

            {/* Quick action chips when collapsed */}
            {!expanded && data.pendingItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                {data.pendingItems.slice(0, 4).map((item) => (
                  <Link
                    key={item.key}
                    href={`${profilePath}?edit=${item.section}`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-white/90 dark:bg-[#1a1b2e] border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-all shadow-2xs"
                  >
                    <span className="text-[var(--primary)]">
                      {ITEM_ICONS[item.key] || <Sparkles size={13} />}
                    </span>
                    <span>{item.label}</span>
                  </Link>
                ))}
                {data.pendingItems.length > 4 && (
                  <button
                    type="button"
                    onClick={() => setExpanded(true)}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[var(--primary)] hover:bg-[#ffae58]/10 transition-colors"
                  >
                    +{data.pendingItems.length - 4} more
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0 pl-0 sm:pl-18 xl:pl-0">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-white dark:bg-[#1a1b2e] text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:bg-gray-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <span>
              {expanded
                ? "Hide checklist"
                : `View pending (${data.pendingItems.length})`}
            </span>
            {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>

          <Link
            href={
              nextPending
                ? `${profilePath}?edit=${nextPending.section}`
                : profilePath
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#ff9838] to-[#ffae58] text-white text-xs sm:text-sm font-semibold shadow-sm hover:opacity-95 active:scale-[0.99] transition-all"
          >
            <span>Complete Your Profile</span>
            <ArrowRight size={15} />
          </Link>

          <button
            type="button"
            onClick={() => setHidden(true)}
            aria-label="Dismiss banner for now"
            title="Hide for now"
            className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Expanded Checklist */}
      {expanded && (
        <div className="mt-4 pt-4 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {data.pendingItems.map((item) => (
            <Link
              key={item.key}
              href={`${profilePath}?edit=${item.section}`}
              className="group flex items-start gap-3 p-3.5 rounded-2xl border border-[var(--border)] bg-white/95 dark:bg-[#1a1b2e]/90 hover:border-[var(--primary)] hover:shadow-sm transition-all"
            >
              <div className="w-8 h-8 rounded-xl bg-[#fff4e6] dark:bg-[var(--primary)]/15 text-[var(--primary)] flex items-center justify-center shrink-0 mt-0.5">
                {ITEM_ICONS[item.key] || <Sparkles size={14} />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors truncate">
                    {item.label}
                  </p>
                  <ArrowRight
                    size={13}
                    className="text-[var(--text-muted)] group-hover:text-[var(--primary)] group-hover:translate-x-0.5 transition-all shrink-0"
                  />
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
