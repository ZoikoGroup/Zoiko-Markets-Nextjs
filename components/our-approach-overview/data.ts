export type OwnershipStackItem = {
  title: string;
  roleLines: string[];
  desktopWidthClass: string;
  variant: 'parent' | 'holding' | 'businesses' | 'talvrin';
};

export const OWNERSHIP_STACK: OwnershipStackItem[] = [
  {
    title: 'Zoiko Financial Group Inc.',
    roleLines: ['Parent company'],
    desktopWidthClass: 'w-full',
    variant: 'parent',
  },
  {
    title: 'Zoiko Markets Inc.',
    roleLines: ['Specialist markets holding', 'company'],
    desktopWidthClass: 'w-full lg:w-[413px]',
    variant: 'holding',
  },
  {
    title: 'Markets-focused\nbusinesses',
    roleLines: ['Approved portfolio', 'entries only'],
    desktopWidthClass: 'w-full lg:w-[365px]',
    variant: 'businesses',
  },
  {
    title: 'Talvrin',
    roleLines: ['Flagship brand — Public Markets', 'Intelligence'],
    desktopWidthClass: 'w-full lg:w-[316px]',
    variant: 'talvrin',
  },
];

export const DOCTRINE_COLUMNS = {
  holding: {
    label: 'Holding company',
    headingPrefix: 'Centralize what creates',
    headingEmphasis: 'leverage.',
    items: [
      'Portfolio mandate and long-term direction',
      'Capital discipline and allocation',
      'Core governance and risk controls',
      'Shared architecture, data and security baselines',
    ],
  },
  operating: {
    label: 'Operating businesses',
    headingPrefix: 'Decentralize what creates',
    headingEmphasis: 'speed.',
    items: [
      'Customer relationships and commercial\nexecution',
      'Product discovery and roadmap',
      'Category expertise',
      'Day-to-day operating decisions',
    ],
  },
  footnote:
    'This isn’t a strict either/or. Exceptions are governed: material regulatory, security or financial risk escalates to the appropriate owner.',
} as const;

export type OwnershipFunction = {
  number: string;
  titleLines: string[];
  descriptionLines: string[];
  rowSpanClass: string;
};

export const FIVE_FUNCTIONS: OwnershipFunction[] = [
  {
    number: '01',
    titleLines: ['Portfolio stewardship'],
    descriptionLines: [
      'Setting each business’s mandate',
      'and reviewing progress against',
      'agreed priorities.',
    ],
    rowSpanClass: 'lg:col-span-2 lg:col-start-1',
  },
  {
    number: '02',
    titleLines: ['Capital allocation'],
    descriptionLines: [
      'Directing capital with discipline,',
      'based on strategic fit and evidence',
      'of customer value.',
    ],
    rowSpanClass: 'lg:col-span-2 lg:col-start-3',
  },
  {
    number: '03',
    titleLines: ['Governance and risk', 'oversight'],
    descriptionLines: [
      'Setting baseline expectations for',
      'controls, risk and accountability.',
    ],
    rowSpanClass: 'lg:col-span-2 lg:col-start-5',
  },
  {
    number: '04',
    titleLines: ['Shared strategic', 'infrastructure'],
    descriptionLines: [
      'Making reusable technology, data',
      'and operating capabilities available',
      'where they help.',
    ],
    rowSpanClass: 'lg:col-span-2 lg:col-start-2',
  },
  {
    number: '05',
    titleLines: ['Enterprise value creation'],
    descriptionLines: [
      'Building long-term enterprise value',
      'rather than chasing short-term',
      'returns.',
    ],
    rowSpanClass: 'lg:col-span-2 lg:col-start-4',
  },
];

export type DecisionBadgeKind = 'leads' | 'approves' | 'consulted' | 'baseline';

export type DecisionRow = {
  areaLines: string[];
  holdingCompany: { labelLines: string[]; badge: DecisionBadgeKind };
  operatingBusiness: { labelLines: string[]; badge: DecisionBadgeKind };
  escalationLines: string[];
};

export const DECISION_RIGHTS_ROWS: DecisionRow[] = [
  {
    areaLines: ['Portfolio mandate and long-', 'term direction'],
    holdingCompany: { labelLines: ['Leads'], badge: 'leads' },
    operatingBusiness: { labelLines: ['Consulted'], badge: 'consulted' },
    escalationLines: ['Material mandate change requires', 'approved governance review'],
  },
  {
    areaLines: ['Capital allocation and major', 'investments'],
    holdingCompany: { labelLines: ['Approves'], badge: 'approves' },
    operatingBusiness: { labelLines: ['Proposes'], badge: 'leads' },
    escalationLines: ['No implied funding until', 'authorization'],
  },
  {
    areaLines: ['Product discovery and', 'roadmap'],
    holdingCompany: { labelLines: ['Within mandate'], badge: 'consulted' },
    operatingBusiness: { labelLines: ['Leads'], badge: 'leads' },
    escalationLines: ['Escalate material regulatory,', 'security or financial risk'],
  },
  {
    areaLines: ['Customer relationships and', 'commercial execution'],
    holdingCompany: { labelLines: ['Oversight as', 'policy requires'], badge: 'consulted' },
    operatingBusiness: { labelLines: ['Leads'], badge: 'leads' },
    escalationLines: ['Group oversight only as policy or', 'authority requires'],
  },
  {
    areaLines: ['Security and privacy minimum', 'controls'],
    holdingCompany: { labelLines: ['Sets baseline'], badge: 'baseline' },
    operatingBusiness: { labelLines: ['Implements as', 'legal operator'], badge: 'leads' },
    escalationLines: ['Escalate breach, exception and', 'material noncompliance'],
  },
];

export const DECISION_LEGEND: { label: string; badge: DecisionBadgeKind }[] = [
  { label: 'Leads', badge: 'leads' },
  { label: 'Approves', badge: 'approves' },
  { label: 'Consulted / within mandate', badge: 'consulted' },
  { label: 'Sets baseline', badge: 'baseline' },
];

export const STEWARDSHIP_STEPS = [
  {
    title: 'Mandate',
    descriptionLines: ['What the business is for and where it competes.'],
  },
  {
    title: 'Priorities',
    descriptionLines: ['A short list of agreed areas of focus.'],
  },
  {
    title: 'Review',
    descriptionLines: ['Progress is reviewed against the mandate and priorities.'],
  },
  {
    title: 'Outcome',
    descriptionLines: ['Support, scale, partner, hold or exit — depending on the', 'evidence.'],
  },
] as const;

export const STEWARDSHIP_OUTCOMES = ['Support', 'Scale', 'Partner', 'Hold', 'Exit'] as const;

export const CAPITAL_TESTS = [
  {
    number: '01',
    title: 'Strategic fit',
    descriptionLines: ['Does it strengthen the markets-focused mandate?'],
  },
  {
    number: '02',
    title: 'Risk-adjusted economics',
    descriptionLines: ['Do the expected economics justify the risks', 'involved?'],
  },
  {
    number: '03',
    title: 'Evidence of customer value',
    descriptionLines: ['Is there real evidence that customers need it?'],
  },
] as const;

export const OPERATING_MODEL_CARDS = [
  {
    image: '/images/our-approach-overview/model-governance.webp',
    alt: 'Corporate governance documentation and compliance controls',
    title: 'Governance and risk',
    descriptionLines: ['Corporate baseline expectations', 'apply across the portfolio.'],
    bullets: [
      'Core controls and policies',
      'Risk oversight and escalation',
      'Accountability at the holding\ncompany level',
    ],
    footnoteLines: ['Each operating entity keeps its own', 'statutory and regulatory obligations.'],
  },
  {
    image: '/images/our-approach-overview/model-infra.webp',
    alt: 'Shared strategic market infrastructure and server systems',
    title: 'Shared infrastructure',
    descriptionLines: ['Reusable capabilities offered where', 'they create real leverage.'],
    bullets: [
      'Technology and architecture',
      'Data and security',
      'Design and operating capability',
    ],
    footnoteLines: ['Conditional — not every service is', 'offered to every business.'],
  },
  {
    image: '/images/our-approach-overview/model-autonomy.webp',
    alt: 'Operating team collaboration and product execution',
    title: 'Operating autonomy',
    descriptionLines: ['Business teams run the business day', 'to day.'],
    bullets: [
      'Category expertise',
      'Customer intimacy',
      'Product and execution',
    ],
    footnoteLines: ['Clear exceptions escalate to the right', 'owner.'],
  },
] as const;

export const VALUE_CREATION_LEVERS = [
  {
    title: 'Quality',
    descriptionLines: ['Better products and evidence for', 'customers.'],
    bgClass: 'bg-white',
  },
  {
    title: 'Distribution',
    descriptionLines: ['Reaching the right market', 'participants.'],
    bgClass: 'bg-[#E8EEE7]',
  },
  {
    title: 'Economics',
    descriptionLines: ['Disciplined cost and capital use.'],
    bgClass: 'bg-[#E8EEE7]',
  },
  {
    title: 'Defensibility',
    descriptionLines: ['Capabilities that are hard to copy.'],
    bgClass: 'bg-[#E8EEE7]',
  },
  {
    title: 'Partnerships',
    descriptionLines: ['Relationships that extend reach.'],
    bgClass: 'bg-[#E8EEE7]',
  },
  {
    title: 'Options',
    descriptionLines: ['Room to support, scale, partner, hold', 'or exit.'],
    bgClass: 'bg-[#E8EEE7]',
  },
] as const;

export const TALVRIN_SPECS = [
  { label: 'Name', lines: ['Talvrin'] },
  { label: 'Role', lines: ['Flagship brand / trading name'] },
  { label: 'Focus', lines: ['Public Markets Intelligence'] },
  { label: 'Design', lines: ['Source-linked evidence,', 'traceable calculations, change', 'monitoring'] },
  { label: 'Starting coverage', lines: ['UK gilts and US Treasuries'] },
] as const;

export const DECISION_FLOW_STEPS = [
  {
    title: 'Local proposal',
    lines: ['The business team builds', 'the case.'],
  },
  {
    title: 'Portfolio review',
    lines: ['Fit with mandate and', 'priorities is checked.'],
  },
  {
    title: 'Compliance gate',
    lines: ['Regulatory, security and risk', 'review.'],
  },
  {
    title: 'Decision owner',
    lines: ['The accountable owner', 'decides and records it.'],
  },
] as const;

export const PATHWAYS_CARDS = [
  {
    image: '/images/our-approach-overview/pathway-operators.webp',
    alt: 'Operating team collaboration',
    title: 'Operators',
    descriptionLines: ['How autonomy and', 'escalation work.'],
    linkLabel: 'See decision rights',
    href: '#decision-rights',
  },
  {
    image: '/images/our-approach-overview/pathway-founders.webp',
    alt: 'Founders discussing strategy and investment',
    title: 'Founders',
    descriptionLines: ['What the owner looks for', 'in capital decisions.'],
    linkLabel: 'See capital tests',
    href: '#capital',
  },
  {
    image: '/images/our-approach-overview/pathway-partners.webp',
    alt: 'Technology infrastructure circuit board',
    title: 'Technology partners',
    descriptionLines: ['Where shared', 'infrastructure fits.'],
    linkLabel: 'See the operating\nmodel',
    href: '#operating-model',
  },
  {
    image: '/images/our-approach-overview/pathway-governance.webp',
    alt: 'Governance and compliance documentation',
    title: 'Governance teams',
    descriptionLines: ['Baselines, controls and', 'accountability.'],
    linkLabel: 'See governance',
    href: '#operating-model',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Who owns product choices?',
    answerLines: [
      'Operating businesses lead product discovery and roadmap decisions within their mandate. Material',
      'regulatory, security or financial risks are escalated.',
    ],
  },
  {
    question: 'What is centralized?',
    answerLines: [
      'The holding company concentrates portfolio mandate and long-term direction, capital discipline and allocation, core governance and risk controls, and shared architecture, data and security baselines.',
    ],
  },
  {
    question: 'How is capital assessed?',
    answerLines: [
      'Proposals originate with operating businesses and are reviewed against three tests: strategic fit with the markets-focused mandate, risk-adjusted economics, and evidence of customer value. Review is conditional and does not imply guaranteed funding or returns.',
    ],
  },
  {
    question: 'Who handles regulation?',
    answerLines: [
      'The holding company sets corporate baseline expectations for controls, risk oversight, and escalation, while each operating entity keeps its own statutory and regulatory obligations.',
    ],
  },
] as const;

export const RELATED_LINKS = [
  {
    title: 'Portfolio Stewardship',
    subtitle: 'Mandates, priorities and review',
    href: '#stewardship',
  },
  {
    title: 'Strategic Governance',
    subtitle: 'Baselines, controls and escalation',
    href: '#operating-model',
  },
  {
    title: 'Operating Autonomy',
    subtitle: 'What business teams own',
    href: '#decision-rights',
  },
  {
    title: 'Adjacent Market Services',
    subtitle: 'Focus areas / Infrastructure',
    href: '/financial-markets',
  },
] as const;
