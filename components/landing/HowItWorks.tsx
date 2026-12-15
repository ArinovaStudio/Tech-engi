import { SESSION, STEPS } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function HowItWorks() {
  return (
    <section id="how" className="cv-auto border-y border-line-soft bg-paper">
      <div className="mx-auto flex max-w-page flex-col gap-8 px-4 py-16 sm:px-6 lg:py-24">
        <SectionHead
          tag="// 04 how it works"
          title="No bidding. Work starts in about 2 hours."
          sub="On usual freelance sites, engineers spend half their time writing pitches while clients sort through dozens of copy-pasted bids. Tech Engi skips that whole mess."
        />

        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line-faint sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="flex flex-col gap-1.5 bg-white p-5 sm:p-[22px]">
              <span className="font-mono font-semibold text-gold-deep">{s.n}</span>
              <span className="font-extrabold text-ink">{s.t}</span>
              <span className="text-[0.92rem] text-ink-mute">{s.d}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2.5">
            <span className="text-[1.05rem] font-extrabold text-ink sm:text-[1.1rem]">Your first session, minute by minute</span>
            <span className="font-mono text-[0.8rem] text-gold-ink">t = 00:00 → 02:00</span>
          </div>
          <ol className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 lg:grid-cols-6">
            {SESSION.map((s) => (
              <li key={s.t} className={`border-t-2 pt-2.5 text-[0.9rem] text-ink ${s.last ? "border-gold" : "border-navy"}`}>
                <div className="font-mono font-semibold text-gold-ink">{s.t}</div>
                {s.last ? <b>{s.d}</b> : s.d}
              </li>
            ))}
          </ol>
          <span className="text-[0.85rem] text-ink-mute">Most projects are matched within 2 hours. The outside limit is 24 hours.</span>
        </div>
      </div>
    </section>
  );
}
