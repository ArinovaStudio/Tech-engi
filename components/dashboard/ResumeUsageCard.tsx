"use client";

import { useState } from "react";
import {
  FileCheck2,
  Users,
  Clock3,
  Activity,
  Trash2,
  Loader2,
  List,
  TrendingUp,
  X,
} from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "@/components/ThemeProvider";

export interface ResumeUsageRow {
  userId: string;
  name: string;
  email: string;
  image: string | null;
  usageCount: number;
  lastUsedAt: string | null;
  lastTargetRole: string | null;
}

export interface ResumeUsagePoint {
  date: string;
  label: string;
  checks: number;
  uniqueUsers: number;
}

interface ResumeUsageCardProps {
  totalChecks?: number;
  uniqueUsers?: number;
  users?: ResumeUsageRow[];
  timeline?: ResumeUsagePoint[];
  loading?: boolean;
  onDeleted?: () => void;
}

function formatTimeAgo(date: string | null) {
  if (!date) return "—";
  const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000 / 60);
  if (diff < 1) return "Just now";
  if (diff < 60) return `${diff}m ago`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
  return `${Math.floor(diff / 1440)}d ago`;
}

function getInitials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "EN"
  );
}

export default function ResumeUsageCard({
  totalChecks = 0,
  uniqueUsers = 0,
  users = [],
  timeline = [],
  loading = false,
  onDeleted,
}: ResumeUsageCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [viewMode, setViewMode] = useState<"list" | "graph">("list");
  const [confirmTarget, setConfirmTarget] = useState<
    | { type: "all" }
    | { type: "user"; userId: string; name: string }
    | null
  >(null);
  const [deleting, setDeleting] = useState(false);

  const handleConfirmDelete = async () => {
    if (!confirmTarget) return;
    try {
      setDeleting(true);
      const url =
        confirmTarget.type === "all"
          ? "/api/admin/resume-usage?all=true"
          : `/api/admin/resume-usage?userId=${encodeURIComponent(
              confirmTarget.userId
            )}`;
      const res = await fetch(url, { method: "DELETE" });
      if (res.ok) {
        setConfirmTarget(null);
        onDeleted?.();
      }
    } catch (err) {
      console.error("Failed to delete resume usage data:", err);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-card w-full rounded-[28px] border border-[#ECECEC] dark:border-slate-800 p-5 flex flex-col">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-[#E5E5E5] dark:border-slate-700 bg-[#FFF7EC] dark:bg-[#2c1e11] text-[#FFAE58] flex items-center justify-center shrink-0">
            <FileCheck2 size={18} />
          </div>
          <div>
            <h2 className="text-[1.15rem] font-semibold text-[#111] dark:text-slate-100">
              Resume Checker Usage
            </h2>
            <p className="text-[13px] text-[#8B8B8B] dark:text-slate-400">
              Privacy-safe analytics · tracks user count only (no resume data
              stored)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Metrics Pills */}
          <div className="flex items-center gap-1.5 rounded-xl border border-[#ECECEC] dark:border-slate-700 bg-[#FAFAFA] dark:bg-slate-800/60 px-3 py-1.5 text-xs font-semibold text-[#111] dark:text-slate-100">
            <Activity size={13} className="text-[#FFAE58]" />
            <span>{totalChecks}</span>
            <span className="font-normal text-[#8B8B8B] dark:text-slate-400">
              total checks
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl border border-[#ECECEC] dark:border-slate-700 bg-[#FAFAFA] dark:bg-slate-800/60 px-3 py-1.5 text-xs font-semibold text-[#111] dark:text-slate-100">
            <Users size={13} className="text-emerald-500" />
            <span>{uniqueUsers}</span>
            <span className="font-normal text-[#8B8B8B] dark:text-slate-400">
              engineers
            </span>
          </div>

          {/* List / Line Graph Toggle */}
          <div className="inline-flex rounded-xl border border-[#ECECEC] dark:border-slate-700 bg-[#FAFAFA] dark:bg-slate-800/60 p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                viewMode === "list"
                  ? "bg-white dark:bg-slate-900 text-[#111] dark:text-white shadow-xs"
                  : "text-[#6B7280] dark:text-slate-400 hover:text-[#111] dark:hover:text-slate-200"
              }`}
            >
              <List size={13} />
              List
            </button>
            <button
              type="button"
              onClick={() => setViewMode("graph")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                viewMode === "graph"
                  ? "bg-[#FFAE58] text-slate-950 shadow-xs"
                  : "text-[#6B7280] dark:text-slate-400 hover:text-[#111] dark:hover:text-slate-200"
              }`}
            >
              <TrendingUp size={13} />
              Line Graph
            </button>
          </div>

          {/* Clear All Usage Data */}
          {totalChecks > 0 && (
            <button
              type="button"
              onClick={() => setConfirmTarget({ type: "all" })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 dark:border-red-500/30 bg-red-50/70 dark:bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors"
            >
              <Trash2 size={13} />
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-2.5">
          {[...Array(3)].map((_, idx) => (
            <div
              key={idx}
              className="h-14 animate-pulse rounded-xl bg-[#F4F4F5] dark:bg-slate-800"
            />
          ))}
        </div>
      ) : viewMode === "graph" ? (
        <div className="pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
            <span className="font-medium text-[#6B7280] dark:text-slate-400">
              Daily resume checks &amp; unique engineers (last 14 days)
            </span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5 text-[#111] dark:text-slate-200 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FFAE58]" />
                Checks
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#111] dark:text-slate-200 font-medium">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Engineers
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={timeline}
                margin={{ top: 10, right: 16, left: -12, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDark ? "rgba(255,255,255,0.08)" : "#ECECEC"}
                />
                <XAxis
                  dataKey="label"
                  tick={{
                    fontSize: 11,
                    fill: isDark ? "#94a3b8" : "#6b7280",
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{
                    fontSize: 11,
                    fill: isDark ? "#94a3b8" : "#6b7280",
                  }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? "#1a1b2e" : "#ffffff",
                    borderColor: isDark ? "rgba(255,255,255,0.12)" : "#ECECEC",
                    borderRadius: "12px",
                    fontSize: "12px",
                    color: isDark ? "#f8fafc" : "#111827",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="checks"
                  name="Total Checks"
                  stroke="#FFAE58"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: "#FFAE58" }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="uniqueUsers"
                  name="Engineers"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#10b981" }}
                  activeDot={{ r: 4.5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : users.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#ECECEC] dark:border-slate-800 py-8 text-center text-[13px] text-[#8B8B8B] dark:text-slate-400">
          No engineers have run the Resume Checker yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#ECECEC] dark:border-slate-800 text-[11px] font-semibold uppercase tracking-wider text-[#8B8B8B] dark:text-slate-400">
                <th className="py-2.5 pr-3">Engineer</th>
                <th className="py-2.5 px-3">Email</th>
                <th className="py-2.5 px-3">Last Track</th>
                <th className="py-2.5 px-3 text-right">Times Used</th>
                <th className="py-2.5 px-3 text-right">Last Checked</th>
                <th className="py-2.5 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] dark:divide-slate-800/80 text-sm">
              {users.map((row) => (
                <tr
                  key={row.userId}
                  className="hover:bg-[#FAFAFA] dark:hover:bg-slate-800/40 transition-colors"
                >
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF2E2] dark:bg-[#2c1e11] text-xs font-bold text-[#D97706] dark:text-[#FFAE58]">
                        {getInitials(row.name)}
                      </div>
                      <span className="font-medium text-[#111] dark:text-slate-100 truncate max-w-[180px]">
                        {row.name}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-xs text-[#6B7280] dark:text-slate-400 truncate max-w-[220px]">
                    {row.email}
                  </td>
                  <td className="py-3 px-3">
                    {row.lastTargetRole ? (
                      <span className="inline-flex rounded-full bg-[#F4F4F5] dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-medium text-[#4B5563] dark:text-slate-300">
                        {row.lastTargetRole}
                      </span>
                    ) : (
                      <span className="text-xs text-[#8B8B8B]">—</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <span className="inline-flex items-center rounded-full bg-[#FFF2E2] dark:bg-[#2c1e11] px-2.5 py-0.5 text-xs font-bold text-[#D97706] dark:text-[#FFAE58] tabular-nums">
                      {row.usageCount} {row.usageCount === 1 ? "time" : "times"}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right text-xs text-[#6B7280] dark:text-slate-400 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      <Clock3 size={12} />
                      {formatTimeAgo(row.lastUsedAt)}
                    </span>
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <button
                      type="button"
                      title={`Delete ${row.name}'s usage records`}
                      aria-label={`Delete ${row.name}'s usage records`}
                      onClick={() =>
                        setConfirmTarget({
                          type: "user",
                          userId: row.userId,
                          name: row.name,
                        })
                      }
                      className="inline-flex items-center justify-center rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-slate-500 dark:hover:bg-red-500/15 dark:hover:text-red-400"
                    >
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Confirmation Modal */}
      {confirmTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => !deleting && setConfirmTarget(null)}
        >
          <div
            className={`w-full max-w-sm rounded-2xl border p-6 shadow-xl ${
              isDark
                ? "border-slate-800 bg-[#13141f] text-slate-100"
                : "border-gray-200 bg-white text-gray-900"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500/10">
                <Trash2 className="h-5 w-5 text-red-500" />
              </div>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmTarget(null)}
                className="rounded-lg p-1 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="mt-4 text-base font-semibold">
              {confirmTarget.type === "all"
                ? "Clear all usage analytics?"
                : `Delete usage data for ${confirmTarget.name}?`}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-500 dark:text-slate-400">
              {confirmTarget.type === "all"
                ? "This removes all recorded Resume Checker usage counts and graph history."
                : "This removes all recorded Resume Checker checks for this engineer."}
            </p>

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmTarget(null)}
                className="rounded-lg border border-gray-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium hover:bg-gray-50 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
