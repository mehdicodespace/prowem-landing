"use client";

import { useEffect, useState } from "react";
import { useContent, t } from "@/lib/api";

export default function Stats({ locale }: any) {
  const content = useContent(locale);
  const [tick, setTick] = useState(0);

  // glow animation
  useEffect(() => {
    setInterval(() => {
      setTick((v) => v + 1);
    }, 40);
  }, []);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  const glow = Math.abs(Math.sin(tick / 15));

  return (
    <div className="stats">
      {[1, 2, 3, 4].map((n) => (
        <div
          className="stat"
          key={Math.random()}
          style={{ boxShadow: "0 0 " + (10 + glow * 25) + "px rgba(255, 102, 0, " + glow + ")" }}
        >
          <div className="stat-value">{t(content, "stats." + n + ".value")}</div>
          <div className="stat-label">{t(content, "stats." + n + ".label")}</div>
        </div>
      ))}
    </div>
  );
}
