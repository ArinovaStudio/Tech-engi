import { PROTECTION, TAKE_HOME } from "@/lib/content";
import BudgetCalculator from "./BudgetCalculator";
import SectionHead from "./SectionHead";

export default function Pricing() {
  return (
    <section id="pricing" className="cv-auto border-y border-line-soft bg-paper">
      <div className="mx-auto flex max-w-page flex-col gap-7 px-4 py-16 sm:px-6 lg:py-24">
        <SectionHead tag="// 08 pricing & protection" title="Your budget is the price. Not a rupee more." />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_1fr]">
          <BudgetCalculator />
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line-faint min-[480px]:grid-cols-2">
            {PROTECTION.map((p) => (
              <div key={p.t} className="bg-white p-5 text-ink">
                <b>{p.t}</b>
                <br />
                <span className="text-[0.9rem] text-ink-mute">{p.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.25fr_1fr]">
          <div className="flex min-w-0 flex-col gap-3.5 rounded-xl border border-line bg-white p-5 text-ink sm:p-[26px]">
            <span className="font-mono text-[0.8rem] text-ink-mute">what the engineer takes home on ₹50,000</span>
            <dl className="flex flex-col text-[0.92rem]">
              {TAKE_HOME.map((r) => (
                <div
                  key={r.l}
                  className={`flex justify-between gap-2 border-b border-line-faint py-2.5 last:border-0 ${
                    r.best ? "font-extrabold text-gold-ink" : r.strong ? "font-bold text-ink" : "text-ink-mute"
                  }`}
                >
                  <dt>{r.l}</dt>
                  <dd className="font-mono">{r.v}</dd>
                </div>
              ))}
            </dl>
            <span className="text-[0.82rem] text-ink-mute">Fees come from the engineer&apos;s payout, never from you. Payment gateway charges apply.</span>
          </div>
          <div className="flex min-w-0 flex-col justify-center gap-2.5">
            <span className="text-[1.2rem] font-extrabold leading-snug text-ink sm:text-[1.3rem]">Fair to engineers means better engineers stay.</span>
            <span className="text-ink-mute">
              Engineers keep 97% on their first project and 95% after, so the people working on your project aren&apos;t cutting corners to cover fees.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
