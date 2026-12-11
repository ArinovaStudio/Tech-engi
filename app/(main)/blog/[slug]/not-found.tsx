"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bug,
  Home,
  ShieldCheck,
  Terminal,
} from "lucide-react";

import Header from "@/components/saas/Header";
import Footer from "@/components/saas/Footer";
import { figtree } from "@/components/saas/fonts";

type LineKind = "cmd" | "out" | "err" | "ok" | "dim";
interface TermLine {
  kind: LineKind;
  text: string;
}

const SUGGESTED = [
  {
    href: "/blog/cost-to-hire-developer-fix-bug-india",
    tag: "Hiring & Costs",
    title: "How Much Does It Cost to Hire a Developer or Fix a Bug in India?",
    meta: "7 min read",
  },
  {
    href: "/blog/how-to-fix-code-without-ai",
    tag: "Bug Fixing",
    title: "How to Fix Your Code Without AI: A Human Debugging Method",
    meta: "8 min read",
  },
  {
    href: "/blog/developer-left-unfinished-project",
    tag: "Freelance Safety",
    title: "My Developer Left and the Project Is Unfinished: How to Get It Finished",
    meta: "7 min read",
  },
];

const LINE_COLORS: Record<LineKind, string> = {
  cmd: "text-slate-100",
  out: "text-slate-300",
  err: "text-rose-400",
  ok: "text-emerald-400",
  dim: "text-slate-500",
};

export default function BlogNotFound() {
  const pathname = usePathname();

  // Slug the visitor tried to open (last path segment), shown inside the terminal
  const slug = useMemo(() => {
    const last = (pathname || "").split("/").filter(Boolean).pop() || "unknown";
    let decoded = last;
    try {
      decoded = decodeURIComponent(last);
    } catch {
      /* keep raw value */
    }
    return decoded.length > 38 ? `${decoded.slice(0, 35)}...` : decoded;
  }, [pathname]);

  const lines: TermLine[] = useMemo(
    () => [
      { kind: "cmd", text: `curl -I techengi.in/blog/${slug}` },
      { kind: "err", text: "HTTP/2 404 Not Found" },
      { kind: "out", text: "x-error: ARTICLE_NOT_FOUND" },
      { kind: "cmd", text: `grep -r "${slug}" ./articles` },
      { kind: "err", text: "0 matches. Did the slug change?" },
      { kind: "cmd", text: "techengi suggest --similar" },
      { kind: "ok", text: "✔ 3 related guides found below" },
    ],
    [slug]
  );

  // Typewriter-style reveal, line by line (instant if reduced motion is on)
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setVisible(lines.length);
      return;
    }
    setVisible(0);
    const id = setInterval(() => {
      setVisible((v) => {
        if (v >= lines.length) {
          clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, 520);
    return () => clearInterval(id);
  }, [lines]);

  return (
    <div
      className={`saas-root ${figtree.variable} min-h-screen w-full overflow-x-clip bg-saas-bg`}
    >
      <Header />

      <main className="w-full">
        {/* ============================ HERO ============================ */}
        <section className="dot-grid relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="section-glow" />

          <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:px-8">
            {/* ---------- Left: message ---------- */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-saas-line bg-white/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-saas-ink shadow-sm backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500" />
                </span>
                HTTP 404 · ARTICLE_NOT_FOUND
              </span>

              <h1 className="mt-6 text-balance text-[clamp(2.4rem,5.5vw,4rem)] font-bold leading-[1.05] tracking-tight text-saas-ink">
                <span className="bg-gradient-to-r from-saas-accent to-blue-500 bg-clip-text text-transparent">
                  404:
                </span>{" "}
                this page failed to compile.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-saas-tx sm:text-lg">
                We looked through every article and found nothing at{" "}
                <code className="rounded-md border border-saas-line bg-white px-1.5 py-0.5 font-mono text-[13px] font-semibold text-saas-ink">
                  /blog/{slug}
                </code>
                . The link may be mistyped, or the article was renamed or
                moved.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/blog"
                  className="btn inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                >
                  <ArrowLeft size={16} />
                  Back to all articles
                </Link>
                <Link
                  href="/"
                  className="btn-outline inline-flex w-full items-center justify-center gap-2 sm:w-auto"
                >
                  <Home size={16} />
                  Go to homepage
                </Link>
              </div>

              {/* Debug checklist */}
              <div className="mt-10 max-w-xl rounded-2xl border border-saas-line bg-white/80 p-5 shadow-sm backdrop-blur-md">
                <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-saas-mut">
                  <Bug size={14} className="text-saas-accent" />
                  Debug checklist
                </p>
                <ul className="mt-3 space-y-2 text-sm text-saas-tx">
                  {[
                    "Check the URL for typos or missing hyphens.",
                    "The article may have been renamed or unpublished.",
                    "Pick a related guide from the list below.",
                  ].map((item, i) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-saas-icon-bg font-mono text-[11px] font-bold text-saas-accent">
                        {i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ---------- Right: terminal ---------- */}
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-saas-accent/25 via-blue-500/15 to-transparent blur-3xl"
              />

              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0b1020] shadow-2xl shadow-slate-900/30">
                {/* Title bar */}
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-rose-400/90" />
                  <span className="h-3 w-3 rounded-full bg-amber-300/90" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
                  <span className="ml-3 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <Terminal size={12} />
                    bash - techengi.in/blog
                  </span>
                </div>

                {/* Body */}
                <div
                  className="min-h-[300px] space-y-1.5 px-5 py-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]"
                  role="img"
                  aria-label={`Terminal output: HTTP 404, no article found for ${slug}`}
                >
                  {lines.slice(0, visible).map((line, i) => (
                    <p key={i} className={`break-all ${LINE_COLORS[line.kind]}`}>
                      {line.kind === "cmd" && (
                        <span className="mr-2 select-none text-emerald-400">
                          $
                        </span>
                      )}
                      {line.text}
                    </p>
                  ))}

                  {/* Prompt with blinking cursor */}
                  <p className="text-slate-100">
                    <span className="mr-2 select-none text-emerald-400">$</span>
                    <span className="inline-block h-[1.05em] w-[0.55em] translate-y-[3px] animate-pulse bg-saas-accent" />
                  </p>
                </div>
              </div>

              <p className="mt-3 text-center font-mono text-[11px] text-saas-mut">
                // nothing here, but the right guide is one click away
              </p>
            </div>
          </div>
        </section>

        {/* ============================ SUGGESTED ============================ */}
        <section className="border-t border-saas-line/80 bg-white/50 py-14 sm:py-16">
          <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-saas-accent">
                  Suggested fixes
                </p>
                <h2 className="mt-1 text-2xl font-bold text-saas-ink">
                  Try one of these guides instead
                </h2>
              </div>
              <Link
                href="/blog"
                className="flex items-center gap-1 text-xs font-semibold text-saas-accent hover:underline"
              >
                View all articles
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SUGGESTED.map((post) => (
                <Link
                  key={post.href}
                  href={post.href}
                  className="group flex flex-col justify-between rounded-3xl border border-saas-line bg-white p-6 shadow-saas-card transition duration-200 hover:-translate-y-1 hover:shadow-saas-card-hover"
                >
                  <div>
                    <span className="rounded-full bg-saas-icon-bg px-3 py-1 text-[11px] font-semibold text-saas-accent">
                      {post.tag}
                    </span>
                    <h3 className="mt-4 line-clamp-3 text-base font-bold text-saas-ink transition-colors group-hover:text-saas-accent">
                      {post.title}
                    </h3>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-saas-line/60 pt-4 text-xs text-saas-mut">
                    <span>{post.meta}</span>
                    <span className="font-semibold text-saas-accent transition-transform group-hover:translate-x-0.5">
                      Read guide →
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Engineer CTA strip */}
            <div className="mt-12 flex flex-col items-start justify-between gap-5 rounded-3xl border border-saas-line bg-gradient-to-br from-saas-nav to-[#1a2548] p-6 text-white shadow-saas-card sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                    ₹3,480 / Day
                  </span>
                  <ShieldCheck size={16} className="text-emerald-400" />
                </div>
                <h3 className="mt-3 text-lg font-bold leading-snug text-white">
                  Stuck on a real bug, not just a broken link?
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/70">
                  Book a verified Tech Engi engineer as your co-worker for a
                  day and clear the task list.
                </p>
              </div>
              <Link
                href="/blog/hire-coworker-for-a-day-3480"
                className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saas-accent px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-600 sm:w-auto"
              >
                <span>Book for ₹3,480</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}