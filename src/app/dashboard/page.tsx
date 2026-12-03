"use client";

import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [locale, setLocale] = useState("en");
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [events, setEvents] = useState<any>([]);

  useEffect(() => {
    document.title = "Dashboard";
    axios.get("/api/content?locale=" + locale).then((res) => {
      setTitle(res.data.data[locale]["hero.title"]);
      setSubtitle(res.data.data[locale]["hero.subtitle"]);
    });
    axios.get("/api/events?locale=" + locale + "&status=all").then((res) => {
      setEvents(res.data.data);
    });
  }, [locale]);

  function saveText(key: string, value: string) {
    axios.put("/api/content", { key: key, locale: locale, value: value }).then(() => {
      alert("Saved!");
      window.location.reload();
    });
  }

  function saveEvent(id: number) {
    const titleInput: any = document.getElementById("event-title-" + id);
    const statusInput: any = document.getElementById("event-status-" + id);
    axios
      .put("/api/events", { id: id, locale: locale, title: titleInput.value, status: statusInput.value })
      .then(() => {
        alert("Saved!");
        window.location.reload();
      });
  }

  return (
    <div className="dashboard">
      <a href="/en">back to site</a>
      <div className="dashboard-title">Dashboard</div>

      <div className="dashboard-box">
        <b>Language</b>
        <br />
        <select value={locale} onChange={(e) => setLocale(e.target.value)}>
          <option value="en">English</option>
          <option value="de">Deutsch</option>
          <option value="ar">Arabic</option>
        </select>
      </div>

      <div className="dashboard-box">
        <b>Hero section</b>
        <br />
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onPaste={(e) => e.preventDefault()}
        />
        <div className="dashboard-btn" onClick={() => saveText("hero.title", title)}>
          Save
        </div>
        <br />
        <textarea placeholder="Subtitle" value={subtitle} onChange={(e) => setSubtitle(e.target.value)}></textarea>
        <div className="dashboard-btn" onClick={() => saveText("hero.subtitle", subtitle)}>
          Save
        </div>
      </div>

      <div className="dashboard-box">
        <b>Events</b>
        <br />
        {events.map((ev: any) => (
          <div className="dashboard-row" key={ev.id + "-" + locale}>
            <input type="text" id={"event-title-" + ev.id} defaultValue={ev.title} placeholder="Event title" />
            <select id={"event-status-" + ev.id} defaultValue={ev.status}>
              <option value="upcoming">upcoming</option>
              <option value="live">live</option>
              <option value="completed">completed</option>
            </select>
            <div className="dashboard-btn" onClick={() => saveEvent(ev.id)}>
              Save
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
