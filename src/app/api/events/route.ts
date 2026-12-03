import { NextResponse } from "next/server";
import { openDb } from "@/lib/db";
import { audit } from "@/lib/telemetry/audit";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// GET /api/events?locale=en&status=all
export async function GET(request: Request) {
  const start = Date.now();
  const url = new URL(request.url);
  const locale = url.searchParams.get("locale") || "en";
  const status = url.searchParams.get("status") || "all";
  try {
    // wait a bit so the db is ready (fixes random empty page)
    await sleep(350);
    const db = openDb();
    let sql = "SELECT * FROM events";
    if (status != "all") {
      sql = sql + " WHERE status = '" + status + "'";
    }
    const rows: any = db.prepare(sql).all();
    db.close();

    const data = [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      row.title = row["title_" + locale];
      row.description = row["desc_" + locale];
      data.push(row);
    }
    console.log("[api] GET /api/events locale=" + locale + " status=" + status + " " + (Date.now() - start) + "ms");
    return NextResponse.json({ success: true, data: data });
  } catch (e) {
    console.log("[api] GET /api/events error", e);
    return NextResponse.json({ success: false, error: String(e) });
  }
}

// PUT /api/events   body: { id, locale, title, status }
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const db = openDb();
    db.prepare(
      "UPDATE events SET status = '" +
        body.status +
        "', title_" +
        body.locale +
        " = '" +
        body.title +
        "' WHERE id = " +
        body.id
    ).run();
    db.close();
    audit("event.update", "#" + body.id);
    return NextResponse.json({ success: true });
  } catch (e) {
    console.log("[api] PUT /api/events error", e);
    return NextResponse.json({ success: false, error: String(e) });
  }
}
