"use client";

import { useDwellProgress } from "@/hooks/useDwellProgress";
import type { Locale } from "@/lib/locales";

function controlLabel(locale: Locale, direction: "prev" | "next") {
  if (locale === "ar") return direction === "prev" ? "الشريحة السابقة" : "الشريحة التالية";
  if (locale === "de") return direction === "prev" ? "Vorherige Folie" : "Nächste Folie";
  return direction === "prev" ? "Previous slide" : "Next slide";
}

export default function HeroSlideTimer({
  locale,
  index,
  slideCount,
  accent,
  dwellMs,
  onAdvance,
  onGo,
}: {
  locale: Locale;
  index: number;
  slideCount: number;
  accent: string;
  dwellMs: number;
  onAdvance: () => void;
  onGo: (next: number) => void;
}) {
  const progress = useDwellProgress(index, false, dwellMs, onAdvance);

  return (
    <div className="hero-timer pointer-events-auto hidden xl:block">
      <div className="hero-timer-row">
        <button type="button" className="hero-control" aria-label={controlLabel(locale, "prev")} onClick={() => onGo(index - 1)}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden className="rtl:rotate-180">
            <path d="M14.75 7 10 12l4.75 5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="hero-timer-count flex min-w-[6.5rem] items-baseline justify-center tabular-nums">
          <span className="hero-timer-current font-display text-[2.4rem] leading-none text-[var(--hero-accent)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="mx-1.5 font-ui text-[17px] font-medium text-white/70">/</span>
          <span className="font-ui text-[17px] font-semibold text-white/85">{String(slideCount).padStart(2, "0")}</span>
        </span>
        <button type="button" className="hero-control" aria-label={controlLabel(locale, "next")} onClick={() => onGo(index + 1)}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden className="rtl:rotate-180">
            <path d="M9.25 7 14 12l-4.75 5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div className="hero-timer-track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress)} aria-hidden>
        <div className="hero-timer-fill" style={{ width: `${progress}%`, backgroundColor: accent }} />
      </div>
    </div>
  );
}