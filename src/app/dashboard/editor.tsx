"use client";

import Link from "next/link";
import { useState } from "react";
import type { PublicEvent } from "@/lib/events";
import type { Locale } from "@/lib/locales";

type Notice = { tone: "ok" | "bad"; text: string } | null;

const LOCALES: { id: Locale; label: string }[] = [
  { id: "en", label: "English" },
  { id: "de", label: "Deutsch" },
  { id: "ar", label: "Arabic" },
];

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
  const [title, setTitle] = useState(initialTitle);
  const [subtitle, setSubtitle] = useState(initialSubtitle);
  const [events, setEvents] = useState(initialEvents);
  const [notice, setNotice] = useState<Notice>(null);
  const [pending, setPending] = useState(false);

  async function load(next: Locale) {
    setLocale(next);
    setNotice(null);
    setPending(true);
    try {
      const [contentRes, eventsRes] = await Promise.all([
        fetch(`/api/content?locale=${next}`),
        fetch(`/api/events?locale=${next}&status=all`),
      ]);
      const content = (await contentRes.json()) as { success: boolean; data?: Record<string, string>; error?: string };
      const eventBody = (await eventsRes.json()) as { success: boolean; data?: PublicEvent[]; error?: string };
      if (!contentRes.ok || !content.success || !content.data || !eventsRes.ok || !eventBody.success || !eventBody.data) {
        setNotice({ tone: "bad", text: "Could not load this language." });
        return;
      }
      setTitle(content.data["hero.title"] ?? "");
      setSubtitle(content.data["hero.subtitle"] ?? "");
      setEvents(eventBody.data);
      window.history.replaceState(null, "", `/dashboard?lang=${next}`);
    } catch {
      setNotice({ tone: "bad", text: "Could not load this language." });
    } finally {
      setPending(false);
    }
  }

  async function saveText(key: "hero.title" | "hero.subtitle", value: string) {
    setPending(true);
    setNotice(null);
    try {
      const response = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, locale, value }),
      });
      const body = (await response.json()) as { success: boolean; error?: string };
      setNotice(response.ok && body.success ? { tone: "ok", text: "Saved. The landing page is updated." } : { tone: "bad", text: body.error ?? "Save failed." });
    } catch {
      setNotice({ tone: "bad", text: "Save failed." });
    } finally {
      setPending(false);
    }
  }

  async function saveEvent(event: PublicEvent, nextTitle: string, nextStatus: PublicEvent["status"]) {
    setPending(true);
    setNotice(null);
    try {
      const response = await fetch("/api/events", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: event.id, locale, title: nextTitle, status: nextStatus }),
      });
      const body = (await response.json()) as { success: boolean; error?: string };
      if (!response.ok || !body.success) {
        setNotice({ tone: "bad", text: body.error ?? "Save failed." });
        return;
      }
      setEvents((current) => current.map((item) => (item.id === event.id ? { ...item, title: nextTitle, status: nextStatus } : item)));
      setNotice({ tone: "ok", text: "Saved. The landing page is updated." });
    } catch {
      setNotice({ tone: "bad", text: "Save failed." });
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-5xl uppercase tracking-wide text-white">Dashboard</h1>
        <Link href={`/${locale}`} className="rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-ink">
          Back to site
        </Link>
      </div>

      {notice ? (
        <p role="status" className={notice.tone === "ok" ? "rounded-xl bg-emerald-500/15 px-4 py-3 text-emerald-200" : "rounded-xl bg-red-500/15 px-4 py-3 text-red-200"}>
          {notice.text}
        </p>
      ) : null}

      <form
        className="flex flex-col gap-3 rounded-2xl border border-white/10 p-5"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label className="text-sm font-semibold text-white" htmlFor="locale">
          Language
        </label>
        <select
          id="locale"
          className="rounded-xl border border-white/15 bg-canvas px-3 py-2 text-ink"
          value={locale}
          onChange={(event) => load(event.target.value as Locale)}
        >
          {LOCALES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </form>

      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 p-5">
        <h2 className="font-display text-3xl uppercase text-white">Hero section</h2>
        <label className="text-sm font-semibold text-white" htmlFor="hero-title">
          Title
        </label>
        <input
          id="hero-title"
          className="rounded-xl border border-white/15 bg-canvas px-3 py-2 text-ink"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <button type="button" disabled={pending} className="self-start rounded-full bg-brand px-4 py-2 text-sm font-bold text-on-accent disabled:opacity-60" onClick={() => saveText("hero.title", title)}>
          Save title
        </button>
        <label className="text-sm font-semibold text-white" htmlFor="hero-subtitle">
          Subtitle
        </label>
        <textarea
          id="hero-subtitle"
          className="min-h-28 rounded-xl border border-white/15 bg-canvas px-3 py-2 text-ink"
          value={subtitle}
          onChange={(event) => setSubtitle(event.target.value)}
        />
        <button type="button" disabled={pending} className="self-start rounded-full bg-brand px-4 py-2 text-sm font-bold text-on-accent disabled:opacity-60" onClick={() => saveText("hero.subtitle", subtitle)}>
          Save subtitle
        </button>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 p-5">
        <h2 className="font-display text-3xl uppercase text-white">Events</h2>
        {events.map((event) => (
          <EventRow key={`${event.id}-${locale}`} event={event} disabled={pending} onSave={saveEvent} />
        ))}
      </section>
    </main>
  );
}

function EventRow({
  event,
  disabled,
  onSave,
}: {
  event: PublicEvent;
  disabled: boolean;
  onSave: (event: PublicEvent, title: string, status: PublicEvent["status"]) => void;
}) {
  const [title, setTitle] = useState(event.title);
  const [status, setStatus] = useState(event.status);
  return (
    <div className="grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-[minmax(0,1fr)_160px_auto]">
      <label className="sr-only" htmlFor={`event-title-${event.id}`}>
        Title for {event.title}
      </label>
      <input
        id={`event-title-${event.id}`}
        className="rounded-xl border border-white/15 bg-canvas px-3 py-2 text-ink"
        value={title}
        onChange={(input) => setTitle(input.target.value)}
      />
      <label className="sr-only" htmlFor={`event-status-${event.id}`}>
        Status for {event.title}
      </label>
      <select
        id={`event-status-${event.id}`}
        className="rounded-xl border border-white/15 bg-canvas px-3 py-2 text-ink"
        value={status}
        onChange={(input) => setStatus(input.target.value as PublicEvent["status"])}
      >
        <option value="upcoming">upcoming</option>
        <option value="live">live</option>
        <option value="completed">completed</option>
      </select>
      <button type="button" disabled={disabled} className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-on-accent disabled:opacity-60" onClick={() => onSave(event, title, status)}>
        Save
      </button>
    </div>
  );
}
