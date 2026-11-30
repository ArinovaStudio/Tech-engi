"use client";

import { useEffect, useState } from "react";
import styles from "./CoWorkerPage.module.css";

const TWELVE_HOURS = 12 * 60 * 60 * 1000;

const timeOf = (date: Date) =>
  date.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });

function dayPrefix(now: Date, end: Date) {
  if (now.toDateString() === end.toDateString()) return "Today ";
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  return tomorrow.toDateString() === end.toDateString() ? "Tomorrow " : "";
}

export default function CoWorkerClock() {
  // Computed after mount so the server and client markup match.
  const [times, setTimes] = useState<{ start: string; end: string } | null>(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const end = new Date(now.getTime() + TWELVE_HOURS);
      setTimes({
        start: `Now, ${timeOf(now)}`,
        end: `${dayPrefix(now, end)}${timeOf(end)}`,
      });
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <aside className={styles.dayCard} aria-label="Your 12 hours if you book now">
      <p className={styles.dayCardLabel}>If you book right now</p>
      <div className={styles.clockRow}>
        <div className={styles.clockRing} aria-hidden="true">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="#e2e8f5" strokeWidth="10" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#dba400"
              strokeWidth="10"
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <span>
            12<small>hours</small>
          </span>
        </div>
        <div className={styles.clockTimes}>
          <p>
            <span>Your 12 hours start</span>
            <strong>{times?.start ?? "--"}</strong>
          </p>
          <p>
            <span>Work delivered by</span>
            <strong className={styles.clockEnd}>{times?.end ?? "--"}</strong>
          </p>
        </div>
      </div>

      <div className={styles.dayTimeline}>
        <div className={styles.dayTimelineItem}>
          <span>Hour 0</span>
          <p>Book with ₹870. Most matches within 2 hours.</p>
        </div>
        <div className={styles.dayTimelineItem}>
          <span>Hour 1</span>
          <p>Scope call: what “done” means today.</p>
        </div>
        <div className={styles.dayTimelineItem}>
          <span>Hr 2–10</span>
          <p>Your engineer works, with updates on your dashboard.</p>
        </div>
        <div className={styles.dayTimelineItem}>
          <span>Hr 11–12</span>
          <p>Test, hand over, explain. You approve, then pay the rest.</p>
        </div>
      </div>
    </aside>
  );
}
