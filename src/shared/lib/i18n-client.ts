import { CLIENT_LOADERS } from "@/locales/_generated/messages.client";
import type { Messages } from "@/locales/types";
import { applyDefineCountryToMessages } from "./define-country";
import { defaultLocale, type Locale } from "./i18n/config";
import { withEnglishFallback } from "./i18n/merge";

/** Loads one language's dictionary in the browser (one lazy chunk per language). */
export async function loadClientMessages(locale: Locale): Promise<Messages> {
  const english = (await CLIENT_LOADERS[defaultLocale]()).default as Messages;
  const base =
    locale === defaultLocale
      ? english
      : withEnglishFallback(english, (await CLIENT_LOADERS[locale]()).default);
  return applyDefineCountryToMessages(base, locale);
}
