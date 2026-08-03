# Aspire MedSpa & Beauty Bar

Next.js environment scaffolded from Brand & Voice Standard v1.1 (see `prompt.md`).

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 (tokens in `src/styles/globals.css`)
- Framer Motion (`Reveal` + reduced-motion)
- lucide-react
- Cormorant Garamond + Inter via `next/font` (self-hosted at build)

## Scripts

```bash
npm run dev      # local development
npm run build    # production build
npm run start    # serve production
npm run lint
```

## Structure

```
src/
  app/                 # EN routes at root, ES under /es
  components/
    ui/                # Button, Reveal, Section, IconBadge, PageShell
    sections/          # page sections (add when designs land)
  lib/                 # fonts, brand rules, i18n, routes, metadata helpers
  styles/globals.css   # color, type, font tokens
public/
  fonts/               # optional local woff2 (next/font already self-hosts)
  images/              # real Aspire photography only
```

## Status

**Environment ready. No page designs or marketing content yet.**  
Routes use a temporary `PageShell` placeholder until you supply designs and copy.
# aspiremedspa
# aspiremedspa
