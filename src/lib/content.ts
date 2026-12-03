import { texts } from "./seed-data";
import { getDb } from "./db";
import { LOCALES, type Locale } from "./locales";

export type Copy = Record<string, string>;

export function getCopy(locale: Locale): Copy {
  const copy: Copy = {};
  for (const key of Object.keys(texts)) {
    copy[key] = texts[key][locale] ?? texts[key].en;
  }

  const rows = getDb()
    .prepare("SELECT key, value FROM translations WHERE locale = ?")
    .all(locale) as { key: string; value: string }[];

  for (const row of rows) {
    if (row.value) copy[row.key] = row.value;
  }
  return copy;
}

export function plainText(value: string) {
  return value
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export { LOCALES };
