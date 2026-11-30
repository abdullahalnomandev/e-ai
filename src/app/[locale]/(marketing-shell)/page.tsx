import type { Metadata } from "next";
import { HomePage as SiteHomePage, buildHomeMetadata } from "@/features/site/pages/home-page";
import { isLocale } from "@/shared/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  return buildHomeMetadata(loc);
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  return <SiteHomePage locale={loc} />;
}
