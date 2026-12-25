import { LINKS } from "@/lib/content";
import MatchingConsole from "./MatchingConsole";

export default function Hero() {
  return (
    <section className="grid-bg border-b border-line-soft bg-paper">
      <div className="mx-auto grid max-w-page items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pb-[72px] sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12 lg:pt-20">
        <div className="flex min-w-0 flex-col gap-5 sm:gap-[22px]">
          {/* <span className="self-start rounded-md border border-[#E1E4EE] bg-white px-2.5 py-1 font-mono text-[0.72rem] text-ink-mute sm:text-[0.78rem]">
            software · mechanical · pcb · co-worker
          </span> */}
          <h1 className="text-2xl font-extrabold leading-[1.07] tracking-[-0.03em] text-ink sm:text-5xl">
            TechEngi
            <br />
            <span className="text-gold-deep">Fix Vibe Coding Bugs.</span>
            <br />
            Hire Verified Engineers in 2 Hours
          </h1>
          <p className="max-w-[520px] text-base leading-relaxed text-ink-mute sm:text-[1.15rem]">
            A verified engineer on your new product, critical bug or stalled build in about 2 hours. No bidding. 0% client fee. You pay milestone by milestone.
          </p>

          {/* Hero buttons: text and style kept exactly as designed */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={LINKS.shipRequirement}
              className="rounded-[10px] bg-gold px-[26px] py-[15px] text-[1.02rem] font-extrabold text-navy transition-[filter] hover:brightness-95"
            >
              Match me with an engineer →
            </a>
            <a href={LINKS.joinEngineer} className="px-1 py-3 text-base font-bold text-navy underline underline-offset-4 hover:text-gold-deep">
              Join as an Engineer
            </a>
          </div>

          <div className="grid max-w-[520px] grid-cols-3 rounded-[10px] border border-line bg-white">
            {[
              ["~2 hrs", "to a matched engineer"],
              ["0%", "client fee"],
              ["25%", "to start, in escrow"],
            ].map(([v, l], k) => (
              <div key={v} className={`px-3 py-3 sm:px-3.5 ${k < 2 ? "border-r border-line" : ""}`}>
                <div className="font-mono text-base font-semibold text-ink sm:text-[1.1rem]">{v}</div>
                <div className="text-[0.74rem] leading-snug text-ink-mute sm:text-[0.8rem]">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <MatchingConsole />
      </div>
    </section>
  );
}
