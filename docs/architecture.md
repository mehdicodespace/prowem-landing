# Architecture (current state)

## Stack

- Next.js 16 (App Router, Turbopack), React 19, TypeScript
- SQLite through `better-sqlite3`, a single file at `data/prowem.db`
- Plain CSS in `src/app/globals.css`
- Client libraries currently in use: `axios`, `jquery`, `lodash`, `moment`, `animate.css`
- One container, one process: the Next.js server serves the pages and the API and reads the
  database file directly. There is no separate backend.

> This project uses a recent Next.js release. Conventions differ from older versions (for
> example `src/proxy.ts`, async `params` / `searchParams`). The matching documentation is
> bundled in `node_modules/next/dist/docs/`.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | install dependencies |
| `npm run dev` | preflight check, then the dev server on http://localhost:3000 |
| `npm run build` | preflight check, then a production build |
| `npm run start` | serve the production build on port 3000 (`PORT` overrides it) |
| `npm run lint` | ESLint |

The database is created and filled with seed data automatically the first time it is opened.
Deleting the `data/` folder resets it.

## Routes

| Route | File | Notes |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | sends the visitor to `/en` |
| `/[locale]` | `src/app/[locale]/page.tsx` | the landing page (`en`, `de`, `ar`) |
| `/dashboard` | `src/app/dashboard/page.tsx` | minimal admin: edit the hero texts and the events |
| `/api/content` | `src/app/api/content/route.ts` | `GET` texts, `PUT` one text |
| `/api/events` | `src/app/api/events/route.ts` | `GET` events, `PUT` one event |
| `/robots.txt` | `src/app/robots.txt/route.ts` | |
| not found | `src/app/not-found.tsx` | |

## Folder structure

```
src/
  app/                  routes (see table above), root layout, globals.css
  components/           one component per section of the landing page
    system/             diagnostics mounted in the root layout (do not touch)
  lib/
    db.ts               opens the SQLite file
    seed.ts             creates tables + inserts the seed data when the db is empty
    seed-data.ts        the seed data itself (texts in 3 languages, events, settings)
    api.ts              useContent() hook + t() helper used by the section components
    useIsMobile.ts      viewport helper
    telemetry/          diagnostics / audit log helpers (do not touch)
  instrumentation.ts    server start-up hook
  proxy.ts              runs in front of /api/*
scripts/preflight.mjs   runs before dev and build (do not touch)
public/images/          images used by the page
docs/                   this documentation + design reference
```

## The landing page

`src/app/[locale]/page.tsx` reads `params.locale` and the query string and renders the
sections in this order:

| # | Section | Component | Where its data comes from |
| --- | --- | --- | --- |
| 1 | Header / navigation | `Header.tsx` | database (button text); `?menu=open` opens the mobile menu |
| 2 | Hero | `Hero.tsx` | `useContent()` → `GET /api/content`; live counter → `GET /api/events` |
| 3 | Partners ("Working with") | `Partners.tsx` | `useContent()` |
| 4 | Core services | `Services.tsx` | `useContent()` |
| 5 | No more paperwork | `Paperwork.tsx` | texts inside the component |
| 6 | Events | `Events.tsx` + `EventCard.tsx` | database (labels) + `GET /api/events`; `?status=` selects the filter tab |
| 7 | Your event, fully organized | `Organized.tsx` | `useContent()` |
| 8 | Stats | `Stats.tsx` | `useContent()` |
| 9 | Call to action | `Cta.tsx` | `useContent()` |
| 10 | FAQ | `Faq.tsx` | database; `?faq=<n>` opens a question |
| 11 | Footer | `Footer.tsx` | `useContent()` |

## The dashboard

`/dashboard` lets an editor pick a language and change

- the hero title and subtitle (`PUT /api/content`), and
- the title and status of each event (`PUT /api/events`).

There is no authentication; that is out of scope for this project.

## Environment variables

| Variable | Default | Used for |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:<PORT>` | base URL the server uses when it calls its own API |
| `PORT` | `3000` | port of `next start` |
