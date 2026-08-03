export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Patient-facing routes that must exist in both locales (paths without locale prefix). */
export const patientFacingPaths = [
  "/",
  "/beauty-in-every-shade",
  "/services",
  "/providers",
  "/providers/rosaly-torres",
  "/providers/daniela-trujillo",
  "/providers/dr-de-souza",
  "/about",
  "/contact",
] as const;

export type PatientFacingPath = (typeof patientFacingPaths)[number];

/**
 * Language switch that preserves page context.
 * Never sends Spanish users only to the Spanish homepage.
 */
export function switchLocalePath(pathname: string, target: Locale): string {
  const clean = pathname.split("?")[0]?.split("#")[0] ?? "/";
  const isEs = clean === "/es" || clean.startsWith("/es/");

  if (target === "es") {
    if (isEs) return clean === "/es" ? "/es" : clean;
    return clean === "/" ? "/es" : `/es${clean}`;
  }

  // target en
  if (!isEs) return clean || "/";
  if (clean === "/es") return "/";
  return clean.replace(/^\/es/, "") || "/";
}

export function getLocaleFromPathname(pathname: string): Locale {
  const clean = pathname.split("?")[0]?.split("#")[0] ?? "/";
  return clean === "/es" || clean.startsWith("/es/") ? "es" : "en";
}

export function stripLocalePrefix(pathname: string): string {
  const clean = pathname.split("?")[0]?.split("#")[0] ?? "/";
  if (clean === "/es") return "/";
  if (clean.startsWith("/es/")) return clean.slice(3) || "/";
  return clean;
}

/** hreflang pair paths for a given page path (without locale prefix). */
export function getHreflangPaths(pathWithoutLocale: string): {
  en: string;
  es: string;
} {
  const base =
    pathWithoutLocale === "/"
      ? ""
      : pathWithoutLocale.startsWith("/")
        ? pathWithoutLocale
        : `/${pathWithoutLocale}`;

  return {
    en: base || "/",
    es: base ? `/es${base}` : "/es",
  };
}
