import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    languages: {
      en: "/",
      es: "/es",
    },
  },
};

/**
 * Spanish segment shell. Page content is route-level.
 * HTML lang stays on root; refine with middleware when content ships.
 */
export default function EsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
