"use client";

import { COWORKER_DAY_RATE } from "@/lib/coworker";

export type JobType = "PROJECT" | "COWORKER";

type Props = {
  value: JobType;
  onChange: (v: JobType) => void;
  /** Locked when the user came from the co-worker booking: stays on "Co-worker for a day". */
  locked?: boolean;
  disabled?: boolean;
};

export function JobTypeSelector({ value, onChange, locked = false, disabled = false }: Props) {
  const options: { id: JobType; title: string; sub: string }[] = [
    { id: "PROJECT", title: "Project", sub: "You set the budget" },
    { id: "COWORKER", title: "Co-worker for a day", sub: `Fixed ₹${COWORKER_DAY_RATE.toLocaleString("en-IN")}/day` },
  ];

  return (
    <div>
      <label className="block text-xs font-medium text-[var(--text-secondary)] mb-1">Job type *</label>
      <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Job type">
        {options.map((o) => {
          const selected = value === o.id;
          const blocked = disabled || (locked && !selected);
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={blocked}
              onClick={() => !locked && onChange(o.id)}
              className={`text-left px-3 py-2 rounded-lg border text-sm transition-colors ${
                selected
                  ? "border-[var(--primary)] bg-[var(--primary-light)] text-[var(--text-primary)]"
                  : "border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg)]"
              } ${blocked ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
            >
              <span className="block font-semibold">{o.title}</span>
              <span className="block text-xs text-[var(--text-muted)]">{o.sub}</span>
            </button>
          );
        })}
      </div>
      {locked && (
        <p className="text-[10px] text-[var(--text-muted)] mt-1.5">
          Booked from Co-worker for a day, so the job type can&apos;t be changed.
        </p>
      )}
    </div>
  );
}
