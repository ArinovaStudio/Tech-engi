"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS, type Testimonial } from "@/lib/content";

function FiveStars({ size = 14 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-[#F59E0B]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, idx) => (
        <svg
          key={idx}
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 00-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.07 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.279-3.957z" />
        </svg>
      ))}
    </span>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <article className="w-[310px] sm:w-[360px] shrink-0 rounded-2xl border border-[#EAECF2] bg-white p-6 text-ink shadow-[0_2px_14px_rgba(10,15,44,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F0B31E]/70 hover:shadow-[0_14px_34px_rgba(10,15,44,0.09)] flex flex-col justify-between">
      <div>
        <h3 className="text-[15px] font-bold tracking-tight text-ink">
          {item.title}
        </h3>

        <div className="mt-2 flex items-center gap-2">
          <FiveStars size={13} />
          <span className="font-mono text-[11px] font-medium text-ink-faint">
            {item.tag}
          </span>
        </div>

        <p className="mt-3.5 text-[13.5px] leading-[1.65] text-ink-soft">
          {item.quote}
        </p>
      </div>

      <div className="mt-5 flex items-center gap-2.5 pt-1">
        <span
          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold ${item.avatarTone}`}
        >
          {item.initial}
        </span>
        <div className="min-w-0 leading-tight">
          <span className="text-[13px] font-semibold text-ink">
            {item.name}
          </span>
          <span className="mx-1.5 text-ink-faint">·</span>
          <span className="text-[12px] text-ink-mute">{item.role}</span>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const rowOne = TESTIMONIALS.slice(0, 4);
  const rowTwo = TESTIMONIALS.slice(4, 8);

  return (
    <section
      id="testimonials"
      className="cv-auto border-t border-line-soft bg-[#F7F8FA] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Centered Header with Scroll Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-navy font-mono text-sm font-bold text-gold shadow-[0_6px_18px_rgba(10,15,44,0.18)]"
        >
          {"{ }"}
        </motion.div>

        <h2 className="text-[1.85rem] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[2.45rem]">
          Stories from teams who shipped on time
        </h2>

        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-mute sm:text-base">
          Real reviews from founders, product leads, and verified engineers who needed code fixed fast without hiring delays.
        </p>

        {/* Rating Summary Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#E6E8F0] bg-white px-4 py-2 text-[13px] font-semibold text-ink shadow-[0_2px_10px_rgba(10,15,44,0.04)]"
        >
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-navy font-mono text-[10px] font-bold text-gold">
            TE
          </span>
          <span className="font-bold">4.9</span>
          <FiveStars size={14} />
          <span className="text-ink-mute font-medium">· 200+ delivered projects</span>
        </motion.div>
      </motion.div>

      {/* Animated Two-Row Staggered Marquee */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative mt-11 sm:mt-14 space-y-4 sm:space-y-5"
      >
        {/* Soft Left/Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-28 bg-gradient-to-r from-[#F7F8FA] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-28 bg-gradient-to-l from-[#F7F8FA] to-transparent"
        />

        {/* Row 1 (scrolls left, pauses on hover) */}
        <div className="group flex overflow-hidden py-2">
          <div className="te-marquee-left gap-4 sm:gap-5 pr-4 sm:pr-5">
            {rowOne.map((item) => (
              <TestimonialCard key={`r1a-${item.name}`} item={item} />
            ))}
            {rowOne.map((item) => (
              <TestimonialCard key={`r1b-${item.name}`} item={item} />
            ))}
          </div>
        </div>

        {/* Row 2 (scrolls right, pauses on hover) */}
        <div className="group flex overflow-hidden py-2">
          <div className="te-marquee-right gap-4 sm:gap-5 pr-4 sm:pr-5">
            {rowTwo.map((item) => (
              <TestimonialCard key={`r2a-${item.name}`} item={item} />
            ))}
            {rowTwo.map((item) => (
              <TestimonialCard key={`r2b-${item.name}`} item={item} />
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
