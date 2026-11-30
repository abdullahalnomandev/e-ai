"use client";

import { Download } from "lucide-react";
import { PillButton } from "@/features/site/components/ui/Button";
import { useEuryCodeRelease } from "@/features/eury-code/context/EuryCodeReleaseProvider";
import { getPrimaryDownload } from "@/features/eury-code/lib/release";
import type { DesktopPlatform } from "@/features/eury-code/types";
import { useContent } from "@/shared/components/LocaleProvider";
import { useSiteCopy } from "@/features/site/hooks/useSiteCopy";

/** Shorter platform names for the home hero pill (full names stay on /eury-code). */
const HERO_PLATFORM: Record<DesktopPlatform, string> = {
  darwin: "macOS",
  win32: "Windows",
  linux: "Linux",
};

const shared = {
  tone: "glass" as const,
  size: "md" as const,
  leadingIcon: <Download size={17} strokeWidth={2} aria-hidden />,
  className: "pill-hero-download",
  track: { location: "hero", type: "desktop_download" } as const,
};

/** Home hero — OS-aware desktop download, styled like other hero pills. */
export function HeroDesktopDownloadButton() {
  const { hero, routes } = useSiteCopy();
  const { euryCode } = useContent();
  const { download } = euryCode;
  const { release, detectedPlatform, downloadsReady } = useEuryCodeRelease();

  const fallbackHref = `${routes.euryCode}#download`;

  if (!downloadsReady) {
    return <PillButton href={fallbackHref} label={hero.desktopDownloadCta} {...shared} />;
  }

  const primary = getPrimaryDownload(release, detectedPlatform);
  if (!primary) {
    return <PillButton href={fallbackHref} label={download.viewAll} {...shared} />;
  }

  const platformLabel = HERO_PLATFORM[primary.platform];
  const label = `${download.downloadShort} for ${platformLabel}`;
  const ariaLabel = download.downloadFor.replace("{platform}", download.platforms[primary.platform]);

  return (
    <PillButton
      href={primary.url}
      label={label}
      ariaLabel={ariaLabel}
      download
      external
      {...shared}
    />
  );
}