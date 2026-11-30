import { notFound } from "next/navigation";
import { getMessages, isLocale, locales, type Locale } from "@/shared/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  void getMessages(locale);
  return <>{children}</>;
}

export type { Locale };
