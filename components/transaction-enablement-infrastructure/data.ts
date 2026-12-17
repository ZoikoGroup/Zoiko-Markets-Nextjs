export const HERO_TRACE_STEPS = [
  {
    status: "RECEIVED",
    subtitle: "Request logged",
    time: "T+00",
    completed: true,
    accentDash: false,
  },
  {
    status: "VALIDATED",
    subtitle: "Format & rules",
    time: "T+01",
    completed: true,
    accentDash: false,
  },
  {
    status: "AUTHORIZED",
    subtitle: "Permissions checked",
    time: "T+02",
    completed: true,
    accentDash: false,
  },
  {
    status: "ORCHESTRATED",
    subtitle: "Steps sequenced",
    time: "T+03",
    completed: true,
    accentDash: false,
  },
  {
    status: "EXTERNAL",
    subtitle: "Owned by authorized institution",
    time: "EXT",
    completed: false,
    accentDash: true,
  },
  {
    status: "ACKNOWLEDGED",
    subtitle: "Receipt — not settlement",
    time: "—",
    completed: false,
    accentDash: false,
  },
  {
    status: "RECONCILED",
    subtitle: "Matched against records",
    time: "—",
    completed: false,
    accentDash: false,
  },
] as const;

export const FOUNDATIONS = [
  {
    id: "control",
    index: "Foundation 01",
    title: "Control",
    description: "Rules, permissions and checks applied consistently.",
    bg: "#34243D",
    textHex: "#F7F8F3",
  },
  {
    id: "orchestration",
    index: "Foundation 02",
    title: "Orchestration",
    description: "Steps sequenced with accountable hand-offs.",
    bg: "#B4965A",
    textHex: "#1F2925",
  },
  {
    id: "integration",
    index: "Foundation 03",
    title: "Integration",
    description: "Systems and formats that work together.",
    bg: "#08111F",
    textHex: "#F7F8F3",
  },
  {
    id: "evidence",
    index: "Foundation 04",
    title: "Evidence",
    description: "A record of what happened, and why.",
    bg: "#E8EEE7",
    textHex: "#1F2925",
  },
] as const;

export const SCOPE_EXCLUSIONS = [
  "No live transaction processing",
  "No licensed service implied",
  "No deployed connectors or APIs",
  "No onboarding portal",
] as const;

export interface ValueChainStep {
  num: string;
  title: string;
  tag: "Workflow" | "External";
  dashed: boolean;
  description: string;
  owner: string;
  disclaimer: string;
}

export const VALUE_CHAIN_STEPS: ValueChainStep[] = [
  {
    num: "01",
    title: "Request",
    tag: "Workflow",
    dashed: false,
    description: "A workflow asks for something to happen.",
    owner: "Requesting institution",
    disclaimer: "Illustrative — not a description of a deployed Zoiko Markets process.",
  },
  {
    num: "02",
    title: "Validation",
    tag: "Workflow",
    dashed: false,
    description: "Input format, required fields and schema rules are verified consistently before moving forward.",
    owner: "Control operator",
    disclaimer: "Illustrative — not a description of a deployed Zoiko Markets process.",
  },
  {
    num: "03",
    title: "Authorization",
    tag: "Workflow",
    dashed: false,
    description: "Permissions, mandates, limits and named human approvals are checked against agreed policy.",
    owner: "Authorized approver",
    disclaimer: "Illustrative — not a description of a deployed Zoiko Markets process.",
  },
  {
    num: "04",
    title: "Orchestration",
    tag: "Workflow",
    dashed: false,
    description: "Dependent workflow steps are ordered cleanly and prepared for hand-off with an audit reference.",
    owner: "Control operator",
    disclaimer: "Illustrative — not a description of a deployed Zoiko Markets process.",
  },
  {
    num: "05",
    title: "External processing",
    tag: "External",
    dashed: true,
    description: "Regulated execution, clearing, custody or banking sits outside the orchestration layer.",
    owner: "Appropriately authorized institution",
    disclaimer: "Illustrative — external processing remains strictly with authorized legal entities.",
  },
  {
    num: "06",
    title: "Acknowledgement",
    tag: "External",
    dashed: true,
    description: "A counterparty or external processor confirms message receipt — separate from execution or finality.",
    owner: "External processor",
    disclaimer: "Illustrative — acknowledgement confirms receipt only, never settlement.",
  },
  {
    num: "07",
    title: "Reconciliation",
    tag: "Workflow",
    dashed: false,
    description: "External confirmations are matched against recorded evidence, and mismatches stay open for review.",
    owner: "Data steward",
    disclaimer: "Illustrative — not a description of a deployed Zoiko Markets process.",
  },
];

export const ROLES = [
  {
    title: "Institution",
    description: "Starts the workflow and owns its business purpose.",
    footer: "Owns the request",
    image: "/images/transaction-enablement-infrastructure/role-01.webp",
  },
  {
    title: "Authorized provider",
    description: "Holds the permissions for the regulated activity.",
    footer: "Owns the regulated action",
    image: "/images/transaction-enablement-infrastructure/role-02.webp",
  },
  {
    title: "External processor",
    description: "Carries out processing outside the workflow.",
    footer: "Owns its processing outcome",
    image: "/images/transaction-enablement-infrastructure/role-03.webp",
  },
  {
    title: "Data steward",
    description: "Keeps records accurate and authoritative.",
    footer: "Owns record quality",
    image: "/images/transaction-enablement-infrastructure/role-04.webp",
  },
  {
    title: "Control operator",
    description: "Runs checks and orchestration within agreed rules.",
    footer: "Owns control execution",
    image: "/images/transaction-enablement-infrastructure/role-05.webp",
  },
] as const;

export const PATTERNS = [
  {
    id: "rule-checks",
    title: "Rule checks",
    description: "Each request is checked against agreed rules before it moves.",
  },
  {
    id: "sequencing",
    title: "Process sequencing",
    description: "Steps run in a defined order, with clear dependencies.",
  },
  {
    id: "handoffs",
    title: "Accountable hand-offs",
    description: "Every hand-off has a named sender and receiver.",
  },
  {
    id: "separation",
    title: "Separation of duties",
    description: "No single person or system controls every step.",
  },
] as const;

export interface LedgerRow {
  sourceId: string;
  eventTime: string;
  actor: string;
  decisionVersion: string;
  status: "Validated" | "Authorized" | "Held" | "Rejected";
  auditRef: string;
}

export const LEDGER_ROWS: LedgerRow[] = [
  {
    sourceId: "SRC-SPEC-001",
    eventTime: "2026-01-15 09:30:00",
    actor: "system:validator",
    decisionVersion: "rules v1.0 (spec)",
    status: "Validated",
    auditRef: "AUD-SPEC-01",
  },
  {
    sourceId: "SRC-SPEC-001",
    eventTime: "2026-01-15 09:30:02",
    actor: "role:approver",
    decisionVersion: "policy v1.0 (spec)",
    status: "Authorized",
    auditRef: "AUD-SPEC-02",
  },
  {
    sourceId: "SRC-SPEC-002",
    eventTime: "2026-01-15 09:31:10",
    actor: "system:orchestrator",
    decisionVersion: "flow v1.0 (spec)",
    status: "Held",
    auditRef: "AUD-SPEC-03",
  },
  {
    sourceId: "SRC-SPEC-003",
    eventTime: "2026-01-15 09:32:45",
    actor: "system:validator",
    decisionVersion: "rules v1.0 (spec)",
    status: "Rejected",
    auditRef: "AUD-SPEC-04",
  },
];

export const INTEGRATION_ITEMS = [
  {
    id: "connectors",
    title: "Candidate connectors",
    description: "Possible integrations — none verified or live.",
  },
  {
    id: "gateway",
    title: "API gateway concept",
    description: "One governed entry point for requests.",
  },
  {
    id: "mapping",
    title: "Format mapping",
    description: "Translating between formats without losing meaning.",
  },
  {
    id: "fallback",
    title: "Fallback states",
    description: "If a connection fails, work is held for review — not rerouted silently.",
  },
] as const;

export const ENTITLEMENT_CHECKS = [
  {
    id: "tenant",
    title: "Tenant",
    description: "The right organization’s environment",
  },
  {
    id: "role",
    title: "Role",
    description: "What this user or system may do",
  },
  {
    id: "institution",
    title: "Institution",
    description: "The accountable institution",
  },
  {
    id: "product",
    title: "Product",
    description: "The product or workflow in scope",
  },
  {
    id: "jurisdiction",
    title: "Jurisdiction",
    description: "Where the activity is allowed",
  },
  {
    id: "consent",
    title: "Consent",
    description: "Any required permission from the data subject",
  },
  {
    id: "authorization",
    title: "Authorization",
    description: "Explicit approval for this action",
  },
] as const;

export const EXCEPTIONS = [
  {
    id: "reject",
    title: "Reject",
    description: "Fails a check; returned with a reason.",
    barColor: "#9A3E1C",
  },
  {
    id: "hold",
    title: "Hold",
    description: "Paused pending information or review.",
    barColor: "#B4965A",
  },
  {
    id: "duplicate",
    title: "Duplicate",
    description: "Detected and processed once only.",
    barColor: "#34243D",
  },
  {
    id: "timeout",
    title: "Timeout",
    description: "No response in time; outcome unknown, not assumed.",
    barColor: "#B4965A",
  },
  {
    id: "reversal",
    title: "Reversal request",
    description: "Asked for — decided by the responsible party.",
    barColor: "#34243D",
  },
  {
    id: "mismatch",
    title: "Mismatch",
    description: "Records disagree; flagged for reconciliation.",
    barColor: "#9A3E1C",
  },
  {
    id: "manual",
    title: "Manual review",
    description: "A person examines and decides.",
    barColor: "#08111F",
  },
  {
    id: "escalation",
    title: "Escalation",
    description: "Raised to the accountable owner.",
    barColor: "#08111F",
  },
] as const;

export const STATUS_SEMANTICS = [
  {
    word: "Received",
    meaning: "It arrived.",
    badge: "Workflow",
    badgeWidthClass: "w-[88.93px]",
  },
  {
    word: "Validated",
    meaning: "It passed checks.",
    badge: "Workflow",
    badgeWidthClass: "w-[88.93px]",
  },
  {
    word: "Accepted",
    meaning: "A party agreed to act.",
    badge: "Responsible party",
    badgeWidthClass: "w-[146.41px]",
  },
  {
    word: "Executed",
    meaning: "The action happened.",
    badge: "Authorized party",
    badgeWidthClass: "w-[141.89px]",
  },
  {
    word: "Settled",
    meaning: "Obligations were finally discharged.",
    badge: "Authorized party",
    badgeWidthClass: "w-[141.89px]",
  },
] as const;

export const RECONCILIATION_LEGEND = [
  {
    label: "Matched",
    description: "— confirmation and evidence agree.",
    bg: "#EAF3EC",
    border: "#2F5A3F",
  },
  {
    label: "Adjusted",
    description: "— matched after a recorded correction.",
    bg: "#FBF6EC",
    border: "#B4965A",
  },
  {
    label: "Unresolved",
    description: "— kept open for review — never forced.",
    bg: "#FFF8F4",
    border: "#9A3E1C",
  },
] as const;

export const GOVERNANCE_ITEMS = [
  {
    id: "legal",
    title: "Legal-entity accountability",
    description: "Every action maps to an accountable legal entity.",
  },
  {
    id: "language",
    title: "Controlled product language",
    description: "No wording that implies a licensed service.",
  },
  {
    id: "licensing",
    title: "Licensing review",
    description: "Required before any regulated capability is described as available.",
  },
  {
    id: "human",
    title: "Human accountability",
    description: "No automatic regulated decision is asserted.",
  },
] as const;

export const DESIGN_PRINCIPLES = [
  {
    id: "privilege",
    title: "Least privilege",
    description: "Access limited to what each role needs.",
  },
  {
    id: "tamper",
    title: "Tamper resistance",
    description: "Records protected from silent change.",
  },
  {
    id: "retention",
    title: "Retention",
    description: "Kept as long as rules require — no longer.",
  },
  {
    id: "logging",
    title: "Logging",
    description: "Actions logged without exposing sensitive data.",
  },
  {
    id: "segregation",
    title: "Segregation",
    description: "Environments and tenants kept apart.",
  },
  {
    id: "recovery",
    title: "Recovery design",
    description: "Tested paths back to a known good state.",
  },
] as const;

export const ADOPTION_STEPS = [
  {
    num: "01",
    title: "Stakeholders",
    description: "Operations, technology, risk and legal involved early.",
  },
  {
    num: "02",
    title: "Process mapping",
    description: "Current workflows and owners documented.",
  },
  {
    num: "03",
    title: "Legal & security assessment",
    description: "Regulatory and security reviews completed.",
  },
  {
    num: "04",
    title: "Contracts",
    description: "Roles and responsibilities agreed in writing.",
  },
  {
    num: "05",
    title: "Change management",
    description: "Teams prepared, with fallback plans.",
  },
] as const;

export const FAQS = [
  {
    question: "Does Zoiko Markets execute or settle transactions?",
    answer:
      "No. This page describes a strategic holding-company focus. It does not establish Zoiko Markets as an execution, clearing or settlement service.",
  },
  {
    question: "What does transaction enablement mean here?",
    answer:
      "Proposed control, orchestration, integration and evidence layers around workflows, subject to institutional and regulatory governance.",
  },
  {
    question: "Does an acknowledgement mean a transaction settled?",
    answer:
      "No. Delivery, validation, acceptance, execution and settlement are separate outcomes owned by responsible parties.",
  },
  {
    question: "Are live APIs or counterparties available?",
    answer:
      "This page does not verify any deployed connector, venue connection or API; activation requires signed evidence.",
  },
  {
    question: "Who controls permissions and transaction data?",
    answer:
      "Responsible institutions and contractual rights-holders determine access, permissions and authoritative records.",
  },
  {
    question: "Can financial institutions explore collaboration?",
    answer:
      "Potential partners may use a verified and staffed corporate inquiry channel only when approved and published.",
  },
  {
    question: "What happens when a workflow fails?",
    answer:
      "Conceptual patterns distinguish rejects, holds, timeouts, duplicates and unresolved reconciliation; none guarantees downstream resolution.",
  },
  {
    question: "Can AI approve transactions?",
    answer:
      "No automatic regulated decision is asserted. Any proposed assistance requires human accountability and governance.",
  },
] as const;

export const RELATED_CARDS = [
  {
    title: "Market Infrastructure",
    subtitle: "Infrastructure · 01",
    href: "/focus-areas-infrastructure-adjacent-market-services",
    image: "/images/transaction-enablement-infrastructure/related-01.webp",
  },
  {
    title: "Market Connectivity",
    subtitle: "Linking participants, venues and data",
    href: "/focus-areas-infrastructure-adjacent-market-services",
    image: "/images/transaction-enablement-infrastructure/related-02.webp",
  },
  {
    title: "Trading & Workflow Technology",
    subtitle: "Focus area",
    href: "/research-and-discovery",
    image: "/images/transaction-enablement-infrastructure/related-03.webp",
  },
  {
    title: "Portfolio Mandate",
    subtitle: "Our approach",
    href: "/our-approach-overview",
    image: "/images/transaction-enablement-infrastructure/related-04.webp",
  },
] as const;

export const PUBLICATION_RECORD = [
  { term: "Document", description: "ZM-FA-INF-02", widthClass: "lg:w-[131.2px]" },
  { term: "Route", description: "Pending approval", widthClass: "lg:w-[149.19px]" },
  { term: "Evidence review", description: "Pending", widthClass: "lg:w-[149.59px]" },
  { term: "Status", description: "Prepared for approval — not live", widthClass: "lg:w-[244.36px]" },
  { term: "Content version", description: "v1.0 draft", widthClass: "lg:w-[153.43px]" },
] as const;
