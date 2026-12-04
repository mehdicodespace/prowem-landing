import type { Metadata } from "next";
import { cookies } from "next/headers";
import DashboardEditor from "./editor";
import { getCopy } from "@/lib/content";
import { listEvents } from "@/lib/events";
import { isLocale, type Locale } from "@/lib/locales";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const params = await searchParams;
  const saved = (await cookies()).get("prowem_lang")?.value;
  const requested = params.lang ?? saved ?? "en";
  const locale: Locale = isLocale(requested) ? requested : "en";
  const copy = getCopy(locale);
  const events = listEvents(locale);
  return (
    <DashboardEditor
      initialLocale={locale}
      initialTitle={copy["hero.title"] ?? ""}
      initialSubtitle={copy["hero.subtitle"] ?? ""}
      initialEvents={events}
    />
  );
}
