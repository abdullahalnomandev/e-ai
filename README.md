# website-bd — Eury landing site (Bangladesh)

The public marketing site for the Bangladesh audience: home, Eury Code, VS Code extension, pricing,
compare, work, blog, providers, about, contact, help and the legal pages. It ships the
Bangladesh design and copy (৳ pricing, bKash / Nagad / Rocket). Sign-in, dashboard and checkout
live in the product app and are linked via `NEXT_PUBLIC_APP_URL`.

Its sibling, `../website-int`, is the international site. The two are independent projects.

## Run

```bash
pnpm install
cp .env.example .env.local   # then adjust
pnpm dev                     # http://localhost:8011
pnpm build && pnpm start     # http://localhost:3011
pnpm typecheck
```

## Structure

```
src/
├─ app/[locale]/      routes (landing pages only)
├─ features/
│  ├─ site/           page sections, header/footer, pages, data
│  ├─ eury-code/      Eury Code product page parts + release API
│  └─ pricing/        plan data and checkout hand-off to the app
├─ shared/            ui, hooks, lib (theme, seo, i18n, tracking)
├─ locales/           one folder per language (see locales/README.md)
└─ proxy.ts           locale redirect + cookie
```

## Languages

Add a folder in `src/locales/` and it appears in the language switcher automatically.
See [`src/locales/README.md`](src/locales/README.md).
# e-ai
