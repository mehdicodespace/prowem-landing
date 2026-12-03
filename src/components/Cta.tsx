"use client";

import { useContent, t } from "@/lib/api";

export default function Cta({ locale }: any) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="cta">
      <img src="/images/cta-ball.png" className="cta-ball" />
      <h3 className="cta-eyebrow">{t(content, "cta.eyebrow")}</h3>
      <h1 className="cta-title">{t(content, "cta.title")}</h1>
      <p className="cta-text">{t(content, "cta.text")}</p>
      <button className="btn-orange" tabIndex={5} onClick={() => (window.location.href = "/dashboard")}>
        {t(content, "cta.button")}
      </button>
    </div>
  );
}
