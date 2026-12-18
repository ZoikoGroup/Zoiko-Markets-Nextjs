export const MANDATE_ITEMS = [
  "Connecting participants, venues and data",
  "Clearer accountability and traceability",
  "Long-horizon portfolio ownership",
] as const;

export const ECOSYSTEM_ROLES = [
  {
    title: "Participants",
    description: "Institutions and teams that act in markets.",
  },
  {
    title: "Venues",
    description: "Places where activity is organized and recorded.",
  },
  {
    title: "Market data",
    description: "Prices, reference data and events — with owners and rights.",
  },
  {
    title: "Technology providers",
    description: "Systems that move and process records.",
  },
  {
    title: "Control functions",
    description: "Risk, compliance and oversight teams.",
  },
] as const;

export const CONNECTIVITY_PROBLEMS = [
  {
    id: "fragmented",
    title: "Fragmented flows",
    description: "Records move through many\nhand-offs, each a chance for\ndelay or loss.",
  },
  {
    id: "identifiers",
    title: "Inconsistent identifiers",
    description: "The same thing is named\ndifferently in different systems.",
  },
  {
    id: "provenance",
    title: "Provenance gaps",
    description: "It’s hard to tell where a figure\ncame from and what changed it.",
  },
  {
    id: "rework",
    title: "Operational rework",
    description: "Teams repeat checks and fix the\nsame breaks again.",
  },
] as const;

export const TAXONOMY_FAMILIES = [
  {
    num: "01",
    title: "Network services",
    description: "Reliable paths between participants, venues and\ndata sources.",
    image: "/images/focus-areas-infrastructure-market-infrastructure/tax-01.webp",
    featured: true,
  },
  {
    num: "02",
    title: "Data distribution",
    description: "Getting the right data to the right place, with\nrights respected.",
    image: "/images/focus-areas-infrastructure-market-infrastructure/tax-02.webp",
    featured: false,
  },
  {
    num: "03",
    title: "Interoperability",
    description: "Shared formats and identifiers so systems\nunderstand each other.",
    image: "/images/focus-areas-infrastructure-market-infrastructure/tax-03.webp",
    featured: false,
  },
  {
    num: "04",
    title: "Controls",
    description: "Checks, permissions and oversight built into the\nflow.",
    image: "/images/focus-areas-infrastructure-market-infrastructure/tax-04.webp",
    featured: false,
  },
  {
    num: "05",
    title: "Operating workflows",
    description: "Repeatable processes for exceptions, changes\nand reviews.",
    image: "/images/focus-areas-infrastructure-market-infrastructure/tax-05.webp",
    featured: false,
  },
] as const;

export const ARCHITECTURE_STEPS = [
  {
    num: "01",
    title: "Source systems",
    description: "Where records originate — participant, venue or data provider systems.",
    bullets: [
      "Each source has a named owner",
      "Records keep their original identifiers",
    ],
  },
  {
    num: "02",
    title: "Permission & validation",
    description: "Every inbound record is checked against tenant, role, legal entity and licence rules.",
    bullets: [
      "Schema and format checks run before routing",
      "Unpermitted or malformed records are held",
    ],
  },
  {
    num: "03",
    title: "Transport",
    description: "Governed movement between systems with explicit hand-offs and sequence tracking.",
    bullets: [
      "Named sender and receiver at each hop",
      "Fallback paths require human sign-off",
    ],
  },
  {
    num: "04",
    title: "Reconciliation",
    description: "Comparing what was confirmed against what was recorded across systems.",
    bullets: [
      "Mismatches are flagged, never overwritten",
      "Adjustments preserve the original record",
    ],
  },
  {
    num: "05",
    title: "Evidence",
    description: "An auditable trail of origin, checks, changes and accountable owners.",
    bullets: [
      "Immutable log of state transitions",
      "Supports regulatory and internal review",
    ],
  },
] as const;

export const ENTITLEMENT_BOUNDARIES = [
  {
    title: "Tenant",
    description: "Which organization’s environment the request belongs to.",
  },
  {
    title: "Role",
    description: "What this person or system is allowed to do.",
  },
  {
    title: "Legal entity",
    description: "Which legal entity is acting and accountable.",
  },
  {
    title: "Venue permissions",
    description: "Whether access to a venue is actually granted.",
  },
  {
    title: "Data rights",
    description: "What the licence allows — view, store or redistribute.",
  },
] as const;

export const PROVENANCE_STATES = [
  {
    title: "Origin",
    description: "Where and by whom it was created.",
    alert: false,
  },
  {
    title: "Received",
    description: "It arrived — nothing more.",
    alert: false,
  },
  {
    title: "Validated",
    description: "It passed format and permission checks.",
    alert: false,
  },
  {
    title: "Processed",
    description: "It was used by the next step.",
    alert: false,
  },
  {
    title: "Disputed",
    description: "Someone has challenged it.",
    alert: true,
  },
  {
    title: "Revoked",
    description: "It must no longer be used.",
    alert: true,
  },
] as const;

export const RESILIENCE_MODES = [
  {
    mode: "Outage",
    looksLike: "A source or path stops responding.",
    response: "Make the gap visible; switch to the agreed fallback.",
  },
  {
    mode: "Staleness",
    looksLike: "Data stops updating but looks current.",
    response: "Show last-updated times; flag stale data.",
  },
  {
    mode: "Duplicate",
    looksLike: "The same record arrives twice.",
    response: "Detect by identifier; process once.",
  },
  {
    mode: "Replay",
    looksLike: "Old records are re-sent.",
    response: "Check sequence and time; hold for review.",
  },
  {
    mode: "Mismatch",
    looksLike: "Two systems disagree.",
    response: "Flag for reconciliation; never silently overwrite.",
  },
  {
    mode: "Revocation",
    looksLike: "Rights or records are withdrawn.",
    response: "Stop use and propagate the revocation.",
  },
  {
    mode: "Fallback",
    looksLike: "The primary route can’t be used.",
    response: "Use a documented, tested alternative with human sign-off.",
  },
] as const;

export const CONTROL_GOVERNANCE_ITEMS = [
  {
    title: "Oversight model",
    description: "Clear review and escalation at the right level.",
  },
  {
    title: "Source responsibility",
    description: "Every source has an accountable owner.",
  },
  {
    title: "Change control",
    description: "Changes are reviewed, recorded and reversible.",
  },
  {
    title: "Auditability",
    description: "Who did what, and when, can be shown.",
  },
] as const;

export const OPERATING_PRINCIPLE_ITEMS = [
  {
    title: "Separation of ownership",
    description: "Owners of data, systems and decisions stay distinct.",
  },
  {
    title: "Accountable hand-offs",
    description: "Every hand-off has a sender and a receiver.",
  },
  {
    title: "Measurable observability",
    description: "Health is visible, not assumed.",
  },
  {
    title: "Human override",
    description: "People can stop or correct the flow.",
  },
] as const;

export const DATA_RIGHTS_ITEMS = [
  {
    title: "Attribution",
    description: "Sources are credited as their licences require.",
  },
  {
    title: "Redistribution",
    description: "Data is passed on only where rights allow.",
  },
  {
    title: "Access scope",
    description: "Access matches what the licence covers.",
  },
  {
    title: "Expiry",
    description: "Rights that end are honored when they end.",
  },
  {
    title: "Correction",
    description: "Corrections flow to everyone who received the data.",
  },
] as const;

export const RATIONALE_CARDS = [
  {
    title: "Build or acquire",
    description: "Infrastructure businesses may be built or\nacquired where they fit the mandate.",
    image: "/images/focus-areas-infrastructure-market-infrastructure/rat-01.webp",
  },
  {
    title: "Portfolio stewardship",
    description: "Active ownership with clear mandates and\nregular review.",
    image: "/images/focus-areas-infrastructure-market-infrastructure/rat-02.webp",
  },
  {
    title: "Long-horizon value",
    description: "Infrastructure rewards patience rather than\nshort-term returns.",
    image: "/images/focus-areas-infrastructure-market-infrastructure/rat-03.webp",
  },
] as const;

export const RELATED_FOCUS_CARDS = [
  {
    title: "Market Connectivity",
    description: "Linking participants, venues and data.",
    note: "Focus area",
    href: "/focus-areas-infrastructure-adjacent-market-services",
  },
  {
    title: "Financial Data",
    description: "Structured data with clear\nprovenance.",
    note: "Focus area",
    href: "/financial-data",
  },
  {
    title: "Decision Infrastructure",
    description: "Evidence that supports decisions.",
    note: "Focus area",
    href: "/research-and-discovery",
  },
  {
    title: "Talvrin",
    description: "Flagship public markets intelligence\nbrand.",
    note: "Doesn’t imply deployed interfaces",
    href: "/market-intelligence",
  },
] as const;

export const FAQS = [
  {
    code: "Q01",
    question: "What does market infrastructure mean at Zoiko Markets?",
    answer:
      "It is a strategic portfolio focus on systems and connective layers that help participants, venues and\ndata work together. The label does not confirm any currently deployed exchange or clearing\nservice.",
  },
  {
    code: "Q02",
    question: "Is Zoiko Markets an exchange or broker?",
    answer:
      "No. Zoiko Markets is a specialist markets holding company — not a regulated exchange, broker-dealer, custodian or clearing house.",
  },
  {
    code: "Q03",
    question: "Does this page show live market connections?",
    answer:
      "No. Diagrams and examples on this page are illustrative models explaining strategic focus and design principles.",
  },
  {
    code: "Q04",
    question: "How does market infrastructure differ from market connectivity?",
    answer:
      "Market infrastructure covers the broader foundational layer (controls, governance, provenance, resilience), while market connectivity focuses on linking participants, venues and data.",
  },
  {
    code: "Q05",
    question: "Can an institution explore a partnership?",
    answer:
      "Yes, through the corporate inquiry channel once a staffed and privacy-reviewed route is open.",
  },
  {
    code: "Q06",
    question: "What role does Talvrin play?",
    answer:
      "Talvrin is Zoiko Markets’ flagship public markets intelligence brand, separate from infrastructure operating entities.",
  },
] as const;

export const RELATED_RESOURCES = [
  {
    title: "Portfolio mandate",
    subtitle: "What Zoiko Markets builds and owns",
    href: "/portfolio-mandate",
  },
  {
    title: "Admission criteria",
    subtitle: "The eight tests for anything new",
    href: "/our-approach-overview",
  },
  {
    title: "Transaction-Enablement Infrastructure",
    subtitle: "Infrastructure · 02",
    href: "/transaction-enablement-infrastructure",
  },
  {
    title: "Governance",
    subtitle: "Baselines, controls and escalation",
    href: "/ownership-model",
  },
] as const;

export const PUBLICATION_STATUS = [
  { term: "Document", detail: "ZM-FA-INF-01" },
  { term: "Route", detail: "Pending approval" },
  { term: "Evidence review", detail: "Pending" },
  { term: "Publish state", detail: "Prepared for approval — not live" },
] as const;
