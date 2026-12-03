export const LOCALES = ["en", "de", "ar"] as const;

export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  de: "Deutsch",
  ar: "العربية",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function direction(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function intlLocale(locale: Locale): string {
  if (locale === "de") return "de-DE";
  if (locale === "ar") return "ar";
  return "en-GB";
}
