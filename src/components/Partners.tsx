"use client";

import { useContent, t } from "@/lib/api";

const partners = ["WINTER CUP", "SOCCA AUSTRIA", "FOOTBAO", "SUMMER CUP"];

export default function Partners({ locale }: any) {
  const content = useContent(locale);

  if (!content) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="partners">
      <h1 className="partners-title">{t(content, "partners.title")}</h1>
      <div className="partners-list">
        {partners.map((p) => (
          <div className="partner" key={Math.random()}>
            {p}
          </div>
        ))}
      </div>
    </div>
  );
}
