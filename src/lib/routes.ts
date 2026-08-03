/**
 * Canonical site route map — English root, Spanish under /es.
 * Dynamic service slugs live under /services/[slug].
 */
export const routes = {
  home: "/",
  beautyInEveryShade: "/beauty-in-every-shade",
  services: "/services",
  service: (slug: string) => `/services/${slug}` as const,
  providers: "/providers",
  provider: (slug: string) => `/providers/${slug}` as const,
  about: "/about",
  contact: "/contact",
} as const;

export function esRoute(path: string): string {
  if (path === "/" || path === "") return "/es";
  return path.startsWith("/es") ? path : `/es${path.startsWith("/") ? path : `/${path}`}`;
}
