export type GoogleReview = {
  id: string;
  author: string;
  /** Relative time label as shown on Google */
  timeAgo: string;
  rating: 5 | 4;
  text: string;
  /** Optional: which service/location context */
  context?: string;
};

/**
 * Sample patient reviews styled as Google listings.
 * Replace with live Google Business reviews when API/embed is connected.
 */
export const googleReviews: GoogleReview[] = [
  {
    id: "r1",
    author: "Maria G.",
    timeAgo: "2 weeks ago",
    rating: 5,
    text: "I finally found a place that takes time to explain options in a way I understand. My skin was assessed carefully before anything was recommended—and I left feeling informed, not pressured.",
    context: "Facial care",
  },
  {
    id: "r2",
    author: "Jordan L.",
    timeAgo: "1 month ago",
    rating: 5,
    text: "The injectables consult was unhurried and precise. Natural-looking result that still feels like me. Front desk was warm; the space is calm and beautifully kept.",
    context: "Injectables",
  },
  {
    id: "r3",
    author: "Priya S.",
    timeAgo: "3 weeks ago",
    rating: 5,
    text: "As someone with deeper skin tone, I was relieved they talked candidly about candidacy for laser before selling me on it. Respectful, thorough, and professional.",
    context: "Laser consult",
  },
  {
    id: "r4",
    author: "Elena R.",
    timeAgo: "2 months ago",
    rating: 5,
    text: "Bridal trial was excellent—they heard my goals and built a plan I could trust. Communication was clear from booking through aftercare.",
    context: "Bridal",
  },
  {
    id: "r5",
    author: "Chris M.",
    timeAgo: "5 days ago",
    rating: 5,
    text: "Clean clinic, kind staff, and a provider who actually listened. My follow-up plan was written down so I knew exactly what to expect.",
    context: "Skin program",
  },
  {
    id: "r6",
    author: "Aisha B.",
    timeAgo: "1 month ago",
    rating: 4,
    text: "Very good experience overall. Wait time was a little longer than scheduled, but the care was thoughtful and the results look natural. Would return.",
    context: "Microneedling",
  },
  {
    id: "r7",
    author: "Natalie W.",
    timeAgo: "3 months ago",
    rating: 5,
    text: "The La Maestra approach is real—education first. I’ve never felt as clear about what my skin needs long-term.",
    context: "Consultation",
  },
  {
    id: "r8",
    author: "David K.",
    timeAgo: "6 weeks ago",
    rating: 5,
    text: "Came in skeptical. Left with a measured plan and zero upselling. Refreshing for a medspa. Highly recommend booking a full consult.",
    context: "Wellness intro",
  },
];

export const googleReviewStats = {
  average: 5.0,
  totalLabel: "400+",
  platform: "Google",
} as const;
