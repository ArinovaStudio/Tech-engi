import CoWorker from "./CoWorker";
import FAQ from "./FAQ";
import Header from "./Header";
import Hero from "./Hero";
import HowItWorks from "./HowItWorks";
import NashediAI from "./NashediAI";
import Pricing from "./Pricing";
import SectionHead from "./SectionHead";
import Testimonials from "./Testimonials";
import Workspace from "./Workspace";
import { COVER, DIFF, LINKS, PROOF } from "@/lib/content";
import "@/app/style.css";
import QuickPostPopup from "../saas/QuickPostPopup";
import Link from "next/link";

// Statically rendered at build time: served as plain HTML from the edge/CDN.
export const dynamic = "force-static";

function ProofStrip() {
  return (
    <div className="border-b border-line-soft bg-white">
      <ul className="mx-auto flex max-w-page flex-wrap justify-between gap-x-9 gap-y-2 px-4 py-4 text-[0.85rem] font-semibold text-ink-soft sm:px-6 sm:text-[0.9rem]">
        {PROOF.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

function WithoutWith() {
  return (
    <section className="cv-auto bg-white">
      <div className="mx-auto flex max-w-[1000px] flex-col gap-7 px-4 py-16 sm:px-6 lg:py-24">
        <SectionHead tag="// 03 why tech engi" title="Less time coordinating. More time shipping." />
        <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-white text-[0.85rem] sm:text-base">
          <div className="border-b border-line bg-paper px-3 py-3.5 font-mono text-[0.74rem] text-ink-faint sm:px-[22px] sm:text-[0.8rem]">without tech engi</div>
          <div className="border-b border-navy bg-navy px-3 py-3.5 font-mono text-[0.74rem] text-gold sm:px-[22px] sm:text-[0.8rem]">with tech engi</div>
          {DIFF.map((d) => (
            <div key={d.a} className="contents">
              <div className="border-b border-[#EEF0F6] px-3 py-3.5 text-[#7A7FA0] line-through decoration-[#C9CCDA] sm:px-[22px]">{d.a}</div>
              <div className="flex gap-2 border-b border-l border-[#EEF0F6] px-3 py-3.5 font-semibold text-ink sm:gap-2.5 sm:px-[22px]">
                <span aria-hidden="true" className="text-[#1F8A4C]">✓</span>
                {d.b}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatWeCover() {
  return (
    <section className="cv-auto border-t border-line-soft bg-white">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-4 py-16 sm:px-6 lg:py-24">
        <SectionHead tag="// 07 what we cover" title="Software, hardware and everything between." />
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-[#EEF0F6] sm:grid-cols-2 lg:grid-cols-3">
          {COVER.map((c) => (
            <Link href={c.href} key={c.t} className="bg-white p-5 text-ink hover:bg-paper transition-colors cursor-pointer">
              <b>{c.t}</b>
              <br />
              <span className="text-[0.92rem] text-ink-mute">{c.d}</span>
            </Link>
          ))}
          <Link href={"/start"} className="bg-navy p-5 text-white cursor-pointer hover:bg-navy-800 transition-colors">
            <b className="text-gold">Not sure which one?</b>
            <br />
            <span className="text-[0.92rem] text-[#C9CEE6]">Nashedi AI shapes your brief before anyone quotes.</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Audience() {
  return (
    <section className="cv-auto bg-white">
      <div className="mx-auto max-w-page px-4 pb-16 sm:px-6 lg:pb-24">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-line bg-white md:grid-cols-[3fr_2fr]">
          <div className="flex flex-col gap-3 border-b border-line bg-[#FFFCF3] p-6 text-ink sm:p-[34px] md:border-b-0 md:border-r">
            <span className="font-mono text-[0.78rem] text-gold-ink">for clients</span>
            <span className="text-[1.4rem] font-extrabold leading-tight tracking-tight sm:text-[1.7rem]">
              Post a bug fix, a full build, a stalled project, or a 12-hr co-worker block.
            </span>
            <span className="text-ink-mute">Software, mechanical, PCB and product design. Free to post, no card needed.</span>
            <a href={LINKS.shipRequirement} className="self-start rounded-lg bg-navy px-[18px] py-3 font-bold text-white hover:bg-navy-800">
              Ship Your Requirement
            </a>
          </div>
          <div className="flex flex-col gap-2.5 bg-white p-6 text-ink sm:p-[34px]">
            <span className="font-mono text-[0.78rem] text-ink-mute">for engineers &amp; students</span>
            <span className="font-bold">No bidding, no credits, no proposals.</span>
            <span className="text-[0.95rem] text-ink-mute">Keep 97% on your first project, 95% after.</span>
            <span className="text-[0.95rem] text-ink-mute">Students get real company briefs and mentor support.</span>
            <a href={LINKS.joinEngineer} className="self-start py-2 font-bold text-gold-ink">
              Join as an Engineer →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Close() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto flex max-w-page flex-col items-center gap-4 px-4 py-16 text-center sm:px-6 lg:py-24">
        <span className="font-mono text-[0.8rem] text-gold">$ ship --requirement</span>
        <h2 className="text-[2rem] font-extrabold leading-tight tracking-tight sm:text-5xl">
          Your next project doesn&apos;t need <br className="hidden sm:block" />
          another hiring delay.
        </h2>
        <p className="text-base text-[#C9CEE6] sm:text-[1.1rem]">Post your requirement in two minutes. Work can start in about 2 hours.</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-[18px]">
          <a href={LINKS.shipRequirement} className="rounded-[10px] bg-gold px-[26px] py-[15px] text-[1.05rem] font-extrabold text-navy hover:brightness-95">
            Ship Your Requirement →
          </a>
          <a href={LINKS.joinEngineer} className="py-2 font-bold text-white underline underline-offset-4">
            Join as an Engineer
          </a>
        </div>
      </div>
      <div className="border-t border-[#1E2558]">
        <div className="mx-auto flex max-w-page flex-wrap justify-between gap-4 px-4 py-5 text-[0.88rem] text-[#A9ADD6] sm:px-6">
          <span className="font-mono font-semibold text-white">
            <span className="text-gold">{"{"}</span> TECH·ENGI <span className="text-gold">{"}"}</span>
          </span>
          <a href="mailto:support@techengi.in" className="text-[#A9ADD6]">support@techengi.in</a>
        </div>
      </div>
    </footer>
  );
}

export default function MainLanding() {
  return (
    <div id="top" className="landing-light overflow-x-clip bg-white text-ink">
      <Header />
      <main>
        <Hero />
        <ProofStrip />
        <WithoutWith />
        <HowItWorks />
        <NashediAI />
        <Workspace />
        <WhatWeCover />
        <Pricing />
        <CoWorker />
        <Testimonials />
        <FAQ />
        <Audience />
      </main>
      <Close />
            <QuickPostPopup />
    </div>
  );
}
