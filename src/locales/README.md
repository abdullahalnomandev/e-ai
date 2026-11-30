# Languages

Every folder here (except `_generated/`) is a language the site offers. The language switcher,
routes (`/<code>/...`), sitemap, `hreflang` alternates and Open Graph locales are all built from
these folders — no other file needs editing.

## Add a language

1. Copy `en/` to a new folder named with the language code, e.g. `hi/`.
2. Edit `hi/meta.ts` (label, native name, `htmlLang`, `ogLocale`, optional `fontClass`).
3. Edit `hi/messages.ts`: translate what you have. Anything you leave out **falls back to English**,
   so a partial translation never breaks a page. A language file may export a partial object.
4. Run `pnpm dev` or `pnpm build` — `scripts/generate-locales.mjs` runs first and regenerates
   `_generated/`. (Or run `node scripts/generate-locales.mjs` yourself.)

`en/` is required: it defines the shape of the messages and is the fallback language.

## Files

| File | Purpose |
| --- | --- |
| `<code>/meta.ts` | Switcher label, native name, `lang` / Open Graph tags, text direction |
| `<code>/messages.ts` | The dictionary (default export) |
| `../features/pricing/pricing-display.json` | Marketing plan amounts (`bn` / `en` currency + per-plan prices) |
| `types.ts` | `Messages`, `LocaleMeta`, `DeepPartial` |
| `config.ts` | Fallback language code and cookie name |
| `_generated/` | Written by the script — do not edit |
