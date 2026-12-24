const IMG = "/images/shared-strategic-infrastructure";

export const SSI_ASSETS = {
  heroBgGrid: `${IMG}/hero-bg-grid.svg`,
  heroArrow: `${IMG}/icon-hero-arrow.svg`,
  heroNote: `${IMG}/icon-hero-note.svg`,
  fdnConnectors: `${IMG}/fdn-connectors.svg`,

  directoryBg: `${IMG}/directory-bg.webp`,
  leverageArrow: `${IMG}/icon-leverage-arrow.svg`,
  capCheck: `${IMG}/icon-cap-check.svg`,
  capWarning: `${IMG}/icon-cap-warning.svg`,

  rightsHolding: `${IMG}/rights-holding.webp`,
  rightsOperating: `${IMG}/rights-operating.webp`,

  adoptionBg: `${IMG}/adoption-bg.webp`,
  adoptionExit: `${IMG}/icon-adoption-exit.svg`,

  boundariesPhoto: `${IMG}/boundaries-photo.webp`,
  boundaryLock: `${IMG}/icon-boundary-lock.svg`,

  riskMountain: `${IMG}/risk-mountain.webp`,
  riskArrow: `${IMG}/icon-risk-arrow.svg`,
  riskRule: `${IMG}/icon-risk-rule.svg`,

  boundariesBan: `${IMG}/icon-boundaries-ban.svg`,

  ctaBg: `${IMG}/cta-bg.webp`,
  ctaArrow: `${IMG}/icon-cta-arrow.svg`,
  ctaWarning: `${IMG}/icon-cta-warning.svg`,

  faqDesk: `${IMG}/faq-desk.webp`,
  faqOpen: `${IMG}/icon-faq-open.svg`,
  faqClosed: `${IMG}/icon-faq-closed.svg`,

  ledgerLights: `${IMG}/ledger-lights.webp`,
};

export const HERO_BUSINESSES = [
  {
    badge: "Business A",
    title: "Market data",
    subtitle: "Uses technology, data, security",
    image: `${IMG}/hero-biz-a.webp`,
  },
  {
    badge: "Business B",
    title: "Analytics",
    subtitle: "Uses architecture, data, design",
    image: `${IMG}/hero-biz-b.webp`,
  },
  {
    badge: "Business C",
    title: "Workflow",
    subtitle: "Uses design, commercial, operating",
    image: `${IMG}/hero-biz-c.webp`,
  },
] as const;

export const HERO_FOUNDATION_ITEMS = [
  { label: "Technology", href: "#cap-tech", icon: `${IMG}/icon-fdn-tech.svg` },
  {
    label: "Architecture",
    href: "#cap-arch",
    icon: `${IMG}/icon-fdn-arch.svg`,
  },
  { label: "Data", href: "#cap-data", icon: `${IMG}/icon-fdn-data.svg` },
  { label: "Security", href: "#cap-sec", icon: `${IMG}/icon-fdn-security.svg` },
  { label: "Design", href: "#cap-design", icon: `${IMG}/icon-fdn-design.svg` },
  {
    label: "Commercial",
    href: "#cap-comm",
    icon: `${IMG}/icon-fdn-commercial.svg`,
  },
  {
    label: "Operating",
    href: "#cap-ops",
    icon: `${IMG}/icon-fdn-operating.svg`,
  },
] as const;

export const TAXONOMY_ITEMS = [
  {
    tone: "green" as const,
    label: "Strategic capability",
    text: "A published part of the portfolio approach. It describes intent, not a live service.",
    emphasis: null as string | null,
  },
  {
    tone: "lavender" as const,
    label: "Proposed pattern",
    text: "A design or process this page recommends. It isn't deployed.",
    emphasis: null as string | null,
  },
  {
    tone: "gray" as const,
    label: "Verified available",
    text: "Backed by a named owner, scope and evidence. ",
    emphasis: "None is shown on this page yet.",
  },
] as const;

export const LEVERAGE_ROWS = [
  {
    image: `${IMG}/leverage-01-security.webp`,
    imageAlt: "People working at tables in a busy shared workspace",
    problem: "Each business rebuilds the same security baseline from scratch.",
    sharedResponse:
      "A common baseline, with product-specific controls added on top.",
    outcome:
      "Teams spend more time on customers. Each business still owns its controls.",
  },
  {
    image: `${IMG}/leverage-02-data.webp`,
    imageAlt: "Hands writing in a notebook beside a laptop",
    problem:
      "The same kind of data is governed differently in every business.",
    sharedResponse: "Common expectations for lineage, licensing and access.",
    outcome: "Each business still controls who can lawfully use its data.",
  },
  {
    image: `${IMG}/leverage-03-design.webp`,
    imageAlt: "A bright industrial-style workspace with long tables",
    problem: "Every team designs its own forms, patterns and checks.",
    sharedResponse: "Accessible, reusable patterns teams can adopt.",
    outcome: "Each product keeps its own brand and customer proposition.",
  },
] as const;

export const CAPABILITY_AREAS = [
  {
    id: "cap-tech",
    num: "01",
    shortLabel: "Technology",
    directoryDescription: "Cloud, developer, AI and integration principles",
    directoryIcon: `${IMG}/icon-dir-01-tech.svg`,
    eyebrow: "Technology foundations",
    title: "Reusable engineering, used where it fits",
    bullets: [
      "Shared engineering standards and tooling principles",
      "AI as governed assistance, with people accountable",
      "Integration principles rather than ready-made connectors",
    ],
    boundary: "No vendor guarantees, hosting claims or live connectors.",
    image: `${IMG}/cap-01-tech.webp`,
    imageAlt: "Two monitors on a desk in a dim room",
    icon: `${IMG}/icon-cap-01-tech.svg`,
    imageFirst: true,
  },
  {
    id: "cap-arch",
    num: "02",
    shortLabel: "Architecture",
    directoryDescription: "Reference patterns and integration boundaries",
    directoryIcon: `${IMG}/icon-dir-02-arch.svg`,
    eyebrow: "Architecture and interoperability",
    title: "Reference patterns with clear edges",
    bullets: [
      "Reusable reference patterns and standards",
      "Defined boundaries between shared and company systems",
      "Each pattern versioned and owner-approved",
    ],
    boundary: "No protocol support is declared without a registry record.",
    image: `${IMG}/cap-02-arch.webp`,
    imageAlt: "A grand hall with an ornate gilded ceiling and arches",
    icon: `${IMG}/icon-cap-02-arch.svg`,
    imageFirst: false,
  },
  {
    id: "cap-data",
    num: "03",
    shortLabel: "Data",
    directoryDescription: "Lineage, normalization, access and licensing",
    directoryIcon: `${IMG}/icon-dir-03-data.svg`,
    eyebrow: "Strategic data capabilities",
    title: "Common guardrails, separate data",
    bullets: [
      "Lineage and provenance you can trace",
      "Normalization where formats differ",
      "Access and licensing guardrails",
    ],
    boundary:
      "Shared infrastructure never grants access to another business’s or customer’s data.",
    image: `${IMG}/cap-03-data.webp`,
    imageAlt: "Lines of code on a dark computer screen",
    icon: `${IMG}/icon-cap-03-data.svg`,
    imageFirst: true,
  },
  {
    id: "cap-sec",
    num: "04",
    shortLabel: "Security",
    directoryDescription: "Least privilege, segregation, review and audit",
    directoryIcon: `${IMG}/icon-dir-04-sec.svg`,
    eyebrow: "Security, privacy and identity",
    title: "Least privilege, by default",
    bullets: [
      "Least-privilege access and segregation",
      "Review before any connection or access grant",
      "Audit trails that show who did what",
    ],
    boundary: "No certifications or specific controls are claimed.",
    image: `${IMG}/cap-04-sec.webp`,
    imageAlt:
      "A wallet, phone, watch and headphones laid out on a dark surface",
    icon: `${IMG}/icon-cap-04-sec.svg`,
    imageFirst: false,
  },
  {
    id: "cap-design",
    num: "05",
    shortLabel: "Design",
    directoryDescription: "Accessible patterns within brand boundaries",
    directoryIcon: `${IMG}/icon-dir-05-design.svg`,
    eyebrow: "Design systems and experience",
    title: "Accessible patterns, distinct products",
    bullets: [
      "Reusable, accessible interaction patterns",
      "Shared research methods",
      "Clear brand boundaries between companies",
    ],
    boundary: "Shared design never overrides a company’s own product.",
    image: `${IMG}/cap-05-design.webp`,
    imageAlt:
      "Designers sketching on paper around a table covered in drawings",
    icon: `${IMG}/icon-cap-05-design.svg`,
    imageFirst: true,
  },
  {
    id: "cap-comm",
    num: "06",
    shortLabel: "Commercial",
    directoryDescription: "Distribution, procurement and partnerships",
    directoryIcon: `${IMG}/icon-dir-06-comm.svg`,
    eyebrow: "Commercial enablement",
    title: "Coordinated, never guaranteed",
    bullets: [
      "Potential distribution relationships",
      "Shared procurement where terms allow",
      "Coordinated strategic partnerships",
    ],
    boundary: "No guaranteed customers, channel reach or contracts.",
    image: `${IMG}/cap-06-comm.webp`,
    imageAlt:
      "People around a meeting table, one filming with a phone on a small tripod",
    icon: `${IMG}/icon-cap-06-comm.svg`,
    imageFirst: false,
  },
  {
    id: "cap-ops",
    num: "07",
    shortLabel: "Operating",
    directoryDescription: "Playbooks, vendor processes and support patterns",
    directoryIcon: `${IMG}/icon-dir-07-ops.svg`,
    eyebrow: "Operating services enablement",
    title: "Templates teams can choose to use",
    bullets: [
      "Common operational playbooks",
      "Shared vendor processes",
      "Optional support patterns",
    ],
    boundary: "No public operations portal or support service level.",
    image: `${IMG}/cap-07-ops.webp`,
    imageAlt: "A person working at a laptop on a desk, seen from above",
    icon: `${IMG}/icon-cap-07-ops.svg`,
    imageFirst: true,
  },
] as const;

export const RIGHTS_MATRIX_ROWS = [
  {
    capability: "Technology and\narchitecture",
    holding: "Defines reusable standards and guardrails",
    operating: "Chooses fit-for-purpose implementation and feature priorities",
    evidence: "Approved pattern version and assurance status",
  },
  {
    capability: "Data",
    holding: "Sets group-level governance expectations",
    operating: "Controls lawful access and product-specific use",
    evidence: "License, provenance, purpose and retention",
  },
  {
    capability: "Security and identity",
    holding: "Provides a baseline and escalation policy",
    operating: "Implements product controls and service operations",
    evidence: "Threat model, access approvals, isolation tests",
  },
  {
    capability: "Design and research",
    holding: "Offers accessible patterns and research methods",
    operating: "Owns its customer proposition and product experience",
    evidence: "Accessibility evidence and product approval",
  },
  {
    capability: "Commercial",
    holding: "Coordinates approved strategic partnerships",
    operating: "Owns accounts, pricing and commitments",
    evidence: "Contract, consent and approved channel scope",
  },
  {
    capability: "Operating playbooks",
    holding: "Defines common policy and optional templates",
    operating: "Owns delivery, staffing and local execution",
    evidence: "Service boundary and a named exception owner",
  },
] as const;

export const ADOPTION_STEPS = [
  {
    step: "1",
    title: "Discover",
    description: "What could be reused?",
    highlighted: false,
  },
  {
    step: "2",
    title: "Assess fit",
    description: "Does it suit this business?",
    highlighted: false,
  },
  {
    step: "3",
    title: "Risk review",
    description: "Security, legal and data checks",
    highlighted: false,
  },
  {
    step: "4",
    title: "Integrate",
    description: "A controlled implementation",
    highlighted: false,
  },
  {
    step: "5",
    title: "Measure",
    description: "Is it actually helping?",
    highlighted: false,
  },
  {
    step: "6",
    title: "Revisit",
    description: "Keep, change or discontinue",
    highlighted: true,
  },
] as const;

export const COMMERCIAL_DATA_BOUNDARIES = [
  {
    title: "Cost",
    description: "Who pays, and how is it shared fairly?",
    icon: `${IMG}/icon-boundary-01-cost.svg`,
    spanTwo: false,
  },
  {
    title: "Licensing",
    description: "Does the license allow reuse across businesses?",
    icon: `${IMG}/icon-boundary-02-licensing.svg`,
    spanTwo: false,
  },
  {
    title: "Intellectual property",
    description:
      "Shared tooling stays separate from company and customer IP.",
    icon: `${IMG}/icon-boundary-03-ip.svg`,
    spanTwo: false,
  },
  {
    title: "Tenant isolation",
    description: "Is each business’s data kept separate?",
    icon: `${IMG}/icon-boundary-04-tenant.svg`,
    spanTwo: false,
  },
  {
    title: "Permitted use",
    description: "What purposes has it been approved for?",
    icon: `${IMG}/icon-boundary-05-use.svg`,
    spanTwo: true,
  },
] as const;

export const EXAMPLE_SCENARIOS = [
  {
    title: "Market-data reuse",
    shared:
      "A common way to record where data came from and what its license allows",
    staysLocal: "Which data each product uses, and who can see it",
    image: `${IMG}/scenario-01-market-data.webp`,
    imageAlt: "A black-and-white aerial view of a city at night",
  },
  {
    title: "Analytics reuse",
    shared: "Reviewed analysis patterns and governed AI assistance",
    staysLocal:
      "The questions asked, the conclusions drawn and who is accountable",
    image: `${IMG}/scenario-02-analytics.webp`,
    imageAlt: "A laptop, a glass of juice and a phone on a bright white desk",
  },
  {
    title: "Design-system reuse",
    shared: "Accessible components, such as forms and data tables",
    staysLocal: "Each product’s brand, content and customer experience",
    image: `${IMG}/scenario-03-design.webp`,
    imageAlt: "Hands sketching designs on paper spread across a table",
  },
] as const;

export const RISK_FAILURE_MODES = [
  {
    mode: "Incompatible controls",
    response: "Pause the integration until controls align",
  },
  {
    mode: "Stale data",
    response: "Flag it, refresh it, or stop using it",
  },
  {
    mode: "Vendor failure",
    response: "Switch to the documented fallback",
  },
  {
    mode: "Access revoked",
    response: "Remove access everywhere it was granted",
  },
  {
    mode: "Conflict of interest",
    response: "Escalate to an independent owner",
  },
] as const;

export const BOUNDARY_PILLS = [
  "Not a broker-dealer, investment adviser, exchange, custodian or trade execution service",
  "No automatic access to another business’s or customer’s data",
  "No cost-saving or performance guarantees",
] as const;

export const FAQ_ITEMS = [
  {
    question: "What is shared?",
    answer:
      "Potentially, reusable technology, architecture, data governance, security, design, commercial and operating capabilities, where reuse creates real leverage.",
    defaultOpen: true,
  },
  {
    question: "Is adoption required?",
    answer:
      "No. Use is optional and fit-reviewed. A business can decline, or discontinue later.",
    defaultOpen: true,
  },
  {
    question: "Who owns the data?",
    answer:
      "Each operating business controls lawful access to its own data. Shared infrastructure doesn’t give anyone access to another business’s data.",
    defaultOpen: true,
  },
  {
    question: "What remains autonomous?",
    answer:
      "Operating businesses retain ownership of their customer relationships, product roadmaps, local commercial execution and product-specific risk decisions.",
    defaultOpen: false,
  },
  {
    question: "Do you offer a hosted platform or API?",
    answer:
      "No. These categories describe the portfolio operating approach; no tools, vendors, APIs or public platforms are offered or guaranteed here.",
    defaultOpen: false,
  },
  {
    question: "Are cost savings guaranteed?",
    answer:
      "No. Nothing on this page promises savings, speed gains, channel reach or commercial outcomes.",
    defaultOpen: false,
  },
  {
    question: "Is Zoiko Markets a regulated financial service?",
    answer:
      "No. Zoiko Markets is a specialist holding company and is not a broker-dealer, investment adviser, exchange, custodian or trade execution service.",
    defaultOpen: false,
  },
] as const;

export const RELATED_PATHWAYS = [
  {
    eyebrow: "Value Creation · 01",
    title: "Capital Allocation",
    description: "Three lenses behind resource choices",
    href: "/capital-allocation",
    image: `${IMG}/related-01-capital-allocation.webp`,
    inPrep: false,
  },
  {
    eyebrow: "Value Creation · 03",
    title: "Technology Leverage",
    description: "Page in preparation",
    href: null as string | null,
    image: `${IMG}/related-02-tech-leverage.webp`,
    inPrep: true,
  },
  {
    eyebrow: "Value Creation · 04",
    title: "Enterprise Value Creation",
    description: "Page in preparation",
    href: null as string | null,
    image: `${IMG}/related-03-value-creation.webp`,
    inPrep: true,
  },
  {
    eyebrow: "Admission & Growth · 03",
    title: "Strategic Partnerships",
    description: "Collaboration without ownership change",
    href: "/strategic-partnership",
    image: `${IMG}/related-04-strategic-partnerships.webp`,
    inPrep: false,
  },
] as const;

export const LEDGER_CARDS = [
  {
    label: "Content owner",
    value: "Portfolio Strategy (to be confirmed)",
  },
  {
    label: "Review date",
    value: "Not yet reviewed",
  },
  {
    label: "Withdrawal",
    value: "Claims removed when evidence lapses",
  },
] as const;
