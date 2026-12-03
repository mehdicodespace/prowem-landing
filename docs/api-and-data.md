# API and data model (current state)

The API is deliberately tiny: two route files, four handlers. Everything is JSON.

## `GET /api/content?locale=en`

Returns the texts of the landing page.

```json
{
  "success": true,
  "locale": "en",
  "data": {
    "en": { "hero.title": "…", "hero.subtitle": "…", "…": "…" },
    "de": { "…": "…" },
    "ar": { "…": "…" }
  }
}
```

## `PUT /api/content`

Body: `{ "key": "hero.subtitle", "locale": "en", "value": "New text" }`
Updates one text for one locale. Response: `{ "success": true }` or
`{ "success": false, "error": "…" }`.

## `GET /api/events?locale=en&status=all`

`status` is one of `all`, `live`, `upcoming`, `completed`.

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "slug": "winter-cup-2026",
      "status": "upcoming",
      "image": "/images/event-1.png",
      "teams": 16,
      "location": "Vienna, Austria",
      "start_date": "2026-12-19",
      "title": "Winter Cup 2026",
      "description": "…",
      "title_en": "…", "title_de": "…", "title_ar": "…",
      "desc_en": "…", "desc_de": "…", "desc_ar": "…"
    }
  ]
}
```

## `PUT /api/events`

Body: `{ "id": 1, "locale": "en", "title": "Winter Cup 2026", "status": "live" }`
Updates the status of an event and its title in the given locale.

## Database

SQLite file: `data/prowem.db` (created on first use, ignored by git).

```sql
CREATE TABLE translations (key TEXT, locale TEXT, value TEXT);

CREATE TABLE events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT, status TEXT, image TEXT, teams INTEGER, location TEXT, start_date TEXT,
  title_en TEXT, title_de TEXT, title_ar TEXT,
  desc_en TEXT,  desc_de TEXT,  desc_ar TEXT
);

CREATE TABLE settings (key TEXT, value TEXT);
```

- `translations` — one row per text per locale. Keys are dotted names grouped by section
  (`nav.*`, `hero.*`, `partners.*`, `services.*`, `paperwork.*`, `events.*`, `organized.*`,
  `stats.*`, `cta.*`, `faq.*`, `footer.*`).
- `events` — four seeded events.
- `settings` — a few key/value pairs.

Seed data lives in `src/lib/seed-data.ts`. To reset the database, stop the server and delete
the `data/` folder.

You can inspect the database with any SQLite client, for example:

```bash
sqlite3 data/prowem.db ".tables"
```
