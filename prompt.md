# Aspire MedSpa & Beauty Bar — Next.js Master Build Prompt

Source of truth: Aspire Website Brand & Voice Standard · NexioBit Build Edition · v1.1

Use this document as the single master prompt when scaffolding, styling, and building
the Aspire MedSpa website in Next.js. Every rule below is pulled directly from the
Brand Standard and is **settled** — do not deviate without written sign-off.

---

## 1. Project Setup

```bash
npx create-next-app@latest aspire-medspa \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

cd aspire-medspa

# Animation
npm install framer-motion

# Icons
npm install lucide-react

# Fonts are self-hosted via next/font — no external font service calls
```

### Recommended folder structure

```
src/
  app/
    layout.tsx
    page.tsx
    (routes per page: services, providers, beauty-in-every-shade, etc.)
    es/                # Spanish subdirectory (bilingual requirement, Section 11)
  components/
    ui/                # Buttons, cards, section wrappers
    sections/          # Hero, WhyChooseUs, Services, Providers, etc.
  lib/
    fonts.ts
  styles/
    globals.css
```

---

## 2. Fonts — Self-Hosted (Section 6)

Do NOT use Google Fonts CDN or any third-party font service. Self-host both faces
using `next/font/local` (download woff2 files into `/public/fonts/`), or
`next/font/google` **with `display: 'swap'` and full subsetting** if self-hosting via
next/font's built-in optimization (next/font already self-hosts at build time, which
satisfies the "no external dependency" requirement).

```ts
// src/lib/fonts.ts
import { Cormorant_Garamond, Inter } from "next/font/google";

export const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"], // latin-ext covers Spanish diacritics
  weight: ["500"], // Never above 600 — loses refinement (Section 6.1)
  style: ["normal", "italic"], // italic accent-word device is the signature device
  variable: "--font-display",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-body",
  display: "swap",
});
```

```tsx
// src/app/layout.tsx
import { cormorant, inter } from "@/lib/fonts";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
```

Fallback stacks (test on first paint — a page that only looks right once the webfont
loads is wrong):

- Display: `Cormorant Garamond, Georgia, "Times New Roman", serif`
- Body: `Inter, system-ui, Helvetica, Arial, sans-serif`

---

## 3. Color System — Tailwind Config (Section 5)

Colors are **settled**. Ratios in Section 5.2 matter as much as the hex values — do
not let sapphire or navy dominate a page. Add corrected/deep variants for accessibility
(Section 5.4) — do not use the base Cool Gray or Polished Gold as text on light fields.

```js
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Structural frame only — nav, hero, footer
        "midnight-navy": "#0D2440",
        // One full-bleed feature band per page + headings/eyebrows/links
        "aspire-sapphire": "#2E5E99",
        "sapphire-deep": "#27507F", // links on light fields — 7.51:1 on Ivory
        // Primary conversion buttons, rules, sparing accents
        "polished-gold": "#BF9B30",
        "gold-deep": "#7E641C", // if gold-toned text is ever unavoidable on light bg
        // Dominant background
        "clean-ivory": "#F5F4F0",
        // Warm bridge tone — alternating bands, card fills, quote blocks
        "aspire-sand": "#E8E1D6",
        // Body copy / headings on light backgrounds
        "navy-charcoal": "#1E2A3A",
        // Secondary text — NAVY BACKGROUNDS ONLY, never light, never sapphire
        "cool-gray": "#8D99AE",
        "cool-gray-deep": "#55606F", // secondary text on LIGHT fields instead
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      fontSize: {
        // Section 6.2 type scale (desktop)
        "display": ["60px", { lineHeight: "1.1" }],   // 56–64px hero, one per page
        "section": ["41px", { lineHeight: "1.15" }],  // 38–44px section heading
        "card-h": ["26px", { lineHeight: "1.2" }],    // 24–27px card/sub-heading
        "lede": ["18.5px", { lineHeight: "1.5" }],    // 18–19px lede/intro
        "body": ["17px", { lineHeight: "1.65" }],     // never below 17px desktop
        "eyebrow": ["11px", { lineHeight: "1.4", letterSpacing: "0.18em" }],
        "caption": ["13px", { lineHeight: "1.5" }],   // disclosures never smaller
      },
    },
  },
  plugins: [],
};

export default config;
```

### Usage ratio cheat sheet (Section 5.2) — enforce in every page build

| Color           | Share  | Where                                               |
| --------------- | ------ | --------------------------------------------------- |
| Clean Ivory     | 55–65% | Default background below the hero                   |
| Aspire Sand     | 15–20% | Alternating bands, card fills, quotes               |
| Midnight Navy   | 8–12%  | Nav, hero, footer ONLY — no interior bands          |
| Aspire Sapphire | 8–10%  | One full-bleed band/page + headings/eyebrows/links  |
| Polished Gold   | 1–3%   | Primary buttons, hairline rules — never on sapphire |

### Hard color rules (build into components, not just review)

- **Sapphire field:** only white / Clean Ivory text; only button = white fill + Midnight
  Navy label. No gold buttons, no Cool Gray text on sapphire — ever.
- **Light field (Ivory/Sand):** never Cool Gray `#8D99AE` as text (use `cool-gray-deep`);
  never Polished Gold as text (use `gold-deep` if unavoidable, but prefer gold as fill/accent only).
- **Navy field:** Cool Gray `#8D99AE` is correct here; Polished Gold buttons with
  Midnight Navy label text are correct here.
- Generous whitespace is part of the palette — if a section feels dense, add space
  before touching color.

---

## 4. Animation — Framer Motion (Section 7)

Motion register: **slow, subtle, confident.** No bounce, no spin, no rapid cuts, no
autoplay audio. Respect `prefers-reduced-motion` everywhere.

```tsx
// src/components/ui/Reveal.tsx
"use client";
import { motion, useReducedMotion } from "framer-motion";

export function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

Guidelines to bake in:

- Gentle scroll reveals, unhurried transitions, restrained parallax at most.
- Hero video: muted, looping, static poster frame, fully accessible fallback — no
  bounce/spin easing curves, use easeOut-style curves as above.
- Wrap every scroll-triggered animation with the reduced-motion check.

---

## 5. Icons — lucide-react (aligns with editorial, non-cartoonish register)

```bash
npm install lucide-react
```

```tsx
import {
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  Gem,
  Star,
  Heart,
} from "lucide-react";

// Example: "Why Choose Us" card icon
<div className="rounded-full bg-aspire-sand p-3">
  <Sparkles className="h-5 w-5 text-aspire-sapphire" strokeWidth={1.5} />
</div>;
```

Icon rules to follow:

- Keep stroke weight light (1.25–1.5) to match the refined, editorial serif register —
  never heavy/filled icons that read as generic SaaS.
- Icon accent color = Aspire Sapphire on light fields, white on navy/sapphire fields.
- Circular icon containers use Aspire Sand or a soft tint of Sapphire — never Polished
  Gold as a fill background (gold stays sparing/accent only).

---

## 6. Brand & Voice Rules to Encode in Content Components

These aren't visual, but they must be enforced structurally so writers/devs can't
violate them by accident.

- **Four-pillar content model** — every page's content should be tagged/ordered as
  Educate → Build Trust → Inspire → Convert. Convert is never first, never the only
  pillar on a page.
- **Clinical language guard:** components rendering clinical copy should never contain
  "diagnose," "cure," "fix," "correct," "guaranteed," "permanent," "risk-free," "the
  best," "the only," "number one," or comparative claims against named competitors.
- **Laser/IPL/ablative/peel pages:** component order must place candidacy/skin-type
  screening content BEFORE benefits content (Section 4 & 10).
- **Before-and-after component:** must render an "Individual results vary" disclosure
  adjacent to every image pair, must support per-pair removal (consent is revocable),
  and must never apply filters/retouching.
- **Dr. Brianna De Souza:** never render her in any `<ProviderBookingCard>`, provider
  selection UI, or "Book With" component. Editorial/credentialing contexts only.
- **Daniela Trujillo:** must receive a full provider page component of equal visual
  weight to Rosaly Torres — not a smaller "team member" card.
- **Bilingual routing:** build with `/en/...` (or root) and `/es/...` subdirectories,
  correct `hreflang` pairs, localized metadata/alt text, and language switching that
  preserves the current page context (never redirect to the Spanish homepage).

---

## 7. Accessibility Requirements (Section 5.4–5.5)

- Every text/interactive element ships at **WCAG 2.1 AA or better**.
- Use only the verified passing color combinations listed in the Standard (Section 5.4
  table) — do not invent new pairings.
- Prefer `sapphire-deep` (#27507F) for links/small text on light fields (7.51:1).
- Provide an accessibility conformance summary at launch.
- Respect `prefers-reduced-motion` at the OS level across all motion components.

---

## 8. Photography Rules for Image Components

- Real Aspire providers/team/space only — no stock models on homepage, provider pages,
  or any "Beauty in Every Shade" page.
- Full-bleed, generously sized images — avoid small tight grids.
- Genuine skin-tone diversity distributed across the whole photo set, not one page.
- No heavy filters, no retouching of clinical imagery.

---

## 9. Suggested Page/Route List

```
/                          Home
/beauty-in-every-shade     Dedicated indexable nav page (Section 4 — required)
/services                  Facial / Injectables / Laser / Skin / Bridal / Wellness
/services/[slug]
/providers                 La Maestra Method overview
/providers/rosaly-torres
/providers/daniela-trujillo   (equal weight — full page)
/providers/dr-de-souza        (editorial/credentialing only, no booking CTA)
/about
/contact
/es/...                    Full Spanish parity of all patient-facing routes
```

---

## 10. Launch Acceptance Checklist (Section 16 — condensed for dev QA)

- [ ] Color ratio matches Section 5.2 (sapphire > navy in visible interior surface)
- [ ] Aspire Sand renders with no yellow/green cast
- [ ] No Cool Gray or Polished Gold as text on light fields
- [ ] Exactly one full-bleed sapphire band per page; no gold buttons/gray text on it
- [ ] All text/interactive elements pass WCAG 2.1 AA
- [ ] Cormorant Garamond + Inter self-hosted with tested fallback stacks
- [ ] All photography is real Aspire people/space
- [ ] "Beauty in Every Shade" has its own indexable nav page
- [ ] Laser/IPL/peel pages address candidacy before benefits
- [ ] Daniela Trujillo has a full, equal-weight provider page
- [ ] Dr. De Souza appears nowhere in booking/provider-selection flows
- [ ] No prohibited claim language anywhere, including metadata/alt text
- [ ] "Individual results vary" adjacent to every outcome image/claim
- [ ] Spanish delivered at parity with correct hreflang and context-preserving switching

---

_This prompt encodes Sections 4–7, 9–13, and 16 of the Aspire Website Brand & Voice
Standard v1.1. Anything not covered here (site architecture, hosting, booking flow
design, SEO strategy) is open for NexioBit's professional recommendation per Section 2._
