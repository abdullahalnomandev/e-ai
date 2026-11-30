"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchDesktopVersion } from "../api/desktop-version";
import { detectDesktopPlatform } from "../lib/platform";
import { hasDownloads } from "../lib/release";
import type { DesktopPlatform, DesktopRelease } from "../types";

type EuryCodeReleaseContextValue = {
  release: DesktopRelease | null;
  detectedPlatform: DesktopPlatform;
  downloadsReady: boolean;
  loading: boolean;
};

const EuryCodeReleaseContext = createContext<EuryCodeReleaseContextValue | null>(null);

export function EuryCodeReleaseProvider({
  initialRelease,
  children,
}: {
  initialRelease: DesktopRelease | null;
  children: React.ReactNode;
}) {
  const [release, setRelease] = useState(initialRelease);
  const [detectedPlatform, setDetectedPlatform] = useState<DesktopPlatform>("linux");
  const [loading, setLoading] = useState(!initialRelease);

  useEffect(() => {
    setDetectedPlatform(detectDesktopPlatform());
  }, []);

  useEffect(() => {
    if (initialRelease) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    void fetchDesktopVersion().then((data) => {
      if (cancelled) return;
      setRelease(data);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [initialRelease]);

  const value = useMemo(
    () => ({
      release,
      detectedPlatform,
      downloadsReady: hasDownloads(release),
      loading,
    }),
    [release, detectedPlatform, loading],
  );

  return (
    <EuryCodeReleaseContext.Provider value={value}>{children}</EuryCodeReleaseContext.Provider>
  );
}

export function useEuryCodeRelease() {
  const context = useContext(EuryCodeReleaseContext);
  if (!context) {
    throw new Error("useEuryCodeRelease must be used within EuryCodeReleaseProvider");
  }
  return context;
}
