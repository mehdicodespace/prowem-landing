import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { audit } from "@/lib/telemetry/audit";
import { getDb } from "@/lib/db";
import { getCopy } from "@/lib/content";
import { isLocale } from "@/lib/locales";
import { contentWriteSchema, localeSchema } from "@/lib/schemas";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = localeSchema.safeParse(url.searchParams.get("locale"));
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: "Invalid locale" }, { status: 400 });
  }

  try {
    const data = getCopy(parsed.data);
    const response = NextResponse.json({ success: true, locale: parsed.data, data });
    response.cookies.set("prowem_lang", parsed.data, { path: "/", sameSite: "lax", httpOnly: true });
    return response;
  } catch (error) {
    console.error("[api] GET /api/content", error);
    return NextResponse.json({ success: false, error: "Could not load content" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = contentWriteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }

  const { key, locale, value } = parsed.data;
  if (!isLocale(locale)) {
    return NextResponse.json({ success: false, error: "Invalid locale" }, { status: 400 });
  }

  try {
    const result = getDb()
      .prepare("UPDATE translations SET value = ? WHERE key = ? AND locale = ?")
      .run(value, key, locale);
    if (result.changes === 0) {
      return NextResponse.json({ success: false, error: "Not found" }, { status: 404 });
    }
    audit("content.update", `${key}@${locale}`);
    revalidatePath(`/${locale}`, "layout");
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[api] PUT /api/content", error);
    return NextResponse.json({ success: false, error: "Could not save content" }, { status: 500 });
  }
}
