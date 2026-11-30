export type DesktopPlatform = "darwin" | "win32" | "linux";

export type DesktopRelease = {
  version: string;
  minSupported: string;
  releaseNotes: string;
  downloads: Partial<Record<DesktopPlatform, string>>;
};

export const DESKTOP_PLATFORMS: DesktopPlatform[] = ["darwin", "win32", "linux"];
