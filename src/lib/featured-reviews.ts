export type FeaturedReview = {
  id: string;
  author: string;
  /** Short italic pull-quote */
  quote: string;
  /** Supporting body of the review */
  body: string;
};

/**
 * Featured full-bleed review slider content (Aspire voice).
 * Replace with live reviews when available.
 */
export const featuredReviews: FeaturedReview[] = [
  {
    id: "f1",
    author: "Maria G.",
    quote:
      "I finally found a place that takes time to explain options in a way I understand.",
    body: "My skin was assessed carefully before anything was recommended—and I left feeling informed, not pressured. The space is calm, and every step felt considered.",
  },
  {
    id: "f2",
    author: "Jordan L.",
    quote:
      "Natural-looking results that still feel like me—unhurried, precise care.",
    body: "The injectables consult was thoughtful from start to finish. Front desk warmth, clinical rigor, and a result I can live in confidently every day.",
  },
  {
    id: "f3",
    author: "Priya S.",
    quote:
      "They talked candidly about candidacy before anything else—that respect mattered.",
    body: "As someone with deeper skin tone, I was relieved they put education first for laser. Transparent, professional, and genuinely warm throughout.",
  },
  {
    id: "f4",
    author: "Elena R.",
    quote:
      "They heard my bridal goals and built a plan I could trust completely.",
    body: "Communication was clear from booking through aftercare. I felt supported, never rushed, and the trial exceeded what I expected.",
  },
  {
    id: "f5",
    author: "Chris M.",
    quote: "A provider who actually listened—and wrote the plan down for me.",
    body: "Clean clinic, kind staff, no pressure. I knew exactly what to expect at follow-up, and the care still feels personal.",
  },
  {
    id: "f6",
    author: "Natalie W.",
    quote:
      "The La Maestra approach is real—education first, always.",
    body: "I’ve never felt as clear about what my skin needs long-term. Aspire made refinement feel intelligent, not salesy.",
  },
];
