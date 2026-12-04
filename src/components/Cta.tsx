import Image from "next/image";
import Link from "next/link";
import type { Copy } from "@/lib/content";
import type { Locale } from "@/lib/locales";

export default function Cta({ locale, copy }: { locale: Locale; copy: Copy }) {
  return (
    <section id="cta" aria-labelledby="cta-title" className="relative overflow-hidden bg-canvas py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <Image src="/brand/sections/cta.webp" alt="" fill sizes="100vw" quality={85} className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-canvas/70 via-canvas/35 to-canvas/75" />
      </div>
      <div className="relative mx-auto w-full max-w-[780px] px-4 text-center sm:px-6">
        <p className="font-ui text-xl font-medium uppercase tracking-[0.18em] text-brand">{copy["cta.eyebrow"]}</p>
        <h2 id="cta-title" className="mx-auto mt-8 max-w-[780px] font-display text-[clamp(3.2rem,5.4vw,4.5rem)] uppercase italic leading-[0.95] text-white">
          {copy["cta.title"]}
        </h2>
        <p className="mx-auto mt-8 max-w-[748px] text-lg font-light leading-6 text-[#ebecee]">{copy["cta.text"]}</p>
        <Link href={`/dashboard?lang=${locale}`} className="mt-8 inline-flex h-12 items-center rounded-full bg-brand px-8 font-ui text-sm font-bold text-on-accent">
          {copy["cta.button"]}
        </Link>
      </div>
    </section>
  );
}
