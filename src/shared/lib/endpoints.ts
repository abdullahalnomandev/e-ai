/**
 * The two external origins this landing site talks to. Both come from the environment:
 *
 * - `NEXT_PUBLIC_APP_URL` — the product app. "Get started", pricing / checkout buttons and
 *   docs links go here.
 * - `NEXT_PUBLIC_API_URL` — the backend API. Eury Code release info / downloads and the
 *   contact form use it.
 */
function trimTrailingSlash(url: string): string {
  return url.trim().replace(/\/$/, "");
}

export function getAppUrl(): string {
  return trimTrailingSlash(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:8010");
}

export function getApiUrl(): string {
  return trimTrailingSlash(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001");
}

/** Absolute URL of a path in the product app, e.g. `appHref("/en/login")`. */
export function appHref(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${getAppUrl()}${path.startsWith("/") ? path : `/${path}`}`;
}
