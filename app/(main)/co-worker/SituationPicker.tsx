"use client";

import { useState } from "react";
import {
  BookOpen,
  Box,
  Briefcase,
  Bug,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import styles from "./CoWorkerPage.module.css";

type Situation = {
  key: string;
  tab: string;
  icon: LucideIcon;
  why: string;
  who: string;
  out: string;
  plan: [hours: string, title: string, detail: string][];
};

const SITUATIONS: Situation[] = [
  {
    key: "fix",
    tab: "Something is broken",
    icon: Bug,
    why: "Your AI tool tried. A human finds the real cause and fixes it for good.",
    who: "Bugs, crashes, failed deploys, payment or login errors.",
    out: "Fixed in production, tested, with a short note on what broke and why.",
    plan: [
      ["Hour 1", "Reproduce it", "Your engineer sees the error with their own eyes."],
      ["Hr 2–4", "Find the root cause", "Not a patch. The reason it keeps coming back."],
      ["Hr 5–9", "Fix and test", "Fix, write tests, check nothing else broke."],
      ["Hr 10–12", "Deploy and hand over", "Live, verified, explained."],
    ],
  },
  {
    key: "build",
    tab: "I need to build something",
    icon: Box,
    why: "Ship the feature your team can't fit into this sprint.",
    who: "Features, integrations, dashboards, APIs, client modules.",
    out: "A working feature in your codebase, reviewed and handed over.",
    plan: [
      ["Hour 1", "Scope it", "Agree exactly what “done” looks like today."],
      ["Hr 2–9", "Build", "With updates on your dashboard as it comes together."],
      ["Hr 10–11", "Test", "Edge cases, mobile, the bits AI usually misses."],
      ["Hour 12", "Demo and handover", "Walkthrough and code in your repo."],
    ],
  },
  {
    key: "idea",
    tab: "I have an idea, not sure what to build",
    icon: Lightbulb,
    why: "Leave with a clear plan and a first working version, not another list of AI suggestions.",
    who: "Startup ideas, side projects, internal tools, “should I build this?”",
    out: "A one-page spec, a working prototype, and a cost and timeline for what comes next.",
    plan: [
      ["Hr 1–2", "Talk it through", "Who it's for, the one problem it solves."],
      ["Hr 3–4", "Pick the smallest version", "Features, tech stack, what to leave out."],
      ["Hr 5–11", "Build the first version", "A clickable prototype or a working core."],
      ["Hour 12", "Your next-step plan", "What to build next, how long, roughly what it costs."],
    ],
  },
  {
    key: "revamp",
    tab: "My app or site is old or slow",
    icon: Sparkles,
    why: "Give the app that runs your business a fresh start, without hiring a team.",
    who: "Legacy code, slow pages, outdated design, messy codebases.",
    out: "Faster, cleaner and better-looking, with a list of what was changed.",
    plan: [
      ["Hour 1", "Audit", "Find what's slowing you down and what users hate."],
      ["Hr 2–5", "Quick wins", "Speed, errors and broken flows first."],
      ["Hr 6–10", "Refresh", "Clean code and a modern UI where it matters most."],
      ["Hr 11–12", "Hand over", "Before/after and what to do next."],
    ],
  },
  {
    key: "learn",
    tab: "I want to learn while it's built",
    icon: BookOpen,
    why: "Stop prompting in circles. Pair with a senior engineer and understand every line.",
    who: "Students, junior developers, founders learning to code.",
    out: "Your project moved forward, and you know how and why it works.",
    plan: [
      ["Hour 1", "Your goal", "What you want built and what you want to learn."],
      ["Hr 2–10", "Build together", "Live pairing. They explain while you type."],
      ["Hour 11", "Your questions", "Anything you didn't get, explained again."],
      ["Hour 12", "Notes", "A summary you can come back to."],
    ],
  },
  {
    key: "agency",
    tab: "Client deadline, team is full",
    icon: Briefcase,
    why: "Deliver to your client on time and keep your margin.",
    who: "Agencies, freelancers and studios with overflow work.",
    out: "Client-ready work delivered under NDA, in your name.",
    plan: [
      ["Hour 1", "Brief", "Share the client requirement and your standards."],
      ["Hr 2–10", "Build", "Your Co-worker works like part of your team."],
      ["Hour 11", "Your review", "Changes before anything reaches the client."],
      ["Hour 12", "Deliver", "Ready to send to your client."],
    ],
  },
];

export default function SituationPicker() {
  const [activeKey, setActiveKey] = useState(SITUATIONS[0].key);
  const active = SITUATIONS.find((s) => s.key === activeKey) ?? SITUATIONS[0];

  return (
    <div className={styles.picker}>
      <div className={styles.pickerTabs} role="tablist" aria-label="Pick your situation">
        {SITUATIONS.map(({ key, tab, icon: Icon }) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`situation-tab-${key}`}
            aria-selected={key === activeKey}
            aria-controls="situation-panel"
            className={styles.pickerTab}
            onClick={() => setActiveKey(key)}
          >
            <Icon aria-hidden="true" />
            {tab}
          </button>
        ))}
      </div>

      <div
        className={styles.pickerPanel}
        role="tabpanel"
        id="situation-panel"
        aria-labelledby={`situation-tab-${active.key}`}
      >
        <div>
          <p className={styles.pickerWhy}>{active.why}</p>
          <p className={styles.pickerWho}>Good for: {active.who}</p>
          <div className={styles.pickerOutcome}>
            <CheckCircle2 aria-hidden="true" />
            <p>
              <strong>What you leave with</strong>
              <span>{active.out}</span>
            </p>
          </div>
          <a className={styles.primaryButton} href="#booking">
            Book this for ₹870 <span aria-hidden="true">→</span>
          </a>
        </div>

        <div>
          <p className={styles.pickerPlanTitle}>Your 12 hours</p>
          <ol className={styles.pickerPlan}>
            {active.plan.map(([hours, title, detail]) => (
              <li key={hours}>
                <code>{hours}</code>
                <div>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
