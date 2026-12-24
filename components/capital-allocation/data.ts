const IMG = "/images/capital-allocation";

export const CAPITAL_ALLOCATION_ASSETS = {
  vennFit: `${IMG}/venn-01-strategic-fit.webp`,
  vennEcon: `${IMG}/venn-02-economics.webp`,
  vennCust: `${IMG}/venn-03-customer-value.webp`,
  vennCoreLogo: `${IMG}/venn-core-logo.webp`,
  heroArrow: `${IMG}/icon-hero-arrow.svg`,
  heroGuard: `${IMG}/icon-hero-guard.svg`,

  disciplineCapital: `${IMG}/discipline-01-capital.webp`,
  disciplineResources: `${IMG}/discipline-02-strategic-resources.webp`,
  disciplineCapitalIcon: `${IMG}/icon-discipline-capital.svg`,
  disciplineResourcesIcon: `${IMG}/icon-discipline-resources.svg`,
  disciplineBoundaryIcon: `${IMG}/icon-discipline-boundary.svg`,

  lensFit: `${IMG}/lens-01-strategic-fit.webp`,
  lensEcon: `${IMG}/venn-02-economics.webp`,
  lensCust: `${IMG}/lens-03-customer-evidence.webp`,
  lensArrow01: `${IMG}/icon-lens-arrow-01.svg`,
  lensArrow02: `${IMG}/icon-lens-arrow-02.svg`,
  lensArrow03: `${IMG}/icon-lens-arrow-03.svg`,

  flowBg: `${IMG}/flow-bg.webp`,

  choiceBuild: `${IMG}/choice-01-build.webp`,
  choiceGrow: `${IMG}/choice-02-grow.webp`,
  choicePartner: `${IMG}/choice-03-partner.webp`,
  choiceAcquire: `${IMG}/choice-04-acquire.webp`,
  choiceHold: `${IMG}/choice-05-hold.webp`,
  choiceDefer: `${IMG}/choice-06-defer.webp`,
  choiceExit: `${IMG}/choice-07-exit.webp`,

  admissionDesk: `${IMG}/admission-desk.webp`,
  admissionArrow: `${IMG}/icon-admission-arrow.svg`,
  admissionLinkArrow: `${IMG}/icon-admission-link-arrow.svg`,

  guardrailsMountains: `${IMG}/guardrails-mountains.webp`,
  guardrailIcons: [
    `${IMG}/icon-guardrail-01-regulatory.svg`,
    `${IMG}/icon-guardrail-02-conflicts.svg`,
    `${IMG}/icon-guardrail-03-liquidity.svg`,
    `${IMG}/icon-guardrail-04-concentration.svg`,
  ],
  guardrailsNoteIcon: `${IMG}/icon-guardrails-note.svg`,

  evidenceNotes: `${IMG}/evidence-notes.webp`,
  evidenceOpenIcon: `${IMG}/icon-evidence-open.svg`,
  evidenceClosedIcon: `${IMG}/icon-evidence-closed.svg`,
  evidenceWarningIcon: `${IMG}/icon-evidence-warning.svg`,

  capabilitiesBg: `${IMG}/capabilities-bg.webp`,
  capFundingIcon: `${IMG}/icon-cap-funding.svg`,
  capTechIcon: `${IMG}/icon-cap-technology.svg`,
  capDataIcon: `${IMG}/icon-cap-data.svg`,
  capArchIcon: `${IMG}/icon-cap-architecture.svg`,
  capSecurityIcon: `${IMG}/icon-cap-security.svg`,
  capCommercialIcon: `${IMG}/icon-cap-commercial.svg`,
  capGovernanceIcon: `${IMG}/icon-cap-governance.svg`,

  rightsHolding: `${IMG}/rights-holding.webp`,
  rightsOperating: `${IMG}/rights-operating.webp`,

  exampleCode: `${IMG}/example-code.webp`,

  reviewDesk: `${IMG}/review-desk.webp`,
  reviewArrow: `${IMG}/icon-review-arrow.svg`,

  portfolioValueBg: `${IMG}/portfolio-value-bg.webp`,
  pvIcons: [
    `${IMG}/icon-pv-01-defensibility.svg`,
    `${IMG}/icon-pv-02-shared.svg`,
    `${IMG}/icon-pv-03-governance.svg`,
  ],

  disclosuresBanIcon: `${IMG}/icon-disclosures-ban.svg`,

  conversionBg: `${IMG}/conversion-bg.webp`,
  conversionArrow: `${IMG}/icon-conversion-arrow.svg`,
  conversionWarningIcon: `${IMG}/icon-conversion-warning.svg`,

  faqDesk: `${IMG}/faq-desk.webp`,
  faqOpenIcon: `${IMG}/icon-faq-open.svg`,
  faqClosedIcon: `${IMG}/icon-faq-closed.svg`,

  relatedStewardship: `${IMG}/related-01-stewardship.webp`,
  relatedAutonomy: `${IMG}/related-02-autonomy.webp`,
  relatedAdmission: `${IMG}/related-03-admission.webp`,
  relatedPartnerships: `${IMG}/related-04-partnerships.webp`,

  ledgerCoffee: `${IMG}/ledger-coffee.webp`,
};

export const SEVEN_PATHS_STRIP = [
  { num: "1", label: "Build", href: "#ch-build" },
  { num: "2", label: "Grow", href: "#ch-grow" },
  { num: "3", label: "Partner", href: "#ch-partner" },
  { num: "4", label: "Acquire", href: "#ch-acquire" },
  { num: "5", label: "Hold", href: "#ch-hold" },
  { num: "6", label: "Defer", href: "#ch-defer" },
  { num: "7", label: "Exit", href: "#ch-exit" },
] as const;

export const VERIFICATION_STRIP_ITEMS = [
  {
    tone: "green" as const,
    label: "Verified public principle",
    text: "Zoiko Markets directs resources toward strategic fit, risk-adjusted economics and evidence of customer value.",
  },
  {
    tone: "lavender" as const,
    label: "Proposed design",
    text: "The decision flow, review dimensions, rights split and examples on this page are proposals.",
  },
  {
    tone: "gray" as const,
    label: "Not published",
    text: "No capital amounts, committees, scoring weights, timelines or live intake are claimed.",
  },
] as const;

export const DISCIPLINE_CARDS = [
  {
    pill: "Capital",
    icon: `${IMG}/icon-discipline-capital.svg`,
    title: "Holding-company funds",
    description:
      "Money the holding company could direct, after authorized review, toward a business or capability in the portfolio.",
    image: `${IMG}/discipline-01-capital.webp`,
    imageAlt: "An open notebook, a pencil and a phone on a white desk",
  },
  {
    pill: "Strategic resources",
    icon: `${IMG}/icon-discipline-resources.svg`,
    title: "Shared capabilities",
    description:
      "Technology, data, architecture, security and commercial leverage that one business can draw on from the wider group.",
    image: `${IMG}/discipline-02-strategic-resources.webp`,
    imageAlt: "A modern open office with desks, chairs and screens",
  },
] as const;

export const DECISION_LENSES = [
  {
    id: "lens-fit",
    num: "01",
    title: "Strategic fit",
    question:
      "Does it strengthen the markets mandate more than the other ways the same resources could be used?",
    bullets: [
      "Mission fit with markets, data, workflow or infrastructure",
      "What else these resources could do instead",
    ],
    linkLabel: "How fit relates to admission",
    href: "/admission-criteria",
    isRoute: true,
    arrowIcon: `${IMG}/icon-lens-arrow-01.svg`,
    image: `${IMG}/lens-01-strategic-fit.webp`,
    imageAlt: "A person standing on a cliff edge looking out over the sea",
  },
  {
    id: "lens-econ",
    num: "02",
    title: "Risk-adjusted economics",
    question:
      "Is the value proportionate to the execution, regulatory and capital risks involved?",
    bullets: [
      "Scenarios and downside cases, not a formula",
      "Runway and resourcing trade-offs",
    ],
    linkLabel: "See the risk guardrails",
    href: "#risk-guardrails",
    isRoute: false,
    arrowIcon: `${IMG}/icon-lens-arrow-02.svg`,
    image: `${IMG}/venn-02-economics.webp`,
    imageAlt: "Hands writing in a notebook beside a laptop on a white desk",
  },
  {
    id: "lens-cust",
    num: "03",
    title: "Customer-value evidence",
    question:
      "Is there real evidence that customers need it and would keep using it?",
    bullets: [
      "Demand shown by behavior, not just interest",
      "Product proof in real workflows",
    ],
    linkLabel: "What evidence matters",
    href: "#evidence-requirements",
    isRoute: false,
    arrowIcon: `${IMG}/icon-lens-arrow-03.svg`,
    image: `${IMG}/lens-03-customer-evidence.webp`,
    imageAlt: "A group of people working together on laptops around a table",
  },
] as const;

export const DECISION_FLOW_STEPS = [
  {
    step: "1",
    title: "Portfolio thesis",
    description: "Does it serve the markets mandate?",
    highlighted: false,
  },
  {
    step: "2",
    title: "Evidence request",
    description: "What proof exists today?",
    highlighted: false,
  },
  {
    step: "3",
    title: "Risk and legal review",
    description: "Can it be done safely and lawfully?",
    highlighted: false,
  },
  {
    step: "4",
    title: "Allocation choice",
    description: "One of seven possible paths",
    highlighted: true,
  },
  {
    step: "5",
    title: "Monitored outcome",
    description: "Reviewed against what was expected",
    highlighted: false,
  },
] as const;

export const ALLOCATION_CHOICES = [
  {
    id: "ch-build",
    num: "01",
    title: "Build",
    description: "Create a new capability inside the group",
    image: `${IMG}/choice-01-build.webp`,
    spanClass: "lg:col-span-2 lg:row-span-2",
    large: true,
  },
  {
    id: "ch-grow",
    num: "02",
    title: "Grow",
    description: "Add resources to something already working",
    image: `${IMG}/choice-02-grow.webp`,
    spanClass: "",
    large: false,
  },
  {
    id: "ch-partner",
    num: "03",
    title: "Partner",
    description: "Collaborate without changing ownership",
    image: `${IMG}/choice-03-partner.webp`,
    spanClass: "",
    large: false,
  },
  {
    id: "ch-acquire",
    num: "04",
    title: "Acquire",
    description: "Bring an existing business into the portfolio",
    image: `${IMG}/choice-04-acquire.webp`,
    spanClass: "",
    large: false,
  },
  {
    id: "ch-hold",
    num: "05",
    title: "Hold",
    description: "Keep the current course and keep watching",
    image: `${IMG}/choice-05-hold.webp`,
    spanClass: "",
    large: false,
  },
  {
    id: "ch-defer",
    num: "06",
    title: "Defer",
    description: "Wait for better evidence before deciding",
    image: `${IMG}/choice-06-defer.webp`,
    spanClass: "lg:col-span-2",
    large: false,
  },
  {
    id: "ch-exit",
    num: "07",
    title: "Exit",
    description: "Step back where the fit no longer holds",
    image: `${IMG}/choice-07-exit.webp`,
    spanClass: "lg:col-span-2",
    large: false,
  },
] as const;

export const ADMISSION_COMPARISON_ROWS = [
  {
    dimension: "Strategic fit",
    admission:
      "Strengthens the markets, data, workflow or infrastructure mandate",
    allocation: "Comparative mission fit and portfolio opportunity cost",
  },
  {
    dimension: "Regulatory fit",
    admission: "A clear, governable legal and regulatory posture",
    allocation: "Cost and conditions of safe execution",
  },
  {
    dimension: "Scalable economics",
    admission: "Credible, repeatable and capital-efficient economics",
    allocation: "Scenario sensitivity, runway and resourcing trade-offs",
  },
  {
    dimension: "Defensible IP or data",
    admission: "Evidence of advantage or a differentiated workflow",
    allocation: "Resources needed to maintain or develop defensibility",
  },
  {
    dimension: "Technology leverage",
    admission: "A meaningful shared-platform opportunity",
    allocation: "Build-versus-share architecture and lifecycle cost",
  },
  {
    dimension: "Portfolio synergy",
    admission: "Contribution to distribution, data, infrastructure or optionality",
    allocation: "Potential value and dependencies across businesses",
  },
  {
    dimension: "Risk-adjusted return",
    admission: "Value proportionate to execution, regulatory and capital risks",
    allocation: "Downside cases, liquidity and concentration visibility",
  },
  {
    dimension: "Ownership clarity",
    admission: "Why Zoiko should own, build, partner or acquire",
    allocation: "Rights, decision authority and stewardship cost",
  },
] as const;

export const GUARDRAILS = [
  {
    title: "Regulatory fit",
    description: "Could it operate lawfully in each market it touches?",
    icon: `${IMG}/icon-guardrail-01-regulatory.svg`,
  },
  {
    title: "Conflicts of interest",
    description:
      "Where interests could diverge, an independent owner would review first.",
    icon: `${IMG}/icon-guardrail-02-conflicts.svg`,
  },
  {
    title: "Liquidity",
    description:
      "Would the group keep enough flexibility if plans changed?",
    icon: `${IMG}/icon-guardrail-03-liquidity.svg`,
  },
  {
    title: "Concentration",
    description:
      "Would too much depend on one business, market or partner?",
    icon: `${IMG}/icon-guardrail-04-concentration.svg`,
  },
] as const;

export const EVIDENCE_ITEMS = [
  {
    num: "01",
    title: "Customer demand",
    answer:
      "Signs that customers need it and keep using it, such as usage, renewals or a waiting list, rather than stated interest alone.",
    defaultOpen: true,
  },
  {
    num: "02",
    title: "Economics",
    answer:
      "Unit economics, cost structure and realistic downside scenarios demonstrating capital efficiency over time.",
    defaultOpen: false,
  },
  {
    num: "03",
    title: "Product proof",
    answer:
      "Evidence that the capability performs reliably inside real market or operational workflows.",
    defaultOpen: false,
  },
  {
    num: "04",
    title: "Operating capacity",
    answer:
      "Whether an operating team has the leadership, domain expertise and bandwidth to execute without overstretch.",
    defaultOpen: false,
  },
  {
    num: "05",
    title: "Governance documents",
    answer:
      "Clarity on legal posture, licensing boundaries, controls and accountable ownership before resources are committed.",
    defaultOpen: false,
  },
] as const;

export const CAPABILITY_COLUMNS = {
  capabilities: [
    {
      title: "Technology",
      description: "Shared platforms where they fit",
      icon: `${IMG}/icon-cap-technology.svg`,
    },
    {
      title: "Data",
      description: "Governed, rights-cleared data",
      icon: `${IMG}/icon-cap-data.svg`,
    },
    {
      title: "Architecture",
      description: "Build-versus-share choices",
      icon: `${IMG}/icon-cap-architecture.svg`,
    },
    {
      title: "Security",
      description: "Common standards and reviews",
      icon: `${IMG}/icon-cap-security.svg`,
    },
  ],
  assistance: [
    {
      title: "Commercial leverage",
      description: "Introductions across the group",
      icon: `${IMG}/icon-cap-commercial.svg`,
    },
    {
      title: "Governance support",
      description: "Policies, controls and evidence",
      icon: `${IMG}/icon-cap-governance.svg`,
    },
  ],
} as const;

export const RIGHTS_MATRIX = [
  {
    area: "Capital discipline",
    holding: { label: "Leads", isLead: true },
    operating: { label: "Informs", isLead: false },
  },
  {
    area: "Governance and risk standards",
    holding: { label: "Sets", isLead: true },
    operating: { label: "Applies", isLead: false },
  },
  {
    area: "Conflicts and portfolio risk",
    holding: { label: "Reviews", isLead: true },
    operating: { label: "Discloses", isLead: false },
  },
  {
    area: "Product decisions",
    holding: { label: "Respects", isLead: false },
    operating: { label: "Leads", isLead: true },
  },
  {
    area: "Customer relationships",
    holding: { label: "Respects", isLead: false },
    operating: { label: "Leads", isLead: true },
  },
  {
    area: "Market-led execution",
    holding: { label: "Supports", isLead: false },
    operating: { label: "Leads", isLead: true },
  },
] as const;

export interface SyntheticExample {
  id: string;
  tabLabel: string;
  heading: string;
  situation: string;
  weighed: string;
  pathPrefix?: string;
  pathPillA: string;
  pathBetween: string;
  pathPillB: string;
  pathSuffix: string;
  laterReview: string;
}

export const SYNTHETIC_EXAMPLES: readonly SyntheticExample[] = [
  {
    id: "ex-a",
    tabLabel: "Example A · A data business",
    heading: "Strong demand, unclear data rights",
    situation:
      "Customers rely on the product, but some of its source data has unclear licensing.",
    weighed:
      "Customer value is strong. Fit is good. The rights question raises regulatory and economic risk.",
    pathPillA: "Defer",
    pathBetween: " until rights are cleared, or ",
    pathPillB: "Partner",
    pathSuffix: " with the rights holder.",
    laterReview: "Whether the rights position is now clear and documented.",
  },
  {
    id: "ex-b",
    tabLabel: "Example B · A workflow tool",
    heading: "Useful workflow, narrow standalone economics",
    situation:
      "Institutional desks adopt the workflow tool quickly, yet customer acquisition cost is high on its own.",
    weighed:
      "Product proof and mission fit are encouraging, while standalone economics rely heavily on shared distribution.",
    pathPillA: "Grow",
    pathBetween: " via shared platform leverage, or ",
    pathPillB: "Hold",
    pathSuffix: " while testing commercial distribution.",
    laterReview:
      "Whether shared group architecture reduces lifecycle cost proportionally.",
  },
];

export const REVIEW_LOOP_STEPS = [
  {
    step: "1",
    title: "Follow-up",
    description: "Check progress against what was expected",
    highlighted: false,
  },
  {
    step: "2",
    title: "Variance review",
    description: "Understand why results differ, in either direction",
    highlighted: false,
  },
  {
    step: "3",
    title: "Escalation",
    description: "Raise material changes to an authorized reviewer",
    highlighted: false,
  },
  {
    step: "4",
    title: "Revision",
    description: "Continue, revise, hold or exit",
    highlighted: true,
  },
] as const;

export const PORTFOLIO_VALUE_CARDS = [
  {
    title: "Defensibility",
    description: "Advantages that are hard to copy",
    icon: `${IMG}/icon-pv-01-defensibility.svg`,
  },
  {
    title: "Shared leverage",
    description: "Capabilities reused across businesses",
    icon: `${IMG}/icon-pv-02-shared.svg`,
  },
  {
    title: "Governance discipline",
    description: "Decisions that can be explained later",
    icon: `${IMG}/icon-pv-03-governance.svg`,
  },
] as const;

export const DISCLOSURE_PILLS = [
  "Not an offer or solicitation",
  "Not a commitment to provide capital",
  "No return or yield promises",
  "Not investment advice or brokerage",
] as const;

export const FAQ_ITEMS = [
  {
    question: "Does Zoiko Markets fund businesses like mine?",
    answer:
      "It may direct capital toward businesses and capabilities that fit the markets mandate, after authorized review. Nothing on this page is an offer or commitment.",
    defaultOpen: true,
  },
  {
    question: "Can I apply for funding?",
    answer:
      "No. There's no funding application. Strategic alignment conversations will open only once a staffed, privacy-reviewed route is approved.",
    defaultOpen: true,
  },
  {
    question: "If my business meets the admission criteria, will it be funded?",
    answer:
      "No. Admission is a qualitative fit assessment. Allocation is a later, separate choice about limited resources.",
    defaultOpen: true,
  },
  {
    question: "How long does a decision take?",
    answer:
      "No fixed review cadence or timeline is published. Each decision follows the evidence, legal posture and portfolio trade-offs involved.",
    defaultOpen: false,
  },
  {
    question: "How much capital is available?",
    answer:
      "No capital amounts, budgets, targets or allocation ranges are published on this site.",
    defaultOpen: false,
  },
  {
    question: "Would Zoiko Markets take ownership?",
    answer:
      "Ownership depends on the strategic path chosen — spanning internal build, growth support, partnership without ownership change, or acquisition after authorized review.",
    defaultOpen: false,
  },
  {
    question: "Is this investment advice?",
    answer:
      "No. This page explains a strategic ownership approach and is not an offer of investment, financing, securities, advice or a commitment to provide capital.",
    defaultOpen: false,
  },
] as const;

export const RELATED_PATHWAYS = [
  {
    eyebrow: "Active Ownership · 01",
    title: "Portfolio Stewardship",
    description: "How the portfolio is looked after",
    href: "/portfolio-mandate",
    image: `${IMG}/related-01-stewardship.webp`,
    inPrep: false,
  },
  {
    eyebrow: "Active Ownership",
    title: "Operating Autonomy",
    description: "Page in preparation",
    href: null as string | null,
    image: `${IMG}/related-02-autonomy.webp`,
    inPrep: true,
  },
  {
    eyebrow: "Admission & Growth · 01",
    title: "Portfolio Admission Criteria",
    description: "Eight factors behind portfolio choices",
    href: "/admission-criteria",
    image: `${IMG}/related-03-admission.webp`,
    inPrep: false,
  },
  {
    eyebrow: "Admission & Growth · 03",
    title: "Strategic Partnerships",
    description: "Collaboration without ownership change",
    href: "/strategic-partnership",
    image: `${IMG}/related-04-partnerships.webp`,
    inPrep: false,
  },
] as const;

export const LEDGER_CARDS = [
  {
    label: "Content owner",
    value: "Finance and Corporate Strategy (to be confirmed)",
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
