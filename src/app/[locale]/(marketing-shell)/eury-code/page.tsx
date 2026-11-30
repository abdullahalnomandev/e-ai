import type { Metadata } from "next";
import { fetchDesktopVersion } from "@/features/eury-code/api/desktop-version";
import { EuryCodeReleaseProvider } from "@/features/eury-code/context/EuryCodeReleaseProvider";
import { EuryCodePage } from "@/features/site/pages/eury-code-page";
import { getMessages, isLocale } from "@/shared/lib/i18n";
import { buildPageMetadata } from "@/shared/lib/seo-metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const { euryCode, site } = getMessages(loc);
  const { meta } = euryCode;

  return buildPageMetadata({
    locale: loc,
    path: "/eury-code",
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    siteName: site.name,
    ogImagePath: "/eury-logo.png",
  });
}

export default async function EuryCodePageRoute({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  const release = await fetchDesktopVersion();

  return (
    <EuryCodeReleaseProvider initialRelease={release}>
      <EuryCodePage locale={loc} release={release} />
    </EuryCodeReleaseProvider>
  );
}
