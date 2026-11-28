"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import useSWR from "swr";
import toast from "react-hot-toast";
import {
  CheckCircle2,
  Circle,
  Clock,
  Eye,
  Flag,
  Loader2,
  Milestone as MilestoneIcon,
  PauseCircle,
  RotateCcw,
  ThumbsUp,
  Wifi,
  WifiOff,
} from "lucide-react";
import { getSocket } from "@/lib/socket";

type TaskStatus = "ON_HOLD" | "NOT_STARTED" | "IN_PROGRESS" | "IN_REVIEW" | "COMPLETED";
type ColumnId = "TODO" | "IN_PROGRESS" | "IN_REVIEW" | "DONE";

interface BoardTask {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: "LOW" | "MEDIUM" | "HIGH";
  dueDate: string | null;
  tags: string[];
  approvedAt: string | null;
  updatedAt: string;
  assignee: { name: string; image: string | null } | null;
  _count: { comments: number };
}

interface BoardMilestone {
  id: string;
  title: string;
  description: string | null;
  type: "IMAGE" | "ZIP" | "DOCUMENT" | "LINK";
  content: string;
  completed: boolean;
  approvedAt: string | null;
  updatedAt: string;
  addedBy: { name: string };
}

interface BoardResponse {
  success: boolean;
  message?: string;
  tasks: BoardTask[];
  milestones: BoardMilestone[];
  canApprove: boolean;
}

// One card shape for both tasks and milestones so they can share columns.
type Card =
  | { kind: "task"; id: string; column: ColumnId; task: BoardTask; at: string }
  | { kind: "milestone"; id: string; column: ColumnId; milestone: BoardMilestone; at: string };

const COLUMNS: { id: ColumnId; title: string; icon: React.ElementType; tint: string }[] = [
  { id: "TODO", title: "To do", icon: Circle, tint: "bg-blue-50 text-blue-600" },
  { id: "IN_PROGRESS", title: "In progress", icon: Clock, tint: "bg-yellow-50 text-yellow-600" },
  { id: "IN_REVIEW", title: "In review", icon: Eye, tint: "bg-purple-50 text-purple-600" },
  { id: "DONE", title: "Done", icon: CheckCircle2, tint: "bg-green-50 text-green-600" },
];

const PRIORITY_CLASSES: Record<BoardTask["priority"], string> = {
  LOW: "bg-green-50 text-green-700 border-green-200",
  MEDIUM: "bg-yellow-50 text-yellow-700 border-yellow-200",
  HIGH: "bg-red-50 text-red-700 border-red-200",
};

const taskColumn = (status: TaskStatus): ColumnId =>
  status === "IN_PROGRESS" ? "IN_PROGRESS" : status === "IN_REVIEW" ? "IN_REVIEW" : status === "COMPLETED" ? "DONE" : "TODO";

// A milestone has no "in progress": pending -> engineer marks complete (awaits you) -> you approve.
const milestoneColumn = (m: BoardMilestone): ColumnId => (m.approvedAt ? "DONE" : m.completed ? "IN_REVIEW" : "TODO");

const fetcher = async (url: string): Promise<BoardResponse> => {
  const res = await fetch(url, { credentials: "include" });
  const data = await res.json();
  if (!res.ok || !data.success) throw new Error(data.message || "Failed to load the board");
  return data;
};

const formatDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : null;

export default function ClientBoardTab({ projectId }: { projectId: string }) {
  const { data, error, isLoading, mutate } = useSWR<BoardResponse>(
    projectId ? `/api/board?projectId=${projectId}` : null,
    fetcher,
    {
      refreshInterval: 30_000, // safety net if the socket is down
      revalidateOnFocus: true,
      keepPreviousData: true,
    }
  );

  const [live, setLive] = useState(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [changesFor, setChangesFor] = useState<string | null>(null);
  const [note, setNote] = useState("");

  // Live updates: the server only says "something changed"; we refetch through the authenticated API.
  useEffect(() => {
    if (!projectId) return;
    const socket = getSocket();
    const join = () => {
      socket.emit("join_project_board", { projectId });
      setLive(true);
    };
    const onChanged = (payload: { projectId?: string }) => {
      if (!payload?.projectId || payload.projectId === projectId) mutate();
    };
    const onDown = () => setLive(false);

    if (socket.connected) join();
    socket.on("connect", join); // also re-joins after a reconnect
    socket.on("disconnect", onDown);
    socket.on("board_changed", onChanged);
    return () => {
      socket.emit("leave_project_board", { projectId });
      socket.off("connect", join);
      socket.off("disconnect", onDown);
      socket.off("board_changed", onChanged);
    };
  }, [projectId, mutate]);

  const cards = useMemo(() => {
    if (!data) return {} as Record<ColumnId, Card[]>;
    const all: Card[] = [
      ...data.tasks.map((task): Card => ({ kind: "task", id: task.id, column: taskColumn(task.status), task, at: task.updatedAt })),
      ...data.milestones.map(
        (milestone): Card => ({ kind: "milestone", id: milestone.id, column: milestoneColumn(milestone), milestone, at: milestone.updatedAt })
      ),
    ];
    const grouped = { TODO: [], IN_PROGRESS: [], IN_REVIEW: [], DONE: [] } as Record<ColumnId, Card[]>;
    all
      .sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "milestone" ? -1 : 1) || +new Date(b.at) - +new Date(a.at))
      .forEach((c) => grouped[c.column].push(c));
    return grouped;
  }, [data]);

  const submit = useCallback(
    async (kind: "task" | "milestone", id: string, action: "approve" | "request_changes", noteText?: string) => {
      setBusyId(id);
      try {
        const res = await fetch("/api/board/approve", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ kind, id, action, note: noteText }),
        });
        const body = await res.json();
        if (!res.ok || !body.success) throw new Error(body.message || "Something went wrong");
        toast.success(body.message);
        setChangesFor(null);
        setNote("");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Something went wrong");
      } finally {
        setBusyId(null);
        mutate();
      }
    },
    [mutate]
  );

  if (isLoading && !data) {
    return (
      <div className="flex items-center justify-center h-[40vh]">
        <Loader2 className="animate-spin text-[var(--primary)]" size={32} />
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="flex flex-col items-center justify-center h-[40vh] gap-3">
        <p className="text-sm text-red-500">{error.message}</p>
        <button onClick={() => mutate()} className="text-xs text-[var(--primary)] underline cursor-pointer">
          Try again
        </button>
      </div>
    );
  }

  const total = (data?.tasks.length ?? 0) + (data?.milestones.length ?? 0);
  const done = cards.DONE?.length ?? 0;
  const awaiting = cards.IN_REVIEW?.length ?? 0;

  return (
    <div className="px-2 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            Project board
          </h2>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            {total === 0
              ? "Nothing here yet. Tasks and milestones appear as your engineer adds them."
              : `${done} of ${total} done${awaiting ? ` · ${awaiting} waiting for your review` : ""}`}
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border ${
            live ? "text-green-700 bg-green-50 border-green-200" : "text-gray-500 bg-gray-50 border-gray-200"
          }`}
          title={live ? "Updates appear as your engineer makes them" : "Live connection lost, refreshing every 30 seconds"}
        >
          {live ? <Wifi size={12} /> : <WifiOff size={12} />}
          {live ? "Live" : "Reconnecting"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {COLUMNS.map((col) => {
          const Icon = col.icon;
          const list = cards[col.id] ?? [];
          return (
            <section key={col.id} aria-label={col.title} className="flex flex-col min-w-0">
              <header className="flex items-center justify-between mb-3 pb-3 border-b border-[var(--border)]">
                <div className="flex items-center gap-2">
                  <span className={`p-2 rounded-lg ${col.tint}`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="font-semibold text-sm" style={{ color: "var(--text-primary)" }}>
                    {col.title}
                  </h3>
                </div>
                <span className="text-sm" style={{ color: "var(--text-muted)" }}>
                  {list.length}
                </span>
              </header>

              <div className="space-y-3 min-h-[120px]">
                {list.length === 0 && (
                  <p className="text-xs text-center py-6" style={{ color: "var(--text-muted)" }}>
                    Nothing here
                  </p>
                )}
                {list.map((card) =>
                  card.kind === "task" ? (
                    <TaskCard
                      key={card.id}
                      task={card.task}
                      canApprove={!!data?.canApprove}
                      busy={busyId === card.id}
                      askingChanges={changesFor === card.id}
                      note={note}
                      setNote={setNote}
                      onApprove={() => submit("task", card.id, "approve")}
                      onAskChanges={() => {
                        setChangesFor(card.id);
                        setNote("");
                      }}
                      onCancelChanges={() => setChangesFor(null)}
                      onSendChanges={() => submit("task", card.id, "request_changes", note)}
                    />
                  ) : (
                    <MilestoneCard
                      key={card.id}
                      milestone={card.milestone}
                      canApprove={!!data?.canApprove}
                      busy={busyId === card.id}
                      onApprove={() => submit("milestone", card.id, "approve")}
                    />
                  )
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function TaskCard({
  task,
  canApprove,
  busy,
  askingChanges,
  note,
  setNote,
  onApprove,
  onAskChanges,
  onCancelChanges,
  onSendChanges,
}: {
  task: BoardTask;
  canApprove: boolean;
  busy: boolean;
  askingChanges: boolean;
  note: string;
  setNote: (v: string) => void;
  onApprove: () => void;
  onAskChanges: () => void;
  onCancelChanges: () => void;
  onSendChanges: () => void;
}) {
  const due = formatDate(task.dueDate);
  const inReview = task.status === "IN_REVIEW";

  return (
    <article className="p-4 rounded-xl border bg-white border-[var(--border)] dark:bg-card">
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-semibold text-sm line-clamp-2" style={{ color: "var(--text-primary)" }}>
          {task.title}
        </h4>
        <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium border shrink-0 ${PRIORITY_CLASSES[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="text-xs mt-2 line-clamp-3" style={{ color: "var(--text-secondary)" }}>
          {task.description}
        </p>
      )}

      {(task.status === "ON_HOLD" || task.tags.length > 0) && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {task.status === "ON_HOLD" && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] bg-orange-50 text-orange-700 border border-orange-200">
              <PauseCircle size={10} /> On hold
            </span>
          )}
          {task.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-md text-[10px] bg-[var(--primary-light)]" style={{ color: "var(--primary)" }}>
              {tag}
            </span>
          ))}
        </div>
      )}

      <footer className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border)] text-xs" style={{ color: "var(--text-muted)" }}>
        <span className="truncate">{task.assignee?.name ?? "Unassigned"}</span>
        {due && (
          <span className="inline-flex items-center gap-1 shrink-0">
            <Flag size={11} /> {due}
          </span>
        )}
      </footer>

      {task.status === "COMPLETED" && task.approvedAt && (
        <p className="mt-2 text-[11px] text-green-700 inline-flex items-center gap-1">
          <ThumbsUp size={11} /> Approved {formatDate(task.approvedAt)}
        </p>
      )}

      {inReview && canApprove && !askingChanges && (
        <div className="flex gap-2 mt-3">
          <button
            onClick={onApprove}
            disabled={busy}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
          >
            {busy ? <Loader2 size={13} className="animate-spin" /> : <ThumbsUp size={13} />} Approve
          </button>
          <button
            onClick={onAskChanges}
            disabled={busy}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border)] hover:bg-[var(--primary-light)] disabled:opacity-60 cursor-pointer"
            style={{ color: "var(--text-primary)" }}
          >
            <RotateCcw size={13} /> Request changes
          </button>
        </div>
      )}

      {inReview && canApprove && askingChanges && (
        <div className="mt-3 space-y-2">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={1000}
            rows={3}
            placeholder="What should change? (optional)"
            className="w-full text-xs p-2 rounded-lg border border-[var(--border)] bg-white dark:bg-card focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
            style={{ color: "var(--text-primary)" }}
          />
          <div className="flex gap-2">
            <button
              onClick={onSendChanges}
              disabled={busy}
              className="flex-1 px-3 py-2 rounded-lg text-xs font-semibold text-white disabled:opacity-60 cursor-pointer"
              style={{ background: "var(--primary)" }}
            >
              {busy ? "Sending…" : "Send back"}
            </button>
            <button
              onClick={onCancelChanges}
              disabled={busy}
              className="px-3 py-2 rounded-lg text-xs border border-[var(--border)] cursor-pointer"
              style={{ color: "var(--text-muted)" }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </article>
  );
}

function MilestoneCard({
  milestone,
  canApprove,
  busy,
  onApprove,
}: {
  milestone: BoardMilestone;
  canApprove: boolean;
  busy: boolean;
  onApprove: () => void;
}) {
  const awaiting = milestone.completed && !milestone.approvedAt;

  return (
    <article className="p-4 rounded-xl border bg-[var(--primary-light)]/40 border-[var(--border)] dark:bg-card">
      <div className="flex items-start justify-between gap-2">
        <h4 className="font-semibold text-sm line-clamp-2" style={{ color: "var(--text-primary)" }}>
          {milestone.title}
        </h4>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium border border-[var(--border)] bg-white dark:bg-card shrink-0" style={{ color: "var(--primary)" }}>
          <MilestoneIcon size={10} /> Milestone
        </span>
      </div>

      {milestone.description && (
        <p className="text-xs mt-2 line-clamp-3" style={{ color: "var(--text-secondary)" }}>
          {milestone.description}
        </p>
      )}

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border)] text-xs" style={{ color: "var(--text-muted)" }}>
        <span className="truncate">{milestone.addedBy.name}</span>
        {milestone.type === "LINK" ? (
          <a href={milestone.content} target="_blank" rel="noopener noreferrer" className="underline shrink-0" style={{ color: "var(--primary)" }}>
            Open link
          </a>
        ) : (
          <a href={milestone.content} target="_blank" rel="noopener noreferrer" className="underline shrink-0" style={{ color: "var(--primary)" }}>
            View file
          </a>
        )}
      </div>

      {milestone.approvedAt && (
        <p className="mt-2 text-[11px] text-green-700 inline-flex items-center gap-1">
          <ThumbsUp size={11} /> Approved {formatDate(milestone.approvedAt)}
        </p>
      )}

      {awaiting && canApprove && (
        <button
          onClick={onApprove}
          disabled={busy}
          className="w-full mt-3 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 cursor-pointer"
        >
          {busy ? <Loader2 size={13} className="animate-spin" /> : <ThumbsUp size={13} />} Approve milestone
        </button>
      )}
    </article>
  );
}
