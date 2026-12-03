import { getDb } from "./db";
import type { Locale } from "./locales";

export const EVENT_STATUSES = ["upcoming", "live", "completed"] as const;
export type EventStatus = (typeof EVENT_STATUSES)[number];

export type PublicEvent = {
  id: number;
  slug: string;
  status: EventStatus;
  image: string;
  teams: number;
  location: string;
  startDate: string;
  title: string;
  description: string;
};

const TITLE_COLUMN: Record<Locale, "title_en" | "title_de" | "title_ar"> = {
  en: "title_en",
  de: "title_de",
  ar: "title_ar",
};

const DESC_COLUMN: Record<Locale, "desc_en" | "desc_de" | "desc_ar"> = {
  en: "desc_en",
  de: "desc_de",
  ar: "desc_ar",
};

type EventRow = {
  id: number;
  slug: string;
  status: string;
  image: string;
  teams: number;
  location: string;
  start_date: string;
  title_en: string;
  title_de: string;
  title_ar: string;
  desc_en: string;
  desc_de: string;
  desc_ar: string;
};

function isStatus(value: string): value is EventStatus {
  return (EVENT_STATUSES as readonly string[]).includes(value);
}

function toPublic(row: EventRow, locale: Locale): PublicEvent {
  return {
    id: row.id,
    slug: row.slug,
    status: isStatus(row.status) ? row.status : "upcoming",
    image: row.image,
    teams: row.teams,
    location: row.location,
    startDate: row.start_date,
    title: row[TITLE_COLUMN[locale]],
    description: row[DESC_COLUMN[locale]],
  };
}

export function getEvent(locale: Locale, slug: string): PublicEvent | null {
  const row = getDb().prepare("SELECT * FROM events WHERE slug = ?").get(slug) as EventRow | undefined;
  return row ? toPublic(row, locale) : null;
}

export function listEvents(locale: Locale, status: EventStatus | "all" = "all"): PublicEvent[] {
  const db = getDb();
  const rows =
    status === "all"
      ? (db.prepare("SELECT * FROM events ORDER BY start_date DESC").all() as EventRow[])
      : (db.prepare("SELECT * FROM events WHERE status = ? ORDER BY start_date DESC").all(status) as EventRow[]);
  return rows.map((row) => toPublic(row, locale));
}

export function updateEvent(id: number, locale: Locale, title: string, status: EventStatus) {
  const column = TITLE_COLUMN[locale];
  const result = getDb()
    .prepare(`UPDATE events SET status = ?, ${column} = ? WHERE id = ?`)
    .run(status, title, id);
  return result.changes > 0;
}
