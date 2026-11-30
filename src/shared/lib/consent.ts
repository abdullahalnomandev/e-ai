import { captureAttribution, track } from "@/shared/lib/tracking";

const SIX_MONTHS_MS = 183 * 24 * 60 * 60 * 1000;

export function saveConsent(analytics: boolean, ads: boolean) {
  const choice = { v: 1 as const, analytics, ads, ts: Date.now() };
  localStorage.setItem("eury_consent", JSON.stringify(choice));
  window.gtag?.("consent", "update", {
    analytics_storage: analytics ? "granted" : "denied",
    ad_storage: ads ? "granted" : "denied",
    ad_user_data: ads ? "granted" : "denied",
    ad_personalization: ads ? "granted" : "denied",
  });
  if (analytics || ads) captureAttribution();
  track("consent_update", {
    consent_analytics: analytics ? "granted" : "denied",
    consent_ads: ads ? "granted" : "denied",
  });
}

export function consentIsCurrent(): boolean {
  try {
    const parsed = JSON.parse(localStorage.getItem("eury_consent") || "null") as {
      v?: number;
      ts?: number;
    } | null;
    if (!parsed || parsed.v !== 1 || typeof parsed.ts !== "number") return false;
    return Date.now() - parsed.ts < SIX_MONTHS_MS;
  } catch {
    return false;
  }
}
