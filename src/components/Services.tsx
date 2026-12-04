"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useState } from "react";
import type { Copy } from "@/lib/content";
import { SERVICE_IMAGES } from "@/lib/accents";
import { useDwellProgress } from "@/hooks/useDwellProgress";
import { MaskIcon } from "./ui";

const ITEMS = [
  { n: "01", title: "services.1.title", text: "services.1.text", icon: "cup" as const },
  { n: "02", title: "services.2.title", text: "services.2.text", icon: "video" as const },
  { n: "03", title: "services.3.title", text: "services.3.text", icon: "mobile" as const },
  { n: "04", title: "services.4.title", text: "services.4.text", icon: "club" as const },
] as const;

const DWELL_MS = 7000;

const TEXT_ACCENT = ["text-brand", "text-service-green", "text-service-purple", "text-service-blue"] as const;

function twoLines(value: string): [string, string] {
  const space = value.indexOf(" ");
  if (space === -1) return [value, "\u00a0"];
  return [value.slice(0, space), value.slice(space + 1)];
}

export default function Services({ copy }: { copy: Copy }) {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const [wide, setWide] = useState(true);
  const baseId = useId();

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const apply = () => setWide(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  const advance = useCallback(() => {
    setActive((value) => (value + 1) % ITEMS.length);
  }, []);

  const progress = useDwellProgress(active, paused || !wide, DWELL_MS, advance);

  return (
    <section id="services" aria-labelledby="services-title" className="overflow-x-clip bg-canvas py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto w-full max-w-[828px] overflow-hidden">
          <Image
            src="/brand/decor/services-splash.svg"
            alt=""
            width={849}
            height={569}
            aria-hidden
            className="pointer-events-none absolute -left-5 -top-[130px] hidden h-[569px] w-[849px] max-w-none lg:block"
          />
          <h2 id="services-title" className="relative text-center font-display text-[clamp(2.75rem,5vw,5rem)] uppercase italic leading-[1.1] text-ink-strong">
            <span className="block">{copy["services.title1"]}</span>
            <span className="block text-brand">{copy["services.title2"]}</span>
          </h2>
        </div>
        <p className="mt-12 hidden w-full text-center text-lg font-light leading-6 text-ink-strong lg:block">{copy["services.subtitle"]}</p>

        <div
          role="tablist"
          aria-label={copy["services.title1"]}
          className="mt-10 flex flex-col gap-3 lg:flex-row lg:gap-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {ITEMS.map((item, index) => {
            const selected = index === active;
            const textAccent = TEXT_ACCENT[index];
            const [titleLine1, titleLine2] = twoLines(copy[item.title]);
            return (
              <div
                key={item.n}
                data-active={selected ? "true" : "false"}
                className={`service-panel service-panel--${index} relative min-w-0 overflow-hidden rounded-[28px] border border-[#1d2a36] lg:h-[34rem] lg:shrink-0 lg:basis-[13.5rem] ${selected ? "lg:grow" : "lg:grow-0"}`}
              >
                <span className="service-glow-top" aria-hidden />
                <span className="service-glow-side" aria-hidden />
                <span className="service-glow-bottom" aria-hidden />
                <div className="relative z-[1] p-4 lg:hidden">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    className="flex w-full items-center gap-3 text-start"
                    onClick={() => setActive(index)}
                  >
                    <span className="relative inline-flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-[28%] border-2 border-[color-mix(in_srgb,var(--service-accent)_20%,transparent)]">
                      <span className="service-icon-glow" aria-hidden />
                      <MaskIcon name={item.icon} className="relative z-[1] size-7" colorClass={textAccent} />
                    </span>
                    <span className="flex-1 font-ui text-[15px] font-extrabold uppercase leading-[1.15] tracking-wide text-white">
                      <span className="block">{titleLine1}</span>
                      {titleLine2.trim() ? <span className="block">{titleLine2}</span> : null}
                    </span>
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-[var(--service-accent)] bg-[#10141c] text-[var(--service-accent)]">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden className="rotate-90">
                        <path d="M8.91 19.92L15.43 13.4C16.2 12.63 16.2 11.37 15.43 10.6L8.91 4.08" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>
                  {selected ? (
                    <>
                      <p className="mt-3 text-sm font-light leading-6 text-ink">{copy[item.text]}</p>
                      <Image src={SERVICE_IMAGES[index]} alt="" width={518} height={363} className="mt-4 block h-auto w-full rounded-xl border border-white/15" />
                    </>
                  ) : null}
                </div>
                <div className={`relative z-[1] hidden h-full p-5 lg:p-6 ${selected ? "lg:grid lg:grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[158px_minmax(0,1fr)] lg:gap-x-6" : "lg:flex lg:flex-col"}`}>
                  <button
                    id={`${baseId}-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${baseId}-panel-${index}`}
                    className="flex w-[158px] shrink-0 cursor-pointer flex-col text-start"
                    onClick={() => setActive(index)}
                  >
                    <span className={`font-display text-[3.5rem] leading-[64px] ${textAccent}`}>{item.n}</span>
                    <span className="relative mt-5 inline-flex size-16 items-center justify-center overflow-hidden rounded-[28%] border-2 border-[color-mix(in_srgb,var(--service-accent)_20%,transparent)]">
                      <span className="service-icon-glow" aria-hidden />
                      <MaskIcon name={item.icon} className="relative z-[1] size-8" colorClass={textAccent} />
                    </span>
                    <span className="mt-5 block min-h-[76px] font-display text-[2rem] uppercase leading-[38px] text-ink-strong">
                      <span className="block">{titleLine1}</span>
                      <span className="block">{titleLine2}</span>
                    </span>
                    <span className="mt-3 h-0.5 w-12 bg-[var(--service-accent)]" />
                    <span className="mt-3 line-clamp-5 w-[158px] text-base font-light leading-6 text-ink-strong">{copy[item.text]}</span>
                  </button>

                  {selected ? (
                    <div
                      id={`${baseId}-panel-${index}`}
                      role="tabpanel"
                      aria-labelledby={`${baseId}-tab-${index}`}
                      className="relative mt-4 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:flex lg:h-full lg:items-center lg:ps-2"
                    >
                      <div key={active} className="service-media-grow w-full overflow-hidden rounded-xl border border-white/40">
                        <Image
                          src={SERVICE_IMAGES[index]}
                          alt=""
                          width={518}
                          height={363}
                          className="block h-auto w-full"
                        />
                      </div>
                    </div>
                  ) : null}

                  <button
                    type="button"
                    className={`z-[1] mt-4 flex size-10 cursor-pointer items-center justify-center self-end rounded-full border border-[var(--service-accent)] bg-[#10141c] text-[var(--service-accent)] lg:col-start-1 lg:row-start-2 lg:size-12 ${selected ? "" : "mx-auto mt-auto"}`}
                    aria-label={copy["services.title2"]}
                    onClick={() => setActive((value) => (value + 1) % ITEMS.length)}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden className="rtl:rotate-180">
                      <path d="M8.91 19.92L15.43 13.4C16.2 12.63 16.2 11.37 15.43 10.6L8.91 4.08" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {selected ? (
                    <div
                      className="service-meter relative z-[1] mt-4 h-1 w-full self-center rounded-full bg-white/15 lg:col-start-2 lg:row-start-2 lg:ms-2"
                      style={{ ["--meter" as string]: `${progress}%` }}
                    >
                      <span className="service-meter-fill absolute inset-y-0 start-0 rounded-full bg-[var(--service-accent)]">
                        <span className="absolute end-0 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-white ltr:translate-x-1/2 rtl:-translate-x-1/2" />
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}