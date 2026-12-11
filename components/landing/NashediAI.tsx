"use client";

import { useState } from "react";
import { AI_CASES, LINKS, MATCH_STEPS } from "@/lib/content";
import SectionHead from "./SectionHead";

export default function NashediAI() {
  const [i, setI] = useState(0);
  const ai = AI_CASES[i];

  return (
    <section id="nashedi" className="cv-auto bg-navy text-white">
      <div className="mx-auto flex max-w-page flex-col gap-8 px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            dark
            tag="// 05 nashedi ai matching engine"
            title="The right engineer, with the reasons shown."
            sub="Your requirements are matched against verified skills and finished work. Nashedi doesn't write code. A verified engineer does."
            className="min-w-0 flex-[1_1_520px]"
          />
          <div role="tablist" aria-label="Example project" className="no-scrollbar flex max-w-full gap-0.5 overflow-x-auto rounded-lg border border-navy-line p-[3px]">
            {AI_CASES.map((c, k) => (
              <button
                key={c.label}
                type="button"
                role="tab"
                aria-selected={k === i}
                onClick={() => setI(k)}
                className={`whitespace-nowrap rounded-md px-3 py-2 text-[0.8rem] transition-colors ${
                  k === i ? "bg-gold font-bold text-navy" : "font-semibold text-[#B9BFE0] hover:text-white"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-navy-line md:grid-cols-3">
          <div className="flex flex-col gap-3 border-b border-navy-line p-5 sm:p-6 md:border-b-0 md:border-r">
            <span className="font-mono text-[0.78rem] text-[#8A93C8]">input</span>
            <span className="font-extrabold">Project requirements</span>
            <span className="text-[0.95rem] text-[#E4E7F5]">{ai.input}</span>
            <span className="mt-auto font-mono text-[0.8rem] text-[#7FD1A8]">{ai.stack}</span>
          </div>
          <div className="flex flex-col gap-3 border-b border-navy-line bg-navy-800 p-5 sm:p-6 md:border-b-0 md:border-r">
            <span className="font-mono text-[0.78rem] text-gold">process</span>
            <span className="font-extrabold">Nashedi AI evaluates</span>
            {ai.signals.map((s) => (
              <span key={s} className="flex gap-2.5 text-[0.92rem] text-[#E4E7F5]">
                <span aria-hidden="true" className="text-[#7FD1A8]">✓</span>
                {s}
              </span>
            ))}
          </div>
          <div className="flex flex-col gap-3 p-5 sm:p-6">
            <span className="font-mono text-[0.78rem] text-[#8A93C8]">output</span>
            <span className="font-extrabold">Engineer profiles for you</span>
            {ai.outputs.map((o) => (
              <span key={o} className="flex gap-2.5 text-[0.92rem] text-[#E4E7F5]">
                <span aria-hidden="true" className="text-gold">→</span>
                {o}
              </span>
            ))}
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-px border-y border-navy-line bg-navy-line sm:grid-cols-2 lg:grid-cols-4">
          {MATCH_STEPS.map((m) => (
            <li key={m.n} className="flex flex-col gap-1 bg-navy py-5 sm:px-5">
              <span className="font-mono text-[0.76rem] text-gold">{m.n}</span>
              <span className="font-bold">{m.t}</span>
              <span className="text-[0.88rem] text-[#B9BFE0]">{m.d}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-[1.05rem] font-bold sm:text-[1.1rem]">From project requirements to relevant engineers, powered by Nashedi AI.</span>
          <a href={LINKS.shipRequirement} className="rounded-[10px] bg-gold px-[22px] py-[13px] font-extrabold text-navy hover:brightness-95">
            Ship Your Requirement →
          </a>
        </div>
      </div>
    </section>
  );
}
