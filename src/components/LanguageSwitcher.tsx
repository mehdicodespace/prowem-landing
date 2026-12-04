"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/lib/locales";

const BADGE: Record<Locale, string> = {
  en: "En",
  de: "De",
  ar: "Ar",
};

const MENU_LABEL: Record<Locale, string> = {
  en: "Language",
  de: "Sprache",
  ar: "اللغة",
};

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [canHover, setCanHover] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);
  const menuId = useId();

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const apply = () => setCanHover(query.matches);
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  function openMenu() {
    if (!canHover) return;
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(true);
  }

  function closeMenuSoon() {
    if (!canHover) return;
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 320);
  }

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={openMenu}
      onMouseLeave={closeMenuSoon}
    >
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${MENU_LABEL[locale]}: ${BADGE[locale]}, ${LOCALE_NAMES[locale]}`}
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-sm text-ink-strong transition-colors hover:text-white"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="relative block size-9">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden className="size-full rtl:-scale-x-100">
            <path d="M9.91 18.98A8.5 8.5 0 1 1 18.99 10.13" strokeLinecap="round" />
            <path d="M10.5 2A4.4 8.5 0 0 1 14.9 10.76" strokeLinecap="round" />
            <path d="M10.5 2A4.4 8.5 0 0 0 9.91 18.92" strokeLinecap="round" />
            <path d="M10.5 2v13.28" strokeLinecap="round" />
            <path d="M3.42 5.8h14.16" strokeLinecap="round" />
            <path d="M2 10.5h13.6" strokeLinecap="round" />
            <path d="M3.42 15.2h7.08" strokeLinecap="round" />
          </svg>
          <span aria-hidden className="absolute bottom-0 end-0 text-xs font-semibold leading-none">
            {BADGE[locale]}
          </span>
        </span>
      </button>
      {open ? (
        <div className="absolute end-0 top-full z-20 pt-3">
          <ul id={menuId} role="menu" aria-label={MENU_LABEL[locale]} className="flex min-w-36 flex-col rounded-2xl border border-[#1d2a36] bg-[#101923] p-1 shadow-[0_1px_2px_rgba(0,0,0,0.3),0_1px_3px_rgba(0,0,0,0.2)]">
            {LOCALES.map((item) => {
              const current = item === locale;
              return (
                <li key={item} role="none">
                  <Link
                    href={`/${item}`}
                    scroll={false}
                    hrefLang={item}
                    lang={item}
                    role="menuitem"
                    aria-current={current ? "true" : undefined}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-start text-sm font-medium transition-colors ${current ? "text-brand" : "text-white/55 hover:bg-white/5 hover:text-white"}`}
                  >
                    <span className="w-6 shrink-0 text-xs uppercase">{item}</span>
                    {LOCALE_NAMES[item]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}