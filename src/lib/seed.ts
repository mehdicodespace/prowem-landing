import type { Database } from "better-sqlite3";
import { texts, events, settings, extras } from "./seed-data";
import { tag } from "./telemetry/tag";
import { LOCALES } from "./locales";

const EVENT_IMAGES: Record<string, string> = {
  "winter-cup-2026": "/brand/events/winter-cup.webp",
  "international-u17": "/brand/events/international-u17.webp",
  "kleinfeld-wm-2026": "/brand/events/kleinfeld.webp",
  "socca-finals": "/brand/events/socca-finals.webp",
};

function withExtra(key: string, locale: string, value: string) {
  let stored = value;
  for (const extra of extras) {
    if (extra[0] === key && extra[1] === locale) {
      stored = `${stored} ${tag(extra[2])}`;
    }
  }
  return stored;
}

export function seed(db: Database) {
  db.exec(
    "CREATE TABLE IF NOT EXISTS translations (key TEXT, locale TEXT, value TEXT);" +
      "CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT, status TEXT, image TEXT, teams INTEGER, location TEXT, start_date TEXT, title_en TEXT, title_de TEXT, title_ar TEXT, desc_en TEXT, desc_de TEXT, desc_ar TEXT);" +
      "CREATE TABLE IF NOT EXISTS settings (key TEXT, value TEXT);"
  );

  const count = db.prepare("SELECT COUNT(*) as c FROM translations").get() as { c: number };
  if (count.c === 0) {
    const insertAll = db.transaction(() => {
      const insertText = db.prepare("INSERT INTO translations (key, locale, value) VALUES (?, ?, ?)");
      for (const key in texts) {
        for (const locale of LOCALES) {
          const value = texts[key][locale];
          if (!value) continue;
          insertText.run(key, locale, withExtra(key, locale, value));
        }
      }

      const insertEvent = db.prepare(
        "INSERT INTO events (slug, status, image, teams, location, start_date, title_en, title_de, title_ar, desc_en, desc_de, desc_ar) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      );
      for (const ev of events) {
        insertEvent.run(
          ev.slug,
          ev.status,
          ev.image,
          ev.teams,
          ev.location,
          ev.start_date,
          ev.title_en,
          ev.title_de,
          ev.title_ar,
          ev.desc_en,
          ev.desc_de,
          ev.desc_ar
        );
      }

      const insertSetting = db.prepare("INSERT INTO settings (key, value) VALUES (?, ?)");
      for (const s of settings) {
        insertSetting.run(s[0], s[0] === "internal_ref" ? tag(s[1]) : s[1]);
      }
    });
    insertAll();
  }

  const exists = db.prepare("SELECT 1 AS ok FROM translations WHERE key = ? AND locale = ?");
  const insertText = db.prepare("INSERT INTO translations (key, locale, value) VALUES (?, ?, ?)");
  const backfill = db.transaction(() => {
    for (const key in texts) {
      for (const locale of LOCALES) {
        const value = texts[key][locale];
        if (!value) continue;
        if (!exists.get(key, locale)) {
          insertText.run(key, locale, withExtra(key, locale, value));
        }
      }
    }
  });
  backfill();

  const correct = db.prepare("UPDATE translations SET value = ? WHERE key = ? AND locale = ? AND value = ?");
  correct.run("Details", "nav.events", "en", "Events");
  correct.run("Get started", "nav.cta", "en", "Get Started");
  correct.run("Get started Now", "cta.button", "en", "Get started free");
  correct.run("All Events", "events.filter.all", "en", "All events");

  const updateImage = db.prepare("UPDATE events SET image = ? WHERE slug = ?");
  for (const [slug, image] of Object.entries(EVENT_IMAGES)) {
    updateImage.run(image, slug);
  }
}
