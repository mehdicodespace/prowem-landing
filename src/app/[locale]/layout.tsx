import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import DocumentDirection from "@/components/DocumentDirection";
import { direction, isLocale } from "@/lib/locales";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <div lang={locale} dir={direction(locale)}>
      <DocumentDirection locale={locale} />
      {children}
    </div>
  );
}