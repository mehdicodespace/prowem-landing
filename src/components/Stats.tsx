import type { Copy } from "@/lib/content";

const ITEMS = [
  { id: "1", lines: (label: string) => breakAfter(label, 1), tone: "text-[#ff6250]" },
  { id: "2", lines: (label: string) => breakAfter(label, 1), tone: "text-[#18d96b]" },
  { id: "3", lines: (label: string) => breakAfter(label, 1), tone: "text-[#9f46ff]" },
  { id: "4", lines: (label: string) => breakBeforeLast(label), tone: "text-[#02abff]" },
] as const;

function breakAfter(value: string, words: number) {
  const parts = value.split(" ");
  if (parts.length <= words) return value;
  return `${parts.slice(0, words).join(" ")}\n${parts.slice(words).join(" ")}`;
}

function breakBeforeLast(value: string) {
  const parts = value.split(" ");
  if (parts.length < 2) return value;
  return `${parts.slice(0, -1).join(" ")}\n${parts.at(-1)}`;
}

function Orbits({ color }: { color: string }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 size-full rtl:-scale-x-100">
      <g fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1">
        <circle cx="18" cy="46" r="62" strokeDasharray="2 2.6" vectorEffect="non-scaling-stroke" />
        <circle cx="18" cy="46" r="80" stroke="rgba(255,255,255,0.18)" vectorEffect="non-scaling-stroke" />
      </g>
      <circle cx="82" cy="94" r="2.4" fill={color} />
    </svg>
  );
}

const DOT = ["#ff6250", "#18d96b", "#9f46ff", "#02abff"] as const;

export default function Stats({ copy }: { copy: Copy }) {
  return (
    <section aria-label={copy["stats.1.label"]} className="bg-canvas py-8 sm:py-12">
      <ul className="mx-auto grid w-full max-w-[1520px] grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {ITEMS.map((item, index) => (
          <li
            key={item.id}
            className="relative isolate h-[210px] overflow-hidden rounded-2xl border border-white/15 bg-white/5 sm:h-[240px] lg:h-[268px]"
            style={{ backgroundImage: `radial-gradient(ellipse at 30% 15%, ${DOT[index]}47, transparent 55%)` }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-y-[14%] start-0 z-[2] w-px"
              style={{ background: `linear-gradient(to bottom, transparent 10%, ${DOT[index]} 50%, transparent 90%)` }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-[12%] top-0 z-[2] h-px"
              style={{ background: `linear-gradient(to right, transparent 12%, ${DOT[index]} 50%, transparent 88%)` }}
            />
            <span aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 z-[1] h-14 w-40 -translate-x-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(255,255,255,0.2),transparent_72%)]" />
            <Orbits color={DOT[index]} />
            <div className="relative px-5 pt-6 sm:px-7 sm:pt-8">
              <p className={`font-display text-[4.25rem] leading-none sm:text-[5.5rem] ${item.tone}`}>{copy[`stats.${item.id}.value`]}</p>
              <p className="mt-3 whitespace-pre-line font-display text-[1.65rem] uppercase leading-[1.15] text-ink-strong sm:text-[2rem] sm:leading-[2.15rem]">{item.lines(copy[`stats.${item.id}.label`])}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}