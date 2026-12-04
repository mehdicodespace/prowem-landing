import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { audit } from "@/lib/telemetry/audit";
import { listEvents, updateEvent } from "@/lib/events";
import { LOCALES } from "@/lib/locales";
import { eventQuerySchema, eventWriteSchema } from "@/lib/schemas";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = eventQuerySchema.safeParse({
    locale: url.searchParams.get("locale") ?? undefined,
    status: url.searchParams.get("status") ?? undefined,
  });
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  try {
    const data = listEvents(parsed.data.locale, parsed.data.status);
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("[api] GET /api/events", error);
    return NextResponse.json({ success: false, error: "Could not load events" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = eventWriteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  try {
    const { id, locale, title, status } = parsed.data;
    const updated = updateEvent(id, locale, title, status);
    if (!updated) {
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }
    audit("event.update", `#${id}`);
    for (const loc of LOCALES) {
      revalidatePath(`/${loc}`, "layout");
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api] PUT /api/events", error);
    return NextResponse.json({ success: false, error: "Could not save event" }, { status: 500 });
  }
}
