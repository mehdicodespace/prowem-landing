"use client";

import { useIsMobile } from "@/lib/useIsMobile";

export default function Paperwork() {
  const isMobile = useIsMobile();

  return (
    <div className="paperwork" id="lifecycle">
      <h1 className="section-title" id="title">
        NO MORE PAPERWORK <span className="orange">TIME FOR PROWEM</span>
      </h1>
      <p className="section-sub">From late-night Excel chaos to a fully automated matchday with one click.</p>
      <div className="paperwork-row" style={{ display: isMobile ? "block" : "flex" }}>
        <div className="paperwork-item">
          <b>WITHOUT PROWEM</b>
          <img src="/images/without-prowem.png" />
        </div>
        <div className="paperwork-arrow">{isMobile ? "↓" : "→"}</div>
        <div className="paperwork-item">
          <b className="orange">WITH PROWEM</b>
          <img src="/images/with-prowem.png" />
        </div>
      </div>
    </div>
  );
}
