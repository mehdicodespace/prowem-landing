import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Paperwork from "@/components/Paperwork";
import Events from "@/components/Events";
import Organized from "@/components/Organized";
import Stats from "@/components/Stats";
import Cta from "@/components/Cta";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Partners from "@/components/Partners";
import WarmPhotos from "@/components/WarmPhotos";
import { getCopy, plainText } from "@/lib/content";
import { listEvents } from "@/lib/events";
import { isLocale, type Locale } from "@/lib/locales";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = getCopy(locale);
  const title = plainText(copy["hero.title"]);
  const description = copy["hero.subtitle"];
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { en: "/en", de: "/de", ar: "/ar" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: "Prowem",
      type: "website",
      locale: locale === "de" ? "de_DE" : locale === "ar" ? "ar_AR" : "en_GB",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const dynamic = "force-dynamic";

export default async function Page({ params }: PageProps) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale: Locale = raw;
  const copy = getCopy(locale);
  const events = listEvents(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Prowem",
    description: copy["hero.subtitle"],
    inLanguage: locale,
  };

  return (
    <>
      <div className="relative bg-canvas">
        <Header locale={locale} copy={copy} />
        <main id="content" className="overflow-x-clip">
          <Hero locale={locale} copy={copy} />
          <Partners copy={copy} />
          <Services copy={copy} />
          <Paperwork copy={copy} />
          <Events locale={locale} copy={copy} events={events} />
          <Organized copy={copy} />
          <Stats copy={copy} />
          <Cta locale={locale} copy={copy} />
          <Faq copy={copy} />
        </main>
      </div>
      <Footer locale={locale} copy={copy} />
      <WarmPhotos />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}