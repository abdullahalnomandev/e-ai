import type { MarketingPricingPlan } from "@/features/pricing/lib/plans";
import type { Messages as EnglishMessagesBase } from "./en/messages";

/** Shape of a complete dictionary. English (`en`) is the source of truth for the shape. */
export type Messages = Omit<EnglishMessagesBase, "pricingPlans"> & {
  pricingPlans: MarketingPricingPlan[];
};

export type DeepPartial<T> = T extends readonly (infer U)[]
  ? readonly DeepPartial<U>[] | T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

/** What a language folder (`src/locales/<code>/meta.ts`) must declare. */
export type LocaleMeta = {
  /** Folder name and URL segment, e.g. `en`, `bn`, `hi`. */
  code: string;
  /** Short label for the language switcher, e.g. `EN`. */
  label: string;
  /** The language's own name, e.g. `বাংলা`. Used as the tooltip / accessible name. */
  nativeName: string;
  /** BCP 47 tag for `<html lang>` and JSON-LD `inLanguage`, e.g. `bn-BD`. */
  htmlLang: string;
  /** Open Graph locale, e.g. `bn_BD`. */
  ogLocale: string;
  /** Tag for `Intl.NumberFormat`, e.g. `bn-BD`. */
  numberLocale: string;
  /** Text direction. */
  dir: "ltr" | "rtl";
  /** Extra class on `<html>` for this script (e.g. `font-bengali`), if it needs its own font stack. */
  fontClass?: string;
};

export type LocaleModule = { default: DeepPartial<Messages> };
