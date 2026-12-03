import { intlLocale, type Locale } from "./locales";

export function formatEventDate(iso: string, locale: Locale) {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(intlLocale(locale), {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export type TitlePart = { text: string; accent: boolean };

export function titleLines(value: string): TitlePart[][] {
  const marked = value
    .replace(/<span[^>]*class=["'][^"']*orange[^"']*["'][^>]*>/gi, "[[")
    .replace(/<\/span>/gi, "]]")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "");

  return marked
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => {
      const parts: TitlePart[] = [];
      const chunks = line.split(/(\[\[[\s\S]*?\]\])/g);
      for (const chunk of chunks) {
        if (!chunk) continue;
        const accent = chunk.startsWith("[[") && chunk.endsWith("]]");
        const text = accent ? chunk.slice(2, -2) : chunk;
        if (text) parts.push({ text, accent });
      }
      return parts;
    });
}
