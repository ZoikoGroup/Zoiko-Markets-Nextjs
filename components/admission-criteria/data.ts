export const IMG_BASE = "/images/admission-criteria";

export type CriterionItem = {
  number: string;
  id: string;
  navLabel: string;
  title: string;
  shortQuestion: string;
  question: string;
  whatWeLookAt: string;
  questionsWeAsk: string[];
  note: string;
  noteIcon: string;
  thumbImage: string;
  photoImage?: string;
  photoAlt?: string;
  variant: "light" | "dark";
  photoSide?: "left" | "right";
  backgroundColor?: string;
};

export const CRITERIA: CriterionItem[] = [
  {
    number: "01",
    id: "criterion-01",
    navLabel: "01 Strategic fit",
    title: "Strategic fit",
    shortQuestion:
      "Does this strengthen the markets, data, workflow or infrastructure mandate?",
    question:
      "Does this strengthen the markets, data, workflow or infrastructure mandate?",
    whatWeLookAt:
      "A market mandate map, the alternatives, and a clearly named business scope.",
    questionsWeAsk: [
      "Which mandate area does it serve?",
      "What problem does it solve for market participants?",
    ],
    note: "Likely out of scope: a business with no link to markets, data, workflow or infrastructure. Fit is a reason to look closer, not a promise.",
    noteIcon: `${IMG_BASE}/icon-note-strategic-fit.svg`,
    thumbImage: `${IMG_BASE}/criterion-thumb-01-strategic-fit.webp`,
    photoImage: `${IMG_BASE}/criterion-01-strategic-fit.webp`,
    photoAlt: "A paper map with a notebook, a backpack and a camera",
    variant: "light",
    photoSide: "left",
    backgroundColor: "#FBF9F5",
  },
  {
    number: "02",
    id: "criterion-02",
    navLabel: "02 Regulatory fit",
    title: "Regulatory fit",
    shortQuestion:
      "Can the business operate within a clear, governable legal and regulatory posture?",
    question:
      "Can the business operate within a clear, governable legal and regulatory posture?",
    whatWeLookAt:
      "A counsel-reviewed boundary of regulated activities, by market and jurisdiction.",
    questionsWeAsk: [
      "Which activities does it carry out, and where?",
      "Which licences, if any, would it need?",
    ],
    note: "Activity- and country-specific conclusions come only from counsel review. No jurisdiction is cleared on this page.",
    noteIcon: `${IMG_BASE}/icon-note-regulatory-fit.svg`,
    thumbImage: `${IMG_BASE}/criterion-thumb-02-regulatory-fit.webp`,
    photoImage: `${IMG_BASE}/criterion-02-regulatory-fit.webp`,
    photoAlt: "A grand hall with tall columns and a decorated ceiling",
    variant: "light",
    photoSide: "right",
    backgroundColor: "#FBF9F5",
  },
  {
    number: "03",
    id: "criterion-03",
    navLabel: "03 Economics",
    title: "Scalable economics",
    shortQuestion:
      "Is there a credible path to attractive, repeatable and capital-efficient economics?",
    question:
      "Is there a credible path to attractive, repeatable and capital-efficient economics?",
    whatWeLookAt:
      "A reviewed model, with its assumptions, sensitivity and source owners.",
    questionsWeAsk: [
      "What drives revenue, and does it repeat?",
      "How much capital would growth need?",
    ],
    note: "Repeatable isn't the same as guaranteed profitable. No numerical approval thresholds are used or published.",
    noteIcon: `${IMG_BASE}/icon-note-scalable-economics.svg`,
    thumbImage: `${IMG_BASE}/criterion-thumb-03-scalable-economics.webp`,
    variant: "dark",
    backgroundColor: "#150C1B",
  },
  {
    number: "04",
    id: "criterion-04",
    navLabel: "04 IP / data",
    title: "Defensible IP / data advantage",
    shortQuestion:
      "Can the company gain real advantage from shared technology, proprietary data, workflow position or know-how?",
    question:
      "Can the company gain real advantage from shared technology, proprietary data, workflow position or know-how?",
    whatWeLookAt:
      "IP ownership or licensing, data rights and provenance, and why the advantage is hard to copy.",
    questionsWeAsk: [
      "Who owns the technology?",
      "Where does the data come from, and under what rights?",
    ],
    note: "Rights and licensing must be shown before any advantage is claimed. Unlicensed data doesn't count.",
    noteIcon: `${IMG_BASE}/icon-note-defensible-ip.svg`,
    thumbImage: `${IMG_BASE}/criterion-thumb-04-defensible-ip.webp`,
    photoImage: `${IMG_BASE}/criterion-04-defensible-ip.webp`,
    photoAlt: "A historic library hall lined with bookshelves",
    variant: "light",
    photoSide: "left",
    backgroundColor: "#FBF9F5",
  },
  {
    number: "05",
    id: "criterion-05",
    navLabel: "05 Technology",
    title: "Technology leverage",
    shortQuestion:
      "Can the company gain real advantage from shared Zoiko technology, or create durable leverage for the wider portfolio?",
    question:
      "Can the company gain real advantage from shared Zoiko technology, or create durable leverage for the wider portfolio?",
    whatWeLookAt:
      "Integration feasibility, the security boundary, and a clear reuse hypothesis.",
    questionsWeAsk: [
      "What could it reuse?",
      "What could it contribute back?",
    ],
    note: "Shared capabilities are potential leverage, not services that are automatically deployed.",
    noteIcon: `${IMG_BASE}/icon-note-technology-leverage.svg`,
    thumbImage: `${IMG_BASE}/criterion-thumb-05-technology-leverage.webp`,
    photoImage: `${IMG_BASE}/criterion-05-technology-leverage.webp`,
    photoAlt: "Lines of code on a dark computer screen",
    variant: "light",
    photoSide: "right",
    backgroundColor: "#F7F3F8",
  },
  {
    number: "06",
    id: "criterion-06",
    navLabel: "06 Synergy",
    title: "Portfolio synergy",
    shortQuestion:
      "Does the business improve distribution, data, infrastructure, customer access or strategic optionality across the estate?",
    question:
      "Does the business improve distribution, data, infrastructure, customer access or strategic optionality across the estate?",
    whatWeLookAt:
      "Credible dependencies, commercial permissions, and collaboration that could be measured.",
    questionsWeAsk: [
      "Which synergy, specifically?",
      "What would it depend on?",
    ],
    note: "Synergies are hypotheses until contracts and permissions allow them.",
    noteIcon: `${IMG_BASE}/icon-note-portfolio-synergy.svg`,
    thumbImage: `${IMG_BASE}/criterion-thumb-06-portfolio-synergy.webp`,
    photoImage: `${IMG_BASE}/criterion-06-portfolio-synergy.webp`,
    photoAlt: "A lit bridge over a river at dusk",
    variant: "light",
    photoSide: "left",
    backgroundColor: "#FBF9F5",
  },
  {
    number: "07",
    id: "criterion-07",
    navLabel: "07 Risk-adjusted return",
    title: "Risk-adjusted return",
    shortQuestion:
      "Is the potential enterprise value proportionate to execution, regulatory and capital risk?",
    question:
      "Is the potential enterprise value proportionate to execution, regulatory and capital risk?",
    whatWeLookAt:
      "A risk register, scenario assumptions and a downside analysis.",
    questionsWeAsk: [
      "What could go wrong, and how badly?",
      "Is the upside worth it?",
    ],
    note: "No ROI metrics, hurdle rates or return targets are published.",
    noteIcon: `${IMG_BASE}/icon-note-risk-return.svg`,
    thumbImage: `${IMG_BASE}/criterion-thumb-07-risk-adjusted-return.webp`,
    variant: "dark",
    backgroundColor: "#150C1B",
  },
  {
    number: "08",
    id: "criterion-08",
    navLabel: "08 Ownership",
    title: "Ownership clarity",
    shortQuestion:
      "Is there a clear reason Zoiko Markets should own, build, partner with or acquire the business?",
    question:
      "Is there a clear reason Zoiko Markets should own, build, partner with or acquire the business?",
    whatWeLookAt:
      "The rationale for the choice, alternative structures, and who has authority to decide.",
    questionsWeAsk: [
      "Why this choice, and not another?",
      "Who would decide?",
    ],
    note: "This page makes no offers and solicits no securities.",
    noteIcon: `${IMG_BASE}/icon-note-ownership-clarity.svg`,
    thumbImage: `${IMG_BASE}/criterion-thumb-08-ownership-clarity.webp`,
    photoImage: `${IMG_BASE}/criterion-08-ownership-clarity.webp`,
    photoAlt: "An empty loft meeting room with a long table",
    variant: "light",
    photoSide: "left",
    backgroundColor: "#FBF9F5",
  },
];

export const MANDATE_AREA_TAGS = [
  "Market intelligence",
  "Financial data",
  "Trading & workflow technology",
  "Market connectivity",
  "Transaction-enablement infrastructure",
  "Research & discovery",
];

export const SYNERGY_PILLS = [
  { label: "Distribution", icon: `${IMG_BASE}/icon-synergy-distribution.svg` },
  { label: "Data", icon: `${IMG_BASE}/icon-synergy-data.svg` },
  { label: "Infrastructure", icon: `${IMG_BASE}/icon-synergy-infrastructure.svg` },
  { label: "Customer access", icon: `${IMG_BASE}/icon-synergy-customer-access.svg` },
  { label: "Strategic optionality", icon: `${IMG_BASE}/icon-synergy-optionality.svg` },
];

export const OWNERSHIP_ROUTES = [
  {
    title: "Build",
    subtitle: "Create something new",
    icon: `${IMG_BASE}/icon-route-build.svg`,
  },
  {
    title: "Own",
    subtitle: "Hold for the long term",
    icon: `${IMG_BASE}/icon-route-own.svg`,
  },
  {
    title: "Partner",
    subtitle: "Work together, no ownership",
    icon: `${IMG_BASE}/icon-route-partner.svg`,
  },
  {
    title: "Acquire",
    subtitle: "Bring an existing business in",
    icon: `${IMG_BASE}/icon-route-acquire.svg`,
  },
];

export const ECONOMICS_BAR_HEIGHTS = [65.39, 95.91, 126.44, 152.59, 183.11];

export const EVALUATION_PRINCIPLES = [
  {
    label: "No automated scoring",
    icon: `${IMG_BASE}/icon-eval-no-scoring.svg`,
  },
  {
    label: "No pass/fail threshold",
    icon: `${IMG_BASE}/icon-eval-no-threshold.svg`,
  },
  {
    label: "No binding recommendation from a system",
    icon: `${IMG_BASE}/icon-eval-no-binding.svg`,
  },
];

export const DECISION_RIGHTS_CARDS = [
  {
    badge: "Holding company",
    badgeClass: "bg-[#34243D] text-[#E9DBB9]",
    title: "Evaluates strategic ownership",
    description: "Whether, and how, a business could belong in the portfolio.",
    image: `${IMG_BASE}/decision-rights-holding-company.webp`,
    alt: "A team working late in a dark glass-walled office",
  },
  {
    badge: "Operating teams",
    badgeClass: "bg-[#B4965A] text-[#150C1B]",
    title: "Keep product and customer decisions",
    description: "The people closest to customers decide how to serve them.",
    image: `${IMG_BASE}/decision-rights-operating-teams.webp`,
    alt: "An airy loft café with wooden tables and chairs",
  },
  {
    badge: "Legal approval",
    badgeClass: "bg-[#FBE9E4] text-[#7A2E1C]",
    title: "Transactions are approved separately",
    description:
      "Any transaction needs its own legal, regulatory and corporate approval.",
    image: `${IMG_BASE}/decision-rights-legal-approval.webp`,
    alt: "People writing notes on paper at a meeting table",
  },
];

export const CLAIM_RECORD_ROWS: {
  term: string;
  value: string;
  sampleTag?: boolean;
  pill?: "pending";
}[] = [
  { term: "Source version", value: "About page, captured 2026-12", sampleTag: true },
  { term: "Author", value: "Content owner (role)" },
  { term: "Legal review", value: "Pending", pill: "pending" },
  { term: "Rights", value: "Company-owned text" },
  { term: "Expiry", value: "Recertify at next review", sampleTag: true },
  { term: "Correction", value: "None recorded" },
  { term: "Withdrawal", value: "Hide criterion detail; show neutral text" },
];

export const FIT_EXAMPLES_POSITIVE = [
  {
    text: "A specialist data business with clearly licensed sources, serving market participants.",
    tag: "Strategic fit · IP / data advantage",
  },
  {
    text: "A workflow tool whose components other portfolio businesses could reuse.",
    tag: "Technology leverage · Synergy",
  },
];

export const FIT_EXAMPLES_NEGATIVE = [
  {
    text: "A business that can't show it has rights to the data it sells.",
    tag: "Fails IP / data advantage",
  },
  {
    text: "A business whose model would need Zoiko Markets to act as a broker or adviser.",
    tag: "Fails regulatory fit",
  },
];

export const RELATED_PATHS = [
  {
    eyebrow: "Ownership model",
    title: "Portfolio Mandate",
    description: "What we build, own and govern",
    href: "/portfolio-mandate",
    image: `${IMG_BASE}/related-portfolio-mandate.webp`,
    inPrep: false,
  },
  {
    eyebrow: "Ownership model",
    title: "Building & Scaling\nBusinesses",
    description: "From exploration to scale",
    href: "/portfolio#building-and-scaling",
    image: `${IMG_BASE}/related-building-scaling.webp`,
    inPrep: false,
  },
  {
    eyebrow: "Admission & Growth",
    title: "Strategic Partnerships",
    description: "Page in preparation",
    href: null,
    image: `${IMG_BASE}/related-strategic-partnerships.webp`,
    inPrep: true,
  },
  {
    eyebrow: "Opportunities · 02",
    title: "Portfolio / Acquisition\nOpportunities",
    description: "Bring a business into the portfolio",
    href: "/contact#portfolio-opportunities",
    image: `${IMG_BASE}/related-portfolio-opportunities.webp`,
    inPrep: false,
  },
];

export const FAQS = [
  {
    question: "What are the portfolio admission criteria?",
    answer:
      "Eight published factors: strategic fit, regulatory fit, scalable economics, defensible IP / data advantage, technology leverage, portfolio synergy, risk-adjusted return and ownership clarity.",
    defaultOpen: true,
  },
  {
    question: "Do the criteria guarantee admission?",
    answer:
      "No. They inform case-by-case human judgment. They are not a scoring system or a guarantee of investment, partnership or admission.",
    defaultOpen: true,
  },
  {
    question: "Is there an application?",
    answer:
      "No. There is no open application. A conversation about fit will be possible only once a secure, staffed intake is approved.",
    defaultOpen: true,
  },
  {
    question: "What happens to information I submit?",
    answer:
      "No open strategic-fit intake is active yet. When it opens, it will ask only for high-level interest, and confidential materials such as pitch decks, financials or securities holdings should not be sent unless a verified, secure process is in place.",
    defaultOpen: false,
  },
  {
    question: "Are the criteria weighted or scored?",
    answer:
      "No. The eight criteria are read together, case by case, by people. There are no numerical weights, pass marks, automated scores or binding system recommendations published on this page.",
    defaultOpen: false,
  },
  {
    question: "How is this different from the Ownership Model criteria page?",
    answer:
      "This page presents the detailed Admission & Growth framework under Our Approach—covering the eight published criteria alongside evidence expectations, evaluation philosophy, conceptual decision outcomes, decision-rights boundaries and governance records.",
    defaultOpen: false,
  },
];

export const PUBLICATION_ITEMS = [
  {
    term: "Status",
    detail: "Draft, not approved",
    isPill: true,
  },
  {
    term: "Content owner",
    detail: "Product and Content (to be confirmed)",
  },
  {
    term: "Review date",
    detail: "Not yet reviewed",
  },
  {
    term: "Withdrawal",
    detail: "Claims removed when evidence lapses",
  },
];
