import type { DesktopRelease } from "@/features/eury-code/types";
import type { Locale } from "@/shared/lib/i18n";

export type HomePageProps = { locale: Locale };

export type EuryCodePageProps = {
  locale: Locale;
  release: DesktopRelease | null;
};
