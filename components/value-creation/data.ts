export const IMG_BASE = "/images/value-creation";

export type LeverCard = {
  number: string;
  id: string;
  title: string;
  description: string;
  evidence: string;
  owner: string;
  maturity: string;
  image: string;
  spanClass: string;
  gradientClass: string;
};

export const LEVER_CARDS: LeverCard[] = [
  {
    number: "01",
    id: "lever-01",
    title: "Product quality",
    description: "Better discovery, releases and experience — validated with customers.",
    evidence: "Customer feedback, usability tests, release quality",
    owner: "Operating team",
    maturity: "How we seek to create value · not yet demonstrated",
    image: `${IMG_BASE}/lever-01-product-quality.webp`,
    spanClass: "lg:col-span-2",
    gradientClass:
      "linear-gradient(162deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
  },
  {
    number: "02",
    id: "lever-02",
    title: "Distribution",
    description: "Channel fit and route-to-market — including partnerships where they help.",
    evidence: "Channel tests, partner fit reviews",
    owner: "Operating team + Partnerships",
    maturity: "How we seek to create value · not yet demonstrated",
    image: `${IMG_BASE}/lever-02-distribution.webp`,
    spanClass: "lg:col-span-2",
    gradientClass:
      "linear-gradient(162deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
  },
  {
    number: "03",
    id: "lever-03",
    title: "Business economics",
    description: "Pricing discipline, retention, delivery cost and capital efficiency.",
    evidence: "Finance-approved records only",
    owner: "Operating team + Finance",
    maturity: "How we seek to create value · not yet demonstrated",
    image: `${IMG_BASE}/lever-03-business-economics.webp`,
    spanClass: "lg:col-span-2",
    gradientClass:
      "linear-gradient(162deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
  },
  {
    number: "04",
    id: "lever-04",
    title: "Defensibility",
    description: "Data rights, know-how, security and workflow embeddedness.",
    evidence: "Legally verified assets vs designed protections",
    owner: "Operating team + Legal",
    maturity: "How we seek to create value · not yet demonstrated",
    image: `${IMG_BASE}/lever-04-defensibility.webp`,
    spanClass: "lg:col-span-3",
    gradientClass:
      "linear-gradient(162deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
  },
  {
    number: "05",
    id: "lever-05",
    title: "Strategic options",
    description:
      "Keeping long-term choices open — build, scale, partner, acquire, hold or exit.",
    evidence: "Board-level review; no commitments",
    owner: "Holding company",
    maturity: "How we seek to create value · not yet demonstrated",
    image: `${IMG_BASE}/lever-05-strategic-options.webp`,
    spanClass: "lg:col-span-3",
    gradientClass:
      "linear-gradient(162deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
  },
];

export const OUTCOME_CHAIN_STEPS = [
  {
    step: "STEP 01",
    title: "Inputs",
    description: "Capital, governance and shared capabilities.",
    tags: ["Capital", "Standards", "Platforms"],
    image: `${IMG_BASE}/outcome-step-01-inputs.webp`,
  },
  {
    step: "STEP 02",
    title: "Operating activities",
    description: "Teams improve product, channels and cost.",
    tags: ["Discovery", "Releases", "Channels"],
    image: `${IMG_BASE}/outcome-step-02-operating.webp`,
  },
  {
    step: "STEP 03",
    title: "Evidence",
    description: "Dated, owned and approved records.",
    tags: ["Method", "Owner", "Expiry"],
    image: `${IMG_BASE}/outcome-step-03-evidence.webp`,
  },
  {
    step: "STEP 04",
    title: "Business decisions",
    description: "Continue, change, partner or step back.",
    tags: ["Invest", "Adjust", "Pause"],
    image: `${IMG_BASE}/outcome-step-04-decisions.webp`,
  },
];

export type DepthChapter = {
  number: string;
  id: string;
  title: string;
  description: string;
  signals: string[];
  wontClaim: string[];
  mainImage: string;
  insetImage: string;
  imageSide: "left" | "right";
};

export const DEPTH_CHAPTERS: DepthChapter[] = [
  {
    number: "01",
    id: "lever-01",
    title: "Product quality and customer value",
    description:
      "Quality is earned in the details — discovery, careful releases, usability and listening to customers. The holding company can share practices; the operating team owns the product.",
    signals: [
      "Discovery interviews and validation cycles",
      "Release quality and defect trends",
      "Usability and accessibility testing",
      "Customer feedback loops",
    ],
    wontClaim: [
      "Superiority over competitors",
      "Satisfaction scores or ratings",
      "Named customers or testimonials",
    ],
    mainImage: `${IMG_BASE}/depth-01-main.webp`,
    insetImage: `${IMG_BASE}/depth-01-inset.webp`,
    imageSide: "left",
  },
  {
    number: "02",
    id: "lever-02",
    title: "Distribution and partnerships",
    description:
      "Reaching the right customers through the right channels — sometimes alone, sometimes with enterprise partners. Partnerships run through every lever rather than standing apart.",
    signals: [
      "Channel fit for the category",
      "Acquisition approach and cost discipline",
      "Enterprise alliance boundaries",
      "Route-to-market clarity",
    ],
    wontClaim: [
      "Active partnerships or logos",
      "Distribution reach or volumes",
      "Exclusive arrangements",
    ],
    mainImage: `${IMG_BASE}/depth-02-main.webp`,
    insetImage: `${IMG_BASE}/depth-02-inset.webp`,
    imageSide: "right",
  },
  {
    number: "03",
    id: "lever-03",
    title: "Unit economics and durable revenue",
    description:
      "Durable businesses earn their keep. We look at whether pricing, retention and delivery cost add up — and say nothing numeric until finance has approved it.",
    signals: [
      "Pricing discipline",
      "Customer retention patterns",
      "Cost to deliver and serve",
      "Capital efficiency",
    ],
    wontClaim: [
      "Revenue, ARR or EBITDA",
      "Valuations or return figures",
      "Growth rates or projections",
    ],
    mainImage: `${IMG_BASE}/depth-03-main.webp`,
    insetImage: `${IMG_BASE}/depth-03-inset.webp`,
    imageSide: "left",
  },
  {
    number: "04",
    id: "lever-04",
    title: "Defensibility and evidence",
    description:
      "What makes a business hard to copy? We separate legally verified assets from protections that are only designed — and never blur the two.",
    signals: [
      "Clear data rights and provenance",
      "Proprietary know-how",
      "Security posture by scope",
      "Workflow embeddedness",
    ],
    wontClaim: [
      "Proprietary datasets not legally verified",
      "Inherited certifications",
      "Unverified IP ownership",
    ],
    mainImage: `${IMG_BASE}/depth-04-main.webp`,
    insetImage: `${IMG_BASE}/depth-04-inset.webp`,
    imageSide: "right",
  },
  {
    number: "05",
    id: "lever-05",
    title: "Long-term strategic options",
    description:
      "Ownership means keeping good choices open. These are possible decisions a holding company may consider — never commitments, timelines or transaction promises.",
    signals: [
      "Option value preserved over time",
      "Fit with the wider portfolio",
      "Evidence-based review points",
      "Governance sign-off",
    ],
    wontClaim: [
      "Planned exits or timing",
      "Acquisitions in progress",
      "Promised transactions",
    ],
    mainImage: `${IMG_BASE}/depth-05-main.webp`,
    insetImage: `${IMG_BASE}/depth-05-inset.webp`,
    imageSide: "left",
  },
];

export const STRATEGIC_OPTIONS_PILLS = [
  { label: "Build", icon: `${IMG_BASE}/icon-option-build.svg` },
  { label: "Scale", icon: `${IMG_BASE}/icon-option-scale.svg` },
  { label: "Partner", icon: `${IMG_BASE}/icon-option-partner.svg` },
  { label: "Acquire", icon: `${IMG_BASE}/icon-option-acquire.svg` },
  { label: "Hold", icon: `${IMG_BASE}/icon-option-hold.svg` },
  { label: "Exit", icon: `${IMG_BASE}/icon-option-exit.svg` },
];

export const PHOTO_STRIP_ITEMS = [
  {
    eyebrow: "PRODUCT",
    title: "Quality earned in detail",
    image: `${IMG_BASE}/strip-01-product.webp`,
    spanClass: "lg:col-span-1",
  },
  {
    eyebrow: "PARTNERSHIPS",
    title: "Cross-cutting by design",
    image: `${IMG_BASE}/strip-02-partnerships.webp`,
    spanClass: "lg:col-span-1",
  },
  {
    eyebrow: "ECONOMICS",
    title: "Durable, not just fast",
    image: `${IMG_BASE}/strip-03-economics.webp`,
    spanClass: "lg:col-span-1",
  },
  {
    eyebrow: "OPTIONS",
    title: "Choices kept open",
    image: `${IMG_BASE}/strip-04-options.webp`,
    spanClass: "lg:col-span-1",
  },
];

export const HOLDING_COMPANY_RIGHTS = [
  { label: "Capital allocation and discipline", icon: `${IMG_BASE}/icon-hc-capital.svg` },
  { label: "Governance and risk oversight", icon: `${IMG_BASE}/icon-hc-governance.svg` },
  { label: "Shared infrastructure and standards", icon: `${IMG_BASE}/icon-hc-infra.svg` },
  { label: "Portfolio standards and reviews", icon: `${IMG_BASE}/icon-hc-standards.svg` },
];

export const OPERATING_BUSINESS_RIGHTS = [
  { label: "Customer knowledge and relationships", icon: `${IMG_BASE}/icon-ob-customers.svg` },
  { label: "Product choices and roadmap", icon: `${IMG_BASE}/icon-ob-product.svg` },
  { label: "Day-to-day execution", icon: `${IMG_BASE}/icon-ob-execution.svg` },
  { label: "Category expertise", icon: `${IMG_BASE}/icon-ob-category.svg` },
];

export const LIFECYCLE_STAGES = [
  { number: "01", title: "Assess", subtitle: "Understand the business", photo: `${IMG_BASE}/lifecycle-01.webp` },
  { number: "02", title: "Prioritize", subtitle: "Choose where to focus", photo: `${IMG_BASE}/lifecycle-02.webp` },
  { number: "03", title: "Support", subtitle: "Apply capabilities", photo: `${IMG_BASE}/lifecycle-03.webp` },
  { number: "04", title: "Review", subtitle: "Check the evidence", photo: `${IMG_BASE}/lifecycle-04.webp` },
  { number: "05", title: "Decide", subtitle: "Continue, change or step back", photo: `${IMG_BASE}/lifecycle-05.webp` },
];

export const CATALOG_ITEMS = [
  { title: "Technology", status: "Status: not stated", icon: `${IMG_BASE}/icon-catalog-technology.svg` },
  { title: "Cloud", status: "Status: not stated", icon: `${IMG_BASE}/icon-catalog-cloud.svg` },
  { title: "Identity", status: "Status: not stated", icon: `${IMG_BASE}/icon-catalog-identity.svg` },
  { title: "Security", status: "Status: not stated", icon: `${IMG_BASE}/icon-catalog-security.svg` },
  { title: "Data", status: "Status: not stated", icon: `${IMG_BASE}/icon-catalog-data.svg` },
  { title: "Architecture", status: "Status: not stated", icon: `${IMG_BASE}/icon-catalog-architecture.svg` },
  { title: "Developer tooling", status: "Status: not stated", icon: `${IMG_BASE}/icon-catalog-devtools.svg` },
  { title: "Enterprise software", status: "Status: not stated", icon: `${IMG_BASE}/icon-catalog-enterprise.svg` },
];

export const EVIDENCE_RECORD_ROWS = [
  { term: "Source timestamp", detail: "YYYY-MM-DD" },
  { term: "Proof owner", detail: "[role]" },
  { term: "Method", detail: "[documented method]" },
  { term: "Comparison period", detail: "[period]" },
  { term: "Approval state", detail: "Pending" },
  { term: "Correction policy", detail: "[link]" },
  { term: "Expiry", detail: "YYYY-MM-DD" },
];

export const EVIDENCE_TIERS = [
  {
    code: "P0 · Educational",
    summary: "Methods shown as aims, with clear limits. This page is here.",
    condition: "Default when content and route are approved.",
    highlighted: true,
  },
  {
    code: "P1 · Verified example",
    summary: "Specific, named public evidence for a bounded use case.",
    condition: "Source owner and legal approval.",
    highlighted: false,
  },
  {
    code: "P2 · Verified outcome",
    summary: "A numerical measure, only where expressly warranted.",
    condition: "Finance and legal approval, method, date, segment, expiry.",
    highlighted: false,
  },
  {
    code: "PX · Withdrawn",
    summary: "Replaced with a neutral explanation or removed.",
    condition: "No broken links, stale metrics or logos.",
    highlighted: false,
  },
];

export const TRADEOFF_CARDS = [
  {
    left: "Scale",
    right: "autonomy",
    description:
      "Shared standards help, but too many can slow the teams closest to customers.",
    image: `${IMG_BASE}/tradeoff-01-scale.webp`,
  },
  {
    left: "Efficiency",
    right: "complexity",
    description:
      "Reuse can save effort — or add integration and coordination overhead.",
    image: `${IMG_BASE}/tradeoff-02-efficiency.webp`,
  },
  {
    left: "Growth",
    right: "risk",
    description:
      "Faster growth can stretch controls, quality and capital discipline.",
    image: `${IMG_BASE}/tradeoff-03-growth.webp`,
  },
  {
    left: "Technology",
    right: "real utility",
    description:
      "New technology only matters when it solves a real customer problem.",
    image: `${IMG_BASE}/tradeoff-04-technology.webp`,
  },
];

export const TALVRIN_POINTS = [
  {
    text: "Confirmed flagship of Zoiko Markets",
    icon: `${IMG_BASE}/icon-talvrin-check.svg`,
    tone: "neutral" as const,
  },
  {
    text: "No commercial results, metrics or customers are stated",
    icon: `${IMG_BASE}/icon-talvrin-ban.svg`,
    tone: "mutedRed" as const,
  },
  {
    text: "No other portfolio businesses are portrayed as launched",
    icon: `${IMG_BASE}/icon-talvrin-ban.svg`,
    tone: "mutedRed" as const,
  },
];

export const FAQS = [
  {
    question: "Why active ownership?",
    answer:
      "Because focused businesses can benefit from capital discipline, governance and shared capabilities — while keeping control of their customers and product.",
    defaultOpen: true,
  },
  {
    question: "Who decides?",
    answer:
      "Capital allocation, governance and shared standards sit with the holding company; customer relationships, product roadmap and day-to-day execution remain with the operating business.",
    defaultOpen: false,
  },
  {
    question: "How is value measured?",
    answer:
      "Any measurable outcome claim requires a dated, attributable, finance- and legal-approved evidence record. Until then, levers on this page remain educational methods.",
    defaultOpen: false,
  },
  {
    question: "What about returns?",
    answer:
      "Nothing on this page promises investment returns, growth rates, valuations or transaction outcomes. Performance varies and evidence is reviewed case by case.",
    defaultOpen: false,
  },
  {
    question: "How can we discuss a partnership?",
    answer:
      "Conversation routes open only once a staffed, privacy-reviewed intake is verified. You can check current availability through our strategic opportunities contact path.",
    defaultOpen: false,
  },
];

export const RELATED_DESTINATIONS = [
  {
    eyebrow: "Value creation · 01",
    title: "Capital Allocation",
    href: "/our-approach-overview#capital-allocation",
    image: `${IMG_BASE}/related-01-capital-allocation.webp`,
    unpublished: false,
  },
  {
    eyebrow: "Value creation · 02 · Not yet published",
    title: "Shared Strategic\nInfrastructure",
    href: null,
    image: `${IMG_BASE}/related-02-shared-infra.webp`,
    unpublished: true,
  },
  {
    eyebrow: "Value creation · 03",
    title: "Technology Leverage",
    href: "/our-approach-overview#technology-leverage",
    image: `${IMG_BASE}/related-03-tech-leverage.webp`,
    unpublished: false,
  },
  {
    eyebrow: "The eight tests",
    title: "Portfolio Admission\nCriteria",
    href: "/admission-criteria",
    image: `${IMG_BASE}/related-04-admission-criteria.webp`,
    unpublished: false,
  },
];

export const PUBLICATION_RECORD = [
  { term: "Document", detail: "ZM-OA-VC-04" },
  { term: "Route", detail: "Pending registry approval" },
  { term: "Claims review", detail: "Pending" },
  { term: "Status", detail: "Prepared for approval — not live" },
];
