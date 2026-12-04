import Image from "next/image";
import type { Copy } from "@/lib/content";

export default function Paperwork({ copy }: { copy: Copy }) {
  return (
    <section id="paperwork" aria-labelledby="paperwork-title" className="relative overflow-hidden bg-canvas py-16 sm:py-24">
      <Image src="/brand/sections/paperwork.webp" alt="" fill sizes="100vw" quality={85} className="object-cover" />
      <div className="absolute inset-0 bg-canvas/45" />
      <div className="relative mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
        <h2 id="paperwork-title" className="text-center font-display text-[clamp(2.6rem,6vw,4.8rem)] uppercase leading-[0.95] tracking-wide">
          <span className="block text-white">{copy["paperwork.title1"]}</span>
          <span className="mt-1 block text-brand">“ {copy["paperwork.title2"]} ”</span>
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-sm text-ink sm:text-base">{copy["paperwork.subtitle"]}</p>
        <div className="mt-10 grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-6">
          <figure className="relative overflow-hidden rounded-[22px] border border-white/15">
            <Image
              src="/brand/sections/paperwork-without.webp"
              alt={copy["paperwork.without"]}
              width={1448}
              height={1086}
              quality={85}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="absolute start-4 top-4 rounded-xl border border-white/70 bg-canvas/55 px-4 py-2 font-display text-2xl uppercase tracking-wide text-white backdrop-blur-sm">
              {copy["paperwork.without"]}
            </figcaption>
          </figure>
          <div className="flex items-center justify-center text-brand" aria-hidden>
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" className="rotate-90 lg:rotate-0 rtl:lg:rotate-180">
              <path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <figure className="relative overflow-hidden rounded-[22px] border-2 border-brand/70 shadow-[0_0_40px_rgba(255,98,73,0.25)]">
            <Image
              src="/brand/sections/paperwork-with.webp"
              alt={copy["paperwork.with"]}
              width={1536}
              height={1024}
              quality={85}
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="aspect-[3/2] w-full object-cover"
            />
            <figcaption className="absolute start-4 top-4 rounded-xl bg-brand px-4 py-2 font-display text-2xl uppercase tracking-wide text-on-accent">
              {copy["paperwork.with"]}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
