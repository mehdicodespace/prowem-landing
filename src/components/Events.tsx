import EventCard from "./EventCard";
import { openDb } from "@/lib/db";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:" + (process.env.PORT || 3000);

export default async function Events({ locale, status }: any) {
  const db = openDb();
  const rows: any = db
    .prepare("SELECT key, value FROM translations WHERE locale = '" + locale + "' AND key LIKE 'events.%'")
    .all();
  db.close();

  const txt: any = {};
  for (let i = 0; i < rows.length; i++) {
    txt[rows[i].key] = rows[i].value;
  }

  const current = status || "all";

  let events: any = [];
  try {
    // cache for 1 hour for better performance
    const res = await fetch(API + "/api/events?locale=" + locale + "&status=" + current, {
      next: { revalidate: 3600 },
    });
    const json = await res.json();
    events = json.data;
  } catch (e) {
    console.log("events error", e);
  }

  return (
    <div className="events" id="events">
      <h5 className="section-title" id="title">
        {txt["events.title1"] || "events.title1"}{" "}
        <span className="orange">{txt["events.title2"] || "events.title2"}</span>
      </h5>
      <div className="events-bar">
        <div className="tabs">
          <a href="?status=all#events" className={current == "all" ? "tab tab-active" : "tab"}>
            {txt["events.filter.all"] || "events.filter.all"}
          </a>
          <a href="?status=live#events" className={current == "live" ? "tab tab-active" : "tab"}>
            {txt["events.filter.live"] || "events.filter.live"}
          </a>
          <a href="?status=upcoming#events" className={current == "upcoming" ? "tab tab-active" : "tab"}>
            {txt["events.filter.upcoming"] || "events.filter.upcoming"}
          </a>
          <a href="?status=completed#events" className={current == "completed" ? "tab tab-active" : "tab"}>
            {txt["events.filter.completed"] || "events.filter.completed"}
          </a>
        </div>
        <a href="#" className="view-all">
          {txt["events.view_all"] || "events.view_all"} →
        </a>
      </div>
      <div className="event-list">
        {events.length == 0 && <p>{txt["events.empty"] || "events.empty"}</p>}
        {events.map((ev: any, index: number) => (
          <EventCard key={index} event={ev} moreText={txt["events.more"] || "events.more"} />
        ))}
      </div>
    </div>
  );
}
