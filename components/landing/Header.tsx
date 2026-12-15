import { LINKS, NAV } from "@/lib/content";

function Logo() {
  return (
    <a href="#top" aria-label="Tech Engi home" className="font-mono text-base font-semibold tracking-wide text-ink no-underline sm:text-[1.05rem]">
      <span className="text-gold-deep">{"{"}</span> TECH·ENGI <span className="text-gold-deep">{"}"}</span>
    </a>
  );
}

// Server component. Mobile menu uses <details>, so it needs zero JavaScript.
export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line-soft bg-white lg:bg-white/90 lg:backdrop-blur">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-6 text-[0.92rem] font-semibold lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="py-1.5 text-ink-mute transition-colors hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 text-[0.92rem] lg:flex">
          <a href={LINKS.login} className="rounded-lg border border-[#D4D8E6] px-3.5 py-2.5 font-bold text-ink hover:border-ink">
            Log in
          </a>
          <a href={LINKS.signup} className="rounded-lg border border-navy bg-navy px-4 py-2.5 font-bold text-white hover:bg-navy-800">
            Sign up
          </a>
        </div>

        <details className="group relative lg:hidden">
          <summary aria-label="Open menu" className="flex h-11 w-11 items-center justify-center rounded-lg border border-line text-ink">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
              <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </summary>
          <div className="absolute right-0 top-[calc(100%+10px)] w-[min(88vw,320px)] rounded-xl border border-line bg-white p-2 shadow-[0_18px_48px_rgba(10,15,44,.12)]">
            <nav aria-label="Mobile" className="flex flex-col">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} className="rounded-lg px-3 py-3 font-semibold text-ink-soft hover:bg-paper">
                  {n.label}
                </a>
              ))}
            </nav>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line-soft pt-3">
              <a href={LINKS.login} className="rounded-lg border border-[#D4D8E6] py-3 text-center font-bold text-ink">
                Log in
              </a>
              <a href={LINKS.signup} className="rounded-lg bg-navy py-3 text-center font-bold text-white">
                Sign up
              </a>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
