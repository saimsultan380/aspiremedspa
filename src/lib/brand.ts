/**
 * Aspire MedSpa brand tokens & content rules (Brand Standard v1.1).
 * Use these constants in components so writers/devs can't violate accidentally.
 */

export const colors = {
  midnightNavy: "#0D2440",
  aspireSapphire: "#2E5E99",
  sapphireDeep: "#27507F",
  polishedGold: "#BF9B30",
  goldDeep: "#7E641C",
  cleanIvory: "#F5F4F0",
  aspireSand: "#E8E1D6",
  navyCharcoal: "#1E2A3A",
  coolGray: "#8D99AE",
  coolGrayDeep: "#55606F",
} as const;

/** Four-pillar content order — Convert is never first. */
export const contentPillars = [
  "educate",
  "build-trust",
  "inspire",
  "convert",
] as const;

export type ContentPillar = (typeof contentPillars)[number];

/**
 * Clinical language guard — never in copy, metadata, or alt text.
 * Case-insensitive match recommended at content render/time of authoring.
 */
export const prohibitedClaimTerms = [
  "diagnose",
  "cure",
  "fix",
  "correct",
  "guaranteed",
  "permanent",
  "risk-free",
  "the best",
  "the only",
  "number one",
] as const;

export const outcomeDisclosure = "Individual results vary";

/**
 * Provider booking rules (Standard §).
 * Dr. Brianna De Souza: editorial/credentialing only — never booking UI.
 * Daniela Trujillo: full equal-weight provider page (not a team card).
 */
export const providers = {
  rosalyTorres: {
    slug: "rosaly-torres",
    bookable: true,
    fullPage: true,
  },
  danielaTrujillo: {
    slug: "daniela-trujillo",
    bookable: true,
    fullPage: true,
  },
  drDeSouza: {
    slug: "dr-de-souza",
    bookable: false,
    fullPage: true,
    editorialOnly: true,
  },
} as const;

export const bookableProviderSlugs = Object.values(providers)
  .filter((p) => p.bookable)
  .map((p) => p.slug);

/** Service categories for route scaffolding (content later). */
export const serviceCategories = [
  "facial",
  "injectables",
  "laser",
  "skin",
  "bridal",
  "wellness",
] as const;

/**
 * Laser / IPL / ablative / peel pages: candidacy / skin-type screening
 * MUST render before benefits content.
 */
export const candidacyFirstServiceKeys = [
  "laser",
  "ipl",
  "ablative",
  "peel",
] as const;
