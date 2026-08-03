import { prohibitedClaimTerms } from "@/lib/brand";

/** Simple className join — keep zero-dep until a utility is adopted. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Dev helper: returns prohibited terms found in a string (clinical language guard).
 * Use during content QA / content components in development.
 */
export function findProhibitedClaims(text: string): string[] {
  const lower = text.toLowerCase();
  return prohibitedClaimTerms.filter((term) => lower.includes(term));
}
