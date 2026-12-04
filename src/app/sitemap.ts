import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return LOCALES.map((locale) => ({
    url: `${base}/${locale}`,
    changeFrequency: "weekly",
    priority: locale === "en" ? 1 : 0.8,
  }));
}
