import { headers } from "next/headers";

function trimTrailingSlash(url: string) {
  return url.replace(/\/$/, "");
}

function configuredPublicUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.SITE_URL?.trim();
  if (!raw) return null;
  const base = trimTrailingSlash(raw);
  if (/localhost|127\.0\.0\.1/i.test(base)) return null;
  return base;
}

/** Public origin for sitemaps and metadata. Prefers NEXT_PUBLIC_SITE_URL when set for production. */
export async function getSiteUrl(): Promise<string> {
  const configured = configuredPublicUrl();
  if (configured) return configured;

  const h = await headers();
  const host = h.get("x-forwarded-host")?.split(",")[0]?.trim() || h.get("host")?.trim();
  if (host) {
    const forwarded = h.get("x-forwarded-proto")?.split(",")[0]?.trim();
    const proto = forwarded || (host.includes("localhost") || host.startsWith("127.0.0.1") ? "http" : "https");
    return trimTrailingSlash(`${proto}://${host}`);
  }

  return trimTrailingSlash(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
}