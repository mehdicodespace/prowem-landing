"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SelectMenu } from "@/components/SelectMenu";
import type { PublicEvent } from "@/lib/events";
import type { Locale } from "@/lib/locales";

type Notice = { tone: "ok" | "bad"; text: string } | null;

const LOCALES: { value: Locale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "de", label: "Deutsch" },
  { value: "ar", label: "Arabic" },
];

const STATUSES: { value: PublicEvent["status"]; label: string; color: string }[] = [
  { value: "upcoming", label: "Upcoming", color: "#18d96b" },
  { value: "live", label: "Live", color: "#ff6249" },
  { value: "completed", label: "Completed", color: "#02abff" },
];

const fieldClass =
  "h-11 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 text-sm text-ink outline-none transition placeholder:text-white/30 focus:border-brand focus:ring-2 focus:ring-brand/35";

export default function DashboardEditor({
  initialLocale,
  initialTitle,
  initialSubtitle,
  initialEvents,
}: {
  initialLocale: Locale;
  initialTitle: string;
  initialSubtitle: string;
  initialEvents: PublicEvent[];
}) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [appliedLocale, setAppliedLocale] = useState<Locale>(initialLocale);
  const [title, setTitle] = useState(initialTitle);
  const [subtitle, setSubtitle] = useState(initialSubtitle);
  const [events, setEvents] = useState(initialEvents);
  const [notice, setNotice] = useState<Notice>(null);
  const [saving, setSaving] = useState<string | null>(null);
  const [savedKey, setSavedKey] = useState<string | null>(null);
  const loadTicket = useRef(0);
  const requestedLocale = useRef<Locale>(initialLocale);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    if (!savedKey) return;
    const timer = window.setTimeout(() => setSavedKey(null), 2200);
    return () => window.clearTimeout(timer);
  }, [savedKey]);

  function flash(key: string, next: Notice) {
    setNotice(next);
    if (next?.tone === "ok") setSavedKey(key);
  }

  async function load(next: string) {
    const language = next as Locale;
    if (language === requestedLocale.current) return;
    requestedLocale.current = language;
    const ticket = ++loadTicket.current;
    setLocale(language);
    setSaving("locale");
    setNotice(null);
    try {
      const [contentRes, eventsRes] = await Promise.all([
        fetch(`/api/content?locale=${language}`),
        fetch(`/api/events?locale=${language}&status=all`),
      ]);
      if (ticket !== loadTicket.current) return;
      const content = (await contentRes.json()) as { success: boolean; data?: Record<string, string>; error?: string };
      const eventBody = (await eventsRes.json()) as { success: boolean; data?: PublicEvent[]; error?: string };
      if (!contentRes.ok || !content.success || !content.data || !eventsRes.ok || !eventBody.success || !eventBody.data) {
        requestedLocale.current = appliedLocale;
        setLocale(appliedLocale);
        setNotice({ tone: "bad", text: "Could not load this language." });
        return;
      }
      setTitle(content.data["hero.title"] ?? "");
      setSubtitle(content.data["hero.subtitle"] ?? "");
      setEvents(eventBody.data);
      setAppliedLocale(language);
      window.history.replaceState(null, "", `/dashboard?lang=${language}`);
    } catch {
      if (ticket !== loadTicket.current) return;
      requestedLocale.current = appliedLocale;
      setLocale(appliedLocale);
      setNotice({ tone: "bad", text: "Could not load this language." });
    } finally {
      if (ticket === loadTicket.current) setSaving(null);
    }
  }

  async function saveText(key: "hero.title" | "hero.subtitle", value: string) {
    setSaving(key);
    setNotice(null);
    try {
      const response = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, locale: appliedLocale, value }),
      });
      const body = (await response.json()) as { success: boolean; error?: string };
      flash(key, response.ok && body.success ? { tone: "ok", text: "Saved. The landing page is updated." } : { tone: "bad", text: body.error ?? "Save failed." });
    } catch {
      setNotice({ tone: "bad", text: "Save failed." });
    } finally {
      setSaving(null);
    }
  }

  async function saveEvent(event: PublicEvent, nextTitle: string, nextStatus: PublicEvent["status"]) {
    const key = `event-${event.id}`;
    setSaving(key);
    setNotice(null);
    try {
      const response = await fetch("/api/events", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: event.id, locale: appliedLocale, title: nextTitle, status: nextStatus }),
      });
      const body = (await response.json()) as { success: boolean; error?: string };
      if (!response.ok || !body.success) {
        setNotice({ tone: "bad", text: body.error ?? "Save failed." });
        return;
      }
      setEvents((current) => current.map((item) => (item.id === event.id ? { ...item, title: nextTitle, status: nextStatus } : item)));
      flash(key, { tone: "ok", text: "Event saved. The landing page is updated." });
    } catch {
      setNotice({ tone: "bad", text: "Save failed." });
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,rgba(255,98,73,0.14),transparent_42%),#091017]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#091017]/85 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="font-ui text-[11px] font-bold uppercase tracking-[0.18em] text-brand">Prowem</p>
            <h1 className="font-display text-4xl uppercase tracking-wide text-white sm:text-5xl">Dashboard</h1>
          </div>
          <div className="flex w-full items-end gap-3 sm:w-auto">
            <div className="min-w-0 flex-1 sm:w-48 sm:flex-none">
              <p className="mb-1.5 text-xs font-semibold text-white/70" id="locale-label">
                Language
              </p>
              <SelectMenu id="locale" label="Language" value={locale} options={LOCALES} disabled={saving !== null} onChange={load} />
            </div>
            <Link href={`/${appliedLocale}`} prefetch={false} className="inline-flex h-11 shrink-0 items-center rounded-full border border-white/70 bg-white px-5 text-sm font-bold text-on-accent transition hover:bg-white/85">
              Back to site
            </Link>
          </div>
        </div>
      </header>

      <main id="content" className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-4 py-6 sm:px-6 xl:flex-row xl:items-stretch">
        <section className="flex w-full flex-col gap-3 xl:w-[38%] xl:shrink-0">
          <div className="flex min-h-10 items-end justify-between gap-3">
            <h2 className="font-display text-3xl uppercase text-white">Hero section</h2>
            {saving === "locale" ? <span className="text-sm text-white/60">Loading language…</span> : null}
          </div>
          <div className="flex flex-1 flex-col gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <div className="grid gap-2">
              <label className="text-sm font-semibold text-white" htmlFor="hero-title">
                Title
              </label>
              <input id="hero-title" className={fieldClass} value={title} disabled={saving !== null} onChange={(event) => setTitle(event.target.value)} />
              <SaveButton pending={saving === "hero.title"} saved={savedKey === "hero.title"} disabled={saving !== null} onClick={() => saveText("hero.title", title)}>
                Save title
              </SaveButton>
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <label className="text-sm font-semibold text-white" htmlFor="hero-subtitle">
                Subtitle
              </label>
              <textarea id="hero-subtitle" className={`${fieldClass} h-auto min-h-28 flex-1 resize-y py-2.5`} value={subtitle} disabled={saving !== null} onChange={(event) => setSubtitle(event.target.value)} />
              <SaveButton pending={saving === "hero.subtitle"} saved={savedKey === "hero.subtitle"} disabled={saving !== null} onClick={() => saveText("hero.subtitle", subtitle)}>
                Save subtitle
              </SaveButton>
            </div>
          </div>
        </section>

        <section className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex min-h-10 items-end justify-between gap-3">
            <h2 className="font-display text-3xl uppercase text-white">Events</h2>
            <p className="text-sm text-white/50">{events.length} events</p>
          </div>
          {events.map((event) => (
            <EventCard key={`${event.id}-${appliedLocale}`} event={event} busy={saving !== null} saving={saving === `event-${event.id}`} saved={savedKey === `event-${event.id}`} onSave={saveEvent} />
          ))}
        </section>
      </main>

      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4" aria-live="polite">
        {notice ? (
          <p
            role="status"
            className={`pointer-events-auto flex max-w-md items-center gap-3 rounded-full border px-4 py-3 text-sm font-semibold shadow-[0_12px_40px_rgba(0,0,0,0.4)] ${
              notice.tone === "ok" ? "border-emerald-300/30 bg-[#123226] text-emerald-100" : "border-red-300/30 bg-[#3a1717] text-red-100"
            }`}
          >
            {notice.tone === "ok" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="m5 12.5 4.2 4.2L19 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M7 7l10 10M17 7 7 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
            {notice.text}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function SaveButton({
  children,
  pending,
  saved,
  disabled,
  onClick,
  className = "",
}: {
  children: string;
  pending: boolean;
  saved: boolean;
  disabled: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-busy={pending}
      className={`inline-flex h-11 w-fit min-w-32 shrink-0 items-center justify-center gap-2 justify-self-start rounded-full bg-brand px-4 text-sm font-bold text-on-accent transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      onClick={onClick}
    >
      {pending ? (
        <>
          <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
          Saving…
        </>
      ) : saved ? (
        <>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="m5 12.5 4.2 4.2L19 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Saved
        </>
      ) : (
        children
      )}
    </button>
  );
}

function EventCard({
  event,
  busy,
  saving,
  saved,
  onSave,
}: {
  event: PublicEvent;
  busy: boolean;
  saving: boolean;
  saved: boolean;
  onSave: (event: PublicEvent, title: string, status: PublicEvent["status"]) => void;
}) {
  const [title, setTitle] = useState(event.title);
  const [status, setStatus] = useState(event.status);

  useEffect(() => {
    setTitle(event.title);
    setStatus(event.status);
  }, [event.title, event.status]);

  return (
    <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
        <Image src={event.image} alt="" width={96} height={96} className="size-20 shrink-0 rounded-xl object-cover" />
        <div className="grid min-w-0 flex-1 gap-1.5">
          <label className="text-sm font-semibold text-white" htmlFor={`event-title-${event.id}`}>
            Title
          </label>
          <input id={`event-title-${event.id}`} className={fieldClass} value={title} disabled={busy} onChange={(input) => setTitle(input.target.value)} />
        </div>
        <div className="grid w-full gap-1.5 lg:w-44 lg:shrink-0">
          <p className="text-sm font-semibold text-white">Status</p>
          <SelectMenu
            id={`event-status-${event.id}`}
            label={`Status for ${event.title}`}
            value={status}
            options={STATUSES}
            disabled={busy}
            onChange={(next) => setStatus(next as PublicEvent["status"])}
          />
        </div>
        <SaveButton className="lg:self-end" pending={saving} saved={saved} disabled={busy} onClick={() => onSave(event, title, status)}>
          Save event
        </SaveButton>
      </div>
    </article>
  );
}
