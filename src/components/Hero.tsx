"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Copy } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import HeroSlideTimer from "./HeroSlideTimer";
import { MaskIcon, RichTitle } from "./ui";

const SLIDES = [
  { desktop: "/brand/hero/management.webp", mobile: "/brand/hero/management-mobile.webp", accent: "#ff6249", icon: "cup", feature: "hero.feature.1" },
  { desktop: "/brand/hero/streaming.webp", mobile: "/brand/hero/streaming.webp", accent: "#3ddc84", icon: "video", feature: "hero.feature.2" },
  { desktop: "/brand/hero/social.webp", mobile: "/brand/hero/social.webp", accent: "#b06bff", icon: "mobile", feature: "hero.feature.3" },
  { desktop: "/brand/hero/digital.webp", mobile: "/brand/hero/digital.webp", accent: "#3b9bff", icon: "club", feature: "hero.feature.4" },
] as const;

const DWELL_MS = 7000;

function splitLabel(value: string) {
  const index = value.indexOf(" ");
  if (index === -1) return [value];
  return [value.slice(0, index), value.slice(index + 1)];
}

export default function Hero({ locale, copy }: { locale: Locale; copy: Copy }) {
  const [index, setIndex] = useState(0);
  const [compact, setCompact] = useState(false);
  const compactRef = useRef(compact);
  compactRef.current = compact;
  const shown = compact ? 0 : index;
  const slide = SLIDES[shown];

  useEffect(() => {
    setIndex(0);
  }, [locale]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 1279px)");
    const apply = () => setCompact(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  const advance = useCallback(() => {
    if (compactRef.current) return;
    setIndex((value) => (value + 1) % SLIDES.length);
  }, []);

  const go = (next: number) => {
    setIndex((next + SLIDES.length) % SLIDES.length);
  };

  return (
    <section
      className="relative min-h-[680px] overflow-hidden bg-canvas lg:min-h-[920px]"
      aria-labelledby="hero-title"
      style={{ "--hero-accent": slide.accent, transition: "--hero-accent 280ms ease" } as CSSProperties}
    >
      {SLIDES.map((item, itemIndex) => (
        <picture key={item.desktop} className={`hero-frame pointer-events-none transition-opacity duration-700 ease-out ${itemIndex === shown ? "opacity-100" : "opacity-0"} ${compact && itemIndex > 0 ? "hidden" : ""}`}>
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
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[120px] bg-gradient-to-t from-canvas to-transparent" aria-hidden />

      <div className="relative z-10 mx-auto flex w-full max-w-[1520px] flex-col px-4 pb-28 pt-[5.75rem] sm:px-6 md:pt-[108px] lg:min-h-[920px] lg:px-8 lg:pb-24">
        <div className="hero-copy w-full max-w-[520px] text-center md:pt-10 md:text-start lg:pt-16 xl:max-w-[560px]">
          <h1 id="hero-title" className="font-display text-[2.45rem] uppercase leading-[0.96] text-white md:text-[clamp(2.85rem,5.8vw,5.875rem)] md:leading-[1.02] xl:text-[5.875rem] xl:leading-[1.04]">
            <RichTitle value={copy["hero.title"]} />
          </h1>
          <p className="mx-auto mt-2.5 max-w-[480px] text-[16px] font-light leading-snug text-white/90 md:hidden">{copy["hero.tagline"]}</p>
          <p className="mt-6 hidden max-w-[480px] text-[18px] font-light leading-7 text-white/90 md:mt-7 md:block lg:text-[19px] lg:leading-[1.65]">{copy["hero.subtitle"]}</p>

          <ul id="lifecycle" className="hero-features">
            {SLIDES.map((item, itemIndex) => {
              const active = itemIndex === index;
              return (
                <li key={item.feature} className="flex shrink-0 items-center">
                  {itemIndex > 0 ? <span aria-hidden className="hidden h-9 w-px shrink-0 bg-white/25 xl:mx-3 xl:block" /> : null}
                  <button type="button" className="flex items-center gap-2 text-start" aria-current={active ? "true" : undefined} onClick={() => go(itemIndex)}>
                    <MaskIcon name={item.icon} className="size-9 shrink-0 transition-colors duration-300 ease-out" colorClass="text-[var(--hero-accent)]" />
                    <span className={`font-ui text-[14px] leading-[1.2] transition-colors duration-300 ease-out xl:text-[15px] ${active ? "font-extrabold text-white" : "font-semibold text-[#c5ccd3]"}`}>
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

          <div className="hero-cta-row mt-2 flex flex-col items-center gap-8 sm:items-start md:mt-10 md:flex-row md:items-center">
            <Link href={`/dashboard?lang=${locale}`} className="inline-flex h-14 w-full max-w-md items-center justify-center gap-3 rounded-full bg-brand pe-6 ps-9 font-ui text-base font-bold text-on-accent md:w-auto">
              {copy["hero.cta_primary"]}
              <Image src="/brand/icons/arrow.svg" alt="" width={24} height={24} className="rtl:rotate-180" />
            </Link>
            <Link href={`/${locale}#organized`} className="hidden border-b border-white/80 pb-0.5 font-ui text-[15px] font-semibold text-white md:inline">
              {copy["hero.cta_secondary"]}
            </Link>
          </div>
        </div>
      </div>

      <HeroSlideTimer
        locale={locale}
        index={index}
        slideCount={SLIDES.length}
        accent={slide.accent}
        dwellMs={DWELL_MS}
        onAdvance={advance}
        onGo={go}
      />
    </section>
  );
}
