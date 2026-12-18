import type { BadgeTone } from "./ui";

export const IMG_BASE = "/images/scaling-businesses";

export const HERO_STEPS = [
  {
    number: "1",
    label: "Product\nquality",
    heightClass: "lg:h-[167px]",
    image: `${IMG_BASE}/hero-step-01-quality.webp`,
    targetId: "#lever-01",
  },
  {
    number: "2",
    label: "Distribution",
    heightClass: "lg:h-[229px]",
    image: `${IMG_BASE}/hero-step-02-distribution.webp`,
    targetId: "#lever-02",
  },
  {
    number: "3",
    label: "Economics",
    heightClass: "lg:h-[290px]",
    image: `${IMG_BASE}/hero-step-03-economics.webp`,
    targetId: "#lever-03",
  },
  {
    number: "4",
    label: "Defensibility",
    heightClass: "lg:h-[352px]",
    image: `${IMG_BASE}/hero-step-04-defensibility.webp`,
    targetId: "#lever-04",
  },
  {
    number: "5",
    label: "Strategic\noptions",
    heightClass: "lg:h-[422px]",
    image: `${IMG_BASE}/hero-step-05-options.webp`,
    targetId: "#lever-05",
  },
];

export const PAGE_LEGEND_ITEMS: {
  label: string;
  tone: BadgeTone;
  hollowDot?: boolean;
  caption: string;
}[] = [
  {
    label: "Strategic intent",
    tone: "janna",
    caption: "What Zoiko Markets aims for",
  },
  {
    label: "Proposed model",
    tone: "lilac",
    caption: "A design, not yet in operation",
  },
  {
    label: "Verified available",
    tone: "gray",
    hollowDot: true,
    caption: "None shown on this page",
  },
];

export const SCALING_HERE_MEANS = [
  "Better products customers rely on",
  "Repeatable ways to reach them",
  "Economics that hold up as you grow",
  "Advantages that are hard to copy",
];

export const SCALING_DOES_NOT_MEAN = [
  "Guaranteed revenue or profit",
  "Funding for every business",
  "A fixed time to scale",
  "A ready-made shared services platform",
];

export const FIVE_LEVERS_BENTO = [
  {
    id: "lever-01",
    number: "01",
    title: "Product quality",
    description: "Improve usefulness, reliability and customer relevance.",
    image: `${IMG_BASE}/lever-01-product-quality.webp`,
    alt: "Hands sketching designs on paper spread across a table",
    featured: true,
    targetHref: "#deepdive-01",
  },
  {
    id: "lever-02",
    number: "02",
    title: "Distribution",
    description:
      "Refine market access, partnerships and customer acquisition routes.",
    image: `${IMG_BASE}/what-scaling-mountains.webp`,
    alt: "Light trails and landscape",
    featured: false,
    targetHref: "#deepdive-02",
  },
  {
    id: "lever-03",
    number: "03",
    title: "Economics",
    description:
      "Improve repeatability, cost-to-serve and disciplined resource use.",
    image: `${IMG_BASE}/lever-03-economics.webp`,
    alt: "A laptop, a watch and calendar cards on a dark desk",
    featured: false,
    targetHref: "#deepdive-03",
  },
  {
    id: "lever-04",
    number: "04",
    title: "Defensibility",
    description:
      "Develop durable technology, data, know-how and workflow advantage.",
    image: `${IMG_BASE}/lever-04-defensibility.webp`,
    alt: "A castle beside a river bridge at sunset",
    featured: false,
    targetHref: "#deepdive-04",
  },
  {
    id: "lever-05",
    number: "05",
    title: "Strategic options",
    description:
      "Preserve credible long-term paths to scale, partner, acquire, hold or exit.",
    image: `${IMG_BASE}/lever-05-strategic-options.webp`,
    alt: "A winding road lit up at night above a city",
    featured: false,
    targetHref: "#deepdive-05",
  },
];

export const GROUP_SUPPORT_POINTS = [
  "Capital allocation",
  "Common governance",
  "Standards",
  "Reusable strategic capabilities",
];

export const OPERATING_SPEED_POINTS = [
  "Customer understanding",
  "Product decisions",
  "Market-specific execution",
  "Day-to-day leadership",
];

export const LIFECYCLE_STAGES = [
  { number: "1", title: "Admission", description: "Fit assessed against\nthe criteria" },
  { number: "2", title: "Hypothesis", description: "What would make it\nstronger?" },
  {
    number: "3",
    title: "Capability\nreadiness",
    description: "Are the foundations in\nplace?",
  },
  { number: "4", title: "Execution", description: "The operating team\ndelivers" },
  {
    number: "5",
    title: "Evidence review",
    description: "What actually\nhappened?",
  },
  { number: "6", title: "Adjustment", description: "Change course where\nneeded" },
];

export type LeverDeepDive = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  imageSide: "left" | "right";
  hasTopDivider?: boolean;
  groupSupport: string;
  operatingOwns: string;
  proposedCapabilities?: string[];
};

export const LEVER_DEEP_DIVES: LeverDeepDive[] = [
  {
    id: "deepdive-01",
    eyebrow: "Product quality and customer utility",
    title: "Useful, reliable, and grounded in evidence",
    description:
      "Research-led product decisions, reliability that customers can count on, and feedback that actually changes the product.",
    image: `${IMG_BASE}/deepdive-01-quality.webp`,
    imageAlt: "Seen from above, a man working at a laptop on a striped rug",
    imageSide: "left",
    groupSupport: "Research methods, quality\nstandards, review discipline",
    operatingOwns: "Roadmap, customer insight,\ndelivery",
  },
  {
    id: "deepdive-02",
    eyebrow: "Distribution and go-to-market",
    title: "The right channels for each market",
    description:
      "Market-specific routes to customers, and partnerships only where they’ve been validated.",
    image: `${IMG_BASE}/deepdive-02-distribution.webp`,
    imageAlt: "A team talking around desks in an open office",
    imageSide: "right",
    hasTopDivider: true,
    groupSupport: "Partnership evaluation and\nintroductions, where appropriate",
    operatingOwns: "Channels, pricing approach,\ncustomer relationships",
  },
  {
    id: "deepdive-03",
    eyebrow: "Unit economics and capital discipline",
    title: "Growth that pays its own way",
    description:
      "Understanding cost-to-serve, building repeatable revenue, and allocating capital carefully. Illustrative only: no revenue uplift, ROI or unit-economics values are published.",
    image: `${IMG_BASE}/deepdive-03-economics.webp`,
    imageAlt: "A tablet, a pen and a cup of tea on a wooden desk",
    imageSide: "left",
    hasTopDivider: true,
    groupSupport: "Capital allocation and review",
    operatingOwns: "Operating budget within authorized\nlimits",
  },
  {
    id: "deepdive-04",
    eyebrow: "Technology and data leverage",
    title: "Reusable foundations, where they help",
    image: `${IMG_BASE}/deepdive-04-leverage.webp`,
    imageAlt: "Lines of code on a dark computer screen",
    imageSide: "right",
    hasTopDivider: true,
    proposedCapabilities: [
      "Reusable architecture",
      "Security",
      "AI, with human review",
      "Identity",
      "Data",
    ],
    groupSupport: "Shared capabilities, when\nappropriate and approved",
    operatingOwns: "Implementation choices within\nagreed guardrails",
  },
  {
    id: "deepdive-05",
    eyebrow: "Governance, risk and regulatory fit",
    title: "Controls early, before scale",
    description:
      "Risks get owners from the start. Regulatory fit is reviewed by legal and compliance owners, market by market, never treated as a checkbox.",
    image: `${IMG_BASE}/deepdive-05-governance.webp`,
    imageAlt: "A hand signing a sheet of paper",
    imageSide: "left",
    hasTopDivider: true,
    groupSupport: "Common governance and\nescalation",
    operatingOwns: "Accountability for its own controls",
  },
];

export const ESCALATION_TABLE_ROWS = [
  {
    area: "Product roadmap",
    local: "Priorities, features, releases",
    escalated: "A regulated feature or a material claim",
  },
  {
    area: "Customers and markets",
    local: "Segments, relationships, pricing approach",
    escalated: "Entering a new regulated market",
  },
  {
    area: "Technology",
    local: "Tools and implementation",
    escalated: "Security exceptions; use of shared capabilities",
  },
  {
    area: "Spending",
    local: "Operating budget within authorized limits",
    escalated: "New capital needs",
  },
  {
    area: "Partnerships",
    local: "Operational suppliers",
    escalated: "Strategic partnerships or acquisitions",
  },
];

export const EVIDENCE_LOOP_STEPS = [
  { number: "1", label: "Baseline" },
  { number: "2", label: "Decision" },
  { number: "3", label: "Owner" },
  { number: "4", label: "Measurement" },
  { number: "5", label: "Revision" },
];

export const IMPROVEMENT_RECORD_ROWS = [
  { term: "Baseline", detail: "Customers report slow report delivery" },
  { term: "Decision", detail: "Simplify the report workflow" },
  { term: "Owner", detail: "Product lead (role)" },
  { term: "Measurement", detail: "Customer feedback after release" },
];

export const RISK_PATHWAY_CARDS = [
  {
    title: "Bad-fit growth",
    description:
      "Growth that pulls a business away from its mandate is paused and reviewed.",
  },
  {
    title: "Dependency failure",
    description:
      "If a shared capability fails, the business has a fallback and a named owner.",
  },
  {
    title: "Expired claims",
    description:
      "A public statement whose evidence lapses is withdrawn or corrected.",
  },
  {
    title: "Regulatory change",
    description:
      "A change in rules triggers legal review before anything continues.",
  },
];

export const RELATED_PAGES = [
  {
    eyebrow: "Ownership model",
    title: "Portfolio Mandate",
    subtitle: "What we build, own and govern",
    image: `${IMG_BASE}/related-01-mandate.webp`,
    href: "/portfolio-mandate",
  },
  {
    eyebrow: "Admission & Growth · 01",
    title: "Portfolio Admission Criteria",
    subtitle: "Eight factors behind portfolio choices",
    image: `${IMG_BASE}/related-02-admission.webp`,
    href: "/admission-criteria",
  },
  {
    eyebrow: "Active Ownership · 02",
    title: "Portfolio Stewardship",
    subtitle: "Mandate, priorities, review and decisions",
    image: `${IMG_BASE}/related-03-stewardship.webp`,
    href: "/ownership-model",
  },
  {
    eyebrow: "Ownership model",
    title: "Building & Scaling\nBusinesses",
    subtitle: "The detailed build-to-scale journey",
    image: `${IMG_BASE}/related-04-scaling.webp`,
    href: "/value-creation",
  },
];

export const FAQS = [
  {
    question: "What does Zoiko Markets contribute beyond capital?",
    answer:
      "Active ownership, common governance and reusable strategic capabilities, applied to five levers: product quality, distribution, economics, defensibility and strategic options.",
    defaultOpen: true,
  },
  {
    question: "Does Zoiko Markets guarantee growth or funding?",
    answer:
      "No. The levers describe strategic intent. No revenue, profitability, funding or acquisition outcome is promised.",
    defaultOpen: true,
  },
  {
    question: "Do operating businesses keep control?",
    answer:
      "Yes, of customers, products and day-to-day execution, within common governance. Material matters escalate to the group.",
    defaultOpen: true,
  },
  {
    question: "Is there a shared services platform?",
    answer:
      "No turnkey platform is claimed as live across all portfolio companies. Where strategic technology capabilities may be shared, each use case goes through separate validation and security review.",
    defaultOpen: false,
  },
  {
    question: "How long does scaling take?",
    answer:
      "There is no fixed timetable or guaranteed pace. Development stages move according to evidence, readiness, risk boundaries and operating company execution.",
    defaultOpen: false,
  },
  {
    question: "Is Zoiko Markets a regulated financial firm?",
    answer:
      "Zoiko Markets is a specialist strategic holding company — not a trading venue, broker-dealer, custodian or investment adviser.",
    defaultOpen: false,
  },
];

export const LIMITATION_ITEMS = [
  {
    text: "No results, returns or time-to-scale guarantees",
    icon: `${IMG_BASE}/icon-limitation-1.svg`,
  },
  {
    text: "Not a trading venue, broker, custodian or investment adviser",
    icon: `${IMG_BASE}/icon-limitation-2.svg`,
  },
  {
    text: "Examples are a framework, not services available to every business",
    icon: `${IMG_BASE}/icon-limitation-3.svg`,
  },
];
