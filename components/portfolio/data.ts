export const IMAGES = "/images/portfolio";

export const LINKS = {
  talvrin: "/talvrin",
  admissionCriteria: "/ownership-model",
  buildingScaling: "/our-approach",
  strategicPartnerships: "/contact#strategic-partnerships",
  technologyPartnerships: "/contact#technology-partnerships",
  portfolioOpportunities: "/contact#portfolio-opportunities",
} as const;

export const ANCHORS = {
  structure: "portfolio-structure",
  status: "portfolio-status",
  flagship: "flagship-brand",
  brands: "brand-directory",
  focus: "focus-areas",
  approach: "our-approach",
  lifecycle: "portfolio-lifecycle",
  /** Linked from the header mega menu and footer as /portfolio#building-and-scaling. */
  buildingScaling: "building-and-scaling",
  workWithUs: "work-with-us",
  boundaries: "trust-and-boundaries",
  faq: "faq",
} as const;

/** Portfolio status vocabulary: pill colours shared by the status key and brand records. */
export const STATUS = {
  Concept: { pill: "bg-[#f6ead3] text-[#7a5a1d]", dot: "bg-[#7a5a1d]" },
  "In development": { pill: "bg-[#e3ebf8] text-[#2c4f8a]", dot: "bg-[#2c4f8a]" },
  "Verified live": { pill: "bg-[#e3f2e8] text-[#24683f]", dot: "bg-[#24683f]" },
  Suspended: { pill: "bg-[#fbe5df] text-[#b4452b]", dot: "bg-[#b4452b]" },
  Retired: { pill: "bg-[#ecebea] text-[#55504c]", dot: "bg-[#55504c]" },
} as const;

export type StatusName = keyof typeof STATUS;
