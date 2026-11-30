import type { Metadata } from "next";
import { getLocaleMeta } from "@/shared/lib/i18n";
import { ViewPricingPage } from "@/features/site/components/legal/ViewPricingPage";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages, isLocale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const { meta } = legalPages.viewPricing;

  return buildPageMetadata({
    locale: loc,
    path: "/pricing",
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    siteName: site.name,
    ogImagePath: "/eury-logo.png",
  });
}

export default async function PricingPageRoute({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(loc, "/pricing")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: legalPages.viewPricing.meta.title,
    description: legalPages.viewPricing.meta.description,
    isPartOf: { "@id": `${base}${withLocalePath(loc, "/")}#website` },
    inLanguage: getLocaleMeta(loc).htmlLang,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ViewPricingPage />
    </>
  );
}