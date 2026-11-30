import { getApiUrl } from "@/shared/lib/endpoints";

/** Browser requests use this path; Next rewrites it to the real API (see `next.config.ts`). */
export const SAAS_API_PROXY_PATH = "/api/saas";

/** Public API origin (`NEXT_PUBLIC_API_URL`). */
export function getBackendUrl(): string {
  return getApiUrl();
}

/**
 * Base URL for `fetch` from the browser. When the configured API is on another
 * origin (e.g. app :4000, API :3001), route through the Next proxy to avoid CORS.
 * Server-side calls use the API URL directly.
 */
export function getBackendFetchBase(): string {
  const publicUrl = getBackendUrl();

  if (typeof window === "undefined") {
    return publicUrl;
  }

  try {
    const apiOrigin = new URL(publicUrl).origin;
    if (apiOrigin !== window.location.origin) {
      return `${window.location.origin}${SAAS_API_PROXY_PATH}`;
    }
  } catch {
    if (publicUrl.startsWith("/")) {
      return `${window.location.origin}${publicUrl}`;
    }
  }

  return publicUrl;
}
