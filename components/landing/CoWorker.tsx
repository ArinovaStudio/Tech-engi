import { LINKS } from "@/lib/content";

export default function CoWorker() {
  return (
    <section id="coworker" className="cv-auto bg-white">
      <div className="mx-auto max-w-page px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-navy bg-white md:grid-cols-[1.7fr_1fr]">
          <div className="flex flex-col gap-3.5 bg-white p-6 text-ink sm:p-10">
            <span className="font-mono text-[0.8rem] text-gold-ink">{"// 09 co-worker"}</span>
            <h2 className="text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.2rem]">Need hands today? Book a Co-Worker.</h2>
            <p className="text-base text-ink-mute sm:text-[1.05rem]">
              A verified engineer works on your backlog, bugs, features or QA for a solid 12-hour push, and leaves a handover note at the end. No hiring cycle, no contract.
            </p>
            <a href={LINKS.coworker} className="self-start rounded-[10px] bg-gold px-[22px] py-3.5 font-extrabold text-navy hover:brightness-95">
              Book a 12-hr Co-Worker →
            </a>
          </div>
          <div className="flex flex-col justify-center gap-2 bg-navy p-6 text-white sm:p-10">
            <span className="font-mono text-[0.8rem] text-[#8A93C8]">one engineer · 12 hours</span>
            <span className="text-[2.8rem] font-extrabold leading-none text-gold sm:text-[3.4rem]">₹3,480</span>
            <span className="font-mono text-[0.95rem] text-[#C9CEE6]">= ₹290 / hour</span>
            <span className="mt-1.5 text-[0.88rem] text-[#C9CEE6]">Backlog · Bugs · Features · QA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
