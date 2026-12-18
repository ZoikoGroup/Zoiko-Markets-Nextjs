export interface FrictionItem {
  number: string;
  title: string;
  description: string;
  responseLabel: string;
  href: string;
  image: string;
  alt: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  actor: string;
  output: string;
  rule: string;
  featured?: boolean;
  showChevron?: boolean;
}

export type RoleCellValue = "Yes" | "No" | "Read" | "Sign-off" | "Audit" | "Connect" | "Keys";

export interface RoleMatrixRow {
  role: string;
  draft: RoleCellValue;
  review: RoleCellValue;
  approve: RoleCellValue;
  operate: RoleCellValue;
  access: RoleCellValue;
}

export interface ProvenanceRow {
  label: string;
  value: string;
  note?: string;
  highlighted?: boolean;
}

export interface RiskControlItem {
  risk: string;
  control: string;
  owner: string;
  evidence: string;
}

export interface ReliabilityRow {
  status: string;
  tone: "gold" | "neutral" | "lilac";
  action: string;
  responsible: string;
}

export interface AccessibilityItem {
  title: string;
  description: string;
}

export interface AdoptionStep {
  number: string;
  title: string;
  description: string;
}

export interface LedgerItem {
  label: string;
  status: string;
}

export interface RelatedFocusArea {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  inPreparation: boolean;
  href?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface RelayLane {
  role: string;
  avatar: string;
}

export interface RelayPill {
  label: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  gold?: boolean;
  multiline?: boolean;
}

export const HERO_RELAY_COLUMNS = [
  { label: "Research", x: 119.14 },
  { label: "Prepare", x: 205.06 },
  { label: "Review", x: 288.9 },
  { label: "Authorize", x: 356.98 },
  { label: "Handoff", x: 443.47 },
];

export const HERO_RELAY_LANES: RelayLane[] = [
  { role: "Analyst", avatar: "/images/trading-and-workflow-technology/avatar-analyst.webp" },
  { role: "Reviewer", avatar: "/images/trading-and-workflow-technology/avatar-reviewer.webp" },
  { role: "Decision\nowner", avatar: "/images/trading-and-workflow-technology/avatar-decision-owner.webp" },
  { role: "Operations", avatar: "/images/trading-and-workflow-technology/avatar-operations.webp" },
];

export const HERO_RELAY_PILLS: RelayPill[] = [
  { label: "Source\nrecord", x: 113.2, y: 88.7, width: 80.5, height: 42, multiline: true },
  { label: "Draft case", x: 195.89, y: 95.61, width: 76, height: 28 },
  { label: "Reviewed", x: 277.62, y: 190.75, width: 73, height: 28 },
  { label: "Approved", x: 357.56, y: 285.89, width: 74, height: 28 },
  { label: "Acknowledged", x: 423.31, y: 381.03, width: 103, height: 28, gold: true },
];

export const TRUTH_CARDS = [
  {
    pill: "Strategic focus",
    tone: "gold" as const,
    body: "Trading and workflow technology is a portfolio\ncategory.",
    evidence: "Evidence: Zoiko Markets homepage.",
    badge: "This page",
    highlighted: true,
  },
  {
    pill: "Designed concept",
    tone: "lilac" as const,
    body: "Workflows and controls below are proposed\npatterns.",
    evidence: "Evidence: this specification.",
    highlighted: false,
  },
  {
    pill: "Independently verified availability",
    tone: "green" as const,
    body: "Requires signed evidence of product, entity and\nscope.",
    evidence: "None published.",
    highlighted: false,
  },
];

export const WORKFLOW_FRICTION_ITEMS: FrictionItem[] = [
  {
    number: "01",
    title: "Fragmented data",
    description: "Inputs live in separate tools\nand files.",
    responseLabel: "Response: governed source\nlinks",
    href: "#provenance",
    image: "/images/trading-and-workflow-technology/friction-fragmented-data.webp",
    alt: "Loose printouts and notes scattered across a desk",
  },
  {
    number: "02",
    title: "Duplicated research",
    description: "The same analysis is rebuilt\nby different teams.",
    responseLabel: "Response: reusable\nevidence records",
    href: "#provenance",
    image: "/images/trading-and-workflow-technology/friction-duplicated-research.webp",
    alt: "Two monitors side by side on a desk",
  },
  {
    number: "03",
    title: "Manual handoffs",
    description: "Context is lost each time\nwork changes hands.",
    responseLabel: "Response: structured\nhandoffs",
    href: "#workflow-model",
    image: "/images/trading-and-workflow-technology/friction-manual-handoffs.webp",
    alt: "People around a table covered in printed papers",
  },
  {
    number: "04",
    title: "Inconsistent review\nrecords",
    description: "Who checked what, and\nwhen, isn't always clear.",
    responseLabel: "Response: named reviewers",
    href: "#human-roles",
    image: "/images/trading-and-workflow-technology/friction-review-records.webp",
    alt: "Hands holding an open book beside a cup",
  },
  {
    number: "05",
    title: "Operational errors",
    description: "Mistakes surface late and\nare hard to unwind.",
    responseLabel: "Response: safe recovery\npaths",
    href: "#reliability",
    image: "/images/trading-and-workflow-technology/friction-operational-errors.webp",
    alt: "Mountain ridges partly hidden by fog",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Research",
    actor: "Analyst",
    output: "Source record\nand provenance",
    rule: "Not an automated\ntrade\nrecommendation.",
    showChevron: true,
  },
  {
    number: "02",
    title: "Prepare",
    actor: "Analyst",
    output: "Draft, evidence-\nlinked case",
    rule: "A draft is not an\napproval.",
    showChevron: true,
  },
  {
    number: "03",
    title: "Review",
    actor: "Independent reviewer",
    output: "Reviewed,\nreturned or\nrejected",
    rule: "Reviewer identity and\ntime required.",
    showChevron: true,
  },
  {
    number: "04",
    title: "Authorize",
    actor: "Decision owner",
    output: "Decision record",
    rule: "Permissions checked\nserver-side.",
    featured: true,
    showChevron: true,
  },
  {
    number: "05",
    title: "Handoff",
    actor: "Operations owner",
    output: "Sent,\nacknowledged or\nfailed",
    rule: "Receipt doesn't mean\nexecution.",
    showChevron: true,
  },
  {
    number: "06",
    title: "Reconcile",
    actor: "Operations owner",
    output: "Reconciled or\nexception",
    rule: "The external source\nstays authoritative.",
    showChevron: true,
  },
  {
    number: "07",
    title: "Correct",
    actor: "Data or operations\nsteward",
    output: "Superseded or\ncorrected",
    rule: "Audit history is\npreserved.",
    showChevron: false,
  },
];

export const ROLE_MATRIX_ROWS: RoleMatrixRow[] = [
  { role: "Researcher", draft: "Yes", review: "No", approve: "No", operate: "No", access: "No" },
  { role: "Reviewer", draft: "No", review: "Yes", approve: "No", operate: "No", access: "No" },
  { role: "Decision owner", draft: "No", review: "Read", approve: "Yes", operate: "No", access: "No" },
  { role: "Operator", draft: "No", review: "No", approve: "No", operate: "Yes", access: "No" },
  { role: "Administrator", draft: "No", review: "No", approve: "No", operate: "No", access: "Yes" },
  { role: "Risk / legal", draft: "No", review: "Read", approve: "Sign-off", operate: "No", access: "Audit" },
  { role: "Integration owner", draft: "No", review: "No", approve: "No", operate: "Connect", access: "Keys" },
];

export const PROVENANCE_ROWS: ProvenanceRow[] = [
  { label: "Source origin", value: "Example Holdings filing (fictional)" },
  { label: "Document version", value: "v3, amended" },
  { label: "Effective time", value: "2026-03-31", note: "period end" },
  { label: "Retrieved", value: "2026-04-29 10:02 UTC", note: "sample" },
  { label: "Confidence limits", value: "Table 4 extracted with a manual check" },
  {
    label: "Correction record",
    value: "v2 superseded on 2026-04-28, rationale\nkept",
    highlighted: true,
  },
];

export const WORKSPACE_QUEUE_ITEMS = [
  { code: "CASE-104", status: "Draft", badgeBg: "bg-[#ECECEE]", badgeText: "text-[#4F4C55]" },
  { code: "CASE-103", status: "In review", badgeBg: "bg-[#ECE8F6]", badgeText: "text-[#4A3A78]" },
  { code: "CASE-101", status: "Exception", badgeBg: "bg-[#F5ECD9]", badgeText: "text-[#6E5524]" },
  { code: "CASE-099", status: "Reconciled", badgeBg: "bg-[#E3F3EA]", badgeText: "text-[#1F6A43]" },
];

export const WORKSPACE_CHECKPOINTS = [
  { label: "Sources linked", checked: true },
  { label: "Version confirmed", checked: true },
  { label: "Assumption challenged", checked: false },
  { label: "Reviewer comment", checked: false },
];

export const WORKSPACE_DECISION_ROWS = [
  { term: "Case", detail: "CASE-099" },
  { term: "Disposition", detail: "Approved next step" },
  { term: "Owner", detail: "Decision owner (role)" },
  { term: "Handoff", detail: "Acknowledged" },
];

export const BOUNDARIES_EXCLUSIONS = [
  "A broker or broker-dealer",
  "A trading venue or exchange",
  "An order router",
  "An investment adviser",
  "An investment manager",
  "A custody provider",
];

export const INBOUND_INTEGRATION_ITEMS = [
  "Authorized source feeds",
  "Documents and filings",
  "Internal research",
];

export const RISK_CONTROL_ITEMS: RiskControlItem[] = [
  {
    risk: "Unauthorized access",
    control: "Role-based access",
    owner: "Owner: administrator",
    evidence: "Evidence: access review log",
  },
  {
    risk: "Conflict of interest",
    control: "Segregation of duties",
    owner: "Owner: risk / legal",
    evidence: "Evidence: role matrix check",
  },
  {
    risk: "Single-person error",
    control: "Maker / checker",
    owner: "Owner: decision owner",
    evidence: "Evidence: dual sign-off record",
  },
  {
    risk: "Untraceable change",
    control: "Logging",
    owner: "Owner: integration owner",
    evidence: "Evidence: immutable audit trail",
  },
  {
    risk: "Unresolved issue",
    control: "Escalation",
    owner: "Owner: operations owner",
    evidence: "Evidence: escalation register",
  },
];

export const RELIABILITY_ROWS: ReliabilityRow[] = [
  {
    status: "Degraded",
    tone: "gold",
    action: "Show a clear notice; pause new handoffs",
    responsible: "Service owner",
  },
  {
    status: "Outage",
    tone: "neutral",
    action: "Publish an outage notice; no silent retries",
    responsible: "Service owner",
  },
  {
    status: "Cancellation",
    tone: "lilac",
    action: "Stop the case; record who and why",
    responsible: "Decision owner",
  },
  {
    status: "Rollback",
    tone: "lilac",
    action: "Restore the last good version; keep history",
    responsible: "Operations owner",
  },
  {
    status: "Mismatch",
    tone: "gold",
    action: "Reconcile against the source of truth",
    responsible: "Operations owner",
  },
];

export const ACCESSIBILITY_ITEMS: AccessibilityItem[] = [
  { title: "Keyboard-first", description: "Every action reachable without a mouse" },
  { title: "Status semantics", description: "States in words, never color alone" },
  { title: "Reflow", description: "Readable at 400% zoom" },
  { title: "Time zones", description: "Times stated with their zone" },
  { title: "Number formats", description: "Separators and units match locale" },
];

export const ADOPTION_STEPS: AdoptionStep[] = [
  { number: "1", title: "Discovery", description: "Understand the workflow" },
  { number: "2", title: "Requirements", description: "Scope and data rights" },
  { number: "3", title: "Legal and security\nreview", description: "Before any data moves" },
  { number: "4", title: "Pilot", description: "Limited and reversible" },
  { number: "5", title: "Acceptance", description: "Agreed criteria" },
  { number: "6", title: "Change control", description: "Every change approved" },
];

export const LEDGER_ITEMS: LedgerItem[] = [
  { label: "Verified partners", status: "None published" },
  { label: "Supported integrations", status: "None published" },
  { label: "Available markets", status: "None published" },
];

export const RELATED_FOCUS_AREAS: RelatedFocusArea[] = [
  {
    eyebrow: "Technology · 02",
    title: "Market Technology",
    description: "Page in preparation",
    image: "/images/trading-and-workflow-technology/rel-market-tech.webp",
    inPreparation: true,
    href: undefined,
  },
  {
    eyebrow: "Infrastructure",
    title: "Market Connectivity",
    description: "Page in preparation",
    image: "/images/trading-and-workflow-technology/rel-market-connectivity.webp",
    inPreparation: true,
    href: undefined,
  },
  {
    eyebrow: "Intelligence & Data · 03",
    title: "Financial Data",
    description: "Normalization, provenance and\nanalytics",
    image: "/images/trading-and-workflow-technology/rel-financial-data.webp",
    inPreparation: false,
    href: "/financial-data",
  },
  {
    eyebrow: "Intelligence & Data · 05",
    title: "Decision Infrastructure",
    description: "Systems that support market\ndecisions",
    image: "/images/trading-and-workflow-technology/rel-decision-infra.webp",
    inPreparation: false,
    href: "/research-and-discovery",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is trading and workflow technology?",
    answer:
      "It refers to systems that can organize research, evidence, review, collaboration\nand other operational processes around markets. Zoiko Markets identifies this as\na strategic focus area; this page doesn't confirm a live customer trading\napplication.",
  },
  {
    question: "Does Zoiko Markets execute trades?",
    answer:
      "No. Zoiko Markets describes itself as a specialist holding company, not a broker-\ndealer, exchange, investment adviser, trading venue or execution service.",
  },
  {
    question: "Is this an investable trading product?",
    answer:
      "No such offering is established. Product availability, regulated permissions and\noperating entities would have to be separately verified before any transactional\nclaim.",
  },
  {
    question: "Does the approach support specific brokers or venues?",
    answer:
      "No integrations, broker connections, supported venues or external APIs are established on this page.",
  },
  {
    question: "How do evidence and review relate to market workflows?",
    answer:
      "Each input should preserve its origin, retrieval time, version and correction record so independent reviewers and decision owners can verify the path before handoff.",
  },
  {
    question: "Is AI making trading decisions?",
    answer:
      "No. No automated execution, trade signal or autonomous decision engine is offered or implied on this page.",
  },
  {
    question: "Can organizations explore a collaboration?",
    answer:
      "A strategic technology partnership discussion will open only after staffing, privacy and routing checks pass.",
  },
];

export const PUBLICATION_METADATA = [
  { term: "Status", value: "Draft, not approved", isPill: true },
  { term: "Content owner", value: "To be named before\nrelease", isPill: false },
  { term: "Review date", value: "Not yet reviewed", isPill: false },
  { term: "Withdrawal", value: "Claims removed when\nevidence lapses", isPill: false },
];
