import Image from "next/image";
import type { Copy } from "@/lib/content";

const PARTNERS = [
  { src: "/brand/partners/winter-cup.svg", name: "Winter Cup", width: 172, height: 84 },
  { src: "/brand/partners/socca.svg", name: "Socca Austria", width: 205, height: 103 },
  { src: "/brand/partners/footbao.svg", name: "Footbao", width: 292, height: 48 },
  { src: "/brand/partners/summer-cup.svg", name: "Summer Cup", width: 176, height: 84 },
] as const;

export default function Partners({ copy }: { copy: Copy }) {
  return (
    <section aria-label={copy["partners.title"]} className="pb-6 pt-2">
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-[2.4rem] uppercase italic leading-none tracking-[0.08em] text-brand">{copy["partners.title"]}</h2>
        <ul className="no-scrollbar mt-4 flex snap-x snap-mandatory items-end gap-6 overflow-x-auto pb-2 lg:justify-between lg:gap-6 lg:overflow-visible">
          {PARTNERS.map((partner) => (
            <li key={partner.name} className="shrink-0 snap-start">
              <Image
                src={partner.src}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                className={partner.height === 48 ? "h-7 w-auto opacity-70 md:h-10" : partner.height === 103 ? "h-14 w-auto md:h-[88px]" : "h-12 w-auto md:h-[72px]"}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}