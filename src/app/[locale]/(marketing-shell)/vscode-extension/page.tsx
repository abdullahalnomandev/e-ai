import { permanentRedirect } from "next/navigation";
import { isLocale } from "@/shared/lib/i18n";
import { withLocalePath } from "@/shared/lib/i18n/config";

type PageProps = { params: Promise<{ locale: string }> };

/** Legacy URL → `/extension`. */
export default async function VscodeExtensionLegacyRedirect({ params }: PageProps) {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : "en";
  permanentRedirect(withLocalePath(loc, "/extension"));
}
