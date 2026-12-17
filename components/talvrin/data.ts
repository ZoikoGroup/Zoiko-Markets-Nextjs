export const IMAGES = "/images/talvrin";

/** Official Talvrin site. Deep-link paths are placeholders until talvrin.com publishes its sitemap. */
const TALVRIN = "https://talvrin.com";

export const TALVRIN_LINKS = {
  home: TALVRIN,
  howItWorks: `${TALVRIN}/how-it-works`,
  about: `${TALVRIN}/about`,
  product: `${TALVRIN}/product`,
  faqs: `${TALVRIN}/faq`,
  signIn: `${TALVRIN}/sign-in`,
} as const;

export const CORPORATE_LINKS = {
  admissionCriteria: "/ownership-model",
  partnerships: "/contact#strategic-partnerships",
  corporateContact: "/contact#corporate-enquiries",
} as const;

/** In-page anchors so persona chips and nav can jump to sections. */
export const ANCHORS = {
  identity: "where-talvrin-sits",
  problem: "the-problem",
  workflow: "research-workflow",
  evidence: "evidence-chain",
  source: "source-inspection",
  monitoring: "change-monitoring",
  coverage: "coverage",
  ai: "ai-assistance",
  personas: "find-your-path",
  roles: "roles",
  boundaries: "trust-and-boundaries",
  contact: "talk-to-us",
  faq: "faq",
  pathways: "official-pathways",
} as const;
