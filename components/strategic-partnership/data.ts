import type { BadgeTone } from "./ui";

export const IMG_BASE = "/images/strategic-partnership";

export type HeroSlice = {
  id: string;
  number: string;
  title: string;
  caption: string;
  image: string;
  targetAnchor: string;
};

export const HERO_SLICES: HeroSlice[] = [
  {
    id: "data",
    number: "01",
    title: "Data",
    caption: "Licensed, well-sourced market information",
    image: `${IMG_BASE}/hero-slice-01-data.webp`,
    targetAnchor: "#category-data",
  },
  {
    id: "technology",
    number: "02",
    title: "Technology",
    caption: "Tools and interfaces built alongside portfolio systems",
    image: `${IMG_BASE}/hero-slice-02-technology.webp`,
    targetAnchor: "#category-technology",
  },
  {
    id: "infrastructure",
    number: "03",
    title: "Infrastructure",
    caption: "Integration and operational resilience",
    image: `${IMG_BASE}/hero-slice-03-infrastructure.webp`,
    targetAnchor: "#category-infrastructure",
  },
  {
    id: "distribution",
    number: "04",
    title: "Distribution",
    caption: "Commercial partners with aligned customers and markets",
    image: `${IMG_BASE}/hero-slice-04-distribution.webp`,
    targetAnchor: "#category-distribution",
  },
  {
    id: "research",
    number: "05",
    title: "Research",
    caption: "Organizations collaborating on governed evidence",
    image: `${IMG_BASE}/hero-slice-05-research.webp`,
    targetAnchor: "#category-research",
  },
];

export const PAGE_STATUS_ITEMS: {
  label: string;
  tone: BadgeTone;
  hollowDot?: boolean;
  copy: string;
}[] = [
  {
    label: "Published positioning",
    tone: "janna",
    copy: "Zoiko Markets names data, infrastructure, distribution, research and technology partnerships as part of its approach.",
  },
  {
    label: "Proposed",
    tone: "lilac",
    copy: "The lifecycle, criteria and diagrams on this page are proposed designs.",
  },
  {
    label: "Not verified",
    tone: "gray",
    hollowDot: true,
    copy: "No partners, agreements, APIs or live intake are claimed.",
  },
];

export const AUDIENCE_PATHWAYS = [
  {
    role: "Data provider",
    question: "Could our licensed data improve portfolio products?",
    image: `${IMG_BASE}/pathway-01-data.webp`,
    href: "#category-data",
  },
  {
    role: "Technology or API partner",
    question: "How would interoperability be evaluated?",
    image: `${IMG_BASE}/pathway-02-tech.webp`,
    href: "#category-technology",
  },
  {
    role: "Distribution partner",
    question: "Is there customer and market alignment?",
    image: `${IMG_BASE}/pathway-03-distribution.webp`,
    href: "#category-distribution",
  },
  {
    role: "Research organization",
    question: "Can evidence or research be collaborative?",
    image: `${IMG_BASE}/pathway-04-research.webp`,
    href: "#category-research",
  },
  {
    role: "Founder or operator",
    question: "Partnership, or portfolio admission?",
    image: `${IMG_BASE}/pathway-05-founder.webp`,
    href: "#partnership-vs-acquisition",
  },
  {
    role: "Legal, privacy or security",
    question: "What's exposed publicly, and what's gated?",
    image: `${IMG_BASE}/pathway-06-legal.webp`,
    href: "#diligence-gates",
  },
];

export const PARTNERSHIP_CATEGORIES = [
  {
    id: "category-data",
    number: "01",
    title: "Data",
    description:
      "Licensed market information that could improve portfolio products.",
    diligenceFocus: "Quality, rights, provenance",
    badge: "Exploratory",
    image: `${IMG_BASE}/hero-slice-01-data.webp`,
    alt: "Lines of code on a dark computer screen",
    colSpan: 2 as const,
  },
  {
    id: "category-technology",
    number: "02",
    title: "Technology",
    description:
      "Tools and interfaces that could work alongside portfolio systems.",
    diligenceFocus: "Interoperability, security, ownership",
    badge: "Exploratory · no live connector",
    image: `${IMG_BASE}/category-02-technology.webp`,
    alt: "A computer screen glowing in a dark room",
    colSpan: 2 as const,
  },
  {
    id: "category-infrastructure",
    number: "03",
    title: "Infrastructure",
    description:
      "Integration or resilience that could add operational value.",
    diligenceFocus: "Operating boundaries, verification",
    badge: "Exploratory",
    image: `${IMG_BASE}/category-03-infrastructure.webp`,
    alt: "A black-and-white city skyline at night",
    colSpan: 2 as const,
  },
  {
    id: "category-distribution",
    number: "04",
    title: "Distribution",
    description:
      "Commercial partners with aligned customers and markets.",
    diligenceFocus: "Co-selling limits, compliance",
    badge: "Exploratory · no guaranteed reach",
    image: `${IMG_BASE}/category-04-distribution.webp`,
    alt: "A team talking around desks in an open office",
    colSpan: 3 as const,
  },
  {
    id: "category-research",
    number: "05",
    title: "Research",
    description:
      "Organizations that could collaborate on governed evidence.",
    diligenceFocus: "IP, methodology, attribution",
    badge: "Exploratory",
    image: `${IMG_BASE}/category-05-research.webp`,
    alt: "An open book lying on green grass",
    colSpan: 3 as const,
  },
];

export const PARTNER_BRINGS = [
  "Licensed data or research",
  "Technology or infrastructure",
  "Market access and customers",
  "Specialist know-how",
];

export const PORTFOLIO_OFFERS = [
  "A focused markets mandate",
  "A long-term ownership perspective",
  "Governance and evidence discipline",
  "Relevance across specialist businesses",
];

export const STRATEGIC_FIT_CRITERIA = [
  {
    number: "01",
    title: "Relevance to the markets mandate",
    subtitle: "Does it serve market participants?",
  },
  {
    number: "02",
    title: "Rights and permissions",
    subtitle: "Can each side lawfully share what it brings?",
  },
  {
    number: "03",
    title: "Operational feasibility",
    subtitle: "Can it actually work, securely?",
  },
  {
    number: "04",
    title: "Long-term capability",
    subtitle: "Does it build something useful that lasts?",
  },
  {
    number: "05",
    title: "Appropriate review",
    subtitle: "Have legal, privacy and security looked at it?",
  },
];

export const COMPARISON_PARTNERSHIP = [
  { term: "Ownership", detail: "No change in ownership" },
  { term: "Autonomy", detail: "Both sides stay independent" },
  { term: "Aim", detail: "A shared capability or outcome" },
  { term: "Start here", detail: "This page" },
];

export const COMPARISON_ACQUISITION = [
  { term: "Ownership", detail: "Zoiko Markets would own or co-own" },
  {
    term: "Autonomy",
    detail: "Operating autonomy within common governance",
  },
  { term: "Aim", detail: "Long-term enterprise value" },
  { term: "Start here", detail: "Portfolio Admission Criteria" },
];

export const DECISION_OWNERSHIP_SPLIT = [
  {
    actor: "HOLDING\nCOMPANY",
    badgeClass: "bg-[#34243D] text-[#E9DBB9]",
    copy: "Strategic fit, governance standards and portfolio-level conflicts",
  },
  {
    actor: "OPERATING\nCOMPANY",
    badgeClass: "bg-[#B4965A] text-[#150C1B]",
    copy: "Whether and how its product uses a partnership, and integration",
  },
  {
    actor: "PARTNER",
    badgeClass:
      "border border-[#DDD3E3] bg-[#F7F3F8] text-[#34243D]",
    copy: "Its own data, technology, rights and obligations",
  },
];

export const LIFECYCLE_STAGES = [
  { number: "1", title: "Explore", subtitle: "Is there a shared problem?" },
  { number: "2", title: "Qualify", subtitle: "Fit with the mandate" },
  {
    number: "3",
    title: "Diligence",
    subtitle: "Rights, security, regulation",
  },
  { number: "4", title: "Agree", subtitle: "Written terms, if any" },
  {
    number: "5",
    title: "Pilot",
    subtitle: "Small and reversible",
    highlighted: true,
  },
  { number: "6", title: "Review", subtitle: "Renew, change or end" },
];

export const DILIGENCE_GATES = [
  {
    gate: "GATE 1",
    title: "Data rights, licensing and IP",
    image: `${IMG_BASE}/gate-01-data-rights.webp`,
    alt: "A leather notebook on a dark table beside small bowls",
    items: [
      "Who owns it, and under what licence",
      "Permitted use and redistribution",
      "Attribution and methodology",
    ],
  },
  {
    gate: "GATE 2",
    title: "Security, privacy and access",
    image: `${IMG_BASE}/gate-02-security.webp`,
    alt: "Seen from above, a person working at a laptop beside glasses and a coffee",
    items: [
      "Least-privilege access",
      "Personal data minimized and protected",
      "Security review before any connection",
    ],
  },
  {
    gate: "GATE 3",
    title: "Regulatory and jurisdiction",
    image: `${IMG_BASE}/gate-03-regulatory.webp`,
    alt: "A grand hall with tall columns and a decorated ceiling",
    items: [
      "Activities checked by counsel",
      "Market-by-market, never assumed",
      "No inferred permission or licence",
    ],
  },
];

export const EMPTY_WALL_CHECKS = [
  "Written permission to display",
  "A named owner and review date",
  "Removed automatically when it expires",
];

export const POSSIBLE_ANSWERS: {
  title: string;
  subtitle: string;
  tone: BadgeTone;
  hollowDot?: boolean;
}[] = [
  {
    title: "Proceed to diligence",
    subtitle: "Fit looks promising",
    tone: "green",
  },
  {
    title: "Revise and revisit",
    subtitle: "Promising, not yet ready",
    tone: "lilac",
  },
  {
    title: "Decline",
    subtitle: "Not a fit right now",
    tone: "gray",
    hollowDot: true,
  },
];

export const FAQS = [
  {
    question: "What kinds of partnerships does Zoiko Markets consider?",
    answer:
      "Data, technology, infrastructure, distribution and research relationships, where they strengthen the markets portfolio.",
    defaultOpen: true,
  },
  {
    question: "Who are your current partners?",
    answer:
      "No partners, agreements or endorsements are published on this page. Any would be shown only with permission and evidence.",
    defaultOpen: true,
  },
  {
    question: "Can I apply to become a partner?",
    answer:
      "Not yet. The partnership inquiry will open only once it's approved, staffed and privacy-reviewed.",
    defaultOpen: true,
  },
  {
    question: "Is partnership the same as being acquired?",
    answer:
      "No. In a partnership both sides remain independent with no change in ownership. Acquisition is evaluated separately under Portfolio Admission Criteria.",
    defaultOpen: false,
  },
  {
    question: "Do you offer live APIs or connectors?",
    answer:
      "No live APIs, connectors or product integrations are claimed on this page. Any technical connection would follow diligence and written terms.",
    defaultOpen: false,
  },
  {
    question: "Would a partnership guarantee distribution?",
    answer:
      "No. Every relationship is exploratory and scoped case by case, with co-selling and distribution boundaries agreed in writing.",
    defaultOpen: false,
  },
  {
    question: "Is Zoiko Markets a financial services provider?",
    answer:
      "No. Zoiko Markets is a strategic holding company, not a broker, exchange, custodian or investment advisor.",
    defaultOpen: false,
  },
];

export const RELATED_PATHWAYS = [
  {
    eyebrow: "Admission & Growth · 01",
    title: "Portfolio Admission Criteria",
    subtitle: "Eight factors behind portfolio choices",
    image: `${IMG_BASE}/related-01-admission.webp`,
    href: "/admission-criteria",
  },
  {
    eyebrow: "Admission & Growth · 02",
    title: "Scaling Businesses",
    subtitle: "Five enterprise-value levers",
    image: `${IMG_BASE}/related-02-scaling.webp`,
    href: "/value-creation",
  },
  {
    eyebrow: "Opportunities · 01",
    title: "Strategic Partnerships\n(intake)",
    subtitle: "Page in preparation",
    image: `${IMG_BASE}/related-03-intake.webp`,
    href: null,
    inPrep: true,
  },
  {
    eyebrow: "Opportunities · 02",
    title: "Portfolio / Acquisition\nOpportunities",
    subtitle: "Bring a business into the portfolio",
    image: `${IMG_BASE}/related-04-opportunities.webp`,
    href: "/contact",
  },
];
