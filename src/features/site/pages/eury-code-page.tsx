import SiteEuryCodePage from "@/features/site/EuryCodePage";
import { getLocaleMeta } from "@/shared/lib/i18n";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { getPublicSiteUrl } from "@/shared/lib/site-url";
import type { EuryCodePageProps } from "@/features/site/pages/types";

export async function EuryCodePage({ locale, release }: EuryCodePageProps) {
  const { euryCode } = getMessages(locale);
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(locale, "/eury-code")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${pageUrl}#software`,
    url: pageUrl,
    name: euryCode.meta.title,
    description: euryCode.meta.description,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "macOS, Windows, Linux",
    isPartOf: { "@id": `${base}${withLocalePath(locale, "/")}#website` },
    inLanguage: getLocaleMeta(locale).htmlLang,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description: "Free tier available with paid upgrades via Eury AI workspace.",
    },
    ...(release?.version ? { softwareVersion: release.version } : {}),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <link rel="preload" href="/eury-logo.png" as="image" fetchPriority="high" />
      <SiteEuryCodePage />
    </>
  );
}
