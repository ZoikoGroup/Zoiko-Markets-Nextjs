export interface HeroEmphasizesItem {
  key: "legal" | "privacy" | "security" | "evidence" | "model" | "strategic";
  label: string;
}

export interface GovernancePillarLink {
  num: string;
  label: string;
  href: string;
}

export interface AudienceOption {
  id: string;
  label: string;
  question: string;
  links: { label: string; href: string }[];
}

export interface QuickAnswerColumn {
  badge: string;
  image: string;
  alt: string;
  items: string[];
  variant: "dark" | "light";
}

export interface StructurePillarCard {
  num: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  image: string;
  alt: string;
  wide: boolean;
}

export interface LifecycleStage {
  num: string;
  title: string;
  description: string;
  highlightLightCircle?: boolean;
}

export interface AdmissionCriterion {
  num: string;
  title: string;
  dark: boolean;
}

export interface RiskDomainItem {
  key: "legal" | "security" | "privacy" | "data" | "model" | "resilience" | "commercial";
  title: string;
  lines: string[];
  wide?: boolean;
}

export interface BoundaryEntityStep {
  term: string;
  name: string;
  variant: "normal" | "active" | "future";
}

export interface MatrixRowItem {
  label: string;
  cx: number;
  tone: "plum" | "gold" | "dark";
}

export interface TrustDocumentCard {
  key: "legal" | "privacy" | "security" | "accessibility";
  title: string;
  description: string;
  href: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface RelatedGovernanceCard {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href?: string;
  inPreparation?: boolean;
}

export const HERO_EMPHASIZES: HeroEmphasizesItem[] = [
  { key: "legal", label: "Legal and regulatory fit" },
  { key: "privacy", label: "Privacy" },
  { key: "security", label: "Security" },
  { key: "evidence", label: "Evidence quality" },
  { key: "model", label: "Model risk" },
  { key: "strategic", label: "Sound strategic decisions" },
];

export const HERO_PILLAR_LINKS: GovernancePillarLink[] = [
  { num: "01", label: "Portfolio stewardship", href: "#pillars" },
  { num: "02", label: "Capital allocation", href: "#pillars" },
  { num: "03", label: "Governance & risk\noversight", href: "#risk-domains" },
  { num: "04", label: "Shared strategic\ninfrastructure", href: "#matrix" },
  { num: "05", label: "Enterprise-value creation", href: "#pillars" },
];

export const AUDIENCE_OPTIONS: AudienceOption[] = [
  {
    id: "inst",
    label: "Institutional prospect",
    question: "“Who is accountable for portfolio-wide decisions and\nrisk?”",
    links: [
      { label: "Who governs what", href: "#quick-answer" },
      { label: "Risk domains and ownership", href: "#risk-domains" },
      { label: "Company boundaries", href: "#boundaries" },
    ],
  },
  {
    id: "found",
    label: "Founder or candidate",
    question: "“What questions matter before a business joins the portfolio?”",
    links: [
      { label: "Eight admission questions", href: "#admission" },
      { label: "Portfolio oversight lifecycle", href: "#lifecycle" },
      { label: "What stays local", href: "#matrix" },
    ],
  },
  {
    id: "tech",
    label: "Data or tech partner",
    question: "“What evidence expectations govern technology and data?”",
    links: [
      { label: "Technology commitments", href: "#responsible-tech" },
      { label: "Decision records", href: "#records" },
      { label: "Shared strategic infrastructure", href: "#pillars" },
    ],
  },
  {
    id: "legal",
    label: "Legal or compliance",
    question: "“Which activities stay outside the holding company boundary?”",
    links: [
      { label: "Company boundaries", href: "#boundaries" },
      { label: "Trust and policy pages", href: "#documents" },
      { label: "Risk domains and ownership", href: "#risk-domains" },
    ],
  },
  {
    id: "media",
    label: "Media or research",
    question: "“Where are published governance notes and scope limits?”",
    links: [
      { label: "Publishing and review", href: "#status" },
      { label: "Governance FAQs", href: "#faq" },
      { label: "Trust and policy pages", href: "#documents" },
    ],
  },
  {
    id: "op",
    label: "Portfolio operator",
    question: "“How are portfolio standards balanced with local autonomy?”",
    links: [
      { label: "Centralize or delegate", href: "#matrix" },
      { label: "Who governs what", href: "#quick-answer" },
      { label: "Decision records", href: "#records" },
    ],
  },
];

export const QUICK_ANSWER_COLUMNS: QuickAnswerColumn[] = [
  {
    badge: "Zoiko Markets governs",
    image: "/images/governance-overview/hero-bg.webp",
    alt: "A bright meeting room with a long table and chairs",
    items: [
      "Portfolio-wide governance\nstandards",
      "Risk principles and oversight",
      "Capital allocation and ownership\ndecisions",
      "Shared strategic infrastructure",
    ],
    variant: "dark",
  },
  {
    badge: "Operating businesses own",
    image: "/images/governance-overview/quick-op.webp",
    alt: "A team talking around a desk with computers",
    items: [
      "Market-specific execution",
      "Products and customers",
      "Day-to-day operations",
      "Their own controls and evidence",
    ],
    variant: "light",
  },
];

export const STRUCTURE_PILLAR_CARDS: StructurePillarCard[] = [
  {
    num: "01",
    title: "Portfolio stewardship",
    description: "Long-term care of each business in the portfolio.",
    ctaLabel: "Portfolio Stewardship",
    href: "/ownership-model",
    image: "/images/governance-overview/pillar-01.webp",
    alt: "Portfolio stewardship discussion",
    wide: true,
  },
  {
    num: "02",
    title: "Capital allocation",
    description: "Disciplined choices about where capital goes, and why.",
    ctaLabel: "Capital Allocation",
    href: "/our-approach-value-creation-capital-allocation",
    image: "/images/governance-overview/pillar-02.webp",
    alt: "Capital allocation review",
    wide: true,
  },
  {
    num: "03",
    title: "Governance & risk oversight",
    description: "Common standards for legal, security, data and\nmodel risk.",
    ctaLabel: "Strategic Governance",
    href: "#risk-domains",
    image: "/images/governance-overview/pillar-03.webp",
    alt: "Governance and risk oversight",
    wide: false,
  },
  {
    num: "04",
    title: "Shared strategic infrastructure",
    description: "Capabilities built once and shared where it\nmakes sense.",
    ctaLabel: "Shared Strategic Infrastructure",
    href: "/technology-leverage",
    image: "/images/governance-overview/pillar-04.webp",
    alt: "Shared strategic infrastructure",
    wide: false,
  },
  {
    num: "05",
    title: "Enterprise-value creation",
    description: "Building durable value, not short-term gains.",
    ctaLabel: "Building & Scaling",
    href: "/scaling-businesses",
    image: "/images/governance-overview/pillar-05.webp",
    alt: "Enterprise-value creation",
    wide: false,
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    num: "1",
    title: "Explore",
    description: "Is there a strategic fit worth\nlooking at?",
  },
  {
    num: "2",
    title: "Diligence",
    description: "Evidence on the business, its\nrisks and its boundaries.",
  },
  {
    num: "3",
    title: "Approval",
    description: "A formal decision. Neither\napproval nor financing is\npromised.",
  },
  {
    num: "4",
    title: "Operating review",
    description: "Periodic review against agreed\nstandards.",
  },
  {
    num: "5",
    title: "Change or exit",
    description: "Adjust ownership, structure or\ndirection when needed.",
    highlightLightCircle: true,
  },
];

export const ADMISSION_CRITERIA: AdmissionCriterion[] = [
  { num: "01", title: "Strategic fit", dark: true },
  { num: "02", title: "Regulatory fit", dark: false },
  { num: "03", title: "Scalable\neconomics", dark: false },
  { num: "04", title: "Defensible IP\nor data\nadvantage", dark: true },
  { num: "05", title: "Technology\nleverage", dark: false },
  { num: "06", title: "Portfolio\nsynergy", dark: false },
  { num: "07", title: "Risk-adjusted\nreturn", dark: true },
  { num: "08", title: "Ownership\nclarity", dark: false },
];

export const RISK_DOMAINS: RiskDomainItem[] = [
  {
    key: "legal",
    title: "Legal & regulatory",
    lines: ["Does the activity fit the entity", "carrying it out?"],
  },
  {
    key: "security",
    title: "Security",
    lines: ["Least privilege, vendor checks,", "incident escalation."],
  },
  {
    key: "privacy",
    title: "Privacy",
    lines: ["Collect less and keep it for a clear", "purpose."],
  },
  {
    key: "data",
    title: "Data",
    lines: ["Provenance, licensing and", "corrections."],
  },
  {
    key: "model",
    title: "Model risk",
    lines: ["Evaluation, human review and", "withdrawal gates."],
  },
  {
    key: "resilience",
    title: "Operational resilience",
    lines: ["Recovery that’s owned and planned."],
  },
  {
    key: "commercial",
    title: "Commercial",
    lines: ["Concentration, economics and dependencies."],
    wide: true,
  },
];

export const BOUNDARY_EXCLUSIONS: string[] = [
  "Broker-dealer",
  "Bank",
  "Asset manager",
  "Exchange",
  "Custodian",
  "Execution service",
  "Investment adviser",
];

export const COMPANY_RELATIONSHIP_STEPS: BoundaryEntityStep[] = [
  {
    term: "Parent",
    name: "Zoiko Financial Group Inc.",
    variant: "normal",
  },
  {
    term: "Specialist holding company",
    name: "Zoiko Markets Inc.",
    variant: "active",
  },
  {
    term: "Confirmed flagship · trading name",
    name: "Talvrin",
    variant: "normal",
  },
  {
    term: "Future companies",
    name: "Require verification",
    variant: "future",
  },
];

export const RESPONSIBLE_TECH_CARDS: { title: string; body: string }[] = [
  { title: "Evidence", body: "Claims backed by a current source" },
  { title: "Traceability", body: "Outputs traceable to their inputs" },
  { title: "Human oversight", body: "People accountable for outcomes" },
  { title: "AI claims", body: "No capability claimed beyond\nevidence" },
  { title: "Provenance", body: "Know where data came from" },
  { title: "Corrections", body: "Errors fixed, openly" },
];

export const DECISION_MATRIX_ROWS: MatrixRowItem[] = [
  { label: "Governance standards", cx: 33.1104, tone: "plum" },
  { label: "Risk principles", cx: 55.1904, tone: "plum" },
  { label: "Capital allocation", cx: 88.3096, tone: "plum" },
  { label: "Shared infrastructure", cx: 253.91, tone: "gold" },
  { label: "Brand and public claims", cx: 298.08, tone: "gold" },
  { label: "Product decisions", cx: 474.72, tone: "dark" },
  { label: "Customer relationships", cx: 496.8, tone: "dark" },
  { label: "Day-to-day operations", cx: 518.88, tone: "dark" },
];

export const DECISION_RECORD_FIELDS: { term: string; value: string; isStatusPill?: boolean }[] = [
  { term: "Decision type", value: "Operating review outcome" },
  { term: "Approval owner", value: "Accountable portfolio owner" },
  { term: "Evidence\ntimestamp", value: "Recorded at approval" },
  { term: "Status", value: "Approved", isStatusPill: true },
  { term: "Revision", value: "2 of 2 · supersedes revision 1" },
];

export const TRUST_DOCUMENT_CARDS: TrustDocumentCard[] = [
  {
    key: "legal",
    title: "Legal & Policies",
    description: "The website notices directory",
    href: "/legal-and-policies",
  },
  {
    key: "privacy",
    title: "Privacy & Data Protection",
    description: "How personal information is\napproached",
    href: "/privacy-and-data-protection",
  },
  {
    key: "security",
    title: "Security",
    description: "Principles and evidence states",
    href: "/security",
  },
  {
    key: "accessibility",
    title: "Accessibility",
    description: "Our approach and design target",
    href: "/accessibility",
  },
];

export const GOVERNANCE_FAQS: FaqEntry[] = [
  {
    question: "Who governs Zoiko Markets’ portfolio?",
    answer:
      "Zoiko Markets, as the holding company within Zoiko Financial Group Inc., sets\nportfolio-wide standards and makes ownership decisions. Committees and\nnamed individuals aren’t listed until confirmed.",
  },
  {
    question: "What is delegated to operating businesses?",
    answer:
      "Market-specific execution: products, customers, day-to-day operations, and their\nown controls and evidence.",
  },
  {
    question: "How is risk considered?",
    answer:
      "Across seven defined domains—legal & regulatory, security, privacy, data, model risk, operational resilience and commercial—with ownership held by the entity carrying each activity.",
  },
  {
    question: "Which regulated activities are excluded?",
    answer:
      "Zoiko Markets is a specialist holding company and does not act as a broker-dealer, bank, asset manager, exchange, custodian, execution service or investment adviser.",
  },
  {
    question: "Does meeting the admission criteria mean funding?",
    answer:
      "No. Evaluation is discretionary. Meeting the eight admission questions does not guarantee approval or financing, and no scoring weights are published.",
  },
  {
    question: "Is there a live governance portal?",
    answer:
      "No. This page outlines proposed design and oversight principles and does not connect to an active internal or public governance portal.",
  },
];

export const RELATED_GOVERNANCE_CARDS: RelatedGovernanceCard[] = [
  {
    eyebrow: "Governance · 02",
    title: "Risk & Oversight",
    description: "Portfolio-level risk principles",
    image: "/images/governance-overview/rel-01.webp",
    alt: "Risk and Oversight preview",
    href: "#risk-domains",
  },
  {
    eyebrow: "Governance · 03",
    title: "Corporate & Regulatory Boundaries",
    description: "What Zoiko Markets is, and is not",
    image: "/images/governance-overview/rel-02.webp",
    alt: "Corporate and Regulatory Boundaries preview",
    href: "#boundaries",
  },
  {
    eyebrow: "Trust · 01",
    title: "Responsible Technology",
    description: "Page in preparation",
    image: "/images/governance-overview/rel-03.webp",
    alt: "Responsible Technology preview",
    inPreparation: true,
  },
];

export const PUBLISHING_STATUS_CARDS: {
  term: string;
  value: string;
  isBadge?: boolean;
}[] = [
  { term: "Status", value: "Proposed, not approved", isBadge: true },
  { term: "Evidence owner", value: "Corporate Governance\n(to be confirmed)" },
  { term: "Content reviewed", value: "Not yet reviewed" },
  { term: "Report an error", value: "Not yet available", isBadge: true },
];
