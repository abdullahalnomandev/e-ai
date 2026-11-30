import { SERVER_DICTIONARIES } from "@/locales/_generated/messages.server";
import type { Messages } from "@/locales/types";
import { applyDefineCountryToMessages } from "./define-country";
import { defaultLocale, isLocale, type Locale } from "./i18n/config";
import { withEnglishFallback } from "./i18n/merge";

export type { Locale, Messages };
export {
  defaultLocale,
  getLocaleMeta,
  isLocale,
  localeCookie,
  locales,
  stripLocalePrefix,
  withLocalePath,
} from "./i18n/config";

const cache = new Map<Locale, Messages>();

/** Server-side dictionary for a locale, with English filling any keys the language has not translated. */
export function getMessages(locale: string): Messages {
  const loc: Locale = isLocale(locale) ? locale : defaultLocale;
  const cached = cache.get(loc);
  if (cached) return cached;
  const english = SERVER_DICTIONARIES[defaultLocale] as Messages;
  const base = loc === defaultLocale ? english : withEnglishFallback(english, SERVER_DICTIONARIES[loc]);
  const result = applyDefineCountryToMessages(base, loc);
  cache.set(loc, result);
  return result;
}
