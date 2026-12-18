export const HERO_NETWORK_NODES = [
  { label: 'Issuer disclosures', x: 34.43, y: 67.49, w: 158.33 },
  { label: 'Licensed data', x: 293.77, y: 87.94, w: 131.89 },
  { label: 'Public documents', x: -7.34, y: 271.97, w: 156.64 },
  { label: 'Human review', x: 292.81, y: 389.54, w: 133.81 },
  { label: 'Decisions', x: 65.52, y: 399.77, w: 105.61 },
];

export const HERO_MINI_CARDS = [
  {
    label: 'SOURCES',
    image: '/images/financial-markets/hero-sources.webp',
    alt: 'Financial sources overview',
  },
  {
    label: 'SYSTEMS',
    image: '/images/financial-markets/hero-systems.webp',
    alt: 'Systems architecture overview',
  },
  {
    label: 'DECISIONS',
    image: '/images/financial-markets/hero-decisions.webp',
    alt: 'Decision workflows overview',
  },
];

export const SCOPE_DOES = [
  'Builds and owns specialist businesses\nas a holding company',
  'Focuses on market information,\nevidence, research workflows and\ninfrastructure',
  'Explains its strategic focus areas for\ninstitutions, researchers and partners',
];

export const SCOPE_DOES_NOT = [
  'No trading or order routing',
  'No investment advice or recommendations',
  'No client money or assets held',
];

export interface EcosystemColumn {
  step: string;
  heading: string;
  items: {
    id: 'issuers' | 'public' | 'providers' | 'institutions' | 'venues' | 'tech' | 'researchers' | 'decisions';
    title: string;
    subtitle: string;
  }[];
  hasRegulatorCallout?: boolean;
}

export const ECOSYSTEM_COLUMNS: EcosystemColumn[] = [
  {
    step: '1',
    heading: 'Where information starts',
    items: [
      {
        id: 'issuers',
        title: 'Issuers',
        subtitle: 'Publish disclosures and documents',
      },
      {
        id: 'public',
        title: 'Public data sources',
        subtitle: 'Official and public documentation',
      },
      {
        id: 'providers',
        title: 'Data providers',
        subtitle: 'Supply licensed information',
      },
    ],
  },
  {
    step: '2',
    heading: "Where it's organized and connected",
    items: [
      {
        id: 'institutions',
        title: 'Financial institutions',
        subtitle: 'Rely on information to operate',
      },
      {
        id: 'venues',
        title: 'Venues and operators',
        subtitle: 'Run market infrastructure',
      },
      {
        id: 'tech',
        title: 'Technology providers',
        subtitle: 'Build tools and interfaces',
      },
    ],
  },
  {
    step: '3',
    heading: "Where it's used",
    items: [
      {
        id: 'researchers',
        title: 'Researchers',
        subtitle: 'Compare, test and interpret',
      },
      {
        id: 'decisions',
        title: 'Decision makers',
        subtitle: 'Act on reviewed information',
      },
    ],
    hasRegulatorCallout: true,
  },
];

export interface FrictionItem {
  num: string;
  title: string;
  image: string;
  alt: string;
  problem: string;
  cost: string;
  response: string;
}

export const FRICTION_ITEMS: FrictionItem[] = [
  {
    num: '01',
    title: 'Fragmented sources',
    image: '/images/financial-markets/friction-01.webp',
    alt: 'Loose printouts, photos and notes scattered across a desk while someone writes',
    problem:
      'Information sits across filings, documents,\ndata products and internal notes.',
    cost: 'Teams spend time finding and reconciling the\nsame facts.',
    response:
      'Organize sources around a clear record\nof where each item came from.',
  },
  {
    num: '02',
    title: 'Evidence gaps',
    image: '/images/financial-markets/friction-02.webp',
    alt: 'Mountain ridges partly hidden by thick fog',
    problem: 'Figures travel without their source, time or\nrevision.',
    cost: "Reviewers can't easily check or reproduce a\nconclusion.",
    response: 'Keep publisher, time and revision\nattached to every item.',
  },
  {
    num: '03',
    title: 'Workflow duplication',
    image: '/images/financial-markets/friction-03.webp',
    alt: 'People around a table covered in printed papers and magazines',
    problem: 'The same research steps are repeated across\nteams and tools.',
    cost: 'Effort goes into redoing work instead of\nreviewing it.',
    response: 'Repeatable, documented steps that can\nbe reused and checked.',
  },
  {
    num: '04',
    title: 'Disconnected systems',
    image: '/images/financial-markets/friction-04.webp',
    alt: 'Separate computer screens glowing in a dark room',
    problem: "Data, research and business tools often don't\nshare context.",
    cost: 'Handoffs lose detail and create manual re-\nentry.',
    response: 'Interfaces designed to carry context\nbetween systems.',
  },
  {
    num: '05',
    title: 'Governance friction',
    image: '/images/financial-markets/friction-05.webp',
    alt: 'A hand signing a document on a desk',
    problem:
      'Entitlements, corrections and approvals are\nhandled inconsistently.',
    cost: "It's hard to show who changed what, and why.",
    response:
      'Audit trails, correction paths and quality\nreview as design principles.',
  },
];

export interface LifecycleStage {
  step: string;
  icon: 'doc' | 'layers' | 'link';
  title: string;
  description: string;
  highlighted?: boolean;
}

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    step: '1',
    icon: 'doc',
    title: 'Primary source',
    description:
      'An issuer disclosure,\npublic document or\nlicensed source, used\nas legal review allows.',
  },
  {
    step: '2',
    icon: 'doc',
    title: 'Intake',
    description:
      'The item is collected\nwith its origin\nrecorded at the\nmoment it arrives.',
  },
  {
    step: '3',
    icon: 'layers',
    title: 'Normalization',
    description:
      'Structure is made\nconsistent, while the\noriginal stays\navailable.',
  },
  {
    step: '4',
    icon: 'link',
    title: 'Evidence record',
    description:
      'Publisher, time,\nrevision and every\ntransformation are\nlinked to the item.',
  },
  {
    step: '5',
    icon: 'doc',
    title: 'Human review',
    description:
      "A person checks,\ninterprets or corrects.\nAI may assist; it\ndoesn't decide.",
    highlighted: true,
  },
  {
    step: '6',
    icon: 'layers',
    title: 'Workflow use',
    description:
      'Reviewed information\nis handed to research\nor business\nprocesses.',
  },
];

export type SpecimenStateKey = 'collected' | 'normalized' | 'reviewed' | 'corrected';

export interface SpecimenStateTab {
  key: SpecimenStateKey;
  step: string;
  label: string;
  summaryPrefix: string;
  summaryBody: string;
  badgeText: string;
  lastChecked: string;
  reviewerNote: string;
  exceptionText: string;
}

export const SPECIMEN_TABS: SpecimenStateTab[] = [
  {
    key: 'collected',
    step: '1',
    label: 'Collected',
    summaryPrefix: 'Collected:',
    summaryBody:
      ' the source document has been retrieved and logged, prior to normalization or human verification.',
    badgeText: 'Collected',
    lastChecked: 'Pending normalization',
    reviewerNote: 'Not yet assigned',
    exceptionText: 'Raw source preserved at intake',
  },
  {
    key: 'normalized',
    step: '2',
    label: 'Normalized',
    summaryPrefix: 'Normalized:',
    summaryBody:
      ' structure has been mapped to a common outline while retaining every link back to the original filing.',
    badgeText: 'Normalized',
    lastChecked: '2026-03-02',
    reviewerNote: 'Awaiting human check',
    exceptionText: 'One table flagged for a manual check',
  },
  {
    key: 'reviewed',
    step: '3',
    label: 'Reviewed',
    summaryPrefix: 'Reviewed:',
    summaryBody:
      ' a person has checked the record against its source. This\nsample is at this stage.',
    badgeText: 'Reviewed',
    lastChecked: '2026-03-03',
    reviewerNote: 'Research reviewer',
    exceptionText: 'One table flagged for a manual check',
  },
  {
    key: 'corrected',
    step: '4',
    label: 'Corrected',
    summaryPrefix: 'Corrected:',
    summaryBody:
      ' a discrepancy or issuer restatement was logged as a new version, while keeping prior records intact.',
    badgeText: 'Corrected',
    lastChecked: '2026-03-04',
    reviewerNote: 'Research reviewer',
    exceptionText: 'Amendment logged against v2 source',
  },
];

export interface PathwayCard {
  num: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const PATHWAY_CARDS: PathwayCard[] = [
  {
    num: '01',
    title: 'Financial Markets',
    description:
      'Why market information needs better\nevidence, research and system links.',
    image: '/images/financial-markets/pathway-01.webp',
    alt: 'Black-and-white aerial view of a dense city at night',
    featured: true,
  },
  {
    num: '02',
    title: 'Market Intelligence',
    description:
      'Turning sources into\nreviewed, explainable\nunderstanding.',
    image: '/images/financial-markets/pathway-02.webp',
    alt: 'People in a room watching a presentation',
  },
  {
    num: '03',
    title: 'Financial Data',
    description: 'How data is collected,\nstructured and kept\ntraceable.',
    image: '/images/financial-markets/pathway-03.webp',
    alt: 'Lines of code on a dark screen',
  },
  {
    num: '04',
    title: 'Research &\nDiscovery',
    description:
      'Repeatable research\nthat others can follow\nand check.',
    image: '/images/financial-markets/pathway-04.webp',
    alt: 'A long historic library hall lined with bookshelves',
  },
  {
    num: '05',
    title: 'Decision\nInfrastructure',
    description:
      'Systems that carry\nreviewed information\ninto decisions.',
    image: '/images/financial-markets/pathway-05.webp',
    alt: 'A quiet open-plan office with people at desks',
  },
];

export const DEPENDENCY_GROUPS = [
  {
    id: 'technology',
    title: 'Technology',
    icon: 'cpu' as const,
    image: '/images/financial-markets/dep-technology.webp',
    alt: 'A team working together on laptops around a wooden table',
    items: [
      {
        title: 'Trading & Workflow Technology',
        description:
          'Software that supports handoffs from research to business process. No\nexecution is implied.',
      },
      {
        title: 'Market Technology',
        description:
          'The tools and architecture market organizations use every day.',
      },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure',
    icon: 'network' as const,
    image: '/images/financial-markets/dep-infrastructure.webp',
    alt: 'A long bridge reflected in a river at dusk',
    items: [
      {
        title: 'Market Connectivity',
        description:
          'Possible interfaces between software, data and market organizations.',
      },
      {
        title: 'Market Infrastructure',
        description: 'The shared systems that markets rely on.',
      },
      {
        title: 'Transaction-Enablement Infrastructure',
        description:
          'Supporting layers around transactions, without Zoiko Markets executing any.',
      },
      {
        title: 'Adjacent Market Services',
        description: 'Related services around the wider market ecosystem.',
      },
    ],
  },
];

export const AUDIENCE_CASES = [
  {
    eyebrow: 'Institutional strategy',
    title: 'Understand the thesis and its\nlimits',
    cta: 'Start with the ecosystem',
    href: '#market-ecosystem',
    image: '/images/financial-markets/audience-01.webp',
    alt: 'A meeting room with a glass wall in a dark office',
  },
  {
    eyebrow: 'Research teams',
    title: 'See how evidence stays traceable',
    cta: 'Start with source to decision',
    href: '#source-to-decision',
    image: '/images/financial-markets/audience-02.webp',
    alt: 'Hands holding an open book beside a cup of coffee',
  },
  {
    eyebrow: 'Data operations',
    title: 'Check intake, normalization and\ncaveats',
    cta: 'Start with the evidence record',
    href: '#provenance-specimen',
    image: '/images/financial-markets/audience-03.webp',
    alt: 'Two monitors on a desk in a dim room',
  },
  {
    eyebrow: 'Technology and infrastructure',
    title: 'Trace dependencies across\nsystems',
    cta: 'Start with cross-domain topics',
    href: '#cross-domain-dependencies',
    image: '/images/financial-markets/audience-04.webp',
    alt: 'Hands on a laptop beside glasses and a cup on a white desk',
  },
  {
    eyebrow: 'Governance, legal and compliance',
    title: 'Review boundaries and claim\nstates',
    cta: 'Start with market boundaries',
    href: '#governance-boundaries',
    image: '/images/financial-markets/audience-05.webp',
    alt: 'A neat row of pens and pencils on a wooden desk',
  },
  {
    eyebrow: 'Founders and operators',
    title: 'See how the portfolio mandate\napplies',
    cta: 'Start with how Zoiko works',
    href: '#how-zoiko-works',
    image: '/images/financial-markets/audience-06.webp',
    alt: 'A founder working on a laptop in a modern café',
  },
];

export const TALVRIN_FEATURES = [
  {
    title: 'Source-linked evidence',
    description: 'Every claim points back to where it came from.',
  },
  {
    title: 'Calculation traceability',
    description: 'How a number was produced stays visible.',
  },
  {
    title: 'Change monitoring',
    description: 'Revisions to sources are noticed and recorded.',
  },
];

export const GOVERNANCE_IDENTITY_STACK = [
  {
    label: 'Parent group',
    value: 'Zoiko Financial Group Inc.',
    variant: 'white' as const,
    indentClass: 'pl-0',
  },
  {
    label: 'Holding company',
    value: 'Zoiko Markets Inc.',
    variant: 'gold' as const,
    indentClass: 'pl-[16px]',
  },
  {
    label: 'Trading name',
    value: 'Talvrin',
    variant: 'white' as const,
    indentClass: 'pl-[32px]',
  },
  {
    label: 'Future businesses',
    value: 'Proposed, none implied',
    variant: 'dashed' as const,
    indentClass: 'pl-[48px]',
  },
];

export const GOVERNANCE_IS_LIST = [
  'A specialist markets holding\ncompany within Zoiko Financial\nGroup Inc.',
  'Responsible for portfolio strategy,\noversight and governance',
  'Committed to legal review of\nevery public claim',
];

export const GOVERNANCE_IS_NOT_LIST = [
  'A broker, exchange, bank,\ncustodian or adviser',
  "A holder of licenses or\ncertifications on others' behalf",
  'A source of investment\nrecommendations',
];

export const HOW_ZOIKO_WORKS_ITEMS = [
  {
    num: '01',
    title: 'Portfolio stewardship',
    description:
      'Long-term direction and\naccountability for each\nbusiness.',
    image: '/images/financial-markets/how-01.webp',
    alt: 'A leather notebook on a dark wooden table',
  },
  {
    num: '02',
    title: 'Capital discipline',
    description: 'Allocation decisions go\nthrough governed review.',
    image: '/images/financial-markets/how-02.webp',
    alt: 'A laptop, calendar cards and a watch on a dark desk',
  },
  {
    num: '03',
    title: 'Governance',
    description: 'Clear decision rights,\nescalation and oversight.',
    image: '/images/financial-markets/how-03.webp',
    alt: 'Several people writing notes on paper at a table',
  },
  {
    num: '04',
    title: 'Shared strategic\ninfrastructure',
    description: 'Common capabilities,\nwhere practical and\nagreed.',
    image: '/images/financial-markets/how-04.webp',
    alt: 'Hand tools laid out neatly on a wooden surface',
  },
  {
    num: '05',
    title: 'Operating\nspecialization',
    description: 'Each business stays\nfocused on what it does\nbest.',
    image: '/images/financial-markets/how-05.webp',
    alt: 'A coastline and calm sea stretching to the horizon',
  },
];

export const PARTNER_AREAS = [
  {
    icon: 'layers' as const,
    title: 'Lawful data',
    description: 'Sources with clear rights to use\nand share',
  },
  {
    icon: 'cpu' as const,
    title: 'Technology',
    description: 'Tools that keep context and\nhistory intact',
  },
  {
    icon: 'network' as const,
    title: 'Infrastructure',
    description: 'Shared systems markets depend\non',
  },
  {
    icon: 'search' as const,
    title: 'Research',
    description: 'Methods that others can repeat\nand check',
  },
  {
    icon: 'handshake' as const,
    title: 'Distribution',
    description: 'Responsible routes to the right audiences',
    fullSpan: true,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What does "Financial Markets" mean on this page?',
    answer:
      "Financial Markets refers to Zoiko Markets' strategic area focused on market\nintelligence, financial data, evidence traceability, research workflows and market\ninfrastructure. It describes where the holding company intends to build and own\nspecialist businesses. It isn't an online trading service, a market or an investment\nproduct.",
  },
  {
    question: 'Does Zoiko Markets offer trading, brokerage or investment advice?',
    answer:
      'No. Zoiko Markets Inc. is a specialist markets holding company. It does not act as a broker-dealer, investment adviser, exchange, trading venue, bank, custodian or execution service, and nothing on this site is investment advice or a solicitation.',
  },
  {
    question: 'Who is this page for?',
    answer:
      'This page is written for institutional strategists, research teams, data operations leads, technology and infrastructure partners, governance and legal reviewers, and prospective founders or operators evaluating Zoiko Markets.',
  },
  {
    question: "How reliable is the information Zoiko's businesses work with?",
    answer:
      'Reliability is treated as an explicit design discipline rather than a marketing claim. Every capability is labeled by its actual status — Strategic focus, Designed for, or Verified available — and evidence records keep publisher, timestamp, revision and human review visible.',
  },
  {
    question: 'Are any Financial Markets products available today?',
    answer:
      'No Financial Markets product or service is currently verified as generally available on this page. Focus-area descriptions set out strategic intent and design direction; any future live offering would appear only once named ownership, proof, approval and scope are documented.',
  },
  {
    question: 'What is Talvrin?',
    answer:
      'Talvrin is a trading name of Zoiko Markets representing a flagship public-markets intelligence concept in development. It is structured around source-linked evidence, calculation traceability and change monitoring, rather than live commercial distribution.',
  },
  {
    question: 'Can my organization partner with Zoiko Markets?',
    answer:
      'Zoiko Markets outlines potential collaboration areas across lawful data, technology, infrastructure, research and distribution. A staffed, privacy-reviewed partnership inquiry pathway is not yet live; once open, general inquiries should not include confidential deal or personal financial records.',
  },
];

export const RELATED_READING_ITEMS = [
  {
    eyebrow: 'PORTFOLIO',
    title: 'Portfolio Overview',
    subtitle: 'Mandate, structure and status',
    image: '/images/financial-markets/related-01.webp',
    alt: 'Portfolio overview banner',
    href: '/portfolio-mandate',
  },
  {
    eyebrow: 'OWNERSHIP MODEL',
    title: 'Portfolio Mandate',
    subtitle: 'What we build, own and scale',
    image: '/images/financial-markets/related-02.webp',
    alt: 'Portfolio mandate workspace',
    href: '/portfolio-mandate',
  },
  {
    eyebrow: 'OWNERSHIP MODEL',
    title: 'Portfolio Admission Criteria',
    subtitle: 'How opportunities are assessed',
    image: '/images/financial-markets/related-03.webp',
    alt: 'Portfolio admission criteria notes',
    href: '/ownership-model',
  },
  {
    eyebrow: 'OWNERSHIP MODEL',
    title: 'Building & Scaling\nBusinesses',
    subtitle: 'How businesses grow with us',
    image: '/images/financial-markets/related-04.webp',
    alt: 'Building and scaling businesses',
    href: '/ownership-model',
  },
];

export const EDITORIAL_CLAIMS_TABLE = [
  {
    claim:
      'Zoiko Markets Inc. is a specialist markets\nholding company within Zoiko Financial Group\nInc.',
    source: 'zoikomarkets.com\nhomepage',
    state: 'source-derived' as const,
    stateLabel: 'Source-derived',
  },
  {
    claim:
      'Strategic areas include market intelligence,\nfinancial data, workflow and market\ninfrastructure',
    source: 'zoikomarkets.com\nhomepage',
    state: 'source-derived' as const,
    stateLabel: 'Source-derived',
  },
  {
    claim:
      "Regulated activities are excluded from the\nholding company's scope",
    source: 'zoikomarkets.com/about-\nus',
    state: 'source-derived' as const,
    stateLabel: 'Source-derived',
  },
  {
    claim: 'Talvrin is a trading name of Zoiko Markets,\nbeing developed',
    source: 'Brand record',
    state: 'source-derived' as const,
    stateLabel: 'Source-derived',
  },
  {
    claim: 'Any Financial Markets service is available',
    source: 'None',
    state: 'not-verified' as const,
    stateLabel: 'Not verified',
  },
];
