import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { getHreflangPaths } from "@/lib/i18n";

type BuildPageMetadataInput = {
  title: string;
  description: string;
  /** Path without locale prefix, e.g. "/about" or "/" */
  path: string;
  locale?: Locale;
};

/**
 * Localized metadata + hreflang pairs for patient-facing pages.
 * Wire into each page's `export const metadata` when content is finalized.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  locale = "en",
}: BuildPageMetadataInput): Metadata {
  const hreflang = getHreflangPaths(path);
  const canonical = locale === "es" ? hreflang.es : hreflang.en;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        en: hreflang.en,
        es: hreflang.es,
        "x-default": hreflang.en,
      },
    },
  };
}
