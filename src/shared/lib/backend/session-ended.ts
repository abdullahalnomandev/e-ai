import { defaultLocale, isLocale } from "@/shared/lib/i18n/config";

/** Query value the login page reads to show the "your session ended" notice. */
export const SESSION_EXPIRED_REASON = "session_expired";

/** Auth endpoints whose 401 means "bad credentials/token", not "your session ended". */
const AUTH_ENDPOINT_PREFIXES = [
  "/auth/login",
  "/auth/register",
  "/auth/refresh",
  "/auth/logout",
  "/auth/forgot-password",
  "/auth/reset-password",
  "/auth/verify-email",
  "/auth/resend-verification",
];

/** First path segment (after the locale) of pages that never need a session. */
const PUBLIC_SEGMENTS = new Set([
  "",
  "docs",
  "share",
  "login",
  "register",
  "forgot-password",
  "reset-password",
  "check-email",
  "verify-email",
  "join-collab-project",
  "join-organization",
  "join-project-share",
]);

let sessionActive = false;
let handling = false;
const listeners = new Set<() => void>();
let navigate: (url: string) => void = (url) => {
  if (typeof window !== "undefined") window.location.replace(url);
};

/** AuthProvider tells us whether a signed-in user exists, so guests never get the notice. */
export function setSessionActive(active: boolean): void {
  sessionActive = active;
  if (active) handling = false;
}

/** Lets AuthProvider/React Query drop in-memory user data before the redirect. */
export function onSessionEnded(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Test seam. */
export function __setNavigateForTests(fn: ((url: string) => void) | null): void {
  navigate =
    fn ??
    ((url) => {
      if (typeof window !== "undefined") window.location.replace(url);
    });
  handling = false;
  sessionActive = false;
  listeners.clear();
}

export function isAuthEndpoint(path: string): boolean {
  const clean = path.split("?")[0];
  return AUTH_ENDPOINT_PREFIXES.some((p) => clean === p || clean.startsWith(`${p}/`));
}

export function isPublicPagePath(pathname: string): boolean {
  if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) return true;
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return true;
  if (!isLocale(parts[0])) return false; // /admin/*, other locale-less app routes
  return PUBLIC_SEGMENTS.has(parts[1] ?? "");
}

export function buildSessionEndedLoginUrl(pathname: string, search = ""): string {
  const first = pathname.split("/")[1];
  const locale = isLocale(first) ? first : defaultLocale;
  const params = new URLSearchParams();
  params.set("redirect", `${pathname}${search}`);
  params.set("reason", SESSION_EXPIRED_REASON);
  return `/${locale}/login?${params.toString()}`;
}

/**
 * Single entry point for "the server says this session is gone". Idempotent:
 * concurrent 401s from queries, streams and sockets produce exactly one redirect.
 */
export function handleSessionEnded(): boolean {
  if (typeof window === "undefined") return false;
  if (handling || !sessionActive) return false;
  const { pathname, search } = window.location;
  if (isPublicPagePath(pathname)) return false;

  handling = true;
  sessionActive = false;
  for (const listener of listeners) {
    try {
      listener();
    } catch {
      /* ignore */
    }
  }
  navigate(buildSessionEndedLoginUrl(pathname, search));
  return true;
}

/** Call with any backend response/status; routes a 401 into the central handler. */
export function handleUnauthorizedResponse(status: number, path: string): void {
  if (status !== 401 || isAuthEndpoint(path)) return;
  handleSessionEnded();
}

/**
 * Realtime handshakes can't surface an HTTP status. On a connect failure, ask
 * /auth/me: a 401 there goes through backendFetch into `handleSessionEnded`.
 */
export async function probeSession(): Promise<void> {
  const { backendFetch } = await import("./client");
  try {
    await backendFetch("/auth/me", { method: "GET" });
  } catch {
    /* offline etc. — nothing to conclude */
  }
}
