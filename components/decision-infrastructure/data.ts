export interface MandateCard {
  pill: string;
  tone: "gold" | "lilac" | "green";
  description: string;
  highlighted?: boolean;
}

export interface OnThisPageLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface AudienceCard {
  eyebrow: string;
  quote: string;
  ctaLabel: string;
  href: string;
  image: string;
  featured?: boolean;
}

export interface FrictionPoint {
  icon: "layers" | "link" | "cycle" | "search" | "users";
  title: string;
  description: string;
}

export interface LifecycleStage {
  number: string;
  title: string;
  description: string;
  variant?: "default" | "dark" | "gold";
}

export interface EvidenceFact {
  icon: "building" | "arrowDown" | "layers" | "sun" | "doc" | "key";
  title: string;
  description: string;
}

export interface FitnessCriterion {
  term: string;
  detail: string;
}

export interface FitnessLabelRow {
  status: string;
  tone: "green" | "gold" | "neutral" | "lilac";
  description: string;
}

export interface DecisionFieldSpec {
  number: string;
  title: string;
  description: string;
}

export interface AccountabilityRole {
  step: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  showChevron?: boolean;
}

export interface RecordControlItem {
  number: string;
  title: string;
  description: string;
}

export interface ExceptionPatternItem {
  title: string;
  description: string;
  status: string;
  tone: "neutral" | "lilac" | "gold";
}

export interface TraceableStepItem {
  label: string;
  body: string;
  subnote?: string;
  statusPill?: string;
  activeNode?: boolean;
}

export interface InteropDependencyItem {
  title: string;
  description: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface RelatedFocusCard {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const HERO_RECORD_FIELDS = [
  { label: "Question", value: "Should the review cycle be shortened?" },
  { label: "Evidence", value: "3 cited sources, 1 assumption" },
  { label: "Reviewer", value: "Governance lead (role)" },
];

export const MANDATE_CARDS: MandateCard[] = [
  {
    pill: "Strategic focus",
    tone: "gold",
    description: "Applies to this page today.",
    highlighted: true,
  },
  {
    pill: "Designed principles",
    tone: "lilac",
    description: "Proposed approaches,\nlabeled as such.",
  },
  {
    pill: "Verified capabilities",
    tone: "green",
    description: "Only when sourced. None\nlisted yet.",
  },
];

export const ON_THIS_PAGE_LINKS: OnThisPageLink[] = [
  { label: "Who it serves", href: "#who-it-serves" },
  { label: "Friction", href: "#friction" },
  { label: "Lifecycle", href: "#decision-lifecycle" },
  { label: "Evidence", href: "#evidence" },
  { label: "Decision record", href: "#decision-record" },
  { label: "Review", href: "#human-review" },
  { label: "Controls", href: "#controls" },
  { label: "Example", href: "#traceable-example" },
  { label: "FAQs", href: "#faqs", primary: true },
];

export const AUDIENCE_CARDS: AudienceCard[] = [
  {
    eyebrow: "Research analysts",
    quote: "\"How do data, analysis and\nreview form a reproducible\ntrail?\"",
    ctaLabel: "Decision lifecycle",
    href: "#decision-lifecycle",
    image: "/images/decision-infrastructure/audience-research-analysts.webp",
    featured: true,
  },
  {
    eyebrow: "Market operations",
    quote: "\"What happens when inputs change?\"",
    ctaLabel: "Exceptions",
    href: "#exceptions",
    image: "/images/decision-infrastructure/audience-market-operations.webp",
  },
  {
    eyebrow: "Data and engineering",
    quote: "\"Where do identity, versions and\nlicensing fit?\"",
    ctaLabel: "Interoperability",
    href: "#interoperability",
    image: "/images/decision-infrastructure/audience-data-engineering.webp",
  },
  {
    eyebrow: "Governance and compliance",
    quote: "\"Who is accountable, and is any of this\nadvice?\"",
    ctaLabel: "Human review",
    href: "#human-review",
    image: "/images/decision-infrastructure/audience-governance.webp",
  },
  {
    eyebrow: "Institutional sponsors and partners",
    quote: "\"What collaboration boundary is\nappropriate?\"",
    ctaLabel: "Partnerships",
    href: "#partnerships",
    image: "/images/decision-infrastructure/audience-sponsors.webp",
  },
];

export const FRICTION_POINTS: FrictionPoint[] = [
  {
    icon: "layers",
    title: "Fragmented inputs",
    description: "Evidence sits in different tools, files and inboxes.",
  },
  {
    icon: "link",
    title: "Weak evidence lineage",
    description: "It's unclear which source version supported a call.",
  },
  {
    icon: "cycle",
    title: "Stale context",
    description: "Data is reused without an as-of date.",
  },
  {
    icon: "search",
    title: "Opaque assumptions",
    description: "Key assumptions aren't written down, so they can't be challenged.",
  },
  {
    icon: "users",
    title: "Review bottlenecks",
    description: "Reviewers lack the context to approve or push back quickly.",
  },
];

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  { number: "1", title: "Source", description: "Gather cited evidence", variant: "default" },
  { number: "2", title: "Normalize", description: "Common definitions", variant: "default" },
  { number: "3", title: "Analyze", description: "Named methods", variant: "default" },
  { number: "4", title: "Review", description: "Challenge and check", variant: "default" },
  { number: "5", title: "Record", description: "Decision and rationale", variant: "dark" },
  { number: "6", title: "Monitor", description: "Watch the inputs", variant: "default" },
  { number: "7", title: "Revise", description: "Reopen with a link", variant: "gold" },
];

export const EVIDENCE_FACTS: EvidenceFact[] = [
  { icon: "building", title: "Publisher", description: "Who produced the source" },
  { icon: "arrowDown", title: "Retrieval", description: "When and how it was collected" },
  { icon: "layers", title: "Source version", description: "The exact revision relied on" },
  { icon: "sun", title: "Transformations", description: "Every change made, with its rule" },
  { icon: "doc", title: "Citation", description: "A pointer to the exact passage" },
  { icon: "key", title: "Availability", description: "Whether it may be used or\nshared" },
];

export const DATA_FITNESS_CRITERIA: FitnessCriterion[] = [
  { term: "Coverage scope", detail: "What the data includes,\nand what it doesn't" },
  { term: "As-of date", detail: "The moment the data\ndescribes" },
  { term: "Refresh policy", detail: "Stated only when a\nsigned policy exists" },
];

export const DATA_FITNESS_LABELS: FitnessLabelRow[] = [
  { status: "Current", tone: "green", description: "Within its stated as-of window" },
  { status: "Stale", tone: "gold", description: "Past its window; used only with a warning" },
  { status: "Incomplete", tone: "neutral", description: "Known gaps are listed" },
  {
    status: "Revised",
    tone: "lilac",
    description: "A newer version exists; earlier use is flagged",
  },
];

export const DECISION_RECORD_FIELDS: DecisionFieldSpec[] = [
  { number: "01", title: "Question", description: "What is being decided, in one sentence." },
  { number: "02", title: "Assumptions", description: "What's taken as true, written down." },
  { number: "03", title: "Evidence set", description: "The cited sources and their versions." },
  { number: "04", title: "Reviewer", description: "The accountable role that challenged it." },
  { number: "05", title: "Disposition", description: "Approved, rejected, deferred or escalated." },
  { number: "06", title: "Timestamp", description: "When it was recorded, with time zone." },
  { number: "07", title: "Rationale", description: "Why this outcome, in plain words." },
  { number: "08", title: "Revision link", description: "Pointer to earlier and later versions." },
];

export const ACCOUNTABILITY_ROLES: AccountabilityRole[] = [
  {
    step: "1",
    title: "Analyst drafts",
    description: "Assembles evidence, states assumptions and\nproposes an outcome.",
    image: "/images/decision-infrastructure/role-analyst.webp",
    alt: "Hands on a laptop beside a bowl of blueberries",
  },
  {
    step: "2",
    title: "Reviewer challenges",
    description: "Tests the evidence and assumptions; can send the\ndraft back.",
    image: "/images/decision-infrastructure/role-reviewer.webp",
    alt: "Two people writing notes on paper",
    showChevron: true,
  },
  {
    step: "3",
    title: "Owner records",
    description: "Makes the call, records the rationale and remains\naccountable.",
    image: "/images/decision-infrastructure/role-owner.webp",
    alt: "A hand signing a document on a desk",
    showChevron: true,
  },
];

export const AI_COULD_HELP_WITH = [
  "Summarizing cited sources",
  "Classifying documents",
  "Extracting fields, with citations",
];

export const AI_NEVER_DOES = [
  "Making the decision",
  "Acting without human verification",
  "Giving investment advice",
];

export const RECORD_CONTROLS: RecordControlItem[] = [
  {
    number: "01",
    title: "Purpose limitation",
    description: "Data is used only for the stated\ndecision purpose.",
  },
  {
    number: "02",
    title: "Least privilege",
    description: "People see only what their role\nneeds.",
  },
  {
    number: "03",
    title: "Tenant boundaries",
    description: "One organization's records\nnever mix with another's.",
  },
  {
    number: "04",
    title: "Retention",
    description: "Records are kept for a defined\nperiod, then handled by policy.",
  },
  {
    number: "05",
    title: "Access history",
    description: "Every view and change leaves a\ntrace.",
  },
  {
    number: "06",
    title: "Export rights",
    description: "Sharing outside follows\nlicensing and approval.",
  },
];

export const EXCEPTION_PATTERNS: ExceptionPatternItem[] = [
  {
    title: "Missing source",
    description: "The record is flagged\nincomplete until the\nevidence is restored or\nreplaced.",
    status: "Incomplete",
    tone: "neutral",
  },
  {
    title: "Corrected dataset",
    description: "Decisions that used the old\nversion are listed for review.",
    status: "Review needed",
    tone: "lilac",
  },
  {
    title: "Conflicting feeds",
    description: "Both values are shown side\nby side; a person resolves\nthe conflict.",
    status: "Conflict",
    tone: "gold",
  },
  {
    title: "Revoked access",
    description: "The source is hidden from\nnew use; past records note\nthe change.",
    status: "Access removed",
    tone: "neutral",
  },
  {
    title: "Changed assumptions",
    description: "A new revision is opened\nand linked to the original.",
    status: "Revision opened",
    tone: "lilac",
  },
];

export const TRACEABLE_STEPS: TraceableStepItem[] = [
  {
    label: "Evidence",
    body: "Two source revisions arrived between quarterly reviews",
    subnote: "(EV-07, EV-09, sample)",
  },
  {
    label: "Assumption",
    body: "Review effort scales with the number of revisions, not the calendar",
  },
  {
    label: "Analysis",
    body: "Comparison of revision dates against review dates, method v1",
  },
  {
    label: "Review",
    body: "Reviewer asked for a third source; added as EV-11",
  },
  {
    label: "Disposition",
    statusPill: "Approved",
    body: "Monthly review, revisit in two cycles",
    activeNode: true,
  },
];

export const INTEROP_DEPENDENCIES: InteropDependencyItem[] = [
  { title: "Data\ncontracts", description: "Agreed fields\nand meanings" },
  { title: "Provenance\nIDs", description: "Stable\nreferences to\nsources" },
  { title: "Reviewed\nexports", description: "Only approved\noutputs leave" },
  { title: "Versioning", description: "Every change\nis numbered" },
  { title: "Authorization", description: "Each request is\npermitted" },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    question: "What is decision infrastructure?",
    answer:
      "The systems, evidence and review controls used to make decisions traceable,\nrepeatable and accountable. On this page, Zoiko Markets describes a strategic\nfocus area.",
  },
  {
    question: "Is Zoiko Markets a trading platform?",
    answer:
      "No. Zoiko Markets is a specialist holding company focused on building and governing businesses across financial markets and intelligence, not an execution venue or brokerage.",
  },
  {
    question: "Does this page provide financial advice?",
    answer:
      "No. Nothing on this page is investment advice, a trade recommendation, or an automated investment decision.",
  },
  {
    question: "Is a decision infrastructure product available now?",
    answer:
      "This page describes a strategic focus area and proposed design patterns; no deployed product availability or customer API is established here.",
  },
  {
    question: "What is a decision record?",
    answer:
      "A structured record capturing the question, assumptions, cited evidence versions, reviewing role, final disposition, timestamp, rationale and revision links.",
  },
  {
    question: "Why is source provenance important?",
    answer:
      "Source provenance lets reviewers verify who published an input, when it was retrieved, which version applied, and what transformations occurred.",
  },
  {
    question: "How are AI outputs handled?",
    answer:
      "As human-reviewed assistance only: summarizing or classifying cited sources with explicit attribution, never making autonomous decisions or giving advice.",
  },
  {
    question: "How does Financial Data relate to this area?",
    answer:
      "Financial Data focuses on normalization, provenance and fitness indicators that feed into traceable decision workflows.",
  },
  {
    question: "Where does Talvrin fit?",
    answer:
      "Talvrin is Zoiko Markets' confirmed flagship brand for evidence-linked public-markets intelligence and monitoring; it is distinct from this design mandate and implies no live integration.",
  },
  {
    question: "How can organizations explore collaboration?",
    answer:
      "Partnership intake opens once staffing, privacy and routing approvals are complete. High-level inquiries should exclude confidential or portfolio data.",
  },
];

export const RELATED_FOCUS_AREAS: RelatedFocusCard[] = [
  {
    eyebrow: "Intelligence & Data · 01",
    title: "Financial Markets",
    description: "Scope, ecosystem and boundaries",
    image: "/images/decision-infrastructure/rel-financial-markets.webp",
    href: "/financial-markets",
  },
  {
    eyebrow: "Intelligence & Data · 02",
    title: "Market Intelligence",
    description: "Evidence-linked research and\nmonitoring",
    image: "/images/decision-infrastructure/rel-market-intelligence.webp",
    href: "/market-intelligence",
  },
  {
    eyebrow: "Intelligence & Data · 03",
    title: "Financial Data",
    description: "Normalization, provenance and\nanalytics",
    image: "/images/decision-infrastructure/rel-financial-data.webp",
    href: "/financial-data",
  },
  {
    eyebrow: "Intelligence & Data · 04",
    title: "Research & Discovery",
    description: "Evidence-led research and\nscreening",
    image: "/images/decision-infrastructure/rel-research-discovery.webp",
    href: "/research-and-discovery",
  },
];

export const CLAIM_LEDGER_META = [
  { term: "Status", value: "Draft, not approved", isPill: true },
  { term: "Content owner", value: "To be named before\nrelease", isPill: false },
  { term: "Review date", value: "Not yet reviewed", isPill: false },
  { term: "Canonical route", value: "Unresolved, pending\nowner approval", isPill: false },
];
