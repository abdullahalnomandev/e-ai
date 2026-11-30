import { redirect } from "next/navigation";
import { isLocale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";

type PageProps = {
  params: Promise<{ locale: string }>;
};

/** Legacy URL — permanent redirect to `/pricing`. */
export default async function LegacyViewPricingRoute({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  redirect(withLocalePath(loc, "/pricing"));
}