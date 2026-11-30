import type { Theme } from "@/shared/lib/theme";
import { applyFontCssVars, DEFAULT_FONT, type FontId } from "@/shared/lib/font-options";

export const ACCENT_COOKIE = "accent";

export const ACCENT_IDS = ["ember", "teal", "blue", "violet", "rose"] as const;

export type AccentId = (typeof ACCENT_IDS)[number];

export const DEFAULT_ACCENT: AccentId = "ember";

export const ACCENT_PALETTES: {
  id: AccentId;
  labelKey: AccentId;
  swatch: string;
}[] = [
  { id: "ember", labelKey: "ember", swatch: "#e08a4c" },
  { id: "teal", labelKey: "teal", swatch: "#3fb3a2" },
  { id: "blue", labelKey: "blue", swatch: "#5f9de8" },
  { id: "violet", labelKey: "violet", swatch: "#a78bda" },
  { id: "rose", labelKey: "rose", swatch: "#dd7a92" },
];

export const ACCENT_CSS_VARS: Record<
  AccentId,
  Record<Theme, Record<"--accent" | "--accent-light" | "--accent-glow" | "--accent-muted", string>>
> = {
  ember: {
    dark: {
      "--accent": "#e08a4c",
      "--accent-light": "#e89a60",
      "--accent-glow": "rgba(224, 138, 76, 0.4)",
      "--accent-muted": "#edb68a",
    },
    light: {
      "--accent": "#c06a26",
      "--accent-light": "#a95a1c",
      "--accent-glow": "rgba(224, 138, 76, 0.2)",
      "--accent-muted": "#a95a1c",
    },
  },
  teal: {
    dark: {
      "--accent": "#3fb3a2",
      "--accent-light": "#54c4b3",
      "--accent-glow": "rgba(63, 179, 162, 0.4)",
      "--accent-muted": "#7dcec2",
    },
    light: {
      "--accent": "#198c7b",
      "--accent-light": "#136a5c",
      "--accent-glow": "rgba(63, 179, 162, 0.2)",
      "--accent-muted": "#136a5c",
    },
  },
  blue: {
    dark: {
      "--accent": "#5f9de8",
      "--accent-light": "#7bb0ef",
      "--accent-glow": "rgba(95, 157, 232, 0.4)",
      "--accent-muted": "#9dc2f3",
    },
    light: {
      "--accent": "#2e6db5",
      "--accent-light": "#225187",
      "--accent-glow": "rgba(95, 157, 232, 0.2)",
      "--accent-muted": "#225187",
    },
  },
  violet: {
    dark: {
      "--accent": "#a78bda",
      "--accent-light": "#b9a1e6",
      "--accent-glow": "rgba(167, 139, 218, 0.4)",
      "--accent-muted": "#cbb9ee",
    },
    light: {
      "--accent": "#7852ba",
      "--accent-light": "#5a3c8e",
      "--accent-glow": "rgba(167, 139, 218, 0.2)",
      "--accent-muted": "#5a3c8e",
    },
  },
  rose: {
    dark: {
      "--accent": "#dd7a92",
      "--accent-light": "#e793a6",
      "--accent-glow": "rgba(221, 122, 146, 0.4)",
      "--accent-muted": "#edb0bf",
    },
    light: {
      "--accent": "#ba4762",
      "--accent-light": "#8e3549",
      "--accent-glow": "rgba(221, 122, 146, 0.2)",
      "--accent-muted": "#8e3549",
    },
  },
};

export function parseAccent(value: string | undefined | null): AccentId | null {
  if (value === "purple") return "violet";
  if (
    value === "ember" ||
    value === "teal" ||
    value === "blue" ||
    value === "violet" ||
    value === "rose"
  ) {
    return value;
  }
  return null;
}

export function applyAccentCssVars(
  accent: AccentId,
  theme: Theme,
  root: HTMLElement = document.documentElement,
) {
  root.setAttribute("data-accent", accent);
  const vars = ACCENT_CSS_VARS[accent][theme];
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value);
  }
}

export function applyAppearance(theme: Theme, accent: AccentId, font: FontId = DEFAULT_FONT) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  applyAccentCssVars(accent, theme, root);
  applyFontCssVars(font, root);
  localStorage.setItem("theme", theme);
  localStorage.setItem("accent", accent);
  localStorage.setItem("font", font);
}
