import { openDb } from "@/lib/db";

export default async function Header({ locale, menu }: any) {
  const db = openDb();
  const row: any = db
    .prepare("SELECT value FROM translations WHERE key = 'nav.cta' AND locale = '" + locale + "'")
    .get();
  db.close();

  const isOpen = menu == "open";

  return (
    <div id="header">
      <div className="header-inner">
        <a href={"/" + locale} className="logo">
          Prowem
        </a>
        <a className="burger" aria-hidden="true" href={isOpen ? "?" : "?menu=open"}>
          {isOpen ? "✕" : "☰"}
        </a>
        <ul className={isOpen ? "nav nav-open" : "nav"}>
          <a href="#lifecycle">Lifecycle</a>
          <a href="#services">Services</a>
          <a href="#">For Clubs</a>
          <a href="#">Why Prowem</a>
          <a href="#events">Events</a>
          <a href="#">Plans</a>
          <a href="#faq">FAQ</a>
        </ul>
        <div className="langs">
          <a href="/en">🇬🇧</a>
          <a href="/de">🇩🇪</a>
          <a href="/ar">🇸🇦</a>
        </div>
        <a href="#" className="header-btn">
          {row ? row.value : "nav.cta"}
        </a>
      </div>
    </div>
  );
}
