import { Cormorant_Garamond, Inter } from "next/font/google";

/**
 * next/font self-hosts at build time (no third-party font CDN at runtime).
 * Weights constrained per Brand Standard §6.1 — never push display above 600.
 *
 * CSS vars are intentionally distinct from Tailwind theme tokens
 * (--font-display / --font-body) so fallbacks can be composed cleanly.
 */
export const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-inter",
  display: "swap",
});
