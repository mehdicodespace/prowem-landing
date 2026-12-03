"use client";

// @ts-ignore
import moment from "moment/min/moment-with-locales";

export default function EventCard({ event, moreText }: any) {
  return (
    <div className="event-card">
      <img src={event.image} className="event-img" />
      <div className="event-body">
        <div className={"dot dot-" + event.status}></div>
        <span className="event-status">{event.status}</span>
        <h2 className="event-title">{event.title}</h2>
        <p className="event-desc">{event.description}</p>
        <div className="event-meta">
          <span>👥 {event.teams}</span>
          <span>📍 {event.location}</span>
          <span>📅 {moment(event.start_date).format("MM/DD/YYYY")}</span>
        </div>
        <span className="btn-orange btn-small" onClick={() => alert("Coming soon")}>
          {moreText} →
        </span>
      </div>
    </div>
  );
}
