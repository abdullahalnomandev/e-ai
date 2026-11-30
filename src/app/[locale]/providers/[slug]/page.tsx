import type { Metadata } from "next";
import { getLocaleMeta } from "@/shared/lib/i18n";
import { notFound } from "next/navigation";
import { ProviderDetailPage } from "@/features/site/components/legal/ProviderDetailPage";
import {
  PROVIDER_DETAIL_SLUGS,
  isProviderDetailPageSlug,
  providerNameForDetailSlug,
  providerPageKeyFromSlug,
} from "@/features/site/lib/providerSlugs";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages, isLocale, locales } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";
import { getPublicSiteUrl } from "@/shared/lib/site-url";
import type { Messages } from "@/locales/types";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

function providerPageKey(slug: string): keyof Messages["legalPages"]["providerPages"] | null {
  const key = providerPageKeyFromSlug(slug);
  if (!key) return null;
  return key as keyof Messages["legalPages"]["providerPages"];
}

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    PROVIDER_DETAIL_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isProviderDetailPageSlug(slug)) return {};

  const pageKey = providerPageKey(slug);
  if (!pageKey) return {};

  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const { meta } = legalPages.providerPages[pageKey];

  return buildPageMetadata({
    locale: loc,
    path: `/providers/${slug}`,
    title: meta.title,
    description: meta.description,
    siteName: site.name,
    ogImagePath: "/eury-logo.png",
  });
}

export default async function ProviderDetailRoutePage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isProviderDetailPageSlug(slug)) notFound();

  const pageKey = providerPageKey(slug);
  const providerName = providerNameForDetailSlug(slug);
  if (!pageKey || !providerName) notFound();

  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(loc, `/providers/${slug}`)}`;
  const { meta } = legalPages.providerPages[pageKey];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: meta.title,
    description: meta.description,
    isPartOf: { "@id": `${base}${withLocalePath(loc, "/")}#website` },
    inLanguage: getLocaleMeta(loc).htmlLang,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ProviderDetailPage pageKey={pageKey} providerName={providerName} />
    </>
  );
}
