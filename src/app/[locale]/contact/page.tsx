import type { Metadata } from "next";
import { getLocaleMeta } from "@/shared/lib/i18n";
import { ContactUsPage } from "@/features/site/components/legal/ContactUsPage";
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
  const { meta } = legalPages.contact;

  return buildPageMetadata({
    locale: loc,
    path: "/contact",
    title: meta.title,
    description: meta.description,
    siteName: site.name,
    ogImagePath: "/eury-logo.png",
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { legalPages, site } = getMessages(loc);
  const base = getPublicSiteUrl();
  const pageUrl = `${base}${withLocalePath(loc, "/contact")}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: legalPages.contact.meta.title,
    description: legalPages.contact.meta.description,
    isPartOf: { "@id": `${base}${withLocalePath(loc, "/")}#website` },
    inLanguage: getLocaleMeta(loc).htmlLang,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ContactUsPage />
    </>
  );
}
