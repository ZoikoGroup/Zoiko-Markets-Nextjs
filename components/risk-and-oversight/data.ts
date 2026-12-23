export const ORBIT_NODES = [
  {
    href: "#d-legal",
    image: "/images/risk-and-oversight/ev-book.webp",
    lines: ["Legal &", "regulatory"],
    left: 224,
    top: -43.22,
  },
  {
    href: "#d-sec",
    image: "/images/risk-and-oversight/ob-sec.webp",
    lines: ["Security &", "privacy"],
    left: 471.67,
    top: 141.11,
  },
  {
    href: "#d-data",
    image: "/images/risk-and-oversight/ob-data.webp",
    lines: ["Data"],
    left: 385.27,
    top: 448.75,
  },
  {
    href: "#d-ai",
    image: "/images/risk-and-oversight/ob-ai.webp",
    lines: ["Model & AI"],
    left: 62.72,
    top: 448.75,
  },
  {
    href: "#d-strat",
    image: "/images/risk-and-oversight/ob-strat.webp",
    lines: ["Strategic &", "operational"],
    left: -23.69,
    top: 141.11,
  },
] as const;

export const NOT_LIST = [
  "Broker-dealer",
  "Investment adviser",
  "Exchange",
  "Bank",
  "Custodian",
  "Asset manager",
  "Trade-execution service",
] as const;

export const DOMAINS = [
  {
    id: "d-legal",
    num: "01",
    title: "Legal & regulatory",
    lines: [
      "Whether a business, product or market activity fits the",
      "legal and regulatory position of the entity that would",
      "carry it out.",
    ],
    image: "/images/risk-and-oversight/domain-legal.webp",
    alt: "Historic stone buildings along a narrow canal",
    iconIndex: 0,
    isHero: true,
  },
  {
    id: "d-sec",
    num: "02",
    title: "Security & privacy",
    lines: [
      "Minimizing data, limiting access by",
      "need, assessing third parties and",
      "escalating incidents.",
    ],
    image: "/images/risk-and-oversight/domain-sec.webp",
    alt: "Two monitors glowing on a desk in a dark room",
    iconIndex: 1,
    isHero: false,
  },
  {
    id: "d-data",
    num: "03",
    title: "Data",
    lines: [
      "Knowing where data came from,",
      "which version it is, whether it may",
      "be used, and how it’s corrected.",
    ],
    image: "/images/risk-and-oversight/domain-data.webp",
    alt: "A long, ornate library hall lined with bookshelves",
    iconIndex: 2,
    isHero: false,
  },
  {
    id: "d-ai",
    num: "04",
    title: "Model & AI",
    lines: [
      "Human accountability, evaluated",
      "use cases, and gates for model",
      "changes and withdrawal.",
    ],
    image: "/images/risk-and-oversight/domain-ai.webp",
    alt: "Model and AI architecture backdrop",
    iconIndex: 3,
    isHero: false,
  },
  {
    id: "d-strat",
    num: "05",
    title: "Strategic & operational",
    lines: [
      "Portfolio concentration, ownership",
      "rationale and whether a business",
      "can scale responsibly.",
    ],
    image: "/images/risk-and-oversight/domain-strat.webp",
    alt: "A winding road through green mountains",
    iconIndex: 6,
    isHero: false,
  },
] as const;

export const LIFECYCLE_STEPS = [
  {
    num: "1",
    title: "Identify",
    lines: ["Name the risk and where it sits."],
    wheelLeft: 176.63,
    wheelTop: -19,
  },
  {
    num: "2",
    title: "Assess",
    lines: ["Consider likelihood and impact."],
    wheelLeft: 357.82,
    wheelTop: 67.6,
  },
  {
    num: "3",
    title: "Assign",
    lines: ["Give it an accountable owner at", "the right entity."],
    wheelLeft: 403.56,
    wheelTop: 262.18,
  },
  {
    num: "4",
    title: "Mitigate",
    lines: ["Choose responses in proportion", "to the risk."],
    wheelLeft: 274.76,
    wheelTop: 418.22,
  },
  {
    num: "5",
    title: "Monitor",
    lines: ["Revisit it as conditions change."],
    wheelLeft: 76.49,
    wheelTop: 418.22,
  },
  {
    num: "6",
    title: "Escalate",
    lines: ["Raise what exceeds agreed", "limits to the appropriate level."],
    wheelLeft: -50.29,
    wheelTop: 262.18,
  },
  {
    num: "7",
    title: "Review",
    lines: ["Learn, and update the principles."],
    wheelLeft: -1.5,
    wheelTop: 67.6,
  },
] as const;

export const DECISION_RIGHTS_ROWS = [
  {
    topicLines: ["Risk principles"],
    setsLines: ["Common principles and expectations"],
    doesLines: ["Applies them to its own products and", "markets"],
  },
  {
    topicLines: ["Legal & regulatory fit"],
    setsLines: ["Considers fit before admitting or", "scaling a business"],
    doesLines: ["Holds and complies with any", "authorizations it needs"],
  },
  {
    topicLines: ["Security & privacy"],
    setsLines: ["Baseline expectations"],
    doesLines: ["Implements and evidences controls"],
  },
  {
    topicLines: ["Data & models"],
    setsLines: ["Provenance, review and withdrawal", "gates"],
    doesLines: ["Operates data and models day to day"],
  },
  {
    topicLines: ["Product claims"],
    setsLines: ["Claims must be sourced and owned"],
    doesLines: ["Approves and maintains its own claims"],
  },
  {
    topicLines: ["Major portfolio", "decisions"],
    setsLines: ["Capital, ownership and portfolio", "changes"],
    doesLines: ["Provides information and proposals"],
  },
] as const;

export const DETAIL_TABS = [
  {
    id: "tb-legal",
    tabLabel: "Legal & regulatory boundaries",
    iconIndex: 0,
    heading: "Legal and regulatory boundaries",
    image: "/images/risk-and-oversight/detail-legal.webp",
    imageAlt: "Historic towers above a city square under heavy cloud",
    introLines: [
      "Regulated activity belongs to the entity authorized for it.",
      "Zoiko Markets doesn’t extend its own status to its",
      "businesses, or theirs to itself.",
    ],
    bullets: [
      ["Entity-specific statements of what each business does", "and doesn’t do"],
      ["Regulatory fit considered before admitting or scaling a", "business"],
      ["Formal disclosures referenced only once they’re legally", "approved and published"],
    ],
    notClaimedLines: [
      "Not claimed: that any principle here gives legal",
      "coverage in every jurisdiction.",
    ],
  },
  {
    id: "tb-sec",
    tabLabel: "Security & privacy",
    iconIndex: 1,
    heading: "Security & privacy",
    image: "/images/risk-and-oversight/domain-sec.webp",
    imageAlt: "Two monitors glowing on a desk in a dark room",
    introLines: [
      "Common baseline expectations cover minimizing data,",
      "limiting access by need, assessing third parties and",
      "escalating incidents.",
    ],
    bullets: [
      ["Holding company sets baseline security and privacy expectations"],
      ["Responsible operating entities implement and evidence controls"],
      ["Material incidents escalated according to entity responsibility"],
    ],
    notClaimedLines: [
      "Not claimed: security certifications, audit opinions, or continuous monitoring.",
    ],
  },
  {
    id: "tb-data",
    tabLabel: "Data governance",
    iconIndex: 2,
    heading: "Data governance",
    image: "/images/risk-and-oversight/domain-data.webp",
    imageAlt: "A long, ornate library hall lined with bookshelves",
    introLines: [
      "Knowing where data came from, which version it is,",
      "whether it may be used, and how it’s corrected.",
    ],
    bullets: [
      ["Provenance and licensing tracked before data enters use"],
      ["Review and withdrawal gates governed alongside operating teams"],
      ["Corrections tracked and propagated when upstream data changes"],
    ],
    notClaimedLines: [
      "Not claimed: live commercial data licensing or real-time market feeds.",
    ],
  },
  {
    id: "tb-ai",
    tabLabel: "AI & model risk",
    iconIndex: 3,
    heading: "AI & model risk",
    image: "/images/risk-and-oversight/domain-ai.webp",
    imageAlt: "Model and AI architecture backdrop",
    introLines: [
      "Human accountability, evaluated use cases, and gates",
      "for model changes and withdrawal.",
    ],
    bullets: [
      ["Named human accountability before any model or AI deployment"],
      ["Defined review and withdrawal gates prior to material updates"],
      ["No autonomous trade recommendations or execution advice"],
    ],
    notClaimedLines: [
      "Not claimed: proprietary model thresholds, live model telemetry, or independent audit.",
    ],
  },
  {
    id: "tb-claims",
    tabLabel: "Product & claims",
    iconIndex: 4,
    heading: "Product & claims",
    image: "/images/risk-and-oversight/decision-photo.webp",
    imageAlt: "Colleagues working side by side at a shared table",
    introLines: [
      "Material public claims must be sourced, reviewed and",
      "owned by the responsible entity prior to publication.",
    ],
    bullets: [
      ["Distinctions maintained between proposed policy, verified facts, and tested controls"],
      ["Outdated claims paused or corrected when supporting evidence expires"],
      ["Each operating business approves and maintains its own product claims"],
    ],
    notClaimedLines: [
      "Not claimed: live product availability or approved regulatory marketing clearances.",
    ],
  },
  {
    id: "tb-third",
    tabLabel: "Third parties",
    iconIndex: 5,
    heading: "Third parties",
    image: "/images/risk-and-oversight/related-sec.webp",
    imageAlt: "Third party governance infrastructure",
    introLines: [
      "Assessing third-party dependencies, counterparty",
      "boundaries and escalation paths before reliance.",
    ],
    bullets: [
      ["Clear delineation of contractual counterparties and vendor obligations"],
      ["Third-party risks assessed proportionate to operating reliance"],
      ["Periodic review as vendor arrangements or conditions change"],
    ],
    notClaimedLines: [
      "Not claimed: endorsed external vendors or audited third-party compliance.",
    ],
  },
  {
    id: "tb-strat",
    tabLabel: "Strategic & capital",
    iconIndex: 6,
    heading: "Strategic & capital",
    image: "/images/risk-and-oversight/domain-strat.webp",
    imageAlt: "A winding road through green mountains",
    introLines: [
      "Portfolio concentration, ownership rationale and",
      "whether a business can scale responsibly.",
    ],
    bullets: [
      ["Zoiko Markets leads major capital, ownership and portfolio changes"],
      ["Operating businesses provide information, execution proposals and reporting"],
      ["Legal and regulatory fit weighed before admitting or scaling businesses"],
    ],
    notClaimedLines: [
      "Not claimed: capital commitments, investment returns, or published scoring weights.",
    ],
  },
] as const;

export const ESCALATION_STEPS = [
  { num: "1", title: "Identify", lines: ["The issue is noticed", "and logged."], gold: false },
  { num: "2", title: "Pause", lines: ["The claim is taken", "down or qualified."], gold: true },
  {
    num: "3",
    title: "Owner review",
    lines: ["The accountable", "owner checks the", "facts."],
    gold: false,
  },
  { num: "4", title: "Correct", lines: ["Wording or", "evidence is fixed."], gold: false },
  {
    num: "5",
    title: "Restore",
    lines: ["Republished, or", "withdrawn for good."],
    gold: false,
  },
] as const;

export const EVIDENCE_CARDS = [
  {
    badge: "Proposed policy",
    variant: "lilac" as const,
    bodyLines: ["How we intend to work."],
    footer: "On this page: all principles and sequences",
    isActive: true,
  },
  {
    badge: "Verified published fact",
    variant: "green" as const,
    bodyLines: ["Checked against an approved, current", "source."],
    footer: "On this page: none marked yet",
    isActive: false,
  },
  {
    badge: "Internally tested control",
    variant: "warm" as const,
    bodyLines: ["Operating, and tested by the responsible", "entity."],
    footer: "On this page: none published",
    isActive: false,
  },
  {
    badge: "Independent assurance",
    variant: "gray" as const,
    bodyLines: ["Signed and current, from an independent", "party."],
    footer: "On this page: none",
    isActive: false,
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "What is Zoiko Markets’ legal status?",
    answerLines: [
      "It’s a specialist markets holding company within Zoiko Financial Group Inc. It isn’t",
      "a broker-dealer, investment adviser, exchange, bank, custodian, asset manager",
      "or trade-execution service.",
    ],
  },
  {
    question: "Who decides on risk?",
    answerLines: [
      "Zoiko Markets sets portfolio-level principles and makes major portfolio decisions.",
      "Each operating business runs and evidences its own controls. Named owners will",
      "be listed once confirmed.",
    ],
  },
  {
    question: "Are risks monitored live?",
    answerLines: [
      "No. On this page, “Monitor” describes periodic review as conditions change and does not represent continuous or real-time operational monitoring.",
    ],
  },
  {
    question: "Does this page give any risk assurance?",
    answerLines: [
      "No. This page sets out proposed portfolio governance principles only and does not provide any certification, audit opinion, or guarantee of risk-free operation.",
    ],
  },
  {
    question: "What should partners expect?",
    answerLines: [
      "Partners should start with the entity boundary and division of decision rights. Any institutional diligence inquiry route will open only after it is staffed and privacy-reviewed.",
    ],
  },
] as const;

export const RELATED_PAGES = [
  {
    eyebrow: "Governance · 01",
    titleLines: ["Governance Overview"],
    descLines: ["Page in preparation"],
    image: "/images/risk-and-oversight/related-gov.webp",
    inPreparation: true,
    href: undefined,
  },
  {
    eyebrow: "Governance",
    titleLines: ["Corporate &", "Regulatory", "Boundaries"],
    descLines: ["Page in preparation"],
    image: "/images/risk-and-oversight/related-crb.webp",
    inPreparation: true,
    href: undefined,
  },
  {
    eyebrow: "Trust · 01",
    titleLines: ["Responsible", "Technology"],
    descLines: ["Page in preparation"],
    image: "/images/risk-and-oversight/related-resp.webp",
    inPreparation: true,
    href: undefined,
  },
  {
    eyebrow: "Trust · 03",
    titleLines: ["Security"],
    descLines: ["Principles and evidence", "states"],
    image: "/images/risk-and-oversight/related-sec.webp",
    inPreparation: false,
    href: "/security",
  },
  {
    eyebrow: "Ownership model",
    titleLines: ["Strategic Governance"],
    descLines: ["How the portfolio is", "governed"],
    image: "/images/risk-and-oversight/related-strat.webp",
    inPreparation: false,
    href: "/governance-overview",
  },
] as const;
