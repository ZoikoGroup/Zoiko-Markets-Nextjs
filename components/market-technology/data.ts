export interface ReferenceLayer {
  code: string;
  title: string;
  subtitle: string;
  designedTo: string;
  notClaimed: string;
  image: string;
  alt: string;
}

export const REFERENCE_LAYERS: ReferenceLayer[] = [
  {
    code: "L1",
    title: "Presentation",
    subtitle: "How people see context, status and\nevidence.",
    designedTo: "Show the source, a text status and the review\nstate next to every view.",
    notClaimed: "No trading terminal or live screen exists.",
    image: "/images/market-technology/layer-panel-presentation.webp",
    alt: "A bright desk with a laptop, plants and a framed print",
  },
  {
    code: "L2",
    title: "Orchestration",
    subtitle: "How repeatable workflow steps move\nbetween named owners.",
    designedTo: "Route tasks across initiation, review,\nacknowledgement and closure with clear handoffs.",
    notClaimed: "No autonomous decision routing or live engine.",
  image: "/images/market-technology/hero-l2-orchestration.webp",
    alt: "Workflow orchestration across team steps",
  },
  {
    code: "L3",
    title: "Evidence",
    subtitle: "How figures stay linked to sources,\neditions and timestamps.",
    designedTo: "Preserve source ID, effective time, lineage and\nsuperseded history alongside every record.",
    notClaimed: "No independent audit certification asserted.",
    image: "/images/market-technology/hero-l3-evidence.webp",
    alt: "Reference evidence and lineage records",
  },
  {
    code: "L4",
    title: "Identity",
    subtitle: "Who may view, annotate, approve or\nescalate work.",
    designedTo: "Bind every action to a named role and defined\npermission set.",
    notClaimed: "No production identity provider asserted here.",
    image: "/images/market-technology/hero-l4-identity.webp",
    alt: "Identity and scoped role controls",
  },
  {
    code: "L5",
    title: "Integration",
    subtitle: "Bounded links between participant tools\nand external systems of record.",
    designedTo: "Define explicit scope, idempotency, retries and\nmonitored failure paths.",
    notClaimed: "No published API, SDK or live venue link.",
    image: "/images/market-technology/hero-l5-integration.webp",
    alt: "Bounded integration workspace",
  },
  {
    code: "L6",
    title: "Governance",
    subtitle: "How changes are reviewed, approved\nand audited over time.",
    designedTo: "Require segregation of duties, change tracking\nand rollback visibility.",
    notClaimed: "Not an operational compliance warranty.",
    image: "/images/market-technology/hero-l6-governance.webp",
    alt: "Governance and change accountability",
  },
];

export const HERO_TILES = [
  {
    code: "L1",
    title: "Presentation",
    subtitle: "Context, status and evidence in view",
    image: "/images/market-technology/hero-l1-presentation.webp",
    gridClass: "col-span-2",
  },
  {
    code: "L4",
    title: "Identity",
    subtitle: "Who acts, and what\nthey may do",
    image: "/images/market-technology/hero-l4-identity.webp",
    gridClass: "row-span-2",
  },
  {
    code: "L2",
    title: "Orchestration",
    subtitle: "Tasks between people",
    image: "/images/market-technology/hero-l2-orchestration.webp",
    gridClass: "",
  },
  {
    code: "L3",
    title: "Evidence",
    subtitle: "Sources and lineage",
    image: "/images/market-technology/hero-l3-evidence.webp",
    gridClass: "",
  },
  {
    code: "L5",
    title: "Integration",
    subtitle: "Bounded links to systems of record",
    image: "/images/market-technology/hero-l5-integration.webp",
    gridClass: "col-span-2",
  },
  {
    code: "L6",
    title: "Governance",
    subtitle: "Accountable change",
    image: "/images/market-technology/hero-l6-governance.webp",
    gridClass: "",
  },
];

export const CAPABILITY_LABELS = [
  {
    pill: "Mandate",
    tone: "gold" as const,
    bg: "bg-[#FFFAF0]",
    border: "border-[#B4965A]",
    title: "Market technology is a portfolio focus\narea.",
    description:
      "A strategic priority for the holding company, not\nevidence of a deployed operating company.",
    evidence: "Evidence: Zoiko Markets About page",
  },
  {
    pill: "Designed to",
    tone: "lilac" as const,
    bg: "bg-[#FBF9F5]",
    border: "border-[#E7E1E9]",
    title: "Target architecture and workflows",
    description: "The layers, workflow and principles below are\nproposed designs.",
    evidence: "Evidence: this specification",
  },
  {
    pill: "Verified available",
    tone: "neutral" as const,
    bg: "bg-white",
    border: "border-dashed border-[#DDD3E3]",
    title: "Not displayed on this page",
    description: "Shown only with signed evidence for a named\nbusiness, service and market.",
    evidence: "None published",
  },
];

export const PROBLEM_MAP_ITEMS = [
  {
    num: "1",
    title: "Fragmented tools",
    description: "Information lives across disconnected systems and files.",
    pinLeft: "14%",
    pinTop: "16%",
  },
  {
    num: "2",
    title: "Manual review",
    description: "Checks are repeated by hand, with little record of who did what.",
    pinLeft: "62%",
    pinTop: "12%",
  },
  {
    num: "3",
    title: "Weak provenance",
    description: "It's hard to tell where a figure came from, or which version it is.",
    pinLeft: "40%",
    pinTop: "44%",
  },
  {
    num: "4",
    title: "Integration friction",
    description: "Systems don't share scope, permissions or a clear source of\ntruth.",
    pinLeft: "74%",
    pinTop: "58%",
  },
  {
    num: "5",
    title: "Error-prone handoffs",
    description: "Context is lost as work moves between people and teams.",
    pinLeft: "18%",
    pinTop: "70%",
  },
];

export const VALUE_HYPOTHESIS_CARDS = [
  {
    key: "context",
    title: "Traceable context",
    description: "Every figure keeps its source,\nversion and time.",
    image: "/images/market-technology/val-context.webp",
    alt: "A person reading a book beside a coffee and a tray of notes",
    staggered: false,
  },
  {
    key: "tasks",
    title: "Repeatable tasks",
    description: "The same steps run the same way,\nevery time.",
    image: "/images/market-technology/val-tasks.webp",
    alt: "A white laptop, phone and coffee on a bright desk",
    staggered: true,
  },
  {
    key: "workflow",
    title: "Controllable workflow",
    description: "Named people approve, pause or\ncorrect work.",
    image: "/images/market-technology/val-workflow.webp",
    alt: "Hand tools laid out neatly on a dark wooden surface",
    staggered: false,
  },
  {
    key: "visibility",
    title: "Operational visibility",
    description: "Status and exceptions are visible\nbefore they become problems.",
    image: "/images/market-technology/val-visibility.webp",
    alt: "A city at night seen from a hilltop, with a winding lit road",
    staggered: true,
  },
];

export const WORKFLOW_STEPS = [
  { num: "01", title: "Initiate", sub: "A person opens a case", highlighted: false },
  { num: "02", title: "Contextualize", sub: "Sources are attached", highlighted: false },
  { num: "03", title: "Review", sub: "A second person checks", highlighted: false },
  { num: "04", title: "Acknowledge", sub: "Received, not executed", highlighted: true },
  { num: "05", title: "Record", sub: "Decision and evidence\nsaved", highlighted: false },
  { num: "06", title: "Escalate or close", sub: "Exceptions go to an owner", highlighted: false },
];

export interface WorkflowStatusRow {
  step: string;
  status: string;
  tone: "neutral" | "green" | "lilac" | "blue" | "gold";
  metadata: string;
  notImplied: string;
}

export const WORKFLOW_STATUS_ROWS: WorkflowStatusRow[] = [
  {
    step: "Context collected",
    status: "Draft: proposed example",
    tone: "neutral",
    metadata: "Actor role, source attribution, purpose",
    notImplied: "No live account data",
  },
  {
    step: "Evidence attached",
    status: "Source linked",
    tone: "green",
    metadata: "Source ID, rights, version, time",
    notImplied: "No automatic validity certification",
  },
  {
    step: "Human review",
    status: "Review pending / reviewed",
    tone: "lilac",
    metadata: "Reviewer role, outcome, comments",
    notImplied: "Review is not market authorization",
  },
  {
    step: "Decision logged",
    status: "Record captured",
    tone: "blue",
    metadata: "Evidence version, human decision owner",
    notImplied: "No automated investment recommendation",
  },
  {
    step: "Exception raised",
    status: "Needs attention / rejected",
    tone: "gold",
    metadata: "Error class, safe retry or escalation",
    notImplied: "No order placed",
  },
  {
    step: "Correction recorded",
    status: "Superseded / corrected",
    tone: "neutral",
    metadata: "Prior version, reason, owner",
    notImplied: "No silent overwrite",
  },
];

export const EVIDENCE_ITEMS = [
  { key: "source", title: "Source", description: "Who published it, and under what rights" },
  { key: "version", title: "Version", description: "Which edition is in use" },
  { key: "time", title: "Timestamps", description: "When it was effective, and when it was captured" },
  { key: "lineage", title: "Lineage", description: "What it was derived from" },
  { key: "correction", title: "Correction visibility", description: "What changed, why, and who approved it" },
];

export const DATA_HANDLING_PILLARS = [
  { num: "01", title: "Licensing", description: "Who owns the data, and\nunder what agreement it's\nused." },
  { num: "02", title: "Permitted use", description: "Which purposes, users\nand displays the license\nallows." },
  { num: "03", title: "Freshness", description: "How current it is, shown as\na time rather than implied." },
  { num: "04", title: "Correction", description: "How restatements are\napplied and made visible." },
  { num: "05", title: "Redistribution", description: "Whether it may be passed\non, and to whom." },
];

export const CONTROL_PRINCIPLES = [
  { key: "roles", title: "Roles", description: "Every action belongs to a named role with\ndefined permissions." },
  { key: "approvals", title: "Approvals", description: "Material steps need a recorded human approval." },
  { key: "events", title: "Immutable events", description: "Records are appended, never silently changed." },
  { key: "segregation", title: "Segregation of duties", description: "No single person drafts, approves and releases\nthe same work." },
  { key: "rollback", title: "Rollback", description: "Return to the last good version, with history kept." },
  { key: "exception", title: "Exception response", description: "Failures stop safely and go to a named owner." },
];

export const INTEGRATION_PRINCIPLES = [
  { num: "01", title: "Documented scope", description: "What's exchanged, and what isn't,\nis written down." },
  { num: "02", title: "System of record", description: "The external source stays\nauthoritative." },
  { num: "03", title: "Permissions", description: "Least access, granted and\nreviewed per role." },
  { num: "04", title: "Idempotency", description: "Repeating a request never\nduplicates its effect." },
  { num: "05", title: "Retries", description: "Bounded and safe, never silent." },
  { num: "06", title: "Monitored failures", description: "Every failure is visible to an owner." },
];

export const AI_PILLARS = [
  { key: "human", title: "Human accountability", description: "A named person owns every\ndecision" },
  { key: "source", title: "Source-linked outputs", description: "Every claim cites its source" },
  { key: "limits", title: "Model limits", description: "Uncertainty is stated, not hidden" },
  { key: "rationale", title: "Reviewable rationale", description: "Reasoning can be checked and\nchallenged" },
];

export const USE_CASE_CARDS = [
  {
    role: "Institutional technology\nleader",
    quote: "“What would make market\ntechnology governable and\nintegrable?”",
    linkText: "See the reference layers",
    href: "#approach",
    image: "/images/market-technology/uc-tech-leader.webp",
    alt: "An audience watching a presentation in a meeting room",
  },
  {
    role: "Research and product\nlead",
    quote: "“How would reliable\ninformation become usable\nin decisions?”",
    linkText: "See evidence and\nprovenance",
    href: "#evidence",
    image: "/images/market-technology/uc-research-lead.webp",
    alt: "A person working on a laptop in a blue lounge with armchairs",
  },
  {
    role: "Enterprise architect",
    quote: "“Where are the integration,\nidentity and audit\nboundaries?”",
    linkText: "See integration principles",
    href: "#integration",
    image: "/images/market-technology/uc-architect.webp",
    alt: "A person working at a desk in a living room with framed pictures",
  },
  {
    role: "Market operations lead",
    quote: "“How might controls and\nevidence reduce operational\nfriction?”",
    linkText: "See the workflow",
    href: "#workflow",
    image: "/images/market-technology/uc-ops-lead.webp",
    alt: "Two monitors on a desk in a dark room",
  },
  {
    role: "Data or infrastructure\npartner",
    quote: "“Which partnership topics\nare relevant?”",
    linkText: "See partnership status",
    href: "#partnership",
    image: "/images/market-technology/uc-partner.webp",
    alt: "A smiling man on a phone call in a café",
  },
];

export const PORTFOLIO_CAPABILITIES = [
  { key: "evidence", label: "Evidence\ndiscipline" },
  { key: "gov", label: "Governance" },
  { key: "sec", label: "Security and\nprivacy review" },
  { key: "eng", label: "Engineering\nstandards" },
];

export const DECISION_CRITERIA = [
  { key: "fit", title: "Strategic fit", description: "Does it serve market participants\nwithin the mandate?" },
  { key: "reg", title: "Regulatory fit", description: "Can it operate without regulated\nactivity it isn't authorized for?" },
  { key: "econ", title: "Economics", description: "Is there a credible, sustainable\nbusiness model?" },
  { key: "ip", title: "Data and IP", description: "Are the rights to data and\ntechnology clear?" },
  { key: "tech", title: "Technology", description: "Is the architecture sound, secure\nand maintainable?" },
  { key: "synergy", title: "Synergy", description: "Does it strengthen other portfolio\nbusinesses?" },
  { key: "risk", title: "Risk", description: "Are operational, legal and\nreputational risks understood?" },
  { key: "owner", title: "Ownership", description: "Is the governance and ownership\nmodel clear?" },
];

export const FAQ_ITEMS = [
  {
    question: "What does market technology mean at Zoiko Markets?",
    answer:
      "It is a strategic focus area for building and owning specialist technology that\nsupports market participants and their information and workflow needs.",
  },
  {
    question: "Does Zoiko Markets offer a trading platform?",
    answer:
      "This page does not identify a live Zoiko Markets trading platform. Zoiko Markets\nis a holding company, not a broker or trading venue.",
  },
  {
    question: "Is Market Technology already available to customers?",
    answer:
      "The category describes a portfolio mandate. Availability requires confirmation for\na particular operating business and service.",
  },
  {
    question: "What kinds of problems does the focus area address?",
    answer:
      "Five recurring participant frictions: fragmented tools, manual unrecorded checks, weak provenance, integration boundary gaps and error-prone handoffs.",
  },
  {
    question: "How is this different from Trading & Workflow Technology?",
    answer:
      "Market Technology sets out the full six-layer architectural focus for participant workflows, evidence, identity and integrations, whereas Trading & Workflow Technology examines specific execution-adjacent workflow patterns.",
  },
  {
    question: "Does Zoiko Markets provide investment advice?",
    answer:
      "No. Nothing on this page is investment advice, a trade recommendation or an offer of regulated financial services.",
  },
  {
    question: "What part does AI play?",
    answer:
      "AI is described strictly as governed assistance with stated uncertainty, source-linked outputs, reviewable rationale and named human decision owners.",
  },
  {
    question: "Does Market Technology have an API?",
    answer:
      "No APIs, SDKs, connectors or live endpoints are published on this page.",
  },
  {
    question: "How does Talvrin relate?",
    answer:
      "Talvrin is Zoiko Markets' confirmed flagship research and monitoring brand; its status does not imply every conceptual layer on this page is deployed.",
  },
  {
    question: "Can my organization explore a partnership?",
    answer:
      "Partnership inquiry routes open only once a staffed contact route, privacy notice and response owner are formally approved.",
  },
];

export const RELATED_FOCUS_AREAS = [
  {
    eyebrow: "Technology · 01",
    title: "Trading & Workflow\nTechnology",
    description: "Evidence, review and controlled\nhandoffs",
    image: "/images/market-technology/rel-trading-workflow.webp",
    inPreparation: false,
    href: "/transaction-enablement-infrastructure",
  },
  {
    eyebrow: "Infrastructure",
    title: "Market Connectivity",
    description: "Page in preparation",
    image: "/images/market-technology/rel-market-connectivity.webp",
    inPreparation: true,
    href: undefined as string | undefined,
  },
  {
    eyebrow: "Intelligence & Data · 03",
    title: "Financial Data",
    description: "Normalization, provenance and\nanalytics",
    image: "/images/market-technology/rel-financial-data.webp",
    inPreparation: false,
    href: "/financial-data",
  },
  {
    eyebrow: "Intelligence & Data · 05",
    title: "Decision Infrastructure",
    description: "Systems that support market\ndecisions",
    image: "/images/market-technology/rel-decision-infra.webp",
    inPreparation: false,
    href: "/research-and-discovery",
  },
];
