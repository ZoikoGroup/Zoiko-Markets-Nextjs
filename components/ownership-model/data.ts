import type { IconName } from "./icons";

const IMG = "/images/ownership-model";

export type Criterion = {
  number: string;
  slug: string;
  title: string;
  /** Short label used on the hero orbit. */
  shortTitle: string;
  icon: IconName;
  /** One-line question shown on the grid card. */
  summary: string;
  /** Full question shown on the detail row. */
  question: string;
  themes: string[];
  evidence: string[];
  note: string;
  noteIcon?: IconName;
  routes?: string[];
  cardImage: string;
  detailImage: string;
  detailAlt: string;
};

export const criterionId = (c: Pick<Criterion, "number">) => `criterion-${c.number}`;

export const CRITERIA: Criterion[] = [
  {
    number: "01",
    slug: "strategic-fit",
    title: "Strategic fit",
    shortTitle: "Strategic fit",
    icon: "target",
    summary: "Does this strengthen the markets, data, workflow or infrastructure mandate?",
    question: "Does this strengthen the markets, data, workflow or infrastructure mandate?",
    themes: ["Mandate alignment", "The user problem it solves", "Adjacent benefit", "Category overlap"],
    evidence: [
      "A clear description of the product and who relies on it",
      "Where it sits across market intelligence, financial data, workflow technology or market infrastructure",
      "How it complements, rather than duplicates, what the portfolio already does",
    ],
    note: "Out of mandate means out of scope. It isn't a judgment of the business's quality.",
    cardImage: `${IMG}/criteria-card-01-strategic-fit.webp`,
    detailImage: `${IMG}/criterion-01-strategic-fit.webp`,
    detailAlt: "An open-plan office with desks and meeting tables",
  },
  {
    number: "02",
    slug: "regulatory-fit",
    title: "Regulatory fit",
    shortTitle: "Regulatory fit",
    icon: "scale",
    summary: "Can this operate within a clear, governable legal and regulatory posture?",
    question: "Can this operate within a clear, governable legal and regulatory posture?",
    themes: ["Jurisdiction and activity classification", "Licensing needs", "Control feasibility", "Responsible legal owner"],
    evidence: [
      "Where the business operates and how its activities are classified",
      "Any licences, registrations or exemptions it relies on today",
      "Who is accountable for compliance, and how controls are run",
    ],
    note: "No business is cleared automatically, and no license is assumed or asserted.",
    cardImage: `${IMG}/criteria-card-02-regulatory-fit.webp`,
    detailImage: `${IMG}/criterion-02-regulatory-fit.webp`,
    detailAlt: "A grand hall with marble columns and an ornate ceiling",
  },
  {
    number: "03",
    slug: "scalable-economics",
    title: "Scalable economics",
    shortTitle: "Scalable economics",
    icon: "database",
    summary: "Is there a credible path to repeatable, capital-efficient economics?",
    question: "Is there a credible path to repeatable and capital-efficient economics?",
    themes: ["Revenue logic", "Retention", "Cost drivers", "Capital need", "Unit-economics quality"],
    evidence: [
      "How revenue is earned and how repeatable it is",
      "Retention and expansion patterns, described qualitatively",
      "The main cost drivers and the capital needed to grow",
    ],
    note: "A qualitative framework only. We don't publish hurdle rates or valuation thresholds.",
    cardImage: `${IMG}/criteria-card-03-scalable-economics.webp`,
    detailImage: `${IMG}/criterion-03-scalable-economics.webp`,
    detailAlt: "A planning desk with a laptop, calendar pages and a wristwatch",
  },
  {
    number: "04",
    slug: "defensible-ip",
    title: "Defensible IP / data advantage",
    shortTitle: "IP / data advantage",
    icon: "key",
    summary: "Can it gain advantage from protected technology, data or know-how?",
    question: "Can the business gain advantage from protected technology, data or know-how?",
    themes: ["IP chain of title", "Data source rights", "Differentiated workflows", "Rights restrictions"],
    evidence: [
      "Who owns the code, models and other IP, and how that was established",
      "The rights attached to each data source, including any restrictions",
      "What is genuinely hard for others to replicate",
    ],
    note: "Unlicensed scraping and unverified “proprietary” datasets don't count as an advantage.",
    noteIcon: "ban",
    cardImage: `${IMG}/criteria-card-04-defensible-ip.webp`,
    detailImage: `${IMG}/criterion-04-defensible-ip.webp`,
    detailAlt: "Close-up of code on a computer screen",
  },
  {
    number: "05",
    slug: "technology-leverage",
    title: "Technology leverage",
    shortTitle: "Technology leverage",
    icon: "cpu",
    summary: "Can it benefit from, or contribute to, shared Zoiko technology?",
    question: "Can it benefit from, or contribute to, shared Zoiko technology?",
    themes: ["Architecture interoperability", "Security fit", "Service ownership", "Technical debt"],
    evidence: [
      "A high-level view of the architecture and its main dependencies",
      "Security practices and how services are owned and run",
      "Known technical debt and the plan to address it",
    ],
    note: "Interoperability potential is assessed. We don't presume shared APIs exist or are ready to deploy.",
    cardImage: `${IMG}/criteria-card-05-technology-leverage.webp`,
    detailImage: `${IMG}/criterion-05-technology-leverage.webp`,
    detailAlt: "A workstation with two monitors in a dim room",
  },
  {
    number: "06",
    slug: "portfolio-synergy",
    title: "Portfolio synergy",
    shortTitle: "Portfolio synergy",
    icon: "network",
    summary: "Does it improve distribution, data, infrastructure, customers or optionality?",
    question: "Does it improve distribution, data, infrastructure, customers or optionality?",
    themes: ["A specific synergy mechanism", "Dependencies", "Conflict checks"],
    evidence: [
      "A specific, testable way the business and the portfolio help each other",
      "Any dependencies that synergy would create",
      "Potential conflicts with existing portfolio businesses or customers",
    ],
    note: "Cross-portfolio access is never assumed without contracts in place.",
    cardImage: `${IMG}/criteria-card-06-portfolio-synergy.webp`,
    detailImage: `${IMG}/criterion-06-portfolio-synergy.webp`,
    detailAlt: "A team working together on laptops around a shared table",
  },
  {
    number: "07",
    slug: "risk-adjusted-return",
    title: "Risk-adjusted return",
    shortTitle: "Risk-adjusted return",
    icon: "trendingUp",
    summary: "Is value proportionate to execution, regulatory and capital risk?",
    question: "Is value proportionate to execution, regulatory and capital risk?",
    themes: ["Scenario assumptions", "Evidence quality", "Downside controls", "Concentration risk"],
    evidence: [
      "The assumptions behind each scenario, and how well they are evidenced",
      "Controls that limit the downside",
      "Concentration across customers, suppliers or markets",
    ],
    note: "We don't project, promise or target returns on this page.",
    cardImage: `${IMG}/criteria-card-07-risk-adjusted-return.webp`,
    detailImage: `${IMG}/criterion-07-risk-adjusted-return.webp`,
    detailAlt: "Mist rolling over forested mountains, in black and white",
  },
  {
    number: "08",
    slug: "ownership-clarity",
    title: "Ownership clarity",
    shortTitle: "Ownership clarity",
    icon: "building",
    summary: "Why should Zoiko Markets build, own, partner with or acquire this business?",
    question: "Why should Zoiko Markets build, own, partner with or acquire this business?",
    routes: ["Build", "Own", "Partner", "Acquire"],
    themes: ["Decision rights", "Role rationale", "Governance line", "Alternative deal models"],
    evidence: [
      "Why ownership, rather than partnership, would add value, or the reverse",
      "How decision rights and governance would work in practice",
      "Alternative structures worth considering",
    ],
    note: "A partnership inquiry is not an acquisition offer, and the two aren't treated as the same.",
    cardImage: `${IMG}/criteria-card-08-ownership-clarity.webp`,
    detailImage: `${IMG}/criterion-08-ownership-clarity.webp`,
    detailAlt: "A team meeting in a glass-walled boardroom",
  },
];

/** In-page anchors shared across sections. */
export const ANCHORS = {
  criteria: "criteria",
  reviewPathway: "review-pathway",
  prepChecklist: "prep-checklist",
  scenarios: "scenarios",
  eligibility: "eligibility-boundary",
  nextSteps: "next-steps",
  inquiry: "inquiry",
} as const;

export const IMAGES = IMG;
