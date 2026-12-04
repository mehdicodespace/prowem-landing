"use client";

import { useId, useState } from "react";
import type { Copy } from "@/lib/content";

const ITEMS = ["1", "2", "3"] as const;

function titleRows(value: string): [string, string] {
  const lower = value.toLowerCase();
  for (const cut of [" about ", " zur ", " حول "]) {
    const index = lower.indexOf(cut);
    if (index !== -1) return [value.slice(0, index), value.slice(index + 1)];
  }
  return [value, ""];
}

export default function Faq({ copy }: { copy: Copy }) {
  const [open, setOpen] = useState<string | null>(null);
  const baseId = useId();
  const [titleLine1, titleLine2] = titleRows(copy["faq.title"]);

  return (
    <section id="faq" aria-labelledby="faq-title" className="faq-grid-bg py-16 sm:py-24">
      <div className="mx-auto grid w-full max-w-[1520px] items-start gap-10 px-4 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-20 lg:px-8">
        <div className="text-center lg:text-start">
          <p className="font-ui text-xs font-bold uppercase tracking-[0.22em] text-brand">{copy["faq.eyebrow"]}</p>
          <h2 id="faq-title" className="mt-4 font-display text-[clamp(2.15rem,3.5vw,3.85rem)] uppercase leading-[0.92] tracking-wide text-white">
            <span className="block lg:whitespace-nowrap">{titleLine1}</span>
            {titleLine2 ? <span className="block lg:whitespace-nowrap">{titleLine2}</span> : null}
          </h2>
        </div>
        <div className="faq-list flex flex-col gap-4">
          {ITEMS.map((item, index) => {
            const expanded = open === item;
            const panelId = `${baseId}-panel-${item}`;
            const buttonId = `${baseId}-button-${item}`;
            const number = String(index + 1).padStart(2, "0");
            return (
              <div key={item} className="rounded-2xl border border-white/10 bg-[#12161c]/90">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-start sm:px-7"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setOpen(expanded ? null : item)}
                  >
                    <span className="font-ui text-lg font-extrabold text-brand">{number}</span>
                    <span className="flex-1 font-ui text-base font-semibold uppercase tracking-wide text-white sm:text-lg">{copy[`faq.${item}.q`]}</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden className={`shrink-0 text-white transition-transform duration-300 ease-out ${expanded ? "rotate-180" : ""}`}>
                      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} className="faq-panel" data-open={expanded ? "true" : "false"} inert={!expanded}>
                  <div className="faq-panel-inner">
                    <p className="faq-answer px-5 pb-5 ps-16 text-sm leading-7 text-ink sm:px-7 sm:ps-16">{copy[`faq.${item}.a`]}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}