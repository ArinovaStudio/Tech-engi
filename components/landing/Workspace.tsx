"use client";

import { useState } from "react";
import { WS_MODULES } from "@/lib/content";
import SectionHead from "./SectionHead";

const MILESTONES = [
  { id: "M01", d: "Architecture setup & auth module", s: "Approved", e: "released", tone: "done" },
  { id: "M02", d: "Core API endpoints & dashboard views", s: "Ready for review", e: "held in escrow", tone: "review" },
  { id: "M03", d: "Integrations & role permissions", s: "Scheduled", e: "upcoming", tone: "todo" },
  { id: "M04", d: "QA, deployment & code handover", s: "Scheduled", e: "final stage", tone: "todo" },
] as const;

const tone = {
  done: { bar: "bg-[#1F8A4C]", text: "text-ok" },
  review: { bar: "bg-gold", text: "text-gold-ink" },
  todo: { bar: "bg-line", text: "text-ink-faint" },
};

function Live() {
  return (
    <div className="flex flex-col gap-[18px]">
      <div className="grid grid-cols-4 gap-1.5 font-mono text-[0.66rem] sm:text-[0.7rem]">
        {MILESTONES.map((m) => (
          <div key={m.id} className="flex flex-col gap-1.5">
            <span className={`block h-1.5 rounded ${tone[m.tone].bar}`} />
            <span className={tone[m.tone].text}>
              {m.id} {m.tone === "done" ? "approved" : m.tone === "review" ? "in review" : "scheduled"}
            </span>
          </div>
        ))}
      </div>

      {/* Phones: stacked rows. Tablet and up: a table. */}
      <ul className="flex flex-col divide-y divide-line-faint text-[0.9rem] md:hidden">
        {MILESTONES.map((m) => (
          <li key={m.id} className="flex flex-col gap-0.5 py-3">
            <span className="flex justify-between font-mono text-[0.78rem]">
              <span>{m.id}</span>
              <span className={`font-sans font-bold ${tone[m.tone].text}`}>{m.s}</span>
            </span>
            <span className={m.tone === "todo" ? "text-ink-mute" : "font-semibold"}>{m.d}</span>
            <span className="font-mono text-[0.74rem] text-ink-faint">escrow: {m.e}</span>
          </li>
        ))}
      </ul>
      <table className="hidden w-full border-collapse text-[0.9rem] md:table">
        <thead>
          <tr className="border-b border-line-soft text-left font-mono text-[0.72rem] text-ink-faint">
            <th className="w-[52px] py-1.5 font-normal">ID</th>
            <th className="py-1.5 font-normal">DELIVERABLE</th>
            <th className="w-[140px] py-1.5 font-normal">STATUS</th>
            <th className="w-[120px] py-1.5 text-right font-normal">ESCROW</th>
          </tr>
        </thead>
        <tbody>
          {MILESTONES.map((m) => (
            <tr key={m.id} className="border-b border-line-faint last:border-0">
              <td className={`py-3 font-mono ${m.tone === "todo" ? "text-ink-faint" : ""}`}>{m.id}</td>
              <td className={`py-3 ${m.tone === "review" ? "font-bold" : m.tone === "todo" ? "text-ink-mute" : ""}`}>{m.d}</td>
              <td className={`py-3 ${tone[m.tone].text} ${m.tone !== "todo" ? "font-bold" : ""}`}>{m.s}</td>
              <td className={`py-3 text-right font-mono text-[0.8rem] ${m.tone === "todo" ? "text-ink-faint" : ""}`}>{m.e}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="border-l-2 border-line py-0.5 pl-3.5 font-mono text-[0.74rem] leading-[1.9] text-ink-soft sm:text-[0.78rem]">
        <div><span className="text-ink-faint">10:15</span> engineer · pushed staging build for M02</div>
        <div><span className="text-ink-faint">10:22</span> admin · M02 summary added to Milestone reviews</div>
        <div><span className="text-ink-faint">10:34</span> you · checking staging links</div>
      </div>
    </div>
  );
}

function Review() {
  return (
    <div className="max-w-[720px] overflow-hidden rounded-xl border border-line">
      <div className="flex flex-wrap justify-between gap-2 border-b border-line-soft bg-[#F8F9FC] px-4 py-2.5 font-mono text-[0.74rem]">
        <span className="text-ink-faint">M02 · submission</span>
        <span className="font-semibold text-gold-ink">awaiting your decision</span>
      </div>
      <div className="flex flex-col gap-3 p-4">
        <span className="text-[1.05rem] font-extrabold text-ink">Core API endpoints &amp; dashboard views</span>
        <ul className="flex flex-col gap-1.5 text-[0.92rem] text-ink-soft">
          {["Staging build deployed with API test documentation", "User authentication and dashboard filters verified", "Repository commit log attached for review"].map((t) => (
            <li key={t}>
              <span className="text-[#1F8A4C]">✓</span> {t}
            </li>
          ))}
        </ul>
        <div className="mt-1 flex flex-wrap gap-2.5">
          <button type="button" className="min-h-11 rounded-lg bg-navy px-4 font-bold text-white">Approve deliverable</button>
          <button type="button" className="min-h-11 rounded-lg border border-[#CDD1E0] bg-white px-4 font-bold text-navy">Report an issue</button>
        </div>
        <span className="font-mono text-[0.76rem] text-ink-mute">payment for M02 stays in escrow until you approve</span>
      </div>
    </div>
  );
}

const CHAT = [
  { who: "Assigned engineer", tag: "EN", t: "10:15", cls: "bg-navy text-gold", m: "Completed Milestone 02 API endpoints and pushed the staging build for your review." },
  { who: "Tech Engi admin", tag: "TE", t: "10:22", cls: "bg-[#FFF4D6] text-gold-ink", m: "Deliverable summary is under Milestone reviews. Escrow release stays paused until your sign-off." },
  { who: "You", tag: "YOU", t: "10:34", cls: "bg-line-faint text-ink-soft", m: "Checking the staging links now. Will approve or flag edge cases in Milestone reviews." },
];

function Chat() {
  return (
    <div className="flex max-w-[760px] flex-col gap-3.5">
      {CHAT.map((c) => (
        <div key={c.t} className="flex gap-3">
          <span className={`grid h-[30px] w-[30px] flex-none place-items-center rounded-lg font-mono text-[0.66rem] ${c.cls}`}>{c.tag}</span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="text-[0.8rem]">
              <b>{c.who}</b> <span className="font-mono text-ink-faint">{c.t}</span>
            </span>
            <span className="text-[0.92rem] text-ink-soft">{c.m}</span>
          </div>
        </div>
      ))}
      <form className="mt-1 flex gap-2" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="ws-msg" className="sr-only">Message your engineer</label>
        <input id="ws-msg" placeholder="Message your engineer…" className="min-h-11 min-w-0 flex-1 rounded-lg border border-[#CDD1E0] bg-white px-3 text-base text-ink sm:text-[0.92rem]" />
        <button type="submit" className="min-h-11 rounded-lg bg-navy px-[18px] font-bold text-white">Send</button>
      </form>
    </div>
  );
}

const ASSETS = [
  { ext: "pdf", c: "text-[#C8323A]", f: "scope-of-work-signed.pdf", t: "Scope & NDA · M01" },
  { ext: "fig", c: "text-[#9B3FC1]", f: "ui-wireframes-v2.fig", t: "Design files · M01" },
  { ext: "yml", c: "text-[#2A55C9]", f: "api-contract-spec.yaml", t: "Technical docs · M02" },
  { ext: "md", c: "text-ok", f: "staging-release-notes.md", t: "Deliverables · M02" },
];

function Assets() {
  return (
    <ul className="max-w-[820px] divide-y divide-line-faint overflow-hidden rounded-xl border border-line text-[0.9rem]">
      {ASSETS.map((a) => (
        <li key={a.f} className="flex flex-wrap justify-between gap-2 px-3.5 py-3">
          <span className="min-w-0 break-all font-mono">
            <span className={a.c}>{a.ext}</span> {a.f}
          </span>
          <span className="text-[0.8rem] text-ink-faint">{a.t}</span>
        </li>
      ))}
    </ul>
  );
}

const CREDS = [
  { n: "Staging API key", w: "backend staging", v: "sk_test_••••••••••••9f2a" },
  { n: "Database read/write URI", w: "staging", v: "postgres://staging_user:••••••••@db.example" },
  { n: "Cloud deployment token", w: "CI/CD pipeline", v: "te_deploy_••••••••••4c10" },
];

function Creds() {
  return (
    <div className="flex max-w-[820px] flex-col gap-2.5">
      <ul className="divide-y divide-line-faint overflow-hidden rounded-xl border border-line text-[0.9rem]">
        {CREDS.map((c) => (
          <li key={c.n} className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-3">
            <div className="flex min-w-0 flex-col gap-0.5">
              <span>
                <b>{c.n}</b> <span className="text-ink-faint">· {c.w}</span>
              </span>
              <span className="break-all font-mono text-[0.8rem] text-ink-soft">{c.v}</span>
            </div>
            <button type="button" className="min-h-9 rounded-md border border-[#CDD1E0] bg-white px-3 text-[0.8rem] font-semibold text-ink">Preview</button>
          </li>
        ))}
      </ul>
      <span className="font-mono text-[0.76rem] text-ok">● separated access zone · apart from project files · you remove access at the end</span>
    </div>
  );
}

const PANELS = [Live, Review, Chat, Assets, Creds];

export default function Workspace() {
  const [i, setI] = useState(0);
  const mod = WS_MODULES[i];
  const Panel = PANELS[i];

  return (
    <section id="workspace" className="cv-auto bg-white">
      <div className="mx-auto flex max-w-page flex-col gap-7 px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <SectionHead
            tag="// 06 project workspace"
            title="Your entire project. One connected workspace."
            sub="Stay connected with your engineer, track progress and manage project resources without chasing updates."
            className="min-w-0 flex-[1_1_520px]"
          />
          <div className="grid w-full grid-cols-3 rounded-[10px] border border-line bg-white text-[0.8rem] sm:w-auto">
            <div className="border-r border-line px-3.5 py-2.5"><div className="font-mono font-semibold text-ok">NDA</div><div className="text-ink-mute">before access</div></div>
            <div className="border-r border-line px-3.5 py-2.5"><div className="font-mono font-semibold text-gold-ink">escrow</div><div className="text-ink-mute">until you approve</div></div>
            <div className="px-3.5 py-2.5"><div className="font-mono font-semibold text-ink">1 thread</div><div className="text-ink-mute">engineer + admin</div></div>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#D4D8E6] bg-white text-ink">
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-line-soft px-4 py-2.5 font-mono text-[0.74rem] text-ink-mute sm:text-[0.78rem]">
            <span><span className="font-semibold text-ink">workspace</span> / web-platform-mvp</span>
            <div className="flex flex-wrap gap-1.5">
              <span className="rounded-md bg-[#EAF6EF] px-2 py-0.5 text-ok">● NDA active</span>
              <span className="rounded-md bg-[#FFF4D6] px-2 py-0.5 text-gold-ink">escrow 25% funded</span>
              <span className="rounded-md bg-line-faint px-2 py-0.5 text-ink-soft">milestone schedule active</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row">
            {/* Phones: horizontal scroll tabs. Tablet+: vertical rail. */}
            <div role="tablist" aria-label="Workspace modules" aria-orientation="vertical"
              className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line-soft bg-paper p-2 md:w-[260px] md:flex-none md:flex-col md:gap-0.5 md:overflow-visible md:border-b-0 md:border-r md:px-2.5 md:py-3.5 lg:w-[290px]">
              <span className="hidden px-2.5 pb-2 font-mono text-[0.7rem] text-ink-faint md:block">modules</span>
              {WS_MODULES.map((w, k) => (
                <button
                  key={w.title}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  onClick={() => setI(k)}
                  className={`flex flex-none items-start gap-3 rounded-lg px-3 py-2.5 text-left transition-colors md:w-full ${
                    k === i ? "bg-navy text-white" : "text-ink-soft hover:bg-white"
                  }`}
                >
                  <span className="font-mono text-[0.72rem] opacity-70">0{k + 1}</span>
                  <span className="flex flex-col gap-px">
                    <span className="whitespace-nowrap text-[0.9rem] font-bold">{w.title}</span>
                    <span className="hidden text-[0.76rem] font-medium opacity-75 md:block">{w.hint}</span>
                  </span>
                </button>
              ))}
              <div className="mx-2.5 mt-3 hidden flex-col gap-0.5 border-t border-line-soft pt-3 text-[0.8rem] text-ink-mute md:flex">
                <span className="font-mono text-[0.7rem] text-ink-faint">assigned scope</span>
                <span>Full-stack engineer</span>
                <span>Tech Engi admin oversight</span>
              </div>
            </div>

            <div role="tabpanel" className="flex min-h-[380px] min-w-0 flex-1 flex-col gap-[18px] p-4 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-line-soft pb-3.5">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[1.1rem] font-extrabold text-ink">{mod.head}</span>
                  <span className="text-[0.88rem] text-ink-mute">{mod.desc}</span>
                </div>
                <span className="font-mono text-[0.76rem] text-ink-mute">{mod.meta}</span>
              </div>
              <Panel />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 rounded-[10px] border border-line bg-white px-4 py-3.5 text-[0.92rem] font-bold text-ink sm:text-[0.95rem]">
          <span aria-hidden="true" className="text-ok">●</span>
          Need help after delivery? Report an issue and reopen the project with the same engineer.
        </div>
      </div>
    </section>
  );
}
