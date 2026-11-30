import type { Metadata } from "next";
import { fetchDesktopVersion } from "@/features/eury-code/api/desktop-version";
import { EuryCodeReleaseProvider } from "@/features/eury-code/context/EuryCodeReleaseProvider";
import { getLocaleMeta } from "@/shared/lib/i18n";
import MarketingHome from "@/features/site/MarketingHome";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages, type Locale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";
import { getPublicSiteUrl } from "@/shared/lib/site-url";
import type { HomePageProps } from "@/features/site/pages/types";

export function buildHomeMetadata(locale: Locale): Metadata {
  const { product, site } = getMessages(locale);
  const { seo } = product;
  return buildPageMetadata({
    locale,
    path: "/",
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    siteName: site.name,
    ogImagePath: "/eury-logo.png",
  });
}

export async function HomePage({ locale }: HomePageProps) {
  const { product, site } = getMessages(locale);
  const release = await fetchDesktopVersion();
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(locale, "/")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: product.seo.title,
    description: product.seo.description,
    isPartOf: { "@id": `${base}${withLocalePath(locale, "/")}#website` },
    about: {
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: site.description,
    },
    inLanguage: getLocaleMeta(locale).htmlLang,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <EuryCodeReleaseProvider initialRelease={release}>
        <MarketingHome />
      </EuryCodeReleaseProvider>
    </>
  );
}
