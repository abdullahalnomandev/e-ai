import type { Metadata } from "next";
import AppSurfaceMarketingPage from "@/features/site/apps/AppSurfaceMarketingPage";
import { JsonLd } from "@/shared/components/seo/JsonLd";
import { getMessages, isLocale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";
import { getPublicSiteUrl } from "@/shared/lib/site-url";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { workflowsPage, site } = getMessages(loc);
  return buildPageMetadata({
    locale: loc,
    path: "/workflows",
    title: workflowsPage.meta.title,
    description: workflowsPage.meta.description,
    keywords: workflowsPage.meta.keywords,
    siteName: site.name,
    ogImagePath: "/eury-logo.png",
  });
}

export default async function WorkflowsMarketingPage({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { workflowsPage, site } = getMessages(loc);
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(loc, "/workflows")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    url: pageUrl,
    name: workflowsPage.meta.title,
    description: workflowsPage.meta.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Cross-platform",
    isPartOf: { "@id": `${base}${withLocalePath(loc, "/")}#website` },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <AppSurfaceMarketingPage slug="workflows" />
    </>
  );
}