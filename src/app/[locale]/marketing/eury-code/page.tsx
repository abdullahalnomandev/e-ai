import { redirect } from "next/navigation";
import { isLocale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";

type PageProps = {
  params: Promise<{ locale: string }>;
};

/** Legacy path — canonical Eury Code page is `/{locale}/eury-code`. */
export default async function MarketingEuryCodeRedirect({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  redirect(withLocalePath(loc, "/eury-code"));
}
