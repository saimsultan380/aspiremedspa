export type ServiceItem = {
  name: string;
  slug: string;
};

export type ServiceCategory = {
  id: string;
  label: string;
  title: string;
  verticalLabel: string;
  image: string;
  imageAlt: string;
  services: ServiceItem[];
};

/**
 * Homepage Services tabs — categories from the clinic menu structure.
 * ~6 services per category (fewer is fine when the list is shorter).
 */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "concerns",
    label: "Concerns",
    title: "Concerns",
    verticalLabel: "Care tailored to you",
    image: "/images/services-face.jpg",
    imageAlt: "Calm facial care moment in a clinical spa setting",
    services: [
      { name: "Acne & Acne Scars", slug: "acne-acne-scars" },
      { name: "Age & Skin Spots", slug: "age-skin-spots" },
      { name: "Volume Loss", slug: "volume-loss" },
      { name: "Face / Neck Laxity", slug: "face-neck-laxity" },
      { name: "Fine Lines & Wrinkles", slug: "fine-lines-wrinkles" },
      { name: "Skin Pigmentation", slug: "skin-pigmentation" },
    ],
  },
  {
    id: "injectables",
    label: "Injectables",
    title: "Injectables",
    verticalLabel: "Refinement over excess",
    image: "/images/services-injectables.jpg",
    imageAlt: "Professional aesthetic preparation for injectable treatment",
    services: [
      { name: "Belotero Filler", slug: "belotero-filler" },
      { name: "Botox", slug: "botox" },
      { name: "Daxxify", slug: "daxxify" },
      { name: "Dermal Fillers", slug: "dermal-fillers" },
      { name: "Kybella", slug: "kybella" },
      { name: "Sculptra", slug: "sculptra" },
    ],
  },
  {
    id: "face",
    label: "Face",
    title: "Face",
    verticalLabel: "Glow with intention",
    image: "/images/services-face.jpg",
    imageAlt: "Facial treatment focused on skin health and radiance",
    services: [
      { name: "Acne Treatment", slug: "acne-treatment" },
      { name: "Chemical Peel", slug: "chemical-peel" },
      { name: "CoolPeel® Laser", slug: "coolpeel-laser" },
      { name: "HydraFacial", slug: "hydrafacial" },
      { name: "Microneedling", slug: "microneedling" },
      { name: "Morpheus8", slug: "morpheus8" },
    ],
  },
  {
    id: "body",
    label: "Body",
    title: "Body",
    verticalLabel: "Confidence in form",
    image: "/images/services-wellness.jpg",
    imageAlt: "Spa-like setting for body and restorative care",
    services: [
      { name: "Body Sculpting", slug: "body-sculpting" },
      { name: "Hand Rejuvenation", slug: "hand-rejuvenation" },
      { name: "Laser Hair Removal", slug: "laser-hair-removal" },
      { name: "Non-Surgical BBL", slug: "non-surgical-bbl" },
      { name: "PRF Hair Restoration", slug: "prf-hair-restoration" },
      { name: "HydraFacial Keravive", slug: "hydrafacial-keravive" },
    ],
  },
  {
    id: "wellness",
    label: "Wellness",
    title: "Wellness",
    verticalLabel: "Vitality with care",
    image: "/images/services-wellness.jpg",
    imageAlt: "Serene wellness environment for restorative services",
    services: [
      { name: "Medical Weight Loss", slug: "medical-weight-loss" },
      { name: "Bioidentical HRT", slug: "bioidentical-hrt" },
      { name: "Semaglutide", slug: "semaglutide" },
      { name: "Vitamin Injections", slug: "vitamin-injections" },
      { name: "IV Nutrient Support", slug: "iv-nutrient-support" },
      { name: "Wellness Consultation", slug: "wellness-consultation" },
    ],
  },
];
