"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Copy } from "@/lib/content";
import type { Locale } from "@/lib/locales";
import LanguageSwitcher from "./LanguageSwitcher";

const NAV = [
  { key: "nav.lifecycle", href: "#lifecycle" },
  { key: "nav.services", href: "#services" },
  { key: "nav.clubs", href: "#organized" },
  { key: "nav.why", href: "#paperwork" },
  { key: "nav.events", href: "#events" },
  { key: "nav.plans", href: "#cta" },
  { key: "nav.faq", href: "#faq" },
] as const;

const UI = {
  en: { menu: "Open menu", close: "Close menu", language: "Language", home: "Prowem home", primary: "Primary" },
  de: { menu: "Menü öffnen", close: "Menü schließen", language: "Sprache", home: "Prowem Startseite", primary: "Hauptnavigation" },
  ar: { menu: "فتح القائمة", close: "إغلاق القائمة", language: "اللغة", home: "الصفحة الرئيسية لـ Prowem", primary: "التنقل الرئيسي" },
} as const;

export default function Header({ locale, copy }: { locale: Locale; copy: Copy }) {
  const [open, setOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const [closing, setClosing] = useState(false);
  const [desktopNav, setDesktopNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const openedAt = useRef(0);
  const menuId = useId();
  const ui = UI[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1180px)");
    const apply = () => {
      const wide = query.matches;
      setDesktopNav(wide);
      if (wide) {
        setOpen(false);
        setPresent(false);
        setClosing(false);
      }
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!present) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setClosing(true);
      }
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [present]);

  useEffect(() => {
    if (!closing) return;
    const id = window.setTimeout(() => {
      setPresent(false);
      setClosing(false);
    }, 280);
    return () => window.clearTimeout(id);
  }, [closing]);

  function openMenu() {
    openedAt.current = performance.now();
    setClosing(false);
    setPresent(true);
    setOpen(true);
  }

  function closeMenu() {
    if (!open || performance.now() - openedAt.current < 450) return;
    setOpen(false);
    setClosing(true);
  }

  const links = NAV.map((item) => (
    <li key={item.key}>
      <Link
        href={`/${locale}${item.href}`}
        className="block cursor-pointer whitespace-nowrap border-b border-white/10 py-3.5 font-ui text-base font-semibold text-white/90 transition hover:text-white min-[1180px]:border-0 min-[1180px]:py-0 min-[1180px]:text-sm"
        onClick={closeMenu}
      >
        {copy[item.key]}
      </Link>
    </li>
  ));

  return (
    <header className={`pointer-events-none fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${scrolled ? "bg-[#091017]/90 shadow-[0_8px_24px_rgba(0,0,0,0.28)] backdrop-blur-md" : ""}`}>
      <div className="pointer-events-auto mx-auto flex h-16 w-full max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-6 md:h-[100px] lg:px-8">
        <div className="flex min-w-0 items-center">
          <Link href={`/${locale}`} className="min-w-0 shrink" aria-label={ui.home}>
            <Image src="/brand/logos/prowem.svg" alt="Prowem" width={217} height={40} priority className="h-8 w-auto max-w-[8.5rem] sm:max-w-none lg:h-10" />
          </Link>
          <nav aria-label={ui.primary} className="ms-[clamp(1.5rem,5vw,4.5rem)] hidden min-[1180px]:block">
            <ul className="flex items-center gap-8">{links}</ul>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <LanguageSwitcher locale={locale} />
          <Link
            href={`/dashboard?lang=${locale}`}
            className="hidden h-11 cursor-pointer items-center rounded-full bg-brand px-6 font-ui text-sm font-bold text-on-accent md:inline-flex"
          >
            {copy["nav.cta"]}
          </Link>
          <button
            type="button"
            className="inline-flex size-10 cursor-pointer items-center justify-center min-[1180px]:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={openMenu}
            onPointerDown={(event) => {
              if (event.pointerType !== "touch") return;
              event.preventDefault();
              openMenu();
            }}
          >
            <span className="sr-only">{open ? ui.close : ui.menu}</span>
            <span aria-hidden className="flex w-5 flex-col gap-1.5">
              <span className="h-0.5 bg-white" />
              <span className="h-0.5 bg-white" />
              <span className="h-0.5 bg-white" />
            </span>
          </button>
        </div>
      </div>

      {present && !desktopNav
        ? createPortal(
            <div className="pointer-events-auto fixed inset-0 z-[80]">
              <button
                type="button"
                className={`menu-overlay absolute inset-0 bg-black/70 ${closing ? "is-closing" : ""}`}
                aria-label={ui.close}
                onClick={closeMenu}
              />
              <nav id={menuId} className={`menu-panel absolute inset-y-0 start-0 flex h-full w-[min(86vw,22rem)] flex-col bg-[#101923] px-6 pb-8 pt-6 shadow-[8px_0_40px_rgba(0,0,0,0.45)] ${closing ? "is-closing" : ""}`}>
                <div className="mb-6 flex items-center justify-between">
                  <Image src="/brand/logos/prowem.svg" alt="" width={140} height={26} className="h-7 w-auto" />
                  <button type="button" className="inline-flex size-10 items-center justify-center text-white" onClick={closeMenu}>
                    <span className="sr-only">{ui.close}</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <ul className="flex flex-col">{links}</ul>
                <div className="mt-auto flex flex-col gap-5 pt-8">
                  <Link href={`/dashboard?lang=${locale}`} className="inline-flex h-[3.25rem] items-center justify-center rounded-full bg-brand font-ui text-[15px] font-bold text-on-accent" onClick={closeMenu}>
                    {copy["nav.cta"]}
                  </Link>
                </div>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}