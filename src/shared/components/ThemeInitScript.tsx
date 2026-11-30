"use client";

import { themeScript } from "@/shared/lib/theme-script";

export function ThemeInitScript() {
  // React 19 warns when <script> is rendered during client hydration.
  // SSR still injects the tag so theme is set before paint; skip on client.
  if (typeof window !== "undefined") {
    return null;
  }

  return (
    <script
      id="theme-init"
      dangerouslySetInnerHTML={{ __html: themeScript }}
      suppressHydrationWarning
    />
  );
}
