"use client";

import DashboardShell from "@/components/layout/DashboardShell";
import { Lead } from "@/lib/types/lead";
import {
  Briefcase,
  Clock,
  Loader2,
  MessageSquare,
  Phone,
  Search,
  Trash2,
  User,
  CalendarClock,
  Megaphone,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

export default function LeadsPage() {
  const router = useRouter();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [timelineFilter, setTimelineFilter] = useState<string>("all");
  const [tagFilter, setTagFilter] = useState<string>("all");

  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/leads");
        const data = await res.json();

        if (data.success) {
          setLeads(data.leads ?? []);
        } else {
          setError(data.message ?? "Failed to load leads");
        }
      } catch {
        setError("Something went wrong while fetching leads");
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  const timelines = useMemo(() => {
    const unique = new Set(
      leads
        .map((l) => l.timeline)
        .filter((timeline): timeline is string => Boolean(timeline))
    );
    return ["all", ...Array.from(unique)];
  }, [leads]);

  const availableTags = useMemo(() => {
    const unique = new Set<string>(["From resume", "Paid"]);
    leads.forEach((l) => {
      l.tags?.forEach((t) => {
        if (t) unique.add(t);
      });
    });
    return ["all", ...Array.from(unique)];
  }, [leads]);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const q = search.toLowerCase();

      const matchesSearch =
        lead.name?.toLowerCase().includes(q) ||
        lead.email?.toLowerCase().includes(q) ||
        lead.domain?.toLowerCase().includes(q) ||
        lead.number?.toLowerCase().includes(q) ||
        lead.hear?.toLowerCase().includes(q) ||
        lead.timeline?.toLowerCase().includes(q) ||
        lead.tags?.some((t) => t.toLowerCase().includes(q));

      const matchesTimeline =
        timelineFilter === "all" || lead.timeline === timelineFilter;

      const matchesTag =
        tagFilter === "all" || Boolean(lead.tags?.includes(tagFilter));

      return matchesSearch && matchesTimeline && matchesTag;
    });
  }, [leads, search, timelineFilter, tagFilter]);

  const handleConfirmDelete = async () => {
    if (!leadToDelete) return;
    try {
      setDeleting(true);
      setDeleteError(null);
      const res = await fetch(`/api/leads?id=${encodeURIComponent(leadToDelete.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLeads((prev) => prev.filter((item) => item.id !== leadToDelete.id));
        setLeadToDelete(null);
      } else {
        setDeleteError(data.message ?? "Failed to delete lead");
      }
    } catch {
      setDeleteError("Something went wrong while deleting this lead");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <DashboardShell>
      <div className="flex flex-col gap-6">
        {/* Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-slate-100">
              Leads
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-slate-400">
              {loading
                ? "Loading leads..."
                : `${filteredLeads.length} lead${
                    filteredLeads.length === 1 ? "" : "s"
                  } found`}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 dark:text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, email, tag, number..."
                className="w-full rounded-lg border border-gray-200 bg-white py-2 pl-9 pr-4 text-sm text-gray-700 placeholder:text-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 sm:w-72 dark:border-slate-800 dark:bg-card dark:text-slate-300"
              />
            </div>

            {/* Tag filter */}
            <select
              value={tagFilter}
              onChange={(e) => setTagFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 dark:border-slate-800 dark:bg-card dark:text-slate-300"
            >
              {availableTags.map((tag) => (
                <option
                  key={tag}
                  value={tag}
                  className="bg-white text-slate-900 dark:bg-[#1a1b2e] dark:text-slate-100"
                >
                  {tag === "all" ? "All Tags" : tag}
                </option>
              ))}
            </select>

            {/* Timeline filter */}
            <select
              value={timelineFilter}
              onChange={(e) => setTimelineFilter(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100 dark:border-slate-800 dark:bg-card dark:text-slate-300"
            >
              {timelines.map((timeline) => (
                <option
                  key={timeline}
                  value={timeline}
                  className="bg-white text-slate-900 dark:bg-[#1a1b2e] dark:text-slate-100"
                >
                  {timeline === "all" ? "All Timelines" : timeline}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex flex-1 items-center justify-center py-24">
            <div className="flex flex-col items-center gap-3 text-gray-400 dark:text-slate-500">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="text-sm">Fetching leads...</span>
            </div>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 py-16 text-center dark:border-red-500/30 dark:bg-red-950/20">
            <p className="text-sm font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredLeads.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-gray-100 bg-gray-50 py-24 text-center dark:border-slate-800 dark:bg-background">
            <User className="h-8 w-8 text-gray-300 dark:text-slate-600" />
            <p className="text-sm font-medium text-gray-500 dark:text-slate-400">
              No leads found
            </p>
            <p className="text-xs text-gray-400 dark:text-slate-500">
              Try adjusting your search or filters
            </p>
          </div>
        )}

        {/* Cards grid */}
        {!loading && !error && filteredLeads.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredLeads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onOpen={() => router.push(`/admin/leads/${lead.id}`)}
                onDelete={() => {
                  setDeleteError(null);
                  setLeadToDelete(lead);
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      {leadToDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          onClick={() => !deleting && setLeadToDelete(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-border bg-white p-6 shadow-xl dark:bg-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50 dark:bg-red-500/15">
                <Trash2 className="h-5 w-5 text-red-500" />
              </div>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setLeadToDelete(null)}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-slate-100">
              Delete this lead?
            </h3>
            <p className="mt-1.5 text-sm text-gray-500 dark:text-slate-400">
              This will permanently remove{" "}
              <span className="font-medium text-gray-800 dark:text-slate-200">
                {leadToDelete.name}
              </span>
              &apos;s inquiry from your Leads list.
            </p>

            {deleteError && (
              <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 dark:bg-red-950/30 dark:text-red-400">
                {deleteError}
              </p>
            )}

            <div className="mt-5 flex justify-end gap-2.5">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setLeadToDelete(null)}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleConfirmDelete}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
                Delete Lead
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

function LeadTagBadge({ tag }: { tag: string }) {
  const lower = tag.toLowerCase();
  const style =
    lower === "paid"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400"
      : lower === "from resume"
      ? "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-[#ffae58]"
      : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${style}`}
    >
      {tag}
    </span>
  );
}

function LeadCard({
  lead,
  onOpen,
  onDelete,
}: {
  lead: Lead;
  onOpen: () => void;
  onDelete: () => void;
}) {
  const initials = lead.name
    ?.split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const createdLabel = lead.createdAt
    ? new Date(lead.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group relative flex cursor-pointer flex-col gap-3.5 rounded-xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-md dark:border-slate-800 dark:bg-card"
    >
      {/* Top row + Delete trigger */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-orange-600 dark:bg-[#2c1e11] dark:text-[#ffae58]">
            {initials || "?"}
          </div>
          <div className="min-w-0">
            <p className="truncate font-medium text-gray-900 dark:text-slate-100">
              {lead.name}
            </p>
            <p className="truncate text-xs text-gray-500 dark:text-slate-400">
              {lead.email}
            </p>
          </div>
        </div>

        <button
          type="button"
          title="Delete lead"
          aria-label={`Delete ${lead.name}`}
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="shrink-0 rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 dark:text-slate-500 dark:hover:bg-red-500/15 dark:hover:text-red-400"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Tags + Timeline */}
      {((lead.tags && lead.tags.length > 0) || lead.timeline) && (
        <div className="flex flex-wrap items-center gap-1.5">
          {lead.tags?.map((tag) => (
            <LeadTagBadge key={tag} tag={tag} />
          ))}
          {lead.timeline ? <TimelineBadge timeline={lead.timeline} /> : null}
        </div>
      )}

      {/* Domain */}
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400">
        <Briefcase className="h-4 w-4 shrink-0 text-gray-400 dark:text-slate-500" />
        <span className="truncate">{lead.domain}</span>
      </div>

      {/* Phone */}
      {lead.number && (
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-slate-400">
          <Phone className="h-4 w-4 shrink-0 text-gray-400 dark:text-slate-500" />
          <span className="truncate">{lead.number}</span>
        </div>
      )}

      {/* Challenge preview */}
      {lead.challenge && (
        <div className="flex items-start gap-2 text-xs text-gray-500 dark:text-slate-400">
          <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-400 dark:text-slate-500" />
          <span className="line-clamp-3">{lead.challenge}</span>
        </div>
      )}

      {/* Footer info */}
      <div className="mt-auto flex flex-col gap-1.5 border-t border-gray-100 pt-3 text-xs text-gray-500 dark:border-slate-800 dark:text-slate-400">
        {lead.timeline && (
          <div className="flex items-center gap-1.5">
            <CalendarClock className="h-3.5 w-3.5 text-gray-400 dark:text-slate-500" />
            <span className="truncate">Slot / Timeline: {lead.timeline}</span>
          </div>
        )}

        {lead.hear && (
          <div className="flex items-center gap-1.5">
            <Megaphone className="h-3.5 w-3.5 text-gray-400 dark:text-slate-500" />
            <span className="truncate">Source: {lead.hear}</span>
          </div>
        )}

        {createdLabel && (
          <div className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-gray-400 dark:text-slate-500" />
            <span>{createdLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function TimelineBadge({ timeline }: { timeline: string }) {
  const value = timeline.toLowerCase();

  const colorMap: Record<string, string> = {
    immediate: "bg-red-50 text-red-600 border-red-100 dark:bg-red-500/15 dark:text-red-400 dark:border-red-500/30",
    "within 7 days": "bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-500/15 dark:text-orange-400 dark:border-orange-500/30",
    "within 30 days": "bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-500/15 dark:text-blue-400 dark:border-blue-500/30",
    "1-3 months": "bg-purple-50 text-purple-600 border-purple-100 dark:bg-purple-500/15 dark:text-purple-400 dark:border-purple-500/30",
    "3+ months": "bg-green-50 text-green-600 border-green-100 dark:bg-green-500/15 dark:text-green-400 dark:border-green-500/30",
  };

  const style =
    colorMap[value] ?? "bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700";

  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium capitalize ${style}`}
    >
      {timeline}
    </span>
  );
}
