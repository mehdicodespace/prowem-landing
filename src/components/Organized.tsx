import Image from "next/image";
import type { Copy } from "@/lib/content";

function Marks() {
  return (
    <span aria-hidden className="relative hidden h-9 w-[132px] shrink-0 sm:inline-block">
      <Image
        src="/brand/decor/organized-mark.svg"
        alt=""
        width={36}
        height={132}
        className="absolute left-1/2 top-1/2 h-[132px] w-9 -translate-x-1/2 -translate-y-1/2 rotate-90"
      />
    </span>
  );
}

export default function Organized({ copy }: { copy: Copy }) {
  return (
    <section id="organized" aria-labelledby="organized-title" className="relative overflow-hidden bg-canvas">
      <div className="pointer-events-none absolute inset-0">
        <Image src="/brand/sections/organized.webp" alt="" fill sizes="100vw" quality={85} className="object-cover object-[center_16%]" />
        <div className="organized-sky" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-canvas to-transparent" />
        <div className="absolute inset-y-0 start-0 w-1/4 bg-gradient-to-r from-canvas/45 to-transparent rtl:bg-gradient-to-l" />
      </div>
      <div className="relative mx-auto flex min-h-[700px] w-full max-w-[1520px] flex-col px-4 pb-12 pt-6 sm:min-h-[820px] sm:px-6 sm:pt-7 lg:min-h-[920px] lg:px-8 lg:pb-14 lg:pt-8">
        <h2 id="organized-title" className="text-center font-display uppercase italic leading-[0.92] text-ink">
          <span className="block text-[1.85rem] sm:text-[clamp(2.6rem,5vw,5rem)]">{copy["organized.title1"]}</span>
          <span className="mt-1 flex items-center justify-center gap-6 text-[2rem] text-brand sm:text-[clamp(3.2rem,6.2vw,6.25rem)]">
            <Marks />
            {copy["organized.title2"]}
            <Marks />
          </span>
        </h2>
        <p className="organized-subtitle mx-auto mt-3 max-w-[680px] text-center text-sm leading-6 sm:text-base sm:leading-7">{copy["organized.subtitle"]}</p>
        <div className="mt-8 flex flex-1 flex-col lg:mt-auto lg:block lg:flex-none lg:pt-24">
          <div className="mx-auto grid max-w-[1162px] gap-4 lg:grid-cols-2 lg:gap-8">
            <article className="flex items-center gap-3 rounded-[28px] border border-white/20 bg-black/35 p-4 backdrop-blur-sm sm:gap-4 sm:p-6 lg:border-brand lg:bg-black/25">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-brand/80 sm:size-[88px]">
                <Image src="/brand/icons/operations.svg" alt="" width={53} height={37} className="h-6 w-8 sm:h-[37px] sm:w-[53px]" />
              </span>
              <div>
              <h3 className="font-ui text-base font-extrabold uppercase leading-none tracking-wide text-white sm:text-[22px]">{copy["organized.ops.title"]}</h3>
              <p className="mt-2 max-w-[414px] text-sm leading-6 text-ink sm:mt-3 sm:text-base">{copy["organized.ops.text"]}</p>
              </div>
            </article>
            <article className="flex items-center gap-3 rounded-[28px] border border-white/20 bg-black/35 p-4 backdrop-blur-sm sm:gap-4 sm:p-6 lg:border-brand lg:bg-black/25">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-brand/80 sm:size-[88px]">
                <Image src="/brand/icons/technology.svg" alt="" width={52} height={52} className="size-8 sm:size-[52px]" />
              </span>
              <div>
              <h3 className="font-ui text-base font-extrabold uppercase leading-none tracking-wide text-white sm:text-[22px]">{copy["organized.tech.title"]}</h3>
              <p className="mt-2 max-w-[414px] text-sm leading-6 text-ink sm:mt-3 sm:text-base">{copy["organized.tech.text"]}</p>
              </div>
            </article>
          </div>
          <div className="mt-auto pt-16 text-center lg:mt-6 lg:pt-0">
            <a href="mailto:hello@prowem.test" className="inline-flex h-12 items-center gap-3 rounded-full bg-brand px-8 font-ui text-sm font-bold text-on-accent">
              {copy["organized.cta"]}
              <Image src="/brand/icons/arrow.svg" alt="" width={24} height={24} className="rtl:rotate-180" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}