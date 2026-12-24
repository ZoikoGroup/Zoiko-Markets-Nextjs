export interface HeroLayer {
  num: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface AnchorLinkItem {
  label: string;
  href: string;
}

export interface StatusLegendItem {
  key: "proposed" | "review" | "verified" | "withdrawn" | "unavailable" | "unknown";
  label: string;
  description: string;
}

export interface GroupHubItem {
  id: "participants" | "venues" | "market-data" | "providers" | "controls";
  title: string;
  description: string;
  image: string;
  alt: string;
  /** Center (x, y) in the 600x600 SVG coordinate space */
  cx: number;
  cy: number;
  /** Top-left (x, y) of the 186x186 node */
  x: number;
  y: number;
}

export interface ConnectivityIssue {
  title: string;
  description: string;
  image: string;
  alt: string;
  offsetDown?: boolean;
}

export interface CapabilityCard {
  status: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface MessageFlowStep {
  numTitle: string;
  description: string;
  worksText: string;
  failsText: string;
  image: string;
  alt: string;
  hasConnector?: boolean;
}

export interface AccessCheckItem {
  id: string;
  label: string;
  question: string;
  defaultChecked: boolean;
}

export interface SixWordRow {
  key: "origin" | "received" | "validated" | "processed" | "disputed" | "revoked";
  word: string;
  tellsYou: string;
  doesNotTellYou: string;
}

export interface ResilienceCell {
  key:
    | "outage"
    | "staleness"
    | "duplicate"
    | "replay"
    | "mismatch"
    | "revocation"
    | "fallback"
    | "promise";
  title: string;
  description: string;
  isDarkHighlight?: boolean;
}

export interface AccountabilityRow {
  key: "oversight" | "source" | "change" | "audit";
  title: string;
  description: string;
}

export interface DataRightRow {
  key: "attribution" | "redistribution" | "scope" | "expiry" | "correction";
  term: string;
  description: string;
}

export interface PrincipleItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  span: "7" | "5";
}

export interface OwnershipTier {
  name: string;
  role: string;
  indentClass: string;
  highlighted?: boolean;
}

export interface PortfolioFitCard {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface KeepReadingCard {
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
}

export const HERO_LAYERS: HeroLayer[] = [
  {
    num: "1",
    title: "Source systems",
    description:
      "Where an event starts. Each one should carry its origin and\nan owner.",
    image: "/images/market-infrastructure/layer-source.webp",
    alt: "Source systems layer",
  },
  {
    num: "2",
    title: "Permission and validation",
    description:
      "Entitlements, licenses and schemas are verified before anything moves forward.",
    image: "/images/market-infrastructure/layer-permission.webp",
    alt: "Permission and validation layer",
  },
  {
    num: "3",
    title: "Transport",
    description:
      "Messages move across the network with delivery logged separately from acceptance.",
    image: "/images/market-infrastructure/layer-transport.webp",
    alt: "Transport layer",
  },
  {
    num: "4",
    title: "Reconciliation",
    description:
      "Both sides compare records and exceptions route directly to a named owner.",
    image: "/images/market-infrastructure/layer-reconciliation.webp",
    alt: "Reconciliation layer",
  },
  {
    num: "5",
    title: "Evidence",
    description:
      "Every step leaves a timestamped, versioned record with an expiry and review owner.",
    image: "/images/market-infrastructure/layer-evidence.webp",
    alt: "Evidence layer",
  },
];

export const ON_THIS_PAGE_LINKS: AnchorLinkItem[] = [
  { label: "The focus", href: "#the-focus" },
  { label: "How it could work", href: "#how-it-could-work" },
  { label: "Risks and controls", href: "#risks-and-controls" },
  { label: "Boundaries and rights", href: "#boundaries-and-rights" },
  { label: "Ownership", href: "#ownership" },
  { label: "Questions", href: "#questions" },
];

export const STRATEGIC_FOCUS_POINTS: string[] = [
  "Infrastructure that links participants, venues and data across markets",
  "Clear ownership of every handoff, permission and correction",
  "Evidence that shows what happened, when, and who was responsible",
];

export const STATUS_LEGEND: StatusLegendItem[] = [
  {
    key: "proposed",
    label: "Proposed",
    description: "A design idea or area of\ninterest.",
  },
  {
    key: "review",
    label: "Under review",
    description: "Evidence is being checked.",
  },
  {
    key: "verified",
    label: "Verified available",
    description: "Approved, current and in\nuse.",
  },
  {
    key: "withdrawn",
    label: "Withdrawn",
    description: "Removed after review.",
  },
  {
    key: "unavailable",
    label: "Unavailable",
    description: "Known, but not offered.",
  },
  {
    key: "unknown",
    label: "Unknown",
    description: "Not enough evidence to say.",
  },
];

export const FIVE_GROUPS: GroupHubItem[] = [
  {
    id: "participants",
    title: "Participants",
    description:
      "Institutions and professionals who need a clear record of what\nthey sent and received.",
    image: "/images/market-infrastructure/hub-participants.webp",
    alt: "Participants",
    cx: 300,
    cy: 102,
    x: 207,
    y: 9,
  },
  {
    id: "venues",
    title: "Venues",
    description:
      "Places where markets meet. Each sets its own rules and\npermissions.",
    image: "/images/market-infrastructure/hub-venues.webp",
    alt: "Venues",
    cx: 492,
    cy: 240,
    x: 399,
    y: 147,
  },
  {
    id: "market-data",
    title: "Market data",
    description:
      "Sources that keep their own rights over how information is\nused and shared.",
    image: "/images/market-infrastructure/hub-market-data.webp",
    alt: "Market data",
    cx: 420,
    cy: 480,
    x: 327,
    y: 387,
  },
  {
    id: "providers",
    title: "Technology providers",
    description: "Teams that build and run the systems in between.",
    image: "/images/market-infrastructure/hub-providers.webp",
    alt: "Technology providers",
    cx: 180,
    cy: 480,
    x: 87,
    y: 387,
  },
  {
    id: "controls",
    title: "Control functions",
    description:
      "Risk, compliance and audit, who need evidence they can\ncheck.",
    image: "/images/market-infrastructure/hub-controls.webp",
    alt: "Control functions",
    cx: 108,
    cy: 240,
    x: 15,
    y: 147,
  },
];

export const CONNECTIVITY_MATTERS: ConnectivityIssue[] = [
  {
    title: "Fragmented flows",
    description:
      "Information takes many separate\nroutes, so no one sees the whole\npath.",
    image: "/images/market-infrastructure/matter-fragmented.webp",
    alt: "Hands pointing to different places on a paper map",
  },
  {
    title: "Inconsistent identifiers",
    description:
      "The same company or instrument\ncarries a different name in each\nsystem.",
    image: "/images/market-infrastructure/matter-identifiers.webp",
    alt: "Overlapping envelopes of many shapes and sizes",
    offsetDown: true,
  },
  {
    title: "Provenance gaps",
    description:
      "A figure arrives without its source,\nversion or time, so it is hard to\ntrust.",
    image: "/images/market-infrastructure/matter-provenance.webp",
    alt: "An open notebook and phone on a cafe table",
  },
  {
    title: "Operational rework",
    description:
      "Teams check and re-enter the\nsame details instead of acting on\nthem.",
    image: "/images/market-infrastructure/matter-rework.webp",
    alt: "A person marking up a table covered in paper clippings",
    offsetDown: true,
  },
];

export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    status: "Proposed",
    title: "Network services",
    description:
      "How messages travel between organizations,\nand who is responsible at each point.",
    image: "/images/market-infrastructure/cap-network.webp",
    alt: "A city at night with bright roads running between towers",
  },
  {
    status: "Proposed",
    title: "Data distribution",
    description:
      "Getting permitted data to the right people,\nwith its rights attached.",
    image: "/images/market-infrastructure/cap-distribution.webp",
    alt: "Repeating lit frames receding down a covered bridge",
  },
  {
    status: "Proposed",
    title: "Interoperability",
    description:
      "Shared meanings and mappings, so different\nsystems can understand each other.",
    image: "/images/market-infrastructure/cap-interop.webp",
    alt: "Interlocking triangular panels on a building facade",
  },
  {
    status: "Proposed",
    title: "Controls",
    description:
      "Checks, limits and approvals built into the\nflow, not added afterward.",
    image: "/images/market-infrastructure/cap-controls.webp",
    alt: "A person reviewing work at a laptop in a blue paneled room",
  },
  {
    status: "Proposed",
    title: "Operating workflows",
    description:
      "The daily steps people take to review, correct\nand close an item.",
    image: "/images/market-infrastructure/cap-workflows.webp",
    alt: "Colleagues talking around desks in an open office",
  },
];

export const MESSAGE_FLOW_STEPS: MessageFlowStep[] = [
  {
    numTitle: "1. Source systems",
    description:
      "The source participant creates\nthe event and owns its\naccuracy.",
    worksText:
      "The event is created with its\norigin, time and owner\nattached.",
    failsText:
      "Missing origin or owner — item\nis held and flagged, never\ninferred.",
    image: "/images/market-infrastructure/flow-source.webp",
    alt: "A large radio dish against a dark sky",
    hasConnector: true,
  },
  {
    numTitle: "2. Permission and\nvalidation",
    description:
      "An entitlement owner checks\nscope, license and identity. A\nvalidation owner checks format\nand mapping.",
    worksText:
      "Scope, license and identity\nare confirmed, and the format\nmakes sense.",
    failsText:
      "Permission denied or format\ninvalid — blocked at entry and\nreason logged.",
    image: "/images/market-infrastructure/flow-permission.webp",
    alt: "Folded white panels on a building",
    hasConnector: true,
  },
  {
    numTitle: "3. Transport",
    description:
      "The network owner moves the\nmessage and records its\ndelivery.",
    worksText: "Delivery is acknowledged and\nlogged as delivery only.",
    failsText:
      "Outage or timeout — status\nstays unknown; delivery is\nnever assumed.",
    image: "/images/market-infrastructure/flow-transport.webp",
    alt: "Light trails on a road through hills at night",
    hasConnector: true,
  },
  {
    numTitle: "4. Reconciliation",
    description:
      "Both sides compare records.\nThe receiver confirms\nseparately.",
    worksText:
      "Records match, and the\nreceiver confirms in a\nseparate step.",
    failsText:
      "Records mismatch — held\napart and routed directly to a\nnamed owner.",
    image: "/images/market-infrastructure/flow-reconciliation.webp",
    alt: "Two wireframe polyhedra side by side",
    hasConnector: true,
  },
  {
    numTitle: "5. Evidence",
    description:
      "Governance keeps the outcome,\nversion, review date and expiry.",
    worksText: "The outcome is documented,\nwith a review date and an\nexpiry.",
    failsText:
      "Item is revoked or expired —\ndownstream users notified and\ncorrection linked.",
    image: "/images/market-infrastructure/flow-evidence.webp",
    alt: "Tall shelves of bound volumes",
    hasConnector: false,
  },
];

export const ACCESS_CHECKS: AccessCheckItem[] = [
  {
    id: "tenant",
    label: "Tenant",
    question: "Is this the right customer environment?",
    defaultChecked: true,
  },
  {
    id: "role",
    label: "Role",
    question: "Does this person’s job need it?",
    defaultChecked: true,
  },
  {
    id: "legal-entity",
    label: "Legal entity",
    question: "Is the right company asking?",
    defaultChecked: true,
  },
  {
    id: "venue-permission",
    label: "Venue permission",
    question: "Has the venue agreed?",
    defaultChecked: false,
  },
  {
    id: "data-rights",
    label: "Data rights",
    question: "Does the license cover this use?",
    defaultChecked: false,
  },
];

export const SIX_WORDS: SixWordRow[] = [
  {
    key: "origin",
    word: "Origin",
    tellsYou: "Who created the event, with its version, time and owner.",
    doesNotTellYou: "That the source has been checked.",
  },
  {
    key: "received",
    word: "Received",
    tellsYou: "The message arrived.",
    doesNotTellYou:
      "That anyone agreed to it. Receipt is not commercial\nacceptance or settlement.",
  },
  {
    key: "validated",
    word: "Validated",
    tellsYou: "Format and mapping passed the stated checks.",
    doesNotTellYou: "That the content is true or approved.",
  },
  {
    key: "processed",
    word: "Processed",
    tellsYou: "The receiving system finished its own step.",
    doesNotTellYou: "That a trade was executed, cleared or settled.",
  },
  {
    key: "disputed",
    word: "Disputed",
    tellsYou: "Someone has challenged it and an owner is reviewing.",
    doesNotTellYou: "Which side is right.",
  },
  {
    key: "revoked",
    word: "Revoked",
    tellsYou: "It should no longer be used. A link points to the correction.",
    doesNotTellYou: "That every copy has already been removed.",
  },
];

export const RESILIENCE_CELLS: ResilienceCell[] = [
  {
    key: "outage",
    title: "Outage",
    description:
      "Say the status is unknown. Never\nassume a message got through.",
  },
  {
    key: "staleness",
    title: "Staleness",
    description:
      "Show the age of the data and stop\nusing it past its limit.",
  },
  {
    key: "duplicate",
    title: "Duplicate",
    description:
      "Mark the repeat, keep the first, and\nact only once.",
  },
  {
    key: "replay",
    title: "Replay",
    description:
      "Label resent messages so old\nevents are not read as new.",
  },
  {
    key: "mismatch",
    title: "Mismatch",
    description:
      "Hold the item apart and send it to a\nnamed owner.",
  },
  {
    key: "revocation",
    title: "Revocation",
    description:
      "Withdraw the item, link the\ncorrection and tell its users.",
  },
  {
    key: "fallback",
    title: "Fallback",
    description:
      "Move to a safe, limited mode that a\nperson has approved.",
  },
  {
    key: "promise",
    title: "Not a service promise",
    description:
      "These are proposed design ideas.\nWe publish no uptime or speed\nfigures.",
    isDarkHighlight: true,
  },
];

export const ACCOUNTABILITY_ITEMS: AccountabilityRow[] = [
  {
    key: "oversight",
    title: "Oversight model",
    description:
      "Named people set the rules, review exceptions and can stop\nthe flow.",
  },
  {
    key: "source",
    title: "Source responsibility",
    description:
      "Whoever provides information stays responsible for its\naccuracy and corrections.",
  },
  {
    key: "change",
    title: "Change control",
    description:
      "Changes are proposed, tested, approved and dated, with a\nway back.",
  },
  {
    key: "audit",
    title: "Auditability",
    description:
      "Decisions leave a record that a reviewer can follow. We claim\nno audit certification here.",
  },
];

export const AUTH_DESCRIBES: string[] = [
  "A strategic focus of a holding company",
  "Design principles that are proposed",
  "The kinds of business that could fit",
];

export const AUTH_DOES_NOT_OFFER: string[] = [
  "An exchange, trading venue or venue access",
  "Brokerage or trade execution",
  "Custody, clearing or settlement",
  "Investment advice or an offer to invest",
];

export const DATA_RIGHTS_ROWS: DataRightRow[] = [
  {
    key: "attribution",
    term: "Attribution",
    description: "Name the source whenever its data is shown.",
  },
  {
    key: "redistribution",
    term: "Redistribution",
    description: "Passing data on needs its own permission.",
  },
  {
    key: "scope",
    term: "Access scope",
    description: "State who may use it, for what purpose and in which entity.",
  },
  {
    key: "expiry",
    term: "Expiry",
    description: "When a license ends, access ends with it.",
  },
  {
    key: "correction",
    term: "Correction",
    description:
      "When the source fixes an error, everyone downstream should\nhear about it.",
  },
];

export const PRINCIPLES_BENTO: PrincipleItem[] = [
  {
    title: "Separation of ownership",
    description:
      "The people who own a rule, a system\nand a data source are named\nseparately, so no one marks their own\nwork.",
    image: "/images/market-infrastructure/principle-ownership.webp",
    alt: "A tall stone office tower seen from below",
    span: "7",
  },
  {
    title: "Accountable\nhandoffs",
    description:
      "Each step says who\npassed it on and who took\nit over.",
    image: "/images/market-infrastructure/principle-handoffs.webp",
    alt: "Three colleagues sharing work across a table",
    span: "5",
  },
  {
    title: "Measurable\nobservability",
    description:
      "If it matters, it can be\nseen and checked, not\nguessed.",
    image: "/images/market-infrastructure/principle-observability.webp",
    alt: "Overlapping glass tiles on a curved roof",
    span: "5",
  },
  {
    title: "Human override",
    description:
      "A person can always pause, question or\nreverse an automated step, and the\nrecord shows that they did.",
    image: "/images/market-infrastructure/principle-override.webp",
    alt: "A person in silhouette thinking at a desk",
    span: "7",
  },
];

export const OWNERSHIP_TIERS: OwnershipTier[] = [
  {
    name: "Zoiko Financial Group Inc.",
    role: "Parent company",
    indentClass: "",
  },
  {
    name: "Zoiko Markets Inc.",
    role: "Specialist markets holding company",
    indentClass: "pl-[28px]",
  },
  {
    name: "Markets-focused businesses",
    role: "Including Talvrin, the portfolio flagship",
    indentClass: "pl-[56px]",
    highlighted: true,
  },
];

export const OWNERSHIP_REASONS: { title: string; description: string }[] = [
  {
    title: "Build or acquire",
    description:
      "We may develop a business ourselves or consider one that already fits the\nmandate.",
  },
  {
    title: "Portfolio stewardship",
    description:
      "We set direction, governance and capital discipline. Operating teams keep their\nfocus.",
  },
  {
    title: "A long horizon",
    description: "We look for durable value rather than quick wins.",
  },
];

export const PORTFOLIO_FIT_CARDS: PortfolioFitCard[] = [
  {
    title: "Market Connectivity",
    description:
      "Links actors and systems. Infrastructure is wider:\nit adds the operations, controls, data rights and\ngovernance that keep those links working.",
    image: "/images/market-infrastructure/fit-connectivity.webp",
    alt: "City roads at night linking many districts",
  },
  {
    title: "Financial Data",
    description:
      "Looks at the information itself: where it comes\nfrom, what it means and who may use it.",
    image: "/images/market-infrastructure/fit-financial-data.webp",
    alt: "City lights across a continent seen from orbit",
  },
  {
    title: "Decision Infrastructure",
    description:
      "Looks at how people review evidence and record\nthe decisions they make.",
    image: "/images/market-infrastructure/fit-decision.webp",
    alt: "An audience watching a presentation",
  },
];

export const PARTNER_HAVE_READY: string[] = [
  "Your organization and role",
  "A short, high-level summary",
  "The focus area that fits best",
];

export const PARTNER_NEVER_SEND: string[] = [
  "Trade, contract or customer records",
  "Confidential financial information",
  "Passwords, keys or market data files",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What does market infrastructure mean at Zoiko Markets?",
    answer:
      "It is a strategic portfolio focus on systems and connective layers that help participants,\nvenues and data work together. The label does not confirm any currently deployed\nexchange or clearing service.",
  },
  {
    question: "Is Zoiko Markets an exchange or broker?",
    answer:
      "No. Zoiko Markets Inc. is a specialist markets holding company. This page does not offer an exchange, trading venue, brokerage, trade execution, custody, clearing, settlement or investment advice.",
  },
  {
    question: "Does this page show live market connections?",
    answer:
      "No. Examples and diagrams on this page illustrate strategic focus and proposed design principles. No operating service has been verified as available on this page.",
  },
  {
    question: "How does market infrastructure differ from market connectivity?",
    answer:
      "Market connectivity focuses on linking actors and systems. Market infrastructure is wider: it adds the operations, controls, data rights and governance that keep those links working.",
  },
  {
    question: "Can an institution explore a partnership?",
    answer:
      "Zoiko Markets is interested in infrastructure businesses, venues, data providers and technology teams that share these principles. Online inquiries are not open yet; a contact route will appear once staffed and approved.",
  },
  {
    question: "What role does Talvrin play?",
    answer:
      "Talvrin is our flagship public markets intelligence brand built around source-linked, traceable information. Its status does not imply deployed market infrastructure interfaces or integration.",
  },
  {
    question: "Who owns the market data?",
    answer:
      "Data sources retain their own rights and attribution. A connection carries data but never transfers licensing or redistribution permission, which remain governed by separate agreements.",
  },
  {
    question: "How is infrastructure reliability evaluated?",
    answer:
      "Reliability relies on planned failure modes (outage, staleness, duplicate, replay, mismatch, revocation, fallback), named handoff owners and auditable change control — not unverified uptime claims.",
  },
  {
    question: "Does using AI automate market decisions?",
    answer:
      "No. Under proposed governance principles, a named human owner can always pause, question or reverse any automated step, with every override recorded.",
  },
  {
    question: "What should founders submit?",
    answer:
      "Wait until the approved contact route opens, and keep any initial summary high-level: organization, role and relevant focus area. Never send trade records, confidential financials, keys or data files.",
  },
];

export const KEEP_READING_CARDS: KeepReadingCard[] = [
  {
    title: "Portfolio Mandate",
    description: "Why Zoiko Markets owns\ninfrastructure",
    href: "#ownership",
    image: "/images/market-infrastructure/reading-mandate.webp",
    alt: "A long wooden pier reaching into still water at sunset",
  },
  {
    title: "Admission Criteria",
    description: "The principles we look for",
    href: "#principles",
    image: "/images/market-infrastructure/reading-admission.webp",
    alt: "A hand writing notes on paper",
  },
  {
    title: "Market Connectivity",
    description: "How linking differs from\ninfrastructure",
    href: "#portfolio-fit",
    image: "/images/market-infrastructure/reading-connectivity.webp",
    alt: "A covered bridge between two buildings",
  },
  {
    title: "Governance",
    description: "Who is accountable, and for what",
    href: "#accountability",
    image: "/images/market-infrastructure/reading-governance.webp",
    alt: "A grand vaulted public hall with stone columns",
  },
];
