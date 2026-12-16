export const IMAGES = "/images/portfolio-mandate";

export type MandateArea = {
  number: string;
  slug: string;
  title: string;
  /** Short label used on the hero mosaic. */
  shortTitle: string;
  /** Card copy on the six-areas grid. */
  summary: string;
  /** Lead copy on the detail row. */
  description: string;
  bullets: string[];
  useCase: string;
  boundary: string;
  /** Optional flow chips shown on the detail row (area 05). */
  flow?: string[];
  outOfScope?: string;
  cardImage: string;
  detailImage: string;
  heroImage: string;
  alt: string;
};

export const areaId = (a: Pick<MandateArea, "number">) => `area-${a.number}`;

export const MANDATE_AREAS: MandateArea[] = [
  {
    number: "01",
    slug: "market-intelligence",
    title: "Market intelligence",
    shortTitle: "Market intelligence",
    summary:
      "Evidence-linked research, monitoring, discovery and decision-support systems for public markets and market-facing organizations.",
    description:
      "Evidence-linked monitoring and research, as a strategic direction. The aim is decision support that shows its sources.",
    bullets: [
      "Source-backed research monitoring",
      "Discovery across public market information",
      "Decision support for market-facing teams",
    ],
    useCase: "A team monitors changes in public sources and sees the evidence behind each update.",
    boundary: "Research and decision support only. Not personalized investment advice.",
    cardImage: `${IMAGES}/area-card-01-market-intelligence.webp`,
    detailImage: `${IMAGES}/area-01-market-intelligence.webp`,
    heroImage: `${IMAGES}/hero-tile-01-market-intelligence.webp`,
    alt: "A dimly lit desk with two monitors showing research software",
  },
  {
    number: "02",
    slug: "financial-data",
    title: "Financial data",
    shortTitle: "Financial data",
    summary:
      "Data products, normalization, provenance, analytics and information infrastructure that improve the usability of market information.",
    description:
      "Making market information more usable. Lineage, normalization, provenance and analytics are design aims.",
    bullets: ["Data lineage and provenance", "Normalized, comparable source records", "Analytics built on traceable inputs"],
    useCase: "Records from different public sources are normalized, with each value traced back to where it came from.",
    boundary:
      "No claim of proprietary licensed datasets. Source rights, update frequency and coverage are unknown until verified.",
    cardImage: `${IMAGES}/area-card-02-financial-data.webp`,
    detailImage: `${IMAGES}/area-02-financial-data.webp`,
    heroImage: `${IMAGES}/hero-tile-02-financial-data.webp`,
    alt: "Close-up of code on a computer screen",
  },
  {
    number: "03",
    slug: "trading-workflow-technology",
    title: "Trading & workflow technology",
    shortTitle: "Trading & workflow technology",
    summary:
      "Tools intended to improve research, review, collaboration and market workflows while keeping regulated activity boundaries clear.",
    description:
      "Software for analysts and operations teams: research, collaboration and review in one place.",
    bullets: ["Analyst and operations workflow tools", "Collaboration and review trails", "Pre-trade research workflow"],
    useCase: "An analyst prepares research, a colleague reviews it, and every change is recorded.",
    boundary: "No trade execution, brokerage or exchange services.",
    cardImage: `${IMAGES}/area-card-03-trading-workflow.webp`,
    detailImage: `${IMAGES}/area-03-trading-workflow.webp`,
    heroImage: `${IMAGES}/hero-tile-03-trading-workflow.webp`,
    alt: "A laptop on a wooden desk beside a white chair",
  },
  {
    number: "04",
    slug: "market-connectivity",
    title: "Market connectivity",
    shortTitle: "Market connectivity",
    summary:
      "Technology to connect users, systems, data providers, venues, counterparties or enterprise workflows where a defensible infrastructure role exists.",
    description:
      "Candidate system-to-system patterns that connect users, data and workflows, where a defensible infrastructure role exists.",
    bullets: [
      "Governed connectivity patterns",
      "Authorization and access control",
      "Integration readiness, with partner dependency made clear",
    ],
    useCase: "Two enterprise systems exchange data through a governed, authorized connection.",
    boundary: "No assertion of any live venue or counterparty connection.",
    cardImage: `${IMAGES}/area-card-04-market-connectivity.webp`,
    detailImage: `${IMAGES}/area-04-market-connectivity.webp`,
    heroImage: `${IMAGES}/hero-tile-04-market-connectivity.webp`,
    alt: "A bridge over a river at dusk, lights reflected in the water",
  },
  {
    number: "05",
    slug: "transaction-enablement-infrastructure",
    title: "Transaction-enablement infrastructure",
    shortTitle: "Transaction-enablement",
    summary:
      "Control, orchestration, integration and evidence layers around financial workflows, subject to explicitly governed regulatory and product boundaries.",
    description:
      "Control, evidence and orchestration layers around financial workflows, kept separate from the movement of money.",
    bullets: [],
    flow: ["Control", "Evidence", "Orchestration"],
    outOfScope: "Money movement, settlement, custody: outside scope",
    useCase: "Status and evidence hand-offs between steps of a workflow are recorded and checkable.",
    boundary: "No payment, settlement, custody or transaction services.",
    cardImage: `${IMAGES}/area-card-05-transaction-enablement.webp`,
    detailImage: `${IMAGES}/area-05-transaction-enablement.webp`,
    heroImage: `${IMAGES}/hero-tile-05-transaction-enablement.webp`,
    alt: "A hand writing on paper with a pen, a wristwatch visible",
  },
  {
    number: "06",
    slug: "research-discovery-services",
    title: "Research & discovery services",
    shortTitle: "Research & discovery",
    summary:
      "Specialist screening, monitoring and knowledge products for more efficient understanding of markets and opportunities.",
    description:
      "Source-backed screening, monitoring and knowledge products that help people understand markets faster.",
    bullets: [
      "Specialist screening concepts",
      "Monitoring and knowledge products",
      "Research discovery with sources attached",
    ],
    useCase: "A researcher screens public information on a topic and sees the source behind every result.",
    boundary: "Information only. No recommendations, suitability assessment or investment solicitation.",
    cardImage: `${IMAGES}/area-card-06-research-discovery.webp`,
    detailImage: `${IMAGES}/area-06-research-discovery.webp`,
    heroImage: `${IMAGES}/hero-tile-06-research-discovery.webp`,
    alt: "A long historic library hall lined with bookshelves",
  },
];

export const ANCHORS = {
  areas: "mandate-areas",
  conversation: "start-a-conversation",
} as const;

/** Shared status vocabulary (status cards + table pills). */
export const STATUS_STYLES = {
  "Strategic category": { pill: "bg-[#efe8f2] text-brand-plum", dot: "bg-brand-plum" },
  "Approved initiative": { pill: "bg-[#f6ead3] text-[#7a5a1d]", dot: "bg-[#7a5a1d]" },
  "Under development": { pill: "bg-[#e3ebf8] text-[#2c4f8a]", dot: "bg-[#2c4f8a]" },
  "Live, verified": { pill: "bg-[#e3f2e8] text-[#24683f]", dot: "bg-[#24683f]" },
  Paused: { pill: "bg-[#fbe5df] text-[#b4452b]", dot: "bg-[#b4452b]" },
  Withdrawn: { pill: "bg-[#ecebea] text-[#55504c]", dot: "bg-[#55504c]" },
  "Concept: being built": { pill: "bg-[#f6ead3] text-[#7a5a1d]", dot: "bg-[#7a5a1d]" },
} as const;

export type StatusName = keyof typeof STATUS_STYLES;
