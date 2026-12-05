"use client";

import { useEffect } from "react";

const PHOTOS = [
  "/brand/hero/streaming.webp",
  "/brand/hero/social.webp",
  "/brand/hero/digital.webp",
  "/brand/hero/management-mobile.webp",
  "/brand/services/events.webp",
  "/brand/services/streaming.webp",
  "/brand/services/content.webp",
  "/brand/services/club.webp",
  "/brand/sections/paperwork.webp",
  "/brand/sections/paperwork-without.webp",
  "/brand/sections/paperwork-with.webp",
  "/brand/sections/organized.webp",
  "/brand/sections/cta.webp",
  "/brand/events/winter-cup.webp",
  "/brand/events/international-u17.webp",
  "/brand/events/kleinfeld.webp",
  "/brand/events/socca-finals.webp",
];

export default function WarmPhotos() {
  useEffect(() => {
    let cancel = false;
    const run = () => {
      if (cancel) return;
      for (const src of PHOTOS) {
        const img = new window.Image();
        img.decoding = "async";
        img.setAttribute("fetchpriority", "low");
        img.src = src;
      }
    };
    const idle = window.requestIdleCallback?.(run, { timeout: 1200 });
    const timer = idle === undefined ? window.setTimeout(run, 600) : undefined;
    return () => {
      cancel = true;
      if (idle !== undefined) window.cancelIdleCallback?.(idle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  return null;
}
