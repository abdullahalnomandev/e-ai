export const FONT_COOKIE = "font";

export type FontId =
  | "instrumentSans"
  | "jakarta"
  | "inter"
  | "dmSans"
  | "outfit"
  | "sora"
  | "manrope"
  | "spaceGrotesk"
  | "anthropicSans"
  | "plexSans"
  | "rubik"
  | "publicSans";

export const DEFAULT_FONT: FontId = "instrumentSans";

export const FONT_OPTIONS: {
  id: FontId;
  labelKey: FontId;
  cssVar: string;
  preview: string;
}[] = [
  {
    id: "instrumentSans",
    labelKey: "instrumentSans",
    cssVar: "--font-instrument-sans",
    preview: "Ag",
  },
  { id: "jakarta", labelKey: "jakarta", cssVar: "--font-jakarta", preview: "Ag" },
  { id: "inter", labelKey: "inter", cssVar: "--font-inter", preview: "Ag" },
  { id: "dmSans", labelKey: "dmSans", cssVar: "--font-dm-sans", preview: "Ag" },
  { id: "outfit", labelKey: "outfit", cssVar: "--font-outfit", preview: "Ag" },
  { id: "sora", labelKey: "sora", cssVar: "--font-sora", preview: "Ag" },
  { id: "manrope", labelKey: "manrope", cssVar: "--font-manrope", preview: "Ag" },
  { id: "spaceGrotesk", labelKey: "spaceGrotesk", cssVar: "--font-space-grotesk", preview: "Ag" },
  { id: "anthropicSans", labelKey: "anthropicSans", cssVar: "--font-anthropic-sans", preview: "Ag" },
  { id: "plexSans", labelKey: "plexSans", cssVar: "--font-plex-sans", preview: "Ag" },
  { id: "rubik", labelKey: "rubik", cssVar: "--font-rubik", preview: "Ag" },
  { id: "publicSans", labelKey: "publicSans", cssVar: "--font-public-sans", preview: "Ag" },
];

export const FONT_CSS_VARS: Record<FontId, string> = FONT_OPTIONS.reduce(
  (acc, font) => {
    acc[font.id] = font.cssVar;
    return acc;
  },
  {} as Record<FontId, string>,
);

const FONT_IDS = new Set<FontId>(FONT_OPTIONS.map((font) => font.id));

export function parseFont(value: string | undefined | null): FontId | null {
  if (value && FONT_IDS.has(value as FontId)) {
    return value as FontId;
  }
  return null;
}

export function applyFontCssVars(font: FontId, root: HTMLElement = document.documentElement) {
  const cssVar = FONT_CSS_VARS[font];
  root.setAttribute("data-font", font);
  root.style.setProperty("--font-active", `var(${cssVar})`);
}
