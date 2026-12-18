export const IMAGES = "/images/research-and-discovery";

export const ANCHORS = {
  lifecycle: "research-lifecycle",
  sourceEvidence: "source-evidence",
  governanceExclusions: "governance-exclusions",
  partnerPathway: "partner-pathway",
} as const;

export type RouteMapStep = {
  step: string;
  label: string;
  image: string;
  /** Exact Figma coordinates inside the 453.39 x 571.03 route-map frame */
  leftPct: number;
  topPct: number;
  badgeLeftPx: number;
  circleSize: 64 | 78;
  pillOffsetClass?: string;
  isFinal?: boolean;
};

export const ROUTE_MAP_STEPS: RouteMapStep[] = [
  {
    step: "1",
    label: "Question",
    image: `${IMAGES}/route-01-question.webp`,
    leftPct: (23.53 / 453.39) * 100,
    topPct: (34.8 / 571.03) * 100,
    badgeLeftPx: 55.67,
    circleSize: 64,
    pillOffsetClass: "pl-[21.1px]",
  },
  {
    step: "2",
    label: "Source selection",
    image: `${IMAGES}/route-02-source-selection.webp`,
    leftPct: (200.48 / 453.39) * 100,
    topPct: (25.09 / 571.03) * 100,
    badgeLeftPx: 79.11,
    circleSize: 64,
  },
  {
    step: "3",
    label: "Screening hypothesis",
    image: `${IMAGES}/route-03-screening.webp`,
    leftPct: (315.72 / 453.39) * 100,
    topPct: (129.59 / 571.03) * 100,
    badgeLeftPx: 94.46,
    circleSize: 64,
    pillOffsetClass: "pr-[73.4px]",
  },
  {
    step: "4",
    label: "Evidence capture",
    image: `${IMAGES}/route-04-evidence.webp`,
    leftPct: (163.41 / 453.39) * 100,
    topPct: (215.25 / 571.03) * 100,
    badgeLeftPx: 81.28,
    circleSize: 64,
  },
  {
    step: "5",
    label: "Review",
    image: `${IMAGES}/route-05-review.webp`,
    leftPct: (37.79 / 453.39) * 100,
    topPct: (320.31 / 571.03) * 100,
    badgeLeftPx: 50.03,
    circleSize: 64,
    pillOffsetClass: "pl-[17.92px]",
  },
  {
    step: "6",
    label: "Monitoring and change",
    image: `${IMAGES}/route-06-monitoring.webp`,
    leftPct: (163.33 / 453.39) * 100,
    topPct: (415.11 / 571.03) * 100,
    badgeLeftPx: 98.6,
    circleSize: 64,
  },
  {
    step: "7",
    label: "Documented conclusion",
    image: `${IMAGES}/route-07-conclusion.webp`,
    leftPct: (307.99 / 453.39) * 100,
    topPct: (481.92 / 571.03) * 100,
    badgeLeftPx: 102.19,
    circleSize: 78,
    pillOffsetClass: "pr-[80.82px]",
    isFinal: true,
  },
];

export type AudiencePathway = {
  audience: string;
  question: string;
  pillLabel: string;
  href: string;
  image: string;
  multilinePill?: boolean;
};

export const AUDIENCE_PATHWAYS: AudiencePathway[] = [
  {
    audience: "Research teams",
    question: "Where does human\nreview fit in an evidence-\nled workflow?",
    pillLabel: "Research lifecycle",
    href: `#${ANCHORS.lifecycle}`,
    image: `${IMAGES}/pathway-01-research-teams.webp`,
  },
  {
    audience: "Institutions",
    question: "How are traceability,\nrights and audit readiness\nhandled?",
    pillLabel: "Governance and\nexclusions",
    href: `#${ANCHORS.governanceExclusions}`,
    image: `${IMAGES}/pathway-02-institutions.webp`,
    multilinePill: true,
  },
  {
    audience: "Technology teams",
    question: "How does source lineage\nshape integration design?",
    pillLabel: "Source evidence",
    href: `#${ANCHORS.sourceEvidence}`,
    image: `${IMAGES}/pathway-03-tech-teams.webp`,
  },
  {
    audience: "Strategic partners",
    question: "What do licensing and\nprovenance expectations\nlook like?",
    pillLabel: "Partner pathway",
    href: `#${ANCHORS.partnerPathway}`,
    image: `${IMAGES}/pathway-04-strategic-partners.webp`,
  },
];

export type LifecycleStep = {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  imageFirst: boolean;
  isFinal?: boolean;
};

export const LIFECYCLE_STEPS: LifecycleStep[] = [
  {
    number: "01",
    title: "Question",
    description: "Write down what you're trying to find out, and what\nwould count as an answer.",
    image: `${IMAGES}/lifecycle-01-question.webp`,
    alt: "Hands holding an open book beside a cup",
    imageFirst: true,
  },
  {
    number: "02",
    title: "Source selection",
    description: "Choose primary sources that are relevant and\npermitted, and record why.",
    image: `${IMAGES}/lifecycle-02-source-selection.webp`,
    alt: "An open book and a cup of coffee on a marble table",
    imageFirst: false,
  },
  {
    number: "03",
    title: "Screening hypothesis",
    description: "Set criteria before filtering, so the screen tests an idea\nrather than chasing a result.",
    image: `${IMAGES}/lifecycle-03-screening.webp`,
    alt: "Loose printouts and notes scattered across a desk",
    imageFirst: true,
  },
  {
    number: "04",
    title: "Evidence capture",
    description: "Save the exact passage, publisher, date and version\nbehind each finding.",
    image: `${IMAGES}/lifecycle-04-evidence.webp`,
    alt: "A hand signing a document on a desk",
    imageFirst: false,
  },
  {
    number: "05",
    title: "Review",
    description: "A second person checks the evidence and method,\nand signs off or sends it back.",
    image: `${IMAGES}/lifecycle-05-review.webp`,
    alt: "Several people writing notes on paper around a table",
    imageFirst: true,
  },
  {
    number: "06",
    title: "Monitoring and change",
    description: "Watch the sources for revisions, and re-check\nconclusions that depend on them.",
    image: `${IMAGES}/lifecycle-06-monitoring.webp`,
    alt: "Computer screens glowing in a dim room",
    imageFirst: false,
  },
  {
    number: "07",
    title: "Documented conclusion",
    description: "Publish the finding with its evidence, method version\nand limits attached.",
    image: `${IMAGES}/lifecycle-07-conclusion.webp`,
    alt: "People in a room watching a presentation",
    imageFirst: true,
    isFinal: true,
  },
];

export const SCREENING_PRINCIPLES = [
  {
    letter: "A",
    title: "Criteria first",
    description: "Defined and written down\nbefore any filtering.",
  },
  {
    letter: "B",
    title: "Filtering discipline",
    description: "No changing the rules to fit\na preferred result.",
  },
  {
    letter: "C",
    title: "Candidate evidence",
    description: "A shortlist is a starting point,\nnot a conclusion.",
  },
  {
    letter: "D",
    title: "Reproducible method",
    description: "Same criteria, same inputs,\nsame shortlist.",
  },
] as const;

export const SCREENING_FUNNEL_TIERS = [
  { title: "Defined universe", subtitle: "What's in scope", widthClass: "w-full", highlight: false },
  { title: "Criteria applied", subtitle: "Written in advance", widthClass: "w-[77.4%]", highlight: false },
  { title: "Candidates", subtitle: "Shortlist, not answers", widthClass: "w-[60.4%]", highlight: false },
  { title: "Evidence review", subtitle: "Human check", widthClass: "w-[43.4%]", highlight: true },
] as const;

export const MONITORING_STAGES = [
  {
    pill: "Detected",
    variant: "neutral" as const,
    description: "A source differs from the version on record. Not yet\nchecked.",
  },
  {
    pill: "Validated",
    variant: "purple" as const,
    description: "A person confirms the change is real and correctly\nread.",
  },
  {
    pill: "Eligible for notification",
    variant: "amber" as const,
    description: "Only if an approved, working notification service\nexists. None does today.",
  },
] as const;

export const DATA_QUALITY_CARDS = [
  {
    icon: "target" as const,
    title: "Source fitness",
    description: "Is this source right for this\nquestion?",
  },
  {
    icon: "key" as const,
    title: "Entitlement",
    description: "Who may see it, under which\nagreement?",
  },
  {
    icon: "link" as const,
    title: "Redistribution boundary",
    description: "Where it may and may not be\nshared.",
  },
  {
    icon: "refresh" as const,
    title: "Stale sources",
    description: "Shown with last-verified date,\nnever as current fact.",
  },
] as const;

export const AI_GOVERNANCE_RULES = [
  {
    number: "01",
    title: "Source grounding",
    description: "Every AI-assisted statement points to a source.",
  },
  {
    number: "02",
    title: "Human review",
    description: "No unreviewed automated conclusions.",
  },
  {
    number: "03",
    title: "Hallucination warnings",
    description: "Missing citations are flagged, never treated as proof.",
  },
  {
    number: "04",
    title: "Restricted behavior",
    description: "No recommendations, no system-of-record edits.",
  },
  {
    number: "05",
    title: "Audit trail",
    description: "Prompts, sources and approvals are recorded.",
  },
] as const;

export const WORKFLOW_HANDOFFS = [
  {
    role: "Analyst",
    title: "Builds the research",
    description: "Gathers evidence, applies the method, drafts the\nnote.",
    badge: "Hands to reviewer",
    badgeStyle: "dashed" as const,
    contentPaddingClass: "lg:pl-[49.36px]",
  },
  {
    role: "Reviewer",
    title: "Checks the work",
    description: "Verifies sources and method; approves or returns\nwith notes.",
    badge: "Hands to compliance",
    badgeStyle: "dashed" as const,
    contentPaddingClass: "lg:pl-[38.8px]",
  },
  {
    role: "Compliance",
    title: "Approves release",
    description: "Confirms rights, boundaries and wording before\nanything is shared.",
    badge: "Released with record",
    badgeStyle: "green" as const,
    contentPaddingClass: "lg:pl-[20.44px]",
  },
] as const;

export const SCOPE_STATES = [
  {
    pill: "Strategic focus",
    variant: "amber" as const,
    description: '"Research and discovery is a portfolio area of\nfocus."',
    isCurrent: true,
  },
  {
    pill: "Designed",
    variant: "purple" as const,
    description: '"A proposed research process may support…"\nwith labeled diagrams.',
    isCurrent: false,
  },
  {
    pill: "Under evaluation",
    variant: "purple" as const,
    description: "Being assessed. No availability implied.",
    isCurrent: false,
  },
  {
    pill: "Verified available",
    variant: "green" as const,
    description: "Only with scope, evidence date, support and\nlegal sign-off.",
    isCurrent: false,
  },
  {
    pill: "Out of coverage",
    variant: "neutral" as const,
    description: '"Coverage has not been confirmed." No results\nor regions shown.',
    isCurrent: false,
  },
  {
    pill: "Withdrawn",
    variant: "neutral" as const,
    description: '"Source was withdrawn or corrected." Note\nkept, reuse prevented.',
    isCurrent: false,
  },
] as const;

export const USE_CASES = [
  {
    problem: "Fragmented sources",
    response: "Evidence cards that record\npublisher, version and rights in\none place.",
    image: `${IMAGES}/usecase-01-sources.webp`,
    alt: "People around a table covered in printed papers",
  },
  {
    problem: "Duplicated research",
    response: "Research records with method\nversions that others can rerun.",
    image: `${IMAGES}/usecase-02-monitors.webp`,
    alt: "Two monitors side by side on a desk",
  },
  {
    problem: "Weak traceability",
    response: "Citations that lead back to the\nexact passage and its date.",
    image: `${IMAGES}/usecase-03-fog.webp`,
    alt: "Mountain ridges partly hidden by fog",
  },
  {
    problem: "Monitoring friction",
    response: "Change states that separate\ndetected, validated and notified.",
    image: `${IMAGES}/usecase-04-water.webp`,
    alt: "City lights reflected across dark water at night",
  },
] as const;

export const EXCLUSION_PILLS = [
  "Investment advice",
  "Personal recommendations",
  "Trade execution",
  "Brokerage",
  "Custody",
] as const;

export const INCLUSION_ITEMS = [
  "Named human accountability for every conclusion",
  "Risk controls on sources, rights and AI use",
  "Zoiko Markets is not a broker, adviser, trading venue, bank, custodian or\nexecution service",
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQS: FaqItem[] = [
  {
    question: "What does Research & Discovery cover?",
    answer:
      "It's a strategic portfolio focus of Zoiko Markets, the markets holding company\nwithin Zoiko Financial Group: specialist research, screening, monitoring and\nknowledge products built on source-linked evidence, reproducible research and\nhuman accountability.",
  },
  {
    question: "Is this investment research or advice?",
    answer:
      "No. This page describes a strategic focus area within the Zoiko Markets mandate. It is not investment advice, a securities recommendation, a trade signal, or an execution facility.",
  },
  {
    question: "Is there a screening tool I can use?",
    answer:
      "No. The screening funnel and route illustrations on this page show conceptual method and workflow discipline; no live screening platform, search, or market coverage is available here.",
  },
  {
    question: "What is source-linked evidence?",
    answer:
      "Source-linked evidence pairs each finding with its exact passage, publisher, observed publication date, retrieval timestamp, version, and license posture so conclusions can be checked and traced.",
  },
  {
    question: "What happens when sources disagree?",
    answer:
      "Conflicting sources are surfaced side by side and flagged for human review. Neither source is silently selected as the answer.",
  },
  {
    question: "How is AI used?",
    answer:
      "Any AI assistance in research is designed to be grounded in cited sources, checked by human reviewers, flagged when citations are missing, restricted from recommendations or system-of-record edits, and recorded in an audit trail. No generative chat feature is offered or implied here.",
  },
  {
    question: "How does this relate to Talvrin?",
    answer:
      "Talvrin is the confirmed flagship trading name within Zoiko Markets, an evidence-linked market intelligence concept being developed. It shares the principles on this page; that does not mean it shares any live features.",
  },
  {
    question: "Can my organization partner on research or data?",
    answer:
      "A research or data partnership inquiry route will open once a staffed, privacy-reviewed route exists. This contact route is not yet available and no response time is promised.",
  },
];

export const RELATED_DESTINATIONS = [
  {
    eyebrow: "Intelligence & Data · 02",
    title: "Market Intelligence",
    description: "Evidence-linked research and\nmonitoring",
    image: `${IMAGES}/related-01-market-intelligence.webp`,
    href: "/our-approach#market-intelligence",
    inPrep: false,
  },
  {
    eyebrow: "Intelligence & Data · 03",
    title: "Financial Data",
    description: "Data products, provenance and\nanalytics",
    image: `${IMAGES}/related-02-financial-data.webp`,
    href: "/our-approach#financial-data",
    inPrep: false,
  },
  {
    eyebrow: "Intelligence & Data · 05",
    title: "Decision Infrastructure",
    description: "Page in preparation",
    image: `${IMAGES}/related-03-decision-infra.webp`,
    href: null,
    inPrep: true,
  },
  {
    eyebrow: "Portfolio",
    title: "Talvrin",
    description: "Flagship concept, being developed",
    image: `${IMAGES}/related-04-talvrin.webp`,
    href: "/portfolio/talvrin",
    inPrep: false,
  },
] as const;

export const LEDGER_FIELDS = [
  { term: "Status", value: "Draft, not approved", isPill: true },
  { term: "Content owner", value: "To be named before\nrelease", isPill: false },
  { term: "Review date", value: "Not yet reviewed", isPill: false },
  { term: "Expiry and rollback", value: "Set at approval", isPill: false },
] as const;
