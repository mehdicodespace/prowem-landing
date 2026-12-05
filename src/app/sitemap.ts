import type { MetadataRoute } from "next";
import { listEvents } from "@/lib/events";
import { LOCALES } from "@/lib/locales";
import { getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await getSiteUrl();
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
