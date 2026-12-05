import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getCopy } from "@/lib/content";
import { getEvent } from "@/lib/events";
import { formatEventDate } from "@/lib/format";
import { isLocale, type Locale } from "@/lib/locales";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const event = getEvent(locale, slug);
  if (!event) return {};
  const title = event.title;
  const description = event.description;
  return {
    title,
    description,
    alternates: { canonical: `/${locale}/events/${slug}` },
    openGraph: {
      title,
      description,
      url: `/${locale}/events/${slug}`,
      siteName: "Prowem",
      type: "article",
      locale: locale === "de" ? "de_DE" : locale === "ar" ? "ar_AR" : "en_GB",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const dynamic = "force-dynamic";

export default async function EventPage({ params }: PageProps) {
  const { locale: raw, slug } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const event = getEvent(locale, slug);
  if (!event) notFound();
  const copy = getCopy(locale);

  return (
    <div className="relative min-h-screen bg-canvas">
      <Header locale={locale} copy={copy} />
      <main id="content" className="mx-auto w-full max-w-[960px] px-4 pb-20 pt-32 sm:px-6">
        <Link href={`/${locale}#events`} className="font-ui text-sm font-bold text-brand">
          {copy["events.title1"]}
        </Link>
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[22px]">
          <Image src={event.image} alt={event.title} fill className="object-cover" sizes="960px" unoptimized />
        </div>
        <h1 className="mt-8 font-ui text-4xl font-extrabold uppercase tracking-wide text-white">{event.title}</h1>
        <p className="mt-4 max-w-3xl text-lg font-light leading-8 text-ink">{event.description}</p>
        <ul className="mt-8 flex flex-wrap gap-6 text-sm text-white">
          <li>
            {event.teams} {copy["events.teams"]}
          </li>
          <li>{event.location}</li>
          <li>
            <time dateTime={event.startDate}>{formatEventDate(event.startDate, locale)}</time>
          </li>
        </ul>
      </main>
      <Footer locale={locale} copy={copy} />
    </div>
  );
}