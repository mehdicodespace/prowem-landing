import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { headers } from "next/headers";
import { Barlow_Condensed, Bebas_Neue, Changa, IBM_Plex_Sans_Arabic, Plus_Jakarta_Sans, Ubuntu } from "next/font/google";
import "./globals.css";
import SystemLayer from "@/components/system/SystemLayer";
import { getSiteUrl } from "@/lib/site-url";

const bebas = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" });
const condensed = Barlow_Condensed({ weight: ["600", "700"], style: ["italic"], subsets: ["latin"], variable: "--font-condensed" });
const ubuntu = Ubuntu({ weight: ["300", "400", "500", "700"], subsets: ["latin"], variable: "--font-ubuntu" });
const jakarta = Plus_Jakarta_Sans({ weight: ["600", "700", "800"], subsets: ["latin"], variable: "--font-jakarta" });
const changa = Changa({ weight: ["600", "700"], subsets: ["arabic", "latin"], variable: "--font-arabic-display" });
const plexArabic = IBM_Plex_Sans_Arabic({ weight: ["300", "400", "600", "700"], subsets: ["arabic"], variable: "--font-arabic" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(await getSiteUrl()),
    title: { default: "Prowem", template: "%s · Prowem" },
    description: "Organize matches, produce media, and grow your football club or event with Prowem.",
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = (await headers()).get("x-locale");
  const lang = locale === "de" || locale === "ar" ? locale : "en";
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={lang}
      dir={dir}
      className={`${bebas.variable} ${condensed.variable} ${ubuntu.variable} ${jakarta.variable} ${changa.variable} ${plexArabic.variable}`}
    >
      <body>
        <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-on-accent">
          {lang === "ar" ? "تخطي إلى المحتوى" : lang === "de" ? "Zum Inhalt springen" : "Skip to content"}
        </a>
        {children}
        <SystemLayer />
      </body>
    </html>
  );
}
