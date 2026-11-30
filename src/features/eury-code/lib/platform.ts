import type { DesktopPlatform } from "../types";

export function detectDesktopPlatform(): DesktopPlatform {
  if (typeof navigator === "undefined") {
    return "linux";
  }

  const ua = navigator.userAgent;
  const platform = navigator.platform ?? "";

  if (/Mac|iPhone|iPad|iPod/i.test(platform) || /Mac OS X/i.test(ua)) {
    return "darwin";
  }
  if (/Win/i.test(platform) || /Windows/i.test(ua)) {
    return "win32";
  }
  return "linux";
}
