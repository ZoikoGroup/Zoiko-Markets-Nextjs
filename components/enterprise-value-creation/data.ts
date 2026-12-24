export interface HeroBentoCard {
  num: string;
  title: string;
  href: string;
  image: string;
  alt: string;
  colSpanClass: string;
  roundedClass: string;
  contentPaddingClass: string;
}

export const HERO_BENTO_CARDS: HeroBentoCard[] = [
  {
    num: "01",
    title: "Product\nquality",
    href: "#lever-01",
    image: "/images/enterprise-value-creation/hero-01-product-quality.webp",
    alt: "Team collaborating on product design and code",
    colSpanClass: "sm:col-span-2",
    roundedClass: "rounded-[22px]",
    contentPaddingClass: "px-[16px] py-[14px]",
  },
  {
    num: "02",
    title: "Distribution",
    href: "#lever-02",
    image: "/images/enterprise-value-creation/hero-02-distribution.webp",
    alt: "Bridge spanning water at dusk",
    colSpanClass: "sm:col-span-2",
    roundedClass: "rounded-[22px]",
    contentPaddingClass: "px-[16px] py-[14px]",
  },
  {
    num: "03",
    title: "Economics",
    href: "#lever-03",
    image: "/images/enterprise-value-creation/hero-03-economics.webp",
    alt: "Person reviewing unit economics notes by laptop",
    colSpanClass: "sm:col-span-2",
    roundedClass: "rounded-[22px]",
    contentPaddingClass: "px-[16px] py-[14px]",
  },
  {
    num: "04",
    title: "Defensibility",
    href: "#lever-04",
    image: "/images/enterprise-value-creation/hero-04-defensibility.webp",
    alt: "Structured everyday personal items on a dark surface",
    colSpanClass: "sm:col-span-3",
    roundedClass: "rounded-[22px] sm:rounded-[22px_22px_22px_90px]",
    contentPaddingClass: "py-[14px] pr-[16px] pl-[28px] sm:pl-[40px]",
  },
  {
    num: "05",
    title: "Strategic options",
    href: "#lever-05",
    image: "/images/enterprise-value-creation/hero-05-strategic-options.webp",
    alt: "Green valley opening toward snow-capped peaks",
    colSpanClass: "sm:col-span-3",
    roundedClass: "rounded-[22px] sm:rounded-[22px_22px_90px_22px]",
    contentPaddingClass: "px-[16px] py-[14px]",
  },
];

export interface FiveLeverSummary {
  num: string;
  title: string;
  subtitle: string;
  href: string;
  icon: string;
}

export const FIVE_LEVERS_SUMMARY: FiveLeverSummary[] = [
  {
    num: "01",
    title: "Product quality",
    subtitle: "Products customers can trust",
    href: "#lever-01",
    icon: "/images/enterprise-value-creation/icon-lever-01-quality.svg",
  },
  {
    num: "02",
    title: "Distribution",
    subtitle: "Reaching the right customers",
    href: "#lever-02",
    icon: "/images/enterprise-value-creation/icon-lever-02-distribution.svg",
  },
  {
    num: "03",
    title: "Business economics",
    subtitle: "Revenue that can last",
    href: "#lever-03",
    icon: "/images/enterprise-value-creation/icon-lever-03-economics.svg",
  },
  {
    num: "04",
    title: "Defensibility",
    subtitle: "Advantages that endure",
    href: "#lever-04",
    icon: "/images/enterprise-value-creation/icon-lever-04-defensibility.svg",
  },
  {
    num: "05",
    title: "Strategic options",
    subtitle: "Room to choose later",
    href: "#lever-05",
    icon: "/images/enterprise-value-creation/icon-lever-05-options.svg",
  },
];

export interface OutcomeChainStep {
  num: string;
  title: string;
  description: string;
  highlighted?: boolean;
}

export const OUTCOME_CHAIN_STEPS: OutcomeChainStep[] = [
  {
    num: "1",
    title: "Inputs",
    description: "Capital, governance and shared capabilities",
  },
  {
    num: "2",
    title: "Operating activities",
    description: "Teams improve product, reach and economics",
  },
  {
    num: "3",
    title: "Evidence",
    description: "Dated, owned signals of what changed",
  },
  {
    num: "4",
    title: "Business decisions",
    description: "Support, scale, partner, hold or exit",
    highlighted: true,
  },
];

export interface StrategicOptionPill {
  label: string;
  dark: boolean;
}

export interface LeverDepthItem {
  id: string;
  num: string;
  eyebrow: string;
  title: string;
  imageFirst: boolean;
  mainImage: string;
  mainAlt: string;
  insetImage: string;
  insetAlt: string;
  bullets?: string[];
  optionsIntro?: string;
  optionsPills?: StrategicOptionPill[];
  boundaryNotice: string;
}

export const LEVERS_IN_DEPTH: LeverDepthItem[] = [
  {
    id: "lever-01",
    num: "01",
    eyebrow: "Product quality and customer value",
    title: "Products customers can trust",
    imageFirst: true,
    mainImage: "/images/enterprise-value-creation/lever-01-main.webp",
    mainAlt: "A bright studio with desks, shelves and a pin board of sketches",
    insetImage: "/images/enterprise-value-creation/lever-01-inset.webp",
    insetAlt: "Team workshopping product workflows on a board",
    bullets: [
      "Customer discovery before building",
      "Release quality and usability",
      "Feedback and validation cycles",
      "A considered, accessible experience",
    ],
    boundaryNotice: "No satisfaction scores or quality ratings are claimed.",
  },
  {
    id: "lever-02",
    num: "02",
    eyebrow: "Distribution and partnerships",
    title: "Reaching the right customers",
    imageFirst: false,
    mainImage: "/images/enterprise-value-creation/lever-02-main.webp",
    mainAlt: "A long bridge lit at dusk over a calm river",
    insetImage: "/images/enterprise-value-creation/lever-02-inset.webp",
    insetAlt: "Two leaders discussing distribution partnerships",
    bullets: [
      "Channels that fit the product",
      "Disciplined customer acquisition",
      "Enterprise alliances where they make sense",
      "Clear route-to-market boundaries",
    ],
    boundaryNotice:
      "No partner logos or badges are shown without written permission.",
  },
  {
    id: "lever-03",
    num: "03",
    eyebrow: "Unit economics and durable revenue",
    title: "Revenue that can last",
    imageFirst: true,
    mainImage: "/images/enterprise-value-creation/lever-03-main.webp",
    mainAlt: "Hands taking notes in a notebook beside a laptop",
    insetImage: "/images/enterprise-value-creation/lever-03-inset.webp",
    insetAlt: "Team reviewing structured operating figures",
    bullets: [
      "Pricing discipline",
      "Customer retention",
      "Cost to deliver",
      "Capital efficiency",
    ],
    boundaryNotice:
      "No revenue, ARR, EBITDA or ROIC figures are published until finance approves a source.",
  },
  {
    id: "lever-04",
    num: "04",
    eyebrow: "Defensibility and evidence",
    title: "Advantages that endure",
    imageFirst: false,
    mainImage: "/images/enterprise-value-creation/lever-04-main.webp",
    mainAlt: "A wallet, phone and other personal items laid out on a dark surface",
    insetImage: "/images/enterprise-value-creation/lever-04-inset.webp",
    insetAlt: "Engineer checking security and operational controls",
    bullets: [
      "Clear data rights",
      "Proprietary know-how",
      "Security built in",
      "Products embedded in real workflows",
    ],
    boundaryNotice:
      "Designed protections aren’t presented as legally verified assets.",
  },
  {
    id: "lever-05",
    num: "05",
    eyebrow: "Long-term strategic options",
    title: "Room to choose later",
    imageFirst: true,
    mainImage: "/images/enterprise-value-creation/lever-05-main.webp",
    mainAlt: "A green valley opening up between snow-capped mountains",
    insetImage: "/images/enterprise-value-creation/lever-05-inset.webp",
    insetAlt: "Focused review of long-term strategic pathways",
    optionsIntro: "Possible ownership decisions, not commitments:",
    optionsPills: [
      { label: "Build", dark: true },
      { label: "Scale", dark: false },
      { label: "Partner", dark: true },
      { label: "Acquire", dark: false },
      { label: "Hold", dark: true },
      { label: "Exit", dark: false },
    ],
    boundaryNotice: "No timing or transactions are promised.",
  },
];

export interface DecisionRightRow {
  area: string;
  holdingCompany: string;
  operatingCompany: string;
}

export const DECISION_RIGHTS_ROWS: DecisionRightRow[] = [
  {
    area: "Capital",
    holdingCompany: "Allocates and reviews",
    operatingCompany: "Proposes and uses",
  },
  {
    area: "Risk and governance",
    holdingCompany: "Sets standards",
    operatingCompany: "Applies and evidences them",
  },
  {
    area: "Shared infrastructure",
    holdingCompany: "Provides where it fits",
    operatingCompany: "Validates fit and adopts",
  },
  {
    area: "Portfolio standards",
    holdingCompany: "Defines them",
    operatingCompany: "Meets them",
  },
  {
    area: "Customer knowledge",
    holdingCompany: "Learns from it",
    operatingCompany: "Owns it",
  },
  {
    area: "Product choices",
    holdingCompany: "Reviews material risk",
    operatingCompany: "Decides",
  },
  {
    area: "Day-to-day execution",
    holdingCompany: "Not involved",
    operatingCompany: "Leads",
  },
];

export interface LifecycleStage {
  num: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  goldBadge?: boolean;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    num: "1",
    title: "Assess",
    description: "Understand the business, its market and its risks.",
    image: "/images/enterprise-value-creation/lifecycle-01-assess.webp",
    alt: "Assessing business fundamentals and market positioning",
  },
  {
    num: "2",
    title: "Prioritize",
    description: "Choose the levers that matter most now.",
    image: "/images/enterprise-value-creation/lifecycle-02-prioritize.webp",
    alt: "Prioritizing highest-impact value creation levers",
  },
  {
    num: "3",
    title: "Support",
    description: "Apply capital, capabilities and expertise.",
    image: "/images/enterprise-value-creation/lifecycle-03-support.webp",
    alt: "Supporting operating teams with shared capabilities",
  },
  {
    num: "4",
    title: "Review",
    description: "Check evidence against what was intended.",
    image: "/images/enterprise-value-creation/lifecycle-04-review.webp",
    alt: "Reviewing dated evidence against intentions",
  },
  {
    num: "5",
    title: "Decide",
    description: "Continue, change course or choose another option.",
    image: "/images/enterprise-value-creation/lifecycle-05-decide.webp",
    alt: "Making informed portfolio ownership decisions",
    goldBadge: true,
  },
];

export interface SharedCatalogItem {
  title: string;
  badge: string;
  icon: string;
  spanFull?: boolean;
}

export const SHARED_CATALOG_ITEMS: SharedCatalogItem[] = [
  {
    title: "Technology",
    badge: "Adopt per business",
    icon: "/images/enterprise-value-creation/icon-cap-01-tech.svg",
  },
  {
    title: "Cloud",
    badge: "Adopt per business",
    icon: "/images/enterprise-value-creation/icon-cap-02-cloud.svg",
  },
  {
    title: "Identity",
    badge: "Adopt per business",
    icon: "/images/enterprise-value-creation/icon-cap-03-identity.svg",
  },
  {
    title: "Security",
    badge: "Baseline expected",
    icon: "/images/enterprise-value-creation/icon-cap-04-security.svg",
  },
  {
    title: "Data",
    badge: "Adopt per business",
    icon: "/images/enterprise-value-creation/icon-cap-05-data.svg",
  },
  {
    title: "Architecture",
    badge: "Adopt per business",
    icon: "/images/enterprise-value-creation/icon-cap-06-architecture.svg",
  },
  {
    title: "Developer capabilities",
    badge: "Adopt per business",
    icon: "/images/enterprise-value-creation/icon-cap-07-developer.svg",
    spanFull: true,
  },
];

export interface EvidenceRecordItem {
  label: string;
  description: string;
}

export const EVIDENCE_RECORD_ITEMS: EvidenceRecordItem[] = [
  { label: "Source timestamp", description: "When the figure was taken" },
  { label: "Owner", description: "Who answers for it" },
  { label: "Method", description: "How it was measured" },
  { label: "Comparison period", description: "What it’s compared with" },
  { label: "Approval state", description: "Who signed it off" },
  { label: "Correction", description: "How errors are fixed" },
  { label: "Expiry", description: "When it must be withdrawn" },
];

export interface TradeoffCard {
  leftLabel: string;
  rightLabel: string;
  description: string;
  image: string;
  alt: string;
}

export const TRADEOFF_CARDS: TradeoffCard[] = [
  {
    leftLabel: "Scale",
    rightLabel: "Autonomy",
    description: "Shared standards can slow teams that need to move fast.",
    image: "/images/enterprise-value-creation/tradeoff-01-scale.webp",
    alt: "Balancing shared portfolio standards with local speed",
  },
  {
    leftLabel: "Efficiency",
    rightLabel: "Complexity",
    description: "Shared services save effort but add dependencies.",
    image: "/images/enterprise-value-creation/tradeoff-02-efficiency.webp",
    alt: "Balancing shared efficiency against operational dependencies",
  },
  {
    leftLabel: "Growth",
    rightLabel: "Risk",
    description: "Moving faster can mean taking on more risk.",
    image: "/images/enterprise-value-creation/tradeoff-03-growth.webp",
    alt: "Managing growth pace alongside operational risk",
  },
  {
    leftLabel: "Technology",
    rightLabel: "Real utility",
    description:
      "New technology only matters if customers actually benefit.",
    image: "/images/enterprise-value-creation/tradeoff-04-technology.webp",
    alt: "Prioritizing customer benefit over novelty in technology",
  },
];

export interface TalvrinQualifier {
  term: string;
  details: string;
}

export const TALVRIN_QUALIFIERS: TalvrinQualifier[] = [
  {
    term: "Shown here",
    details: "A conceptual illustration of evidence-led research",
  },
  {
    term: "Not shown",
    details: "Commercial results, customer counts or performance metrics",
  },
  {
    term: "Other businesses",
    details: "Not portrayed as launched",
  },
];

export interface EvFaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const EV_FAQ_ITEMS: EvFaqItem[] = [
  {
    question: "Why active ownership?",
    answer:
      "Because capital, governance and shared capabilities can help specialist teams build stronger, more durable businesses than they might alone.",
    defaultOpen: true,
  },
  {
    question: "Who decides?",
    answer:
      "Zoiko Markets leads capital, governance, infrastructure and portfolio standards. Operating companies lead customer knowledge, product choices and day-to-day execution.",
    defaultOpen: true,
  },
  {
    question: "How is value measured?",
    answer:
      "Every measurable claim must carry seven evidence fields—source timestamp, owner, method, comparison period, approval state, correction path and expiry—before it can be published.",
  },
  {
    question: "What about returns?",
    answer:
      "Business performance varies and this page does not promise investment returns, acquisitions, growth or specific commercial results.",
  },
  {
    question: "How do I discuss a partnership?",
    answer:
      "A staffed, privacy-reviewed partnership route is not yet open through this website; please avoid submitting confidential business plans or personal data until a confirmed channel is published.",
  },
];
