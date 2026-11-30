"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  applyAppearance,
  DEFAULT_ACCENT,
  parseAccent,
  type AccentId,
} from "@/shared/lib/accent-palettes";
import { DEFAULT_FONT, parseFont, type FontId } from "@/shared/lib/font-options";
import { parseTheme, type Theme } from "@/shared/lib/theme";

type ThemeContextValue = {
  theme: Theme;
  accent: AccentId;
  font: FontId;
  setTheme: (theme: Theme) => void;
  setAccent: (accent: AccentId) => void;
  setFont: (font: FontId) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  accent: DEFAULT_ACCENT,
  font: DEFAULT_FONT,
  setTheme: () => {},
  setAccent: () => {},
  setFont: () => {},
  toggleTheme: () => {},
});

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = parseTheme(localStorage.getItem("theme"));
  if (stored) return stored;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function getInitialAccent(): AccentId {
  if (typeof window === "undefined") return DEFAULT_ACCENT;
  return parseAccent(localStorage.getItem("accent")) ?? DEFAULT_ACCENT;
}

function getInitialFont(): FontId {
  if (typeof window === "undefined") return DEFAULT_FONT;
  return parseFont(localStorage.getItem("font")) ?? DEFAULT_FONT;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [accent, setAccentState] = useState<AccentId>(DEFAULT_ACCENT);
  const [font, setFontState] = useState<FontId>(DEFAULT_FONT);
  const themeRef = useRef(theme);
  const accentRef = useRef(accent);
  const fontRef = useRef(font);

  useEffect(() => {
    const initialTheme = getInitialTheme();
    const initialAccent = getInitialAccent();
    const initialFont = getInitialFont();
    themeRef.current = initialTheme;
    accentRef.current = initialAccent;
    fontRef.current = initialFont;
    setThemeState(initialTheme);
    setAccentState(initialAccent);
    setFontState(initialFont);
    applyAppearance(initialTheme, initialAccent, initialFont);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    themeRef.current = next;
    setThemeState(next);
    applyAppearance(next, accentRef.current, fontRef.current);
  }, []);

  const setAccent = useCallback((next: AccentId) => {
    accentRef.current = next;
    setAccentState(next);
    applyAppearance(themeRef.current, next, fontRef.current);
  }, []);

  const setFont = useCallback((next: FontId) => {
    fontRef.current = next;
    setFontState(next);
    applyAppearance(themeRef.current, accentRef.current, next);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = themeRef.current === "dark" ? "light" : "dark";
    themeRef.current = next;
    setThemeState(next);
    applyAppearance(next, accentRef.current, fontRef.current);
  }, []);

  return (
    <ThemeContext.Provider
      value={{ theme, accent, font, setTheme, setAccent, setFont, toggleTheme }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
