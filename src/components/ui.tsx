import Image from "next/image";
import type { ReactNode } from "react";
import { titleLines } from "@/lib/format";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHeading({
  id,
  line1,
  line2,
}: {
  id?: string;
  line1: string;
  line2: string;
}) {
  return (
    <h2
      id={id}
      className="text-balance text-center font-display text-[clamp(2.4rem,7vw,5rem)] uppercase leading-[1.05] tracking-wide text-ink"
    >
      <span className="block">{line1}</span>
      <span className="block text-brand">{line2}</span>
    </h2>
  );
}

const MASK_CLASS = {
  cup: "icon-mask-cup",
  video: "icon-mask-video",
  mobile: "icon-mask-mobile",
  club: "icon-mask-club",
} as const;

export function MaskIcon({
  name,
  className = "size-11",
  colorClass = "text-brand",
}: {
  name: keyof typeof MASK_CLASS;
  className?: string;
  colorClass?: string;
}) {
  return (
    <span aria-hidden className={`icon-mask ${MASK_CLASS[name]} inline-block shrink-0 bg-current ${colorClass} ${className}`} />
  );
}

export function EventsSectionHeading({
  id,
  line1,
  line2,
}: {
  id?: string;
  line2: string;
  line1: string;
}) {
  return (
    <div className="flex items-start justify-center gap-4 sm:gap-8">
      <Image
        src="/brand/decor/events-chevrons.svg"
        alt=""
        width={204}
        height={60}
        aria-hidden
        className="mt-3 hidden h-[60px] w-[204px] shrink-0 lg:block"
      />
      <h2
        id={id}
        className="text-balance text-center font-display text-[clamp(2.75rem,5.5vw,4.5rem)] uppercase leading-[0.95] tracking-wide text-ink"
      >
        <span className="block">{line1}</span>
        <span className="block text-brand">{line2}</span>
      </h2>
      <Image
        src="/brand/decor/events-slashes.svg"
        alt=""
        width={236}
        height={60}
        aria-hidden
        className="mt-3 hidden h-[60px] w-[236px] shrink-0 lg:block"
      />
    </div>
  );
}

export function RichTitle({
  value,
  className = "",
  accentClassName = "text-brand",
}: {
  value: string;
  className?: string;
  accentClassName?: string;
}) {
  const lines = titleLines(value);
  if (lines.length === 0) {
    return <span className={className}>{value}</span>;
  }
  return (
    <span className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block">
          {line.map((part, partIndex) =>
            part.accent ? (
              <span key={partIndex} className={accentClassName}>
                {part.text}
              </span>
            ) : (
              <span key={partIndex}>{part.text}</span>
            )
          )}
        </span>
      ))}
    </span>
  );
}
