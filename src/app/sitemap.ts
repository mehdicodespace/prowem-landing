import type { MetadataRoute } from "next";
import { listEvents } from "@/lib/events";
import { LOCALES } from "@/lib/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const pages: MetadataRoute.Sitemap = LOCALES.map((locale) => ({
    url: `${base}/${locale}`,
    changeFrequency: "weekly",
    priority: locale === "en" ? 1 : 0.8,
  }));
  const events: MetadataRoute.Sitemap = listEvents("en").flatMap((event) =>
    LOCALES.map((locale) => ({
      url: `${base}/${locale}/events/${event.slug}`,
      changeFrequency: "weekly",
      priority: 0.6,
    })),
  );
  return [...pages, ...events];
}
