import { ACCENT_CSS_VARS, DEFAULT_ACCENT } from "@/shared/lib/accent-palettes";
import { DEFAULT_FONT, FONT_CSS_VARS } from "@/shared/lib/font-options";

export const themeScript = `
(function() {
  var palettes = ${JSON.stringify(ACCENT_CSS_VARS)};
  var fontVars = ${JSON.stringify(FONT_CSS_VARS)};
  var defaultFont = ${JSON.stringify(DEFAULT_FONT)};
  function applyAccentVars(accent, theme) {
    var vars = palettes[accent] && palettes[accent][theme];
    if (!vars) return;
    var root = document.documentElement;
    root.setAttribute('data-accent', accent);
    for (var key in vars) {
      if (Object.prototype.hasOwnProperty.call(vars, key)) {
        root.style.setProperty(key, vars[key]);
      }
    }
  }
  function applyFontVars(font) {
    var cssVar = fontVars[font];
    if (!cssVar) return;
    var root = document.documentElement;
    root.setAttribute('data-font', font);
    root.style.setProperty('--font-active', 'var(' + cssVar + ')');
  }
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored === 'light' || stored === 'dark'
      ? stored
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);

    var accentStored = localStorage.getItem('accent');
    if (accentStored === 'purple') accentStored = 'violet';
    var accent = palettes[accentStored] ? accentStored : ${JSON.stringify(DEFAULT_ACCENT)};
    applyAccentVars(accent, theme);

    var fontStored = localStorage.getItem('font');
    var font = fontStored && fontVars[fontStored] ? fontStored : defaultFont;
    var p = location.pathname;
    var appShell = /\\/(en|bn)\\/(dashboard|projects|workflows|collab)(\\/|$)/.test(p);
    if (appShell) applyFontVars(font);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
    applyAccentVars(${JSON.stringify(DEFAULT_ACCENT)}, 'dark');
    applyFontVars(defaultFont);
  }
})();
`;
