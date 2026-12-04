import Image from "next/image";
import Link from "next/link";
import type { Copy } from "@/lib/content";
import type { Locale } from "@/lib/locales";

const INFO = [
  { key: "nav.lifecycle", href: "#lifecycle" },
  { key: "nav.services", href: "#services" },
  { key: "nav.clubs", href: "#organized" },
  { key: "nav.why", href: "#paperwork" },
  { key: "nav.events", href: "#events" },
  { key: "nav.plans", href: "#cta" },
  { key: "nav.faq", href: "#faq" },
] as const;

export default function Footer({ locale, copy }: { locale: Locale; copy: Copy }) {
  return (
    <footer className="border-t border-black/10 bg-brand text-on-accent">
      <div className="mx-auto grid w-full max-w-[1520px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col justify-between gap-8">
          <Link href={`/${locale}`} className="self-start">
            <Image src="/brand/logos/prowem-footer.svg" alt="Prowem" width={217} height={40} className="h-10 w-auto" />
          </Link>
          <p className="text-xs text-on-accent/55">{copy["footer.copyright"]}</p>
        </div>
        <nav aria-label={copy["footer.col.info"]}>
          <p className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-on-accent/50">{copy["footer.col.info"]}</p>
          <ul className="mt-4 space-y-2">
            {INFO.map((item) => (
              <li key={item.key}>
                <Link href={`/${locale}${item.href}`} className="text-sm font-medium text-on-accent hover:text-black">
                  {copy[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-on-accent/50">{copy["footer.col.contact"]}</p>
          <ul className="mt-4 space-y-2 text-sm font-medium text-on-accent">
            <li>
              <a href={`tel:${copy["footer.phone"].replace(/\s/g, "")}`} className="hover:text-black">
                {copy["footer.phone"]}
              </a>
            </li>
            <li>
              <a href={`mailto:${copy["footer.email"]}`} className="hover:text-black">
                {copy["footer.email"]}
              </a>
            </li>
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-6">
          <div>
            <p className="font-ui text-xs font-bold uppercase tracking-[0.14em] text-on-accent/50">{copy["footer.col.find"]}</p>
            <p className="mt-4 text-sm font-medium leading-6 text-on-accent">{copy["footer.address"]}</p>
            <p className="mt-2 text-sm text-on-accent/80">{copy["footer.hours"]}</p>
          </div>
          <p className="text-xs text-on-accent/55 lg:text-end">{copy["footer.privacy"]}</p>
        </div>
      </div>
    </footer>
  );
}