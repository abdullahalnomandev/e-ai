import type { Metadata } from "next";
import ExtensionPage from "@/features/site/ExtensionPage";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages, isLocale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { vscodeExtensionPage, site } = getMessages(loc);
  return buildPageMetadata({
    locale: loc,
    path: "/extension",
    title: vscodeExtensionPage.meta.title,
    description: vscodeExtensionPage.meta.description,
    keywords: vscodeExtensionPage.meta.keywords,
    siteName: site.name,
    ogImagePath: "/eury-logo.png",
  });
}

export default async function ExtensionRoutePage({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { vscodeExtensionPage, site } = getMessages(loc);
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(loc, "/extension")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    url: pageUrl,
    name: vscodeExtensionPage.meta.title,
    description: vscodeExtensionPage.meta.description,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Cross-platform",
    isPartOf: { "@id": `${base}${withLocalePath(loc, "/")}#website` },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ExtensionPage />
    </>
  );
}
