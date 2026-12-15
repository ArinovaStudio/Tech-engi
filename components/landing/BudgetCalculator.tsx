"use client";

import { useState } from "react";

const AMOUNTS = [20000, 50000, 100000, 300000];
const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

// Small client island: only the budget buttons and two numbers re-render.
export default function BudgetCalculator() {
  const [pick, setPick] = useState(1);
  const b = AMOUNTS[pick];

  return (
    <div className="flex min-w-0 flex-col gap-[18px] rounded-xl border border-line bg-white p-5 text-ink sm:p-[26px]">
      <span className="font-mono text-[0.8rem] text-ink-mute">try a budget</span>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Project budget">
        {AMOUNTS.map((a, k) => (
          <button
            key={a}
            type="button"
            aria-pressed={k === pick}
            onClick={() => setPick(k)}
            className={`min-h-11 rounded-lg border px-3.5 text-[0.92rem] transition-colors ${
              k === pick ? "border-navy bg-navy font-bold text-white" : "border-[#CDD1E0] bg-white font-semibold text-navy hover:border-navy"
            }`}
          >
            {inr(a)}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 overflow-hidden rounded-[10px] border border-line" aria-live="polite">
        <div className="bg-navy p-4 text-white sm:p-[18px]">
          <span className="font-mono text-[0.72rem] text-[#8A93C8] sm:text-[0.76rem]">pay now · 25% escrow</span>
          <br />
          <span className="text-[1.35rem] font-extrabold text-gold sm:text-[1.6rem]">{inr(b * 0.25)}</span>
        </div>
        <div className="bg-white p-4 sm:p-[18px]">
          <span className="font-mono text-[0.72rem] text-ink-faint sm:text-[0.76rem]">by milestone · 75%</span>
          <br />
          <span className="text-[1.35rem] font-extrabold text-ink sm:text-[1.6rem]">{inr(b * 0.75)}</span>
        </div>
      </div>
      <span className="font-bold text-ink">0% client fee. No subscription, credits or posting fee.</span>
    </div>
  );
}
