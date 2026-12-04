"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useState, type CSSProperties } from "react";
import type { Copy } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import { useDwellProgress } from "@/hooks/useDwellProgress";
import { MaskIcon, RichTitle } from "./ui";

const SLIDES = [
  { desktop: "/brand/hero/management.webp", mobile: "/brand/hero/management-mobile.webp", accent: "#ff6249", icon: "cup", feature: "hero.feature.1" },
  { desktop: "/brand/hero/streaming.webp", mobile: "/brand/hero/streaming.webp", accent: "#3ddc84", icon: "video", feature: "hero.feature.2" },
  { desktop: "/brand/hero/social.webp", mobile: "/brand/hero/social.webp", accent: "#b06bff", icon: "mobile", feature: "hero.feature.3" },
  { desktop: "/brand/hero/digital.webp", mobile: "/brand/hero/digital.webp", accent: "#3b9bff", icon: "club", feature: "hero.feature.4" },
] as const;

const DWELL_MS = 7000;
const SLIDE_KEY = "prowem-hero-slide";

function persistSlide(index: number) {
  window.sessionStorage.setItem(SLIDE_KEY, String(index));
}

function splitLabel(value: string) {
  const index = value.indexOf(" ");
  if (index === -1) return [value];
  return [value.slice(0, index), value.slice(index + 1)];
}

function controlLabel(locale: Locale, direction: "prev" | "next") {
  if (locale === "ar") return direction === "prev" ? "الشريحة السابقة" : "الشريحة التالية";
  if (locale === "de") return direction === "prev" ? "Vorherige Folie" : "Nächste Folie";
  return direction === "prev" ? "Previous slide" : "Next slide";
}

export default function Hero({ locale, copy }: { locale: Locale; copy: Copy }) {
  const [index, setIndex] = useState(0);
  const [compact, setCompact] = useState(false);
  const shown = compact ? 0 : index;
  const slide = SLIDES[shown];

  useLayoutEffect(() => {
    const stored = Number(window.sessionStorage.getItem(SLIDE_KEY));
    if (stored >= 0 && stored < SLIDES.length) setIndex(stored);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1279px)");
    const apply = () => setCompact(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  const advance = useCallback(() => {
    setIndex((value) => {
      const next = (value + 1) % SLIDES.length;
      persistSlide(next);
      return next;
    });
  }, []);
  const progress = useDwellProgress(index, compact, DWELL_MS, advance);

  const go = (next: number) => {
    const value = (next + SLIDES.length) % SLIDES.length;
    persistSlide(value);
    setIndex(value);
  };

  return (
    <section
      className="relative min-h-[680px] overflow-hidden bg-canvas lg:min-h-[920px]"
      aria-labelledby="hero-title"
      style={{ "--hero-accent": slide.accent, transition: "--hero-accent 280ms ease" } as CSSProperties}
    >
      <link rel="preload" as="image" href="/brand/hero/management-mobile.webp" fetchPriority="high" media="(max-width: 767px)" />
      <link rel="preload" as="image" href="/brand/hero/management.webp" fetchPriority="high" media="(min-width: 768px)" />
      {SLIDES.map((item, itemIndex) => (
        <picture key={item.desktop} className={`hero-frame transition-opacity duration-700 ease-out ${itemIndex === shown ? "opacity-100" : "pointer-events-none opacity-0"} ${compact && itemIndex > 0 ? "hidden" : ""}`}>
          <source media="(min-width: 768px)" srcSet={item.desktop} />
          <img
            src={item.mobile}
            alt=""
            width={1672}
            height={941}
            fetchPriority={itemIndex === 0 ? "high" : "low"}
            decoding="async"
            className="hero-photo"
          />
        </picture>
      ))}
      <div className="hero-copy-scrim pointer-events-none absolute inset-y-0 left-0" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 h-[140px] bg-gradient-to-t from-canvas to-transparent" aria-hidden />

      <div className="relative mx-auto flex w-full max-w-[1520px] flex-col px-4 pb-28 pt-[5.75rem] sm:px-6 md:pt-[108px] lg:min-h-[920px] lg:px-8 lg:pb-24">
        <div className="hero-copy w-full max-w-[520px] text-center md:pt-10 md:text-start lg:pt-16 xl:max-w-[560px]">
          <h1 id="hero-title" className="font-display text-[2.35rem] uppercase leading-[0.88] text-white md:text-[clamp(2.7rem,5.4vw,5.25rem)] md:leading-[0.92]">
            <RichTitle value={copy["hero.title"]} />
          </h1>
          <p className="mx-auto mt-2 max-w-[460px] text-[15px] font-light leading-snug text-white/90 md:hidden">{copy["hero.tagline"]}</p>
          <p className="mt-5 hidden max-w-[460px] text-[17px] font-light leading-6 text-white/90 md:block">{copy["hero.subtitle"]}</p>

          <ul id="lifecycle" className="hero-features">
            {SLIDES.map((item, itemIndex) => {
              const active = itemIndex === index;
              return (
                <li key={item.feature} className="flex shrink-0 items-center">
                  {itemIndex > 0 ? <span aria-hidden className="mx-2 hidden h-8 w-px shrink-0 bg-white/25 xl:block" /> : null}
                  <button type="button" className="flex items-center gap-2 text-start" aria-current={active ? "true" : undefined} onClick={() => go(itemIndex)}>
                    <MaskIcon name={item.icon} className="size-8 shrink-0 transition-colors duration-300 ease-out" colorClass="text-[var(--hero-accent)]" />
                    <span className={`font-ui text-[13px] leading-tight transition-colors duration-300 ease-out ${active ? "font-extrabold text-white" : "font-semibold text-[#c5ccd3]"}`}>
                      {splitLabel(copy[item.feature]).map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="mt-2 flex flex-col items-center gap-8 sm:items-start md:mt-10 md:flex-row md:items-center">
            <Link href={`/dashboard?lang=${locale}`} className="inline-flex h-12 w-full max-w-md items-center justify-center gap-3 rounded-full bg-brand pe-5 ps-8 font-ui text-sm font-bold text-on-accent md:w-auto">
              {copy["hero.cta_primary"]}
              <Image src="/brand/icons/arrow.svg" alt="" width={24} height={24} className="rtl:rotate-180" />
            </Link>
            <Link href={`/${locale}#organized`} className="hidden border-b border-white/80 pb-0.5 font-ui text-sm font-semibold text-white md:inline">
              {copy["hero.cta_secondary"]}
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-timer hidden xl:block">
        <div className="flex items-center justify-end gap-1 text-white">
          <button type="button" className="hero-control" aria-label={controlLabel(locale, "prev")} onClick={() => go(index - 1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="rtl:rotate-180">
              <path d="M14.5 6.5 9 12l5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="min-w-[3.25rem] text-center font-ui text-sm font-bold tabular-nums">
            {index + 1}
            <span className="mx-1 font-medium text-white/70">/</span>
            {SLIDES.length}
          </span>
          <button type="button" className="hero-control" aria-label={controlLabel(locale, "next")} onClick={() => go(index + 1)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className="rtl:rotate-180">
              <path d="M9.5 6.5 15 12l-5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div className="mx-1 mt-1 h-px overflow-hidden rounded-full bg-white/35">
          <div className="h-full bg-[var(--hero-accent)]" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </section>
  );
}
