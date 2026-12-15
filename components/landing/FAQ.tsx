import { FAQS } from "@/lib/content";

// Native <details>: opens and closes with zero JavaScript.
export default function FAQ() {
  return (
    <section id="faq" className="cv-auto bg-white">
      <div className="mx-auto flex max-w-[860px] flex-col gap-2 px-4 py-16 sm:px-6 lg:py-24">
        <span className="font-mono text-[0.8rem] text-gold-ink">{"// 11 faq"}</span>
        <h2 className="mb-3 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.2rem]">Questions before you post</h2>
        {FAQS.map((f) => (
          <details key={f.q} className="group border-b border-line-soft py-4">
            <summary className="flex min-h-11 items-center justify-between gap-4 font-bold text-ink">
              {f.q}
              <span aria-hidden="true" className="font-mono text-ink-faint transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2.5 text-ink-mute">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
