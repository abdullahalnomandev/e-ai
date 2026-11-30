import { DEFAULT_LOCALE_CODE, LOCALE_COOKIE } from "@/locales/config";
import { LOCALE_CODES, LOCALE_META, type Locale } from "@/locales/_generated/locales";
import type { LocaleMeta } from "@/locales/types";

export type { Locale };

/** Every language folder under `src/locales/`, discovered at build time. */
export const locales: readonly Locale[] = LOCALE_CODES;
export const defaultLocale = DEFAULT_LOCALE_CODE as Locale;
export const localeCookie = LOCALE_COOKIE;

export function isLocale(value: string): value is Locale {
  return (LOCALE_CODES as readonly string[]).includes(value);
}

export function getLocaleMeta(locale: string): LocaleMeta {
  return LOCALE_META[isLocale(locale) ? locale : defaultLocale];
}

export function stripLocalePrefix(pathname: string): string {
  for (const locale of locales) {
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) {
      return pathname.slice(locale.length + 1) || "/";
    }
  }
  return pathname;
}

export function withLocalePath(locale: Locale, pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const stripped = stripLocalePrefix(normalized);
  if (stripped === "/") return `/${locale}`;
  return `/${locale}${stripped}`;
}
