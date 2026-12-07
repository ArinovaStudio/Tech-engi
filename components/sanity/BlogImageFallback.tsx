"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { Newspaper, Sparkles } from "lucide-react";

interface FallbackImageProps extends Omit<ImageProps, "src" | "onError" | "onLoad"> {
  src?: string | null;
  fallback: React.ReactNode;
}

/**
 * Renders a Next.js Image and switches to `fallback` if `src` is missing or fails to load.
 */
export function FallbackImage({
  src,
  alt,
  fallback,
  ...imageProps
}: FallbackImageProps) {
  const cleanSrc =
    typeof src === "string" && src.trim().length > 0 ? src.trim() : null;
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  const hasError = !cleanSrc || failedSrc === cleanSrc;

  useEffect(() => {
    if (!cleanSrc) return;
    const frameId = requestAnimationFrame(() => {
      const el = imgRef.current;
      if (el && el.complete && el.naturalWidth === 0) {
        setFailedSrc(cleanSrc);
      }
    });
    return () => cancelAnimationFrame(frameId);
  }, [cleanSrc]);

  if (hasError) {
    return <>{fallback}</>;
  }

  return (
    <Image
      ref={imgRef}
      src={cleanSrc}
      alt={alt}
      {...imageProps}
      onError={() => setFailedSrc(cleanSrc)}
      onLoad={(e) => {
        if (e.currentTarget.naturalWidth === 0) {
          setFailedSrc(cleanSrc);
        }
      }}
    />
  );
}

interface BlogImagePlaceholderProps {
  title: string;
  category?: string;
  subtitle?: string;
  variant?: "card" | "hero" | "inline";
}

/**
 * Light-theme text placeholder shown in blog image sections when no image is available or loading fails.
 */
export function BlogImagePlaceholder({
  title,
  category,
  subtitle,
  variant = "card",
}: BlogImagePlaceholderProps) {
  const displayTitle = title?.trim() || "Tech Engi Article";

  if (variant === "hero") {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#fffdf6] via-[#f7f9fd] to-[#eef4ff] p-5 sm:p-8 lg:p-10 text-saas-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#DBA400] via-[#60a5fa] to-[#1257e8]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-60 w-60 rounded-full bg-[#ffe58f]/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-8 h-56 w-56 rounded-full bg-[#bfdbfe]/55 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #1257e8 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#f3d98b] bg-[#faefcd] text-[#9c7300] shadow-2xs">
              <Newspaper size={18} />
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-saas-line bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-saas-ink backdrop-blur-sm">
              <Sparkles size={11} className="text-[#DBA400]" />
              Tech Engi Editorial
            </span>
          </div>
          {category && (
            <span className="rounded-full border border-blue-200/80 bg-blue-50/90 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-[#1257e8]">
              {category}
            </span>
          )}
        </div>

        <div className="relative max-w-2xl">
          <p className="line-clamp-2 sm:line-clamp-3 text-base sm:text-lg lg:text-xl font-bold leading-snug tracking-tight text-saas-ink">
            {displayTitle}
          </p>
          {subtitle && (
            <p className="mt-1.5 line-clamp-2 max-w-xl text-[11px] sm:text-xs text-saas-tx leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (variant === "inline") {
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#fffdf6] via-[#f7f9fd] to-[#eef4ff] p-6 sm:p-8 text-center text-saas-ink">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#DBA400] via-[#60a5fa] to-[#1257e8]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#ffe58f]/45 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#bfdbfe]/50 blur-2xl"
        />
        <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#f3d98b] bg-[#faefcd] text-[#9c7300] shadow-2xs">
          <Newspaper size={18} />
        </span>
        <p className="relative mt-3 max-w-lg line-clamp-2 sm:line-clamp-3 text-xs sm:text-sm font-bold leading-snug text-saas-ink">
          {displayTitle}
        </p>
        {subtitle && (
          <p className="relative mt-1 max-w-md line-clamp-2 text-[11px] text-saas-tx">
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-blue-100/90 bg-gradient-to-br from-[#fffdf6] via-[#f8faff] to-[#eef4ff] p-4 sm:p-5 text-saas-ink shadow-2xs">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#DBA400] via-[#60a5fa] to-[#1257e8]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#ffe58f]/50 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-[#bfdbfe]/50 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #1257e8 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="relative flex items-center justify-between gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#f3d98b] bg-[#faefcd] text-[#9c7300]">
          <Newspaper size={16} />
        </span>
        {category && (
          <span className="truncate rounded-full border border-blue-200/80 bg-blue-50/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#1257e8]">
            {category}
          </span>
        )}
      </div>
      <div className="relative">
        <p className="line-clamp-3 text-xs sm:text-[13px] font-bold leading-snug text-saas-ink">
          {displayTitle}
        </p>
        <span className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-medium text-saas-tx">
          <Sparkles size={10} className="text-[#DBA400]" />
          Tech Engi Engineering
        </span>
      </div>
    </div>
  );
}
