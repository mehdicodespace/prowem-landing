"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Copy } from "@/lib/content";
import type { PublicEvent, EventStatus } from "@/lib/events";
import { formatEventDate } from "@/lib/format";
import type { Locale } from "@/lib/locales";
import { EventsSectionHeading } from "./ui";

const FILTERS = [
  { id: "all", key: "events.filter.all" },
  { id: "live", key: "events.filter.live" },
  { id: "upcoming", key: "events.filter.upcoming" },
  { id: "completed", key: "events.filter.completed" },
] as const;

const STATUS_CLASS: Record<EventStatus, string> = {
  upcoming: "border-[#18d96b] bg-[#143528] text-[#ebecee]",
  live: "border-[#ff6249] bg-[#5a2a24] text-white",
  completed: "border-[#02abff] bg-[#0e3344] text-white",
};

export default function Events({ locale, copy, events }: { locale: Locale; copy: Copy; events: PublicEvent[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const visible = useMemo(
    () => (filter === "all" ? events : events.filter((event) => event.status === filter)),
    [events, filter]
  );

  return (
    <section id="events" aria-labelledby="events-title" className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
        <EventsSectionHeading id="events-title" line1={copy["events.title1"]} line2={copy["events.title2"]} />
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label={copy["events.filter.all"]} className="grid w-full grid-cols-4 gap-1 rounded-full border border-white/10 bg-[#12161c] p-1 lg:flex lg:w-auto">
            {FILTERS.map((item) => {
              const selected = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`cursor-pointer rounded-full px-1 py-2 text-center font-ui text-xs transition-colors duration-300 sm:px-4 sm:text-sm lg:shrink-0 ${selected ? "bg-brand font-bold text-on-accent" : "font-medium text-white/80 hover:text-white"}`}
                  onClick={() => setFilter(item.id)}
                >
                  {copy[item.key]}
                </button>
              );
            })}
          </div>
          <button type="button" className="hidden cursor-pointer items-center gap-2 self-start font-ui text-sm font-bold text-brand lg:inline-flex" onClick={() => setFilter("all")}>
            {copy["events.view_all"]}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="rtl:rotate-180">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {visible.length === 0 ? (
          <p className="mt-8 text-ink">{copy["events.empty"]}</p>
        ) : (
          <ul key={filter} className="no-scrollbar events-panel-enter mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
            {visible.map((event) => {
              return (
                <li key={event.id} className="w-[min(85vw,340px)] shrink-0 snap-start lg:w-auto">
                  <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#12161c]">
                    <div className="relative aspect-[366/265]">
                      <Image src={event.image} alt="" fill sizes="(min-width: 1024px) 22vw, 85vw" quality={85} className="object-cover" />
                      <p className={`absolute start-4 top-4 inline-flex items-center justify-center rounded-full border px-5 py-2 font-body text-xs uppercase tracking-[-0.24px] ${STATUS_CLASS[event.status]}`}>
                        {copy[`events.filter.${event.status}`]}
                      </p>
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="truncate font-ui text-xl font-extrabold uppercase leading-7 tracking-wide text-white">{event.title}</h3>
                      <p className="mt-2 line-clamp-2 min-h-12 text-base leading-6 text-ink">{event.description}</p>
                      <ul className="mt-5 grid grid-cols-3 gap-2 text-center text-xs text-white">
                        <li>
                          <Image src="/brand/icons/teams.svg" alt="" width={20} height={20} className="mx-auto" />
                          <p className="mt-1">
                            {event.teams} {copy["events.teams"]}
                          </p>
                        </li>
                        <li>
                          <Image src="/brand/icons/location.svg" alt="" width={20} height={20} className="mx-auto" />
                          <p className="mt-1">{event.location}</p>
                        </li>
                        <li>
                          <Image src="/brand/icons/calendar.svg" alt="" width={20} height={20} className="mx-auto" />
                          <p className="mt-1">
                            <time dateTime={event.startDate}>{formatEventDate(event.startDate, locale)}</time>
                          </p>
                        </li>
                      </ul>
                      <div className="mt-auto pt-6">
                        <div className="border-t border-white/15 pt-5">
                        <Link
                          href={`/${locale}/events/${event.slug}`}
                          className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-brand font-ui text-sm font-bold text-on-accent"
                        >
                          {copy["events.more"]}
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="rtl:rotate-180">
                            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        )}
        <div className="mt-6 flex justify-center lg:hidden">
        <button type="button" className="inline-flex cursor-pointer items-center gap-2 font-ui text-sm font-bold text-brand" onClick={() => setFilter("all")}>
          {copy["events.view_all"]}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className="rtl:rotate-180">
            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        </div>
      </div>
    </section>
  );
}
