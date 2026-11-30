export const THEME_COOKIE = "theme";

export type Theme = "light" | "dark";

export function parseTheme(value: string | undefined | null): Theme | null {
  if (value === "light" || value === "dark") return value;
  return null;
}

export { ACCENT_COOKIE, DEFAULT_ACCENT, parseAccent, type AccentId } from "./accent-palettes";
