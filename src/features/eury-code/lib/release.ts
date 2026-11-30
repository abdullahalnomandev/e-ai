import type { DesktopPlatform, DesktopRelease } from "../types";
import { DESKTOP_PLATFORMS } from "../types";

export function getDownloadUrl(
  release: DesktopRelease | null,
  platform: DesktopPlatform,
): string | null {
  const url = release?.downloads?.[platform]?.trim();
  return url || null;
}

export function getAvailablePlatforms(release: DesktopRelease | null): DesktopPlatform[] {
  if (!release) return [];
  return DESKTOP_PLATFORMS.filter((platform) => Boolean(getDownloadUrl(release, platform)));
}

export function hasDownloads(release: DesktopRelease | null): boolean {
  return getAvailablePlatforms(release).length > 0;
}

export function getPrimaryDownload(
  release: DesktopRelease | null,
  preferred: DesktopPlatform,
): { platform: DesktopPlatform; url: string } | null {
  const preferredUrl = getDownloadUrl(release, preferred);
  if (preferredUrl) {
    return { platform: preferred, url: preferredUrl };
  }

  for (const platform of DESKTOP_PLATFORMS) {
    const url = getDownloadUrl(release, platform);
    if (url) {
      return { platform, url };
    }
  }

  return null;
}
