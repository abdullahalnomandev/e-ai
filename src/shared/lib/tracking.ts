import { defaultLocale, isLocale } from "@/shared/lib/i18n/config";

/** The only writer of analytics events. GTM reads `window.dataLayer`. */

export type TrackEvent =
  | "page_view"
  | "view_pricing"
  | "page_not_found"
  | "cta_click"
  | "select_plan"
  | "language_switch"
  | "chat_widget_open"
  | "video_start"
  | "video_progress"
  | "video_complete"
  | "sign_up_start"
  | "form_error"
  | "generate_lead"
  | "sign_up"
  | "email_verified"
  | "resend_verification"
  | "login"
  | "logout"
  | "password_reset_request"
  | "password_reset_complete"
  | "eury_code_signin"
  | "begin_checkout"
  | "add_payment_info"
  | "coupon_applied"
  | "purchase"
  | "free_plan_activated"
  | "checkout_cancelled"
  | "payment_failed"
  | "plan_change"
  | "subscription_cancel"
  | "subscription_resume"
  | "billing_portal_open"
  | "first_message_sent"
  | "model_selected"
  | "file_upload"
  | "project_created"
  | "paywall_view"
  | "invite_teammate"
  | "consent_update";

export type PlanId = "free" | "pro" | "pro-plus" | "ultra" | "teams";
export type BillingCycle = "monthly" | "yearly";
export type LeadType = "free" | "pro" | "business" | "support";

export interface EcommerceItem {
  item_id: string;
  item_name: string;
  item_variant?: string;
  price: number;
  quantity: number;
}

export interface Ecommerce {
  currency: string;
  value: number;
  transaction_id?: string;
  coupon?: string;
  items: EcommerceItem[];
}

export interface UserData {
  sha256_email_address?: string;
  sha256_phone_number?: string;
  sha256_phone_digits?: string;
  external_id?: string;
}

export interface TrackParams {
  event_id?: string;
  ecommerce?: Ecommerce;
  user_data?: UserData;
  [key: string]: unknown;
}

export type StoredConsent = {
  v: 1;
  analytics: boolean;
  ads: boolean;
  ts: number;
};

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

const ATTR_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "ref",
  "fbclid",
  "gclid",
  "gbraid",
  "wbraid",
  "ttclid",
  "li_fat_id",
  "msclkid",
] as const;

const DAYS_90 = 90 * 24 * 60 * 60;
const CONSENT_MAX_AGE_MS = 183 * 24 * 60 * 60 * 1000;

const EEA_TIMEZONES = new Set([
  "Europe/Vienna",
  "Europe/Brussels",
  "Europe/Sofia",
  "Europe/Zagreb",
  "Asia/Nicosia",
  "Europe/Prague",
  "Europe/Copenhagen",
  "Europe/Tallinn",
  "Europe/Helsinki",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Athens",
  "Europe/Budapest",
  "Atlantic/Reykjavik",
  "Europe/Dublin",
  "Europe/Rome",
  "Europe/Riga",
  "Europe/Vaduz",
  "Europe/Vilnius",
  "Europe/Luxembourg",
  "Europe/Malta",
  "Europe/Amsterdam",
  "Europe/Oslo",
  "Europe/Warsaw",
  "Europe/Lisbon",
  "Atlantic/Madeira",
  "Europe/Bucharest",
  "Europe/Bratislava",
  "Europe/Ljubljana",
  "Europe/Madrid",
  "Atlantic/Canary",
  "Europe/Stockholm",
  "Europe/London",
  "Europe/Zurich",
  "Europe/Belfast",
  "Europe/Guernsey",
  "Europe/Isle_of_Man",
  "Europe/Jersey",
  "Europe/Andorra",
  "Europe/Monaco",
  "Europe/San_Marino",
  "Europe/Vatican",
  "Europe/Gibraltar",
]);

export function newEventId(prefix: string): string {
  const random =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : Math.random().toString(36).slice(2) + Date.now().toString(36);
  return `${prefix}_${random}`;
}

export function currentLanguage(): string {
  if (typeof window === "undefined") return defaultLocale;
  const segment = window.location.pathname.split("/").filter(Boolean)[0] ?? "";
  return isLocale(segment) ? segment : defaultLocale;
}

/** The only function that writes events. Returns the event_id it used. */
export function track(event: TrackEvent, params: TrackParams = {}): string {
  if (typeof window === "undefined") return "";
  const { event_id: givenId, ecommerce, user_data, ...rest } = params;
  const event_id = givenId || newEventId(event.slice(0, 3));
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ ecommerce: null, user_data: null });
  window.dataLayer.push({
    event,
    ...rest,
    ...(ecommerce ? { ecommerce } : {}),
    ...(user_data && Object.keys(user_data).length ? { user_data } : {}),
    event_id,
    language: currentLanguage(),
  });
  return event_id;
}

/** Logged-in user id (never the email). Pass null on logout. */
export function setUser(userId: string | number | null) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ user_id: userId == null ? undefined : String(userId) });
}

/** Run once per key in this browser, even after a refresh. */
export function once(key: string, fn: () => void | Promise<void>) {
  try {
    const storageKey = `eury_tracked_${key}`;
    if (localStorage.getItem(storageKey)) return;
    localStorage.setItem(storageKey, "1");
  } catch {
    /* private mode */
  }
  void fn();
}

export function pageType(path: string): string {
  const stripped = path.replace(/^\/(en|bn)/, "") || "/";
  if (stripped === "/") return "home";
  if (stripped.startsWith("/eury-code")) return "eury_code";
  if (stripped.startsWith("/docs")) return "docs";
  if (/^\/(login|register|forgot-password|reset-password|check-email|verify-email)/.test(stripped)) {
    return "auth";
  }
  if (stripped.startsWith("/dashboard/checkout")) return "checkout";
  if (stripped.startsWith("/dashboard")) return "app";
  return "other";
}

let lastPath = "";

export function trackPageView(path: string) {
  if (path === lastPath) return;
  lastPath = path;
  requestAnimationFrame(() =>
    track("page_view", {
      event_id: newEventId("pv"),
      page_path: path,
      page_title: document.title,
      page_type: pageType(path),
    }),
  );
}

export async function sha256(value: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(buf))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function normalizePhoneE164(raw: string, defaultCountry = "880"): string | null {
  let digits = (raw || "").replace(/[^\d+]/g, "");
  if (!digits) return null;
  if (digits.startsWith("+")) digits = digits.slice(1);
  else if (digits.startsWith("00")) digits = digits.slice(2);
  else if (digits.startsWith("0")) digits = defaultCountry + digits.slice(1);
  else if (defaultCountry === "880" && digits.length === 10 && digits.startsWith("1")) {
    digits = "880" + digits;
  }
  digits = digits.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
}

export async function buildUserData(
  email?: string | null,
  phone?: string | null,
  userId?: string | number | null,
  phoneCountry?: string | null,
): Promise<UserData> {
  const userData: UserData = {};
  if (email) userData.sha256_email_address = await sha256(normalizeEmail(email));
  const e164 = phone ? normalizePhoneE164(phone, phoneCountry || "880") : null;
  if (e164) {
    userData.sha256_phone_number = await sha256(e164);
    userData.sha256_phone_digits = await sha256(e164.slice(1));
  }
  if (userId != null && userId !== "") userData.external_id = await sha256(String(userId));
  return userData;
}

function cookieDomain(): string {
  return window.location.hostname.endsWith("eury.ai") ? ";domain=.eury.ai" : "";
}

function setCookie(name: string, value: string, maxAge = DAYS_90) {
  document.cookie = `${name}=${encodeURIComponent(value)};path=/;max-age=${maxAge};SameSite=Lax;Secure${cookieDomain()}`;
}

function getCookie(name: string): string {
  const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : "";
}

export function isConsentRegion(): boolean {
  try {
    return EEA_TIMEZONES.has(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
  }
}

export function readConsent(): StoredConsent | null {
  try {
    const parsed = JSON.parse(localStorage.getItem("eury_consent") || "null") as StoredConsent | null;
    if (!parsed || parsed.v !== 1 || typeof parsed.ts !== "number") return null;
    if (Date.now() - parsed.ts > CONSENT_MAX_AGE_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function shouldCaptureAttributionNow(): boolean {
  if (!isConsentRegion()) return true;
  const consent = readConsent();
  return Boolean(consent && (consent.analytics || consent.ads));
}

/** Reads UTMs and click ids from the landing URL and keeps them for 90 days. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  if (!shouldCaptureAttributionNow()) return;
  const query = new URLSearchParams(window.location.search);
  const found: Record<string, string> = {};
  ATTR_KEYS.forEach((key) => {
    const value = query.get(key);
    if (value) found[key] = value.slice(0, 300);
  });
  if (Object.keys(found).length === 0) return;
  found.landing_page = window.location.pathname;
  found.landing_time = new Date().toISOString();
  const json = JSON.stringify(found);
  if (!getCookie("eury_attr_first")) setCookie("eury_attr_first", json);
  setCookie("eury_attr_last", json);
  const fbc = getCookie("_fbc");
  if (found.fbclid && !fbc.endsWith(`.${found.fbclid}`)) {
    setCookie("_fbc", `fb.1.${Date.now()}.${found.fbclid}`);
  }
}

export type ServerAttribution = {
  first_touch: Record<string, string> | null;
  last_touch: Record<string, string> | null;
  fbp: string | null;
  fbc: string | null;
  gcl_aw: string | null;
  ttp: string | null;
  li_fat_id_cookie: string | null;
  msclkid_cookie: string | null;
  ga_client: string | null;
  consent: StoredConsent | null;
  language: string;
  page_location: string;
};

/** Sent with register, the contact form, and checkout start. */
export function attributionForServer(): ServerAttribution {
  const read = (key: string) => {
    try {
      return JSON.parse(getCookie(key) || "null") as Record<string, string> | null;
    } catch {
      return null;
    }
  };
  return {
    first_touch: read("eury_attr_first"),
    last_touch: read("eury_attr_last"),
    fbp: getCookie("_fbp") || null,
    fbc: getCookie("_fbc") || null,
    gcl_aw: getCookie("_gcl_aw") || null,
    ttp: getCookie("_ttp") || null,
    li_fat_id_cookie: getCookie("li_fat_id") || null,
    msclkid_cookie: getCookie("_uetmsclkid") || null,
    ga_client: getCookie("_ga") || null,
    consent: readConsent(),
    language: currentLanguage(),
    page_location: typeof window === "undefined" ? "" : window.location.href,
  };
}

export const PENDING_EMAIL_KEY = "eury_pending_email";
export const PREFILL_EMAIL_KEY = "eury_prefill_email";

export function stashPendingEmail(email: string) {
  try {
    sessionStorage.setItem(PENDING_EMAIL_KEY, email);
  } catch {
    /* ignore */
  }
}

export function readPendingEmail(): string {
  try {
    return sessionStorage.getItem(PENDING_EMAIL_KEY) ?? "";
  } catch {
    return "";
  }
}

export function stashPrefillEmail(email: string) {
  try {
    sessionStorage.setItem(PREFILL_EMAIL_KEY, email);
  } catch {
    /* ignore */
  }
}

export function consumePrefillEmail(): string {
  try {
    const value = sessionStorage.getItem(PREFILL_EMAIL_KEY) ?? "";
    if (value) sessionStorage.removeItem(PREFILL_EMAIL_KEY);
    return value;
  } catch {
    return "";
  }
}

export function paymentTypeFromGateway(gateway: string | null | undefined): string {
  if (gateway === "stripe") return "card_stripe";
  if (
    gateway === "paypal" ||
    gateway === "helcim" ||
    gateway === "bkash" ||
    gateway === "nagad" ||
    gateway === "rocket"
  ) {
    return gateway;
  }
  return "card_stripe";
}

export function majorUnits(cents: number): number {
  return Number((cents / 100).toFixed(2));
}
