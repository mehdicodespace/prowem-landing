"use client";

import { useEffect, useRef, useState } from "react";

export function useDwellProgress(activeKey: number, paused: boolean, dwellMs: number, onAdvance: () => void) {
  const [progress, setProgress] = useState(0);
  const elapsedRef = useRef(0);
  const lastRef = useRef<number | null>(null);
  const keyRef = useRef(activeKey);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    if (keyRef.current === activeKey) return;
    keyRef.current = activeKey;
    elapsedRef.current = 0;
    lastRef.current = null;
    setProgress(0);
  }, [activeKey]);

  const advanceRef = useRef(onAdvance);
  advanceRef.current = onAdvance;

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let frame = 0;
    const tick = (now: number) => {
      if (lastRef.current !== null && !pausedRef.current) {
        elapsedRef.current += now - lastRef.current;
      }
      lastRef.current = now;
      const next = Math.min(100, (elapsedRef.current / dwellMs) * 100);
      setProgress(next);
      if (elapsedRef.current >= dwellMs) {
        elapsedRef.current = 0;
        lastRef.current = now;
        setProgress(0);
        advanceRef.current();
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [activeKey, dwellMs]);

  return progress;
}