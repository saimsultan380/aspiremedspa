export type ProviderProfile = {
  id: string;
  name: string;
  role: string;
  slug: string | null;
  image: string;
  /** Dr. De Souza and any editorial-only profile: never show book CTA */
  bookable: boolean;
};

export type ProviderGroup = {
  id: string;
  label: string;
  description: string;
  providers: ProviderProfile[];
};

/**
 * Provider tab groups — Brand §9.
 * Layout: 3 cards · 2 cards · 2 cards.
 * Cards share fixed column size (3-col grid); never stretch full-width.
 * Dr. De Souza never bookable. Daniela full equal-weight LME page.
 */
export const providerGroups: ProviderGroup[] = [
  {
    id: "aesthetic-injectors",
    label: "Aesthetic Injectors",
    description:
      "Advanced injectables with an eye for proportion, balance, and natural refinement—trained to the La Maestra Method.",
    providers: [
      {
        id: "rosaly-torres",
        name: "Rosaly Torres, MSN, ARNP-C",
        role: "Co-Owner · Master Injector · Clinical Director",
        slug: "rosaly-torres",
        image: "/images/providers/provider-1.jpg",
        bookable: true,
      },
      {
        id: "injector-associate",
        name: "Injectable Specialist",
        role: "Aesthetic Injector · Associate",
        slug: null,
        image: "/images/providers/provider-6.jpg",
        bookable: true,
      },
      {
        id: "injector-clinical",
        name: "Clinical Injector",
        role: "Aesthetic Injector · Contouring",
        slug: null,
        image: "/images/providers/provider-4.jpg",
        bookable: true,
      },
    ],
  },
  {
    id: "medical-leadership",
    label: "Medical Leadership",
    description:
      "Dermatology credentialing and clinical oversight that protect every patient pathway—editorial and supervisory presence only.",
    providers: [
      {
        id: "dr-de-souza",
        name: "Dr. Brianna De Souza",
        role: "Medical Director · Board-Certified Dermatologist",
        slug: "dr-de-souza",
        image: "/images/providers/provider-2.jpg",
        bookable: false,
      },
      {
        id: "michael-stephens",
        name: "Michael Stephens",
        role: "Co-Owner · Chief Executive Officer",
        slug: null,
        image: "/images/providers/provider-5.jpg",
        bookable: false,
      },
    ],
  },
  {
    id: "medical-aestheticians",
    label: "Medical Aestheticians",
    description:
      "Skin-first, non-shaming care—the first embodiment of the La Maestra Method in practice.",
    providers: [
      {
        id: "daniela-trujillo",
        name: "Daniela Trujillo, LME",
        role: "Licensed Medical Esthetician · La Maestra Method",
        slug: "daniela-trujillo",
        image: "/images/providers/provider-3.jpg",
        bookable: true,
      },
      {
        id: "aesthetician-associate",
        name: "Beauty Bar Team",
        role: "Medical Aesthetician · Skin Programs",
        slug: null,
        image: "/images/providers/provider-4.jpg",
        bookable: false,
      },
    ],
  },
];
