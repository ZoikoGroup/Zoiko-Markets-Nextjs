export const QUICK_ANSWERS = [
  { label: "Is Zoiko Markets a broker?", href: "#are-not" },
  { label: "Is Talvrin a separate company?", href: "#talvrin" },
  { label: "Where can it operate?", href: "#jurisdiction" },
  { label: "Who would I contract with?", href: "#operating-responsibility" },
] as const;

export interface HierarchyLevel {
  id: string;
  levelLabel: string;
  entityName: string;
  tradingBadge?: string;
  descriptionLines: string[];
  badgeText: string;
  badgeVariant: "lilac" | "green" | "white-green";
  isActive?: boolean;
  indentPx: number;
  bgImage: string;
  bgAlt: string;
  logoImage: string;
  logoWidth: number;
  logoHeight: number;
}

export const HIERARCHY_LEVELS: HierarchyLevel[] = [
  {
    id: "level-1",
    levelLabel: "Level 1 · Context",
    entityName: "Zoiko Group",
    descriptionLines: [
      "The wider group context. Group-level governance content doesn’t automatically apply to Zoiko Markets Inc.",
    ],
    badgeText: "Context only",
    badgeVariant: "lilac",
    indentPx: 0,
    bgImage: "/images/corporate-and-regulatory-boundaries/hier-1-bg.webp",
    bgAlt: "A wide valley between snow-capped mountains",
    logoImage: "/images/corporate-and-regulatory-boundaries/hier-1-logo.webp",
    logoWidth: 177,
    logoHeight: 52,
  },
  {
    id: "level-2",
    levelLabel: "Level 2 · Parent",
    entityName: "Zoiko Financial Group Inc.",
    descriptionLines: ["The parent of Zoiko Markets Inc."],
    badgeText: "Published on About Us",
    badgeVariant: "green",
    indentPx: 48,
    bgImage: "/images/corporate-and-regulatory-boundaries/hier-2-bg.webp",
    bgAlt: "A grand courtyard lit at night",
    logoImage: "/images/corporate-and-regulatory-boundaries/hier-2-logo.webp",
    logoWidth: 188,
    logoHeight: 78,
  },
  {
    id: "level-3",
    levelLabel: "Level 3 · Holding company · this page",
    entityName: "Zoiko Markets Inc.",
    descriptionLines: [
      "Specialist markets holding company. Owns, builds, governs and scales markets-",
      "focused businesses.",
    ],
    badgeText: "Published on About Us",
    badgeVariant: "white-green",
    isActive: true,
    indentPx: 96,
    bgImage: "/images/corporate-and-regulatory-boundaries/hier-3-bg.webp",
    bgAlt: "A bright studio office with desks, shelves and a pin board",
    logoImage: "/images/corporate-and-regulatory-boundaries/hier-3-logo.webp",
    logoWidth: 142,
    logoHeight: 49,
  },
  {
    id: "level-4",
    levelLabel: "Level 4 · Flagship",
    entityName: "Talvrin",
    tradingBadge: "trading name",
    descriptionLines: [
      "A trading name of Zoiko Markets. It isn’t presented as a separately",
      "incorporated company.",
    ],
    badgeText: "Published on homepage",
    badgeVariant: "green",
    indentPx: 144,
    bgImage: "/images/corporate-and-regulatory-boundaries/hier-4-bg.webp",
    bgAlt: "Talvrin architectural backdrop",
    logoImage: "/images/corporate-and-regulatory-boundaries/hier-4-logo.webp",
    logoWidth: 174,
    logoHeight: 38,
  },
];

export const WHAT_ZOIKO_MARKETS_IS = [
  ["A specialist markets holding company"],
  ["An owner, builder and steward of markets-focused", "businesses"],
  ["The setter of portfolio-level governance standards"],
  ["The decision-maker for major portfolio and capital", "choices"],
] as const;

export const NOT_THESE_EIGHT = [
  { num: "01", lines: ["Broker-dealer"] },
  { num: "02", lines: ["Investment", "adviser"] },
  { num: "03", lines: ["Asset manager"] },
  { num: "04", lines: ["Exchange"] },
  { num: "05", lines: ["Trading venue"] },
  { num: "06", lines: ["Bank"] },
  { num: "07", lines: ["Custodian"] },
  { num: "08", lines: ["Execution", "service"] },
] as const;

export const MANDATE_CARDS = [
  {
    title: "Market intelligence",
    image: "/images/corporate-and-regulatory-boundaries/mandate-intel.webp",
    alt: "People taking handwritten notes during a session",
    isTall: true,
  },
  {
    title: "Financial data",
    image: "/images/corporate-and-regulatory-boundaries/mandate-data.webp",
    alt: "Financial data visualization workspace",
    isTall: false,
  },
  {
    title: "Workflow technology",
    image: "/images/corporate-and-regulatory-boundaries/mandate-workflow.webp",
    alt: "Hands at a laptop beside a notebook and glasses",
    isTall: false,
  },
  {
    title: "Market connectivity",
    image: "/images/corporate-and-regulatory-boundaries/mandate-connectivity.webp",
    alt: "A neon-lit city street in the rain",
    isTall: false,
  },
  {
    title: "Market infrastructure",
    image: "/images/corporate-and-regulatory-boundaries/mandate-infra.webp",
    alt: "Hand tools laid out on a wooden bench",
    isTall: false,
  },
] as const;

export const WITHIN_HOLDING_ROLE = [
  { verb: "Own", desc: "Hold businesses in the portfolio" },
  { verb: "Build", desc: "Develop new markets-focused businesses" },
  { verb: "Govern", desc: "Set standards and oversee risk" },
  { verb: "Scale", desc: "Help approved businesses grow responsibly" },
] as const;

export const OUTSIDE_HOLDING_ROLE = [
  { verb: "Advise", lines: ["No investment advice"] },
  { verb: "Broker", lines: ["No arranging or dealing in securities"] },
  { verb: "Manage", lines: ["No managing assets or portfolios for", "others"] },
  { verb: "Trade", lines: ["No trading on behalf of clients"] },
  { verb: "Custody", lines: ["No holding client assets"] },
  { verb: "Bank", lines: ["No deposits or lending"] },
  { verb: "Execute", lines: ["No order execution"] },
] as const;

export const OPERATING_OWNERSHIP_PILLS = [
  "Product",
  "Customer terms",
  "Fees",
  "Service boundaries",
] as const;

export const TALVRIN_CARDS = [
  {
    label: "What it is",
    value: "An evidence-linked market research and monitoring concept",
  },
  {
    label: "What it isn’t",
    value: "Investment advice, or a separately incorporated company",
  },
  {
    label: "Coverage and live capability",
    value: "Not claimed beyond verified evidence",
  },
] as const;

export const JURISDICTION_STEPS = [
  {
    num: "1",
    title: "Where the headquarters is",
    lines: [
      "Corporate context only. An address doesn’t prove a registered office or an",
      "authorization.",
    ],
    goldBadge: false,
  },
  {
    num: "2",
    title: "Where users are",
    lines: [
      "Visitors can be anywhere. Reading this site doesn’t mean a service is offered",
      "where you are.",
    ],
    goldBadge: false,
  },
  {
    num: "3",
    title: "Where licensed services are provided",
    lines: [
      "Only where an authorized entity holds the permission. None is listed below",
      "yet.",
    ],
    goldBadge: true,
  },
] as const;

export const AUTHORIZED_TABLE_HEADERS = [
  { label: "Entity name", width: "w-[268.42px]" },
  { label: "Jurisdiction", width: "w-[273.8px]" },
  { label: "Scope", width: "w-[167.19px]" },
  { label: "Status", width: "w-[182.13px]" },
  { label: "Effective date", width: "w-[306.47px]" },
] as const;

export const CLAIM_TAXONOMY = [
  {
    labelLines: ["Corporate fact"],
    quoteLines: [
      "“Zoiko Markets Inc. is",
      "within Zoiko Financial",
      "Group Inc.”",
    ],
    borderTopColor: "#34243D",
    isMutedEmpty: false,
  },
  {
    labelLines: ["Mandate"],
    quoteLines: [
      "“Market intelligence is a",
      "strategic focus area.”",
    ],
    borderTopColor: "#B4965A",
    isMutedEmpty: false,
  },
  {
    labelLines: ["Designed to"],
    quoteLines: [
      "“Talvrin is designed to",
      "support evidence-linked",
      "research.”",
    ],
    borderTopColor: "#6B5A85",
    isMutedEmpty: false,
  },
  {
    labelLines: ["Approved service"],
    quoteLines: ["None published yet."],
    borderTopColor: "#2F7A55",
    isMutedEmpty: true,
  },
  {
    labelLines: ["Excluded regulated", "activity"],
    quoteLines: [
      "“Zoiko Markets does not",
      "provide investment",
      "advice.”",
    ],
    borderTopColor: "#9A3326",
    isMutedEmpty: false,
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Does Zoiko Markets give investment advice?",
    answerLines: [
      "No. Zoiko Markets is a strategic holding company; Talvrin provides market",
      "intelligence and monitoring rather than investment advice.",
    ],
  },
  {
    question: "Who owns Zoiko Markets?",
    answerLines: [
      "Zoiko Markets Inc. is a specialist markets holding company within Zoiko Financial",
      "Group Inc. Ownership percentages aren’t published here.",
    ],
  },
  {
    question: "Is Talvrin a separate legal company?",
    answerLines: [
      "Talvrin is the flagship trading name of Zoiko Markets Inc. It isn’t presented as a separately incorporated company.",
    ],
  },
  {
    question: "What licenses does Zoiko Markets hold?",
    answerLines: [
      "Zoiko Markets Inc. is a specialist markets holding company rather than a regulated operating firm. No regulated licenses or separately authorized entities are listed for publication here.",
    ],
  },
  {
    question: "Are the focus areas live products?",
    answerLines: [
      "No. Descriptions of market intelligence, financial data, workflow technology, market connectivity and market infrastructure represent strategic focus areas unless separately verified as operating capabilities.",
    ],
  },
  {
    question: "Where does Zoiko Markets operate?",
    answerLines: [
      "The location of a corporate headquarters provides corporate context only and does not establish authorization to provide regulated services in any jurisdiction.",
    ],
  },
] as const;

export const RELATED_PAGES = [
  {
    eyebrow: "Governance · 02",
    titleLines: ["Risk & Oversight"],
    descLines: ["Portfolio-level risk", "principles"],
    image: "/images/corporate-and-regulatory-boundaries/related-risk.webp",
    href: "/governance-overview",
    inPreparation: false,
  },
  {
    eyebrow: "Trust · 01",
    titleLines: ["Responsible", "Technology"],
    descLines: ["Page in preparation"],
    image: "/images/corporate-and-regulatory-boundaries/related-resp-tech.webp",
    href: undefined,
    inPreparation: true,
  },
  {
    eyebrow: "Trust · 02",
    titleLines: ["Privacy & Data", "Protection"],
    descLines: ["How personal information is", "approached"],
    image: "/images/corporate-and-regulatory-boundaries/related-privacy.webp",
    href: "/privacy-and-data-protection",
    inPreparation: false,
  },
  {
    eyebrow: "Trust · 03",
    titleLines: ["Security"],
    descLines: ["Principles and evidence", "states"],
    image: "/images/corporate-and-regulatory-boundaries/related-security.webp",
    href: "/security",
    inPreparation: false,
  },
  {
    eyebrow: "Trust · 04",
    titleLines: ["Accessibility"],
    descLines: ["Our approach and design", "target"],
    image:
      "/images/corporate-and-regulatory-boundaries/related-accessibility.webp",
    href: "/accessibility",
    inPreparation: false,
  },
] as const;
