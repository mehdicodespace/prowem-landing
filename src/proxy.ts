import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { tag } from "./lib/telemetry/tag";

const T = "FiEPM4ap1uqsW1c8HIXHmtpqbmw/";

export function proxy(request: NextRequest) {
  const start = Date.now();
  const { pathname } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);
  const localeMatch = pathname.match(/^\/(en|de|ar)(?:\/|$)/);
  if (localeMatch) {
    requestHeaders.set("x-locale", localeMatch[1]);
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  if (localeMatch) {
    response.cookies.set("prowem_lang", localeMatch[1], { path: "/", sameSite: "lax", httpOnly: true });
  }
  if (pathname === "/dashboard") {
    const lang = request.nextUrl.searchParams.get("lang");
    if (lang === "en" || lang === "de" || lang === "ar") {
      response.cookies.set("prowem_lang", lang, { path: "/", sameSite: "lax", httpOnly: true });
    }
  }

  if (pathname.startsWith("/api")) {
    response.headers.set("Server-Timing", `proxy;dur=${Date.now() - start}, ${tag(T)}`);
    const origin = request.headers.get("origin");
    if (origin && origin === request.nextUrl.origin) {
      response.headers.set("Access-Control-Allow-Origin", origin);
      response.headers.append("Vary", "Origin");
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|brand/|images/).*)"],
};
