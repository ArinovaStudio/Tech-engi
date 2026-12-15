"use client";

import { useState } from "react";
import { HERO_CASES } from "@/lib/content";

// The only interactive part of the hero: three tabs swap the example brief.
export default function MatchingConsole() {
  const [i, setI] = useState(0);
  const c = HERO_CASES[i];

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-[#D4D8E6] bg-white text-ink shadow-[0_18px_48px_rgba(10,15,44,.08)]">
      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-navy px-3.5 py-3 sm:px-4">
        <span className="text-[0.82rem] text-white sm:text-[0.86rem]">
          <b>Tech Engi</b> <span className="text-[#6F77A8]">/</span> <span className="text-[#C9CEE6]">Project Matching Console</span>
        </span>
        <div role="tablist" aria-label="Example project type" className="no-scrollbar flex max-w-full gap-0.5 overflow-x-auto rounded-lg bg-navy-700 p-[3px]">
          {HERO_CASES.map((h, k) => (
            <button
              key={h.label}
              type="button"
              role="tab"
              aria-selected={k === i}
              onClick={() => setI(k)}
              className={`whitespace-nowrap rounded-md px-3 py-2 text-[0.8rem] transition-colors sm:py-1.5 ${
                k === i ? "bg-gold font-bold text-navy" : "font-semibold text-[#B9BFE0] hover:text-white"
              }`}
            >
              {h.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3.5 p-3.5 sm:p-[18px]">
        <div className="flex flex-col gap-1.5 rounded-xl border border-line-soft px-4 py-3.5">
          <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-[0.78rem]">
            <span className="font-bold text-ink-soft">Client project brief</span>
            <span className="font-mono text-ink-faint">{c.tag}</span>
          </div>
          <span className="text-[1.05rem] font-extrabold leading-snug text-ink">{c.brief}</span>
          <span className="text-[0.9rem] text-ink-mute">{c.desc}</span>
          <span className="mt-0.5 border-t border-line-faint pt-2 font-mono text-[0.8rem] text-ink">
            <span className="text-ink-faint">stack:</span> {c.stack}
          </span>
        </div>

        <div className="flex items-center gap-2.5 text-[0.76rem]">
          <span className="h-px flex-1 bg-line" />
          <span className="rounded-full bg-navy px-3 py-1.5 text-center font-bold text-white">Nashedi AI · stack &amp; track record analysis</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 text-[0.78rem]">
          <span className="font-bold text-ink-soft">
            Matched engineer profiles <span className="font-medium text-ink-faint">(example)</span>
          </span>
          <span className="font-semibold text-gold-ink">shortlist ready for review</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {c.engs.map((e) => (
            <div key={e.title} className="flex flex-col gap-1 rounded-xl border border-line-soft px-3.5 py-3">
              <span className="text-[0.93rem] font-extrabold leading-snug text-ink">{e.title}</span>
              <span className="text-[0.83rem] text-ink-mute">{e.sub}</span>
              <span className="font-mono text-[0.76rem] text-[#2A55C9]">{e.stack}</span>
              <span className="mt-1 border-t border-line-faint pt-1.5 text-[0.76rem] font-semibold text-ok">✓ Identity, experience &amp; skills verified</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-between gap-x-3 gap-y-1 rounded-xl border border-ok-line bg-ok-bg px-3.5 py-2.5 text-[0.84rem] text-ink">
          <span>{c.footer}</span>
          <span className="font-bold text-ok">✓ Connected workspace</span>
        </div>
      </div>
    </div>
  );
}
