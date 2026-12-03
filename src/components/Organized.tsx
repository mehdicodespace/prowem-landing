"use client";

import { useContent, t } from "@/lib/api";

export default function Organized({ locale }: any) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="organized" style={{ backgroundImage: "url(/images/organized-bg.png)" }}>
      <h1 className="section-title" id="title">
        {t(content, "organized.title1")} <span className="orange">{t(content, "organized.title2")}</span>
      </h1>
      <p className="section-sub">{t(content, "organized.subtitle")}</p>
      <div className="organized-cards">
        <div className="organized-card">
          <h2>{t(content, "organized.ops.title")}</h2>
          <p>{t(content, "organized.ops.text")}</p>
        </div>
        <div className="organized-card">
          <h2>{t(content, "organized.tech.title")}</h2>
          <p>{t(content, "organized.tech.text")}</p>
        </div>
      </div>
      <a className="btn-orange" onClick={() => alert("Thank you! We will contact you.")}>
        {t(content, "organized.cta")} →
      </a>
    </div>
  );
}
