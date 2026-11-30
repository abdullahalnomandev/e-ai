"use client";

import { ArrowRight, Download } from "lucide-react";
import { useContent, useLocalizedPath } from "@/shared/components/LocaleProvider";
import Button, { buttonClassName } from "@/components/button";
import { useEuryCodeRelease } from "../context/EuryCodeReleaseProvider";
import { getPrimaryDownload } from "../lib/release";
import type { DesktopPlatform } from "../types";

type Props = {
  className?: string;
  showArrow?: boolean;
  variant?: "primary" | "compact";
  /** When release files are not ready, scroll to #download instead of register/waitlist. */
  whenUnavailable?: "register" | "download";
};

export function EuryCodeDownloadButton({
  className = "py-2 px-8",
  showArrow = true,
  variant = "primary",
  whenUnavailable = "register",
}: Props) {
  const { euryCode } = useContent();
  const localizedPath = useLocalizedPath();
  const { release, detectedPlatform, downloadsReady } = useEuryCodeRelease();
  const { download, nav } = euryCode;

  if (!downloadsReady) {
    if (whenUnavailable === "download") {
      return (
        <Button href="#download" variant="primary" className={className}>
          {download.navCta}
          {showArrow ? <ArrowRight size={16} /> : null}
        </Button>
      );
    }
    return (
      <Button href={localizedPath("/register")} variant="primary" className={className}>
        {nav.joinWaitlist}
        {showArrow ? <ArrowRight size={16} /> : null}
      </Button>
    );
  }

  const primary = getPrimaryDownload(release, detectedPlatform);
  if (!primary) {
    return (
      <Button href="#download" variant="primary" className={className}>
        {download.viewAll}
        {showArrow ? <ArrowRight size={16} /> : null}
      </Button>
    );
  }

  const label =
    variant === "compact"
      ? download.downloadShort
      : download.downloadFor.replace("{platform}", download.platforms[primary.platform]);

  return (
    <a
      href={primary.url}
      download
      className={buttonClassName({ variant: "primary", className })}
    >
      <Download size={16} />
      {label}
      {showArrow ? <ArrowRight size={16} /> : null}
    </a>
  );
}

export function EuryCodeDownloadNavButton({
  className = "py-2 px-5",
  onClick,
  whenUnavailable = "register",
}: {
  className?: string;
  onClick?: () => void;
  whenUnavailable?: "register" | "download";
}) {
  const { euryCode } = useContent();
  const localizedPath = useLocalizedPath();
  const { downloadsReady } = useEuryCodeRelease();
  const { download, nav } = euryCode;

  if (!downloadsReady) {
    if (whenUnavailable === "download") {
      return (
        <Button href="#download" variant="primary" className={className} onClick={onClick}>
          {download.navCta}
        </Button>
      );
    }
    return (
      <Button
        href={localizedPath("/register")}
        variant="primary"
        className={className}
        onClick={onClick}
      >
        {nav.joinWaitlist}
      </Button>
    );
  }

  return (
    <Button href="#download" variant="primary" className={className} onClick={onClick}>
      {download.navCta}
    </Button>
  );
}

const DEFAULT_PLATFORM_EXT: Record<DesktopPlatform, string> = {
  darwin: "dmg",
  win32: "msi",
  linux: "deb",
};

/**
 * Windows releases ship as either .msi or .exe, so the extension is read off
 * the download URL rather than assumed from the platform.
 */
export function platformFileLabel(
  platform: DesktopPlatform,
  version: string,
  url?: string | null,
): string {
  const fromUrl = url?.split(/[?#]/)[0].match(/\.([0-9A-Za-z]+)$/)?.[1];
  const ext = fromUrl?.toLowerCase() ?? DEFAULT_PLATFORM_EXT[platform];
  return `Eury-Code-${version}.${ext}`;
}
