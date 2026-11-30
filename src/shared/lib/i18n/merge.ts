import type { DeepPartial, Messages } from "@/locales/types";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Overlays `patch` on `base`. Objects merge key by key; arrays and primitives are replaced.
 * A language that only translates part of the site therefore falls back to English for the rest.
 */
export function mergeMessages<T>(base: T, patch: unknown): T {
  if (patch === undefined) return base;
  if (!isPlainObject(base) || !isPlainObject(patch)) return patch as T;
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(patch)) {
    const value = (patch as Record<string, unknown>)[key];
    if (value === undefined) continue;
    out[key] = key in base ? mergeMessages((base as Record<string, unknown>)[key], value) : value;
  }
  return out as T;
}

export function withEnglishFallback(english: Messages, patch: DeepPartial<Messages>): Messages {
  return mergeMessages<Messages>(english, patch);
}
