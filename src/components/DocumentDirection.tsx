"use client";

import { useLayoutEffect } from "react";
import type { Locale } from "@/lib/locales";

export default function DocumentDirection({ locale }: { locale: Locale }) {
  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  return null;
}