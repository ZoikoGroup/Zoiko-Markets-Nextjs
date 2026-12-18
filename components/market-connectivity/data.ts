export interface InterchangeActor {
  id: string;
  label: string;
  sublabel: string;
  avatar: string;
  tabLabel: string;
  tabAvatar: string;
  panelTitle: string;
  panelSubtitle: string;
  panelImage: string;
  couldCarry: string;
  boundary: string;
}

export const INTERCHANGE_ACTORS: InterchangeActor[] = [
  {
    id: "users",
    label: "Users",
    sublabel: "Permissioned",
    avatar: "/images/market-connectivity/actor-users.webp",
    tabLabel: "Users",
    tabAvatar: "/images/market-connectivity/actor-users.webp",
    panelTitle: "Permissioned users",
    panelSubtitle: "Authorized people at participating organizations.",
    panelImage: "/images/market-connectivity/actor-panel-users.webp",
    couldCarry: "Research, status updates and workflow tasks.",
    boundary: "Access by role and entitlement, never by location selection.",
  },
  {
    id: "institutional-systems",
    label: "Institutional\nsystems",
    sublabel: "Systems of\nrecord",
    avatar: "/images/market-connectivity/actor-systems.webp",
    tabLabel: "Institutional systems",
    tabAvatar: "/images/market-connectivity/actor-systems.webp",
    panelTitle: "Institutional systems",
    panelSubtitle: "Internal systems of record within participating organizations.",
    panelImage: "/images/market-connectivity/actor-panel-users.webp",
    couldCarry: "Versioned schemas, delivery receipts and reconciliation state.",
    boundary: "Scoped to approved tenant environments; never implies custody or clearing.",
  },
  {
    id: "data-providers",
    label: "Data\nproviders",
    sublabel: "Licensed\nsources",
    avatar: "/images/market-connectivity/actor-providers.webp",
    tabLabel: "Data providers",
    tabAvatar: "/images/market-connectivity/actor-providers.webp",
    panelTitle: "Licensed data providers",
    panelSubtitle: "External market-data and reference-data sources.",
    panelImage: "/images/market-connectivity/actor-panel-users.webp",
    couldCarry: "Source identifiers, license metadata and timestamps.",
    boundary: "Redistribution and retention follow source agreements; no live feed implied.",
  },
  {
    id: "venues",
    label: "Venues",
    sublabel: "Rules apply",
    avatar: "/images/market-connectivity/actor-venues.webp",
    tabLabel: "Venues",
    tabAvatar: "/images/market-connectivity/actor-venues.webp",
    panelTitle: "Regulated and specialist venues",
    panelSubtitle: "Trading and market venues governed by external rulebooks.",
    panelImage: "/images/market-connectivity/actor-panel-users.webp",
    couldCarry: "Reference identifiers and lifecycle status indicators where permitted.",
    boundary: "Zoiko Markets is not a venue or broker-dealer; no exchange access implied.",
  },
  {
    id: "counterparties",
    label: "Counterparties",
    sublabel: "Agreements\nneeded",
    avatar: "/images/market-connectivity/actor-counterparties.webp",
    tabLabel: "Counterparties",
    tabAvatar: "/images/market-connectivity/actor-counterparties.webp",
    panelTitle: "Counterparties",
    panelSubtitle: "Authorized external organizations operating under bilateral terms.",
    panelImage: "/images/market-connectivity/actor-panel-users.webp",
    couldCarry: "Structured confirmations and supersede references.",
    boundary: "Requires explicit agreement and named owners before any link exists.",
  },
  {
    id: "downstream-workflows",
    label: "Downstream\nworkflows",
    sublabel: "Operations,\nrecords",
    avatar: "/images/market-connectivity/actor-workflows.webp",
    tabLabel: "Downstream workflows",
    tabAvatar: "/images/market-connectivity/actor-workflows.webp",
    panelTitle: "Downstream workflows",
    panelSubtitle: "Operational, compliance and audit-review processes.",
    panelImage: "/images/market-connectivity/actor-panel-users.webp",
    couldCarry: "Traceable status events, exceptions and correction chains.",
    boundary: "Automation flags discrepancies; named people approve and resolve.",
  },
];

export const MANDATE_CARDS = [
  {
    pill: "Strategic Focus",
    pillTone: "gold" as const,
    cardBg: "bg-[#FFFAF0]",
    cardBorder: "border border-[#B4965A]",
    body: "Market connectivity is a Zoiko\nMarkets portfolio mandate.",
    evidence: "Evidence: About page and homepage",
  },
  {
    pill: "Illustrative Pattern",
    pillTone: "lilac" as const,
    cardBg: "bg-[#FBF9F5]",
    cardBorder: "border border-[#E7E1E9]",
    body: "Diagrams, flows and examples\nshow proposed designs only.",
    evidence: "Evidence: this specification",
  },
  {
    pill: "Verified Capability",
    pillTone: "neutral" as const,
    cardBg: "bg-white",
    cardBorder: "border border-dashed border-[#DDD3E3]",
    body: "Shown only with approved\nevidence for a named service.",
    evidence: "None published",
  },
];

export const DESIGN_OBJECTIVES = [
  {
    title: "Interoperability",
    description: "Systems exchange information\nthrough shared, versioned\ncontracts.",
    image: "/images/market-connectivity/obj-interoperability.webp",
    alt: "A lit bridge over a river at dusk",
  },
  {
    title: "Traceability",
    description: "Every message keeps its sender,\nsource and history.",
    image: "/images/market-connectivity/obj-traceability.webp",
    alt: "An open book lying on green grass",
  },
  {
    title: "Reduced handoffs",
    description: "Fewer manual steps between\npeople and systems.",
    image: "/images/market-connectivity/obj-reduced-handoffs.webp",
    alt: "Several hands pointing at a paper map",
  },
  {
    title: "Safer coordination",
    description: "Clear owners, states and\nexceptions across organizations.",
    image: "/images/market-connectivity/obj-safer-coordination.webp",
    alt: "A calm, bright office lounge with wooden furniture",
  },
];

export const LIFECYCLE_STEPS = [
  { num: "1", label: "Discover", highlighted: false },
  { num: "2", label: "Approve scope", highlighted: false },
  { num: "3", label: "Configure", highlighted: false },
  { num: "4", label: "Test", highlighted: false },
  { num: "5", label: "Activate", highlighted: true },
  { num: "6", label: "Monitor", highlighted: false },
  { num: "7", label: "Retire", highlighted: false },
];

export interface LifecycleRow {
  step: string;
  status: string;
  tone: "gold" | "lilac" | "neutral" | "blue";
  metadata: string;
  notImplied: string;
}

export const LIFECYCLE_ROWS: LifecycleRow[] = [
  {
    step: "01 Discovery",
    status: "Strategic focus",
    tone: "gold",
    metadata: "Actors, intended business problem",
    notImplied: "No current service availability",
  },
  {
    step: "02 Scope review",
    status: "Proposed evaluation",
    tone: "lilac",
    metadata: "Sponsor, permissions, data rights",
    notImplied: "No partner acceptance",
  },
  {
    step: "03 Contract and approval",
    status: "Pending validation",
    tone: "neutral",
    metadata: "Legal, licensing and risk owners",
    notImplied: "No automatic entitlement",
  },
  {
    step: "04 Technical assessment",
    status: "Illustrative design",
    tone: "lilac",
    metadata: "Source, receiver, schema, version",
    notImplied: "No live endpoint",
  },
  {
    step: "05 Controlled testing",
    status: "Proposed test state",
    tone: "blue",
    metadata: "Test dataset, signatures, evidence",
    notImplied: "No production connection",
  },
  {
    step: "06 Monitoring and retirement",
    status: "Conceptual lifecycle",
    tone: "neutral",
    metadata: "Delivery state, correction and revocation",
    notImplied: "No uptime or SLA promise",
  },
];

export const MESSAGE_STATES = [
  {
    num: "1",
    title: "Sent",
    description: "The message left the sender.",
    indentClass: "lg:mr-[102px]",
    highlighted: false,
  },
  {
    num: "2",
    title: "Received",
    description: "It arrived at the recipient.",
    indentClass: "lg:ml-[34px] lg:mr-[68px]",
    highlighted: false,
  },
  {
    num: "3",
    title: "Accepted",
    description: "The recipient checked it and agreed to process it.",
    indentClass: "lg:ml-[68px] lg:mr-[34px]",
    highlighted: false,
  },
  {
    num: "4",
    title: "Completed",
    description: "The agreed action finished, and its owner confirmed it.",
    indentClass: "lg:ml-[102px]",
    highlighted: true,
  },
];

export const INTERFACE_PRINCIPLES = [
  {
    num: "01",
    title: "Versioning",
    description: "Changes never break existing consumers silently.",
  },
  {
    num: "02",
    title: "Schema contracts",
    description: "Both sides agree on the shape of every message.",
  },
  {
    num: "03",
    title: "Idempotency",
    description: "Sending the same message twice has one effect.",
  },
  {
    num: "04",
    title: "Observability",
    description: "Every message's state can be seen and traced.",
  },
  {
    num: "05",
    title: "Graceful degradation",
    description: "When something fails, it fails visibly and safely.",
  },
];

export interface ExceptionRow {
  label: string;
  tone: "gold" | "lilac" | "neutral";
  response: string;
  owner: string;
}

export const EXCEPTION_ROWS: ExceptionRow[] = [
  {
    label: "Timeout",
    tone: "gold",
    response: "Mark the state as unknown, never delivered; retry safely",
    owner: "Integration owner",
  },
  {
    label: "Duplicate",
    tone: "lilac",
    response: "Detect it and process it only once",
    owner: "Integration owner",
  },
  {
    label: "Invalid payload",
    tone: "gold",
    response: "Reject with a clear reason and keep the original",
    owner: "Data steward",
  },
  {
    label: "Stale feed",
    tone: "neutral",
    response: "Show the data's age and pause dependent steps",
    owner: "Data owner",
  },
  {
    label: "Revoked access",
    tone: "neutral",
    response: "Stop at once and record who and when",
    owner: "Access administrator",
  },
  {
    label: "Provider outage",
    tone: "gold",
    response: "Show a degraded notice; no silent fallback",
    owner: "Service owner",
  },
];

export const USE_CASE_CARDS = [
  {
    role: "Financial institution",
    quote: "“What controls would\nonboarding and operations\nneed?”",
    linkText: "See identity and access",
    href: "#identity-access",
    image: "/images/market-connectivity/usecase-institution.webp",
    alt: "A bright open-plan office with a grey office chair",
  },
  {
    role: "Data provider",
    quote: "“How would rights,\nprovenance and corrections\nbe handled?”",
    linkText: "See data rights",
    href: "#data-rights",
    image: "/images/market-connectivity/usecase-data-provider.webp",
    alt: "A laptop beside a latte and glasses on a wooden café table",
  },
  {
    role: "Venue operator",
    quote: "“Would a connection imply\nmembership or trade\naccess?”",
    linkText: "See the perimeter",
    href: "#perimeter",
    image: "/images/market-connectivity/usecase-venue.webp",
    alt: "A city square seen from above between two church towers",
  },
  {
    role: "Technology partner",
    quote: "“Which interface principles\nwould we need to meet?”",
    linkText: "See interface principles",
    href: "#interface-principles",
    image: "/images/market-connectivity/usecase-tech-partner.webp",
    alt: "A person working on a laptop at a bright desk",
  },
  {
    role: "Operations team",
    quote: "“How would failures and\nreconciliation be handled?”",
    linkText: "See exceptions",
    href: "#exceptions",
    image: "/images/market-connectivity/usecase-operations.webp",
    alt: "Two monitors on a desk in a dark room",
  },
];

export const NOT_LIST = [
  "A broker-dealer",
  "An exchange",
  "An investment adviser",
  "A custodian",
  "A bank",
  "An execution service",
];

export const PARTNERSHIP_CHECKLIST = [
  { num: "1", label: "A clear problem" },
  { num: "2", label: "The actors involved" },
  { num: "3", label: "Jurisdictions" },
  { num: "4", label: "Data rights" },
  { num: "5", label: "The use case" },
  { num: "6", label: "An executive sponsor" },
  { num: "7", label: "Security readiness" },
];

export const FAQ_ITEMS = [
  {
    question: "What is market connectivity?",
    answer:
      "Technology and operational patterns that can link authorized users, systems,\nmarket-data sources, venues and workflows. This is a strategic focus of Zoiko\nMarkets, not proof of a deployed service.",
  },
  {
    question: "Does Zoiko Markets connect directly to exchanges?",
    answer:
      "No specific active exchange connections are confirmed by the cited public\nsources. Don't interpret this page as offering venue access.",
  },
  {
    question: "Can I trade or route orders through this page?",
    answer:
      "No. Zoiko Markets is a holding company, not a broker-dealer, exchange,\nexecution service or investment adviser.",
  },
  {
    question: "Which data providers are integrated?",
    answer:
      "No market-data providers, feeds or licensing relationships are named or implied as live integrations on this page.",
  },
  {
    question: "Which protocols or APIs are supported?",
    answer:
      "No protocols, SDKs, endpoints or APIs are published. Interface principles describe proposed standards for versioning, schemas, idempotency, observability and safe failure.",
  },
  {
    question: "How would access be controlled?",
    answer:
      "Under the proposed model, access is narrowed in layers across organization, tenant, principal, role and time-limited scoped authorization.",
  },
  {
    question: "How would failed or duplicate messages be handled?",
    answer:
      "Each exception carries a defined response and role owner: timeouts remain unknown rather than assumed delivered, duplicates are processed once, and failures surface visibly.",
  },
  {
    question: "Is Talvrin a market-connectivity service?",
    answer:
      "No. Talvrin is the confirmed flagship research and monitoring brand of Zoiko Markets, and its status does not establish a live connectivity product.",
  },
  {
    question: "Can a company discuss a connectivity partnership?",
    answer:
      "Partnership inquiry is not yet open. Discussion would open only once a staffed contact route, privacy notice, consent handling and named owner are verified.",
  },
  {
    question: "Does this page include investment advice?",
    answer:
      "No. Nothing on this page is investment advice, a recommendation or an offer of any regulated financial service.",
  },
];

export const RELATED_PATHWAYS = [
  {
    eyebrow: "Infrastructure",
    title: "Market Infrastructure",
    description: "Page in preparation",
    image: "/images/market-connectivity/related-market-infra.webp",
    inPreparation: true,
    href: undefined as string | undefined,
  },
  {
    eyebrow: "Technology · 02",
    title: "Market Technology",
    description: "Technology built for market\nparticipants",
    image: "/images/market-connectivity/related-market-tech.webp",
    inPreparation: false,
    href: "/market-intelligence",
  },
  {
    eyebrow: "Intelligence & Data · 03",
    title: "Financial Data",
    description: "Normalization, provenance and\nanalytics",
    image: "/images/market-connectivity/related-financial-data.webp",
    inPreparation: false,
    href: "/financial-data",
  },
  {
    eyebrow: "Technology · 01",
    title: "Trading & Workflow\nTechnology",
    description: "Evidence, review and controlled\nhandoffs",
    image: "/images/market-connectivity/related-trading-tech.webp",
    inPreparation: false,
    href: "/transaction-enablement-infrastructure",
  },
];
