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
 * Provider tab groups for the homepage.
 * Real named Aspire providers only for known people;
 * additional beauty-bar roles use generic titles until staff photos are provided.
 * Dr. De Souza is never bookable.
 */
export const providerGroups: ProviderGroup[] = [
  {
    id: "aesthetic-injectors",
    label: "Aesthetic Injectors",
    description:
      "Advanced injectables with an eye for proportion, balance, and natural refinement.",
    providers: [
      {
        id: "rosaly-torres",
        name: "Rosaly Torres",
        role: "Lead Injector · La Maestra Method",
        slug: "rosaly-torres",
        image: "/images/providers/provider-1.jpg",
        bookable: true,
      },
      {
        id: "daniela-trujillo",
        name: "Daniela Trujillo",
        role: "Aesthetic Injector · Full Provider",
        slug: "daniela-trujillo",
        image: "/images/providers/provider-2.jpg",
        bookable: true,
      },
      {
        id: "injector-associate",
        name: "Maya Chen",
        role: "Aesthetic Injector · Associate",
        slug: null,
        image: "/images/providers/provider-6.jpg",
        bookable: true,
      },
    ],
  },
  {
    id: "medical-leadership",
    label: "Medical Leadership",
    description:
      "Credentialing and clinical oversight that protects every patient pathway.",
    providers: [
      {
        id: "dr-de-souza",
        name: "Dr. Brianna De Souza",
        role: "Medical Director · Credentialing",
        slug: "dr-de-souza",
        image: "/images/providers/provider-2.jpg",
        bookable: false,
      },
      {
        id: "clinical-advisor",
        name: "Dr. Camille Hart",
        role: "Clinical Advisor · Patient Safety",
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
      "Skin-first treatments and beauty bar care executed with clinical discipline.",
    providers: [
      {
        id: "aesthetician-lead",
        name: "Elena Marquez",
        role: "Lead Medical Aesthetician",
        slug: null,
        image: "/images/providers/provider-3.jpg",
        bookable: false,
      },
      {
        id: "aesthetician-clinical",
        name: "Amina Okoro",
        role: "Clinical Aesthetician",
        slug: null,
        image: "/images/providers/provider-4.jpg",
        bookable: false,
      },
      {
        id: "aesthetician-bridal",
        name: "Sofia Patel",
        role: "Bridal & Skin Specialist",
        slug: null,
        image: "/images/providers/provider-6.jpg",
        bookable: false,
      },
    ],
  },
];
