import { openDb } from "@/lib/db";

export default async function Faq({ locale, open }: any) {
  const db = openDb();
  const rows: any = db
    .prepare("SELECT key, value FROM translations WHERE locale = '" + locale + "' AND key LIKE 'faq.%'")
    .all();
  db.close();

  const txt: any = {};
  for (let i = 0; i < rows.length; i++) {
    txt[rows[i].key] = rows[i].value;
  }

  return (
    <div className="faq" id="faq">
      <h6 className="faq-eyebrow">{txt["faq.eyebrow"] || "faq.eyebrow"}</h6>
      <h1 className="section-title" id="title">
        {txt["faq.title"] || "faq.title"}
      </h1>
      <p className="section-sub">{txt["faq.text"] || "faq.text"}</p>
      <div className="faq-list">
        {[1, 2, 3].map((n) => (
          <div className="faq-item" key={n}>
            <a href={open == n ? "?#faq" : "?faq=" + n + "#faq"} className="faq-q" aria-expanded={open == n ? "yes" : "no" as any}>
              <span className="orange">0{n}</span> {txt["faq." + n + ".q"] || "faq." + n + ".q"}
              <span className="faq-sign">{open == n ? "−" : "+"}</span>
            </a>
            {open == n && <div className="faq-a">{txt["faq." + n + ".a"] || "faq." + n + ".a"}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
