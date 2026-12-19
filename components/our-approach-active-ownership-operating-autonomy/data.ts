export const IMG_BASE = '/images/our-approach-active-ownership-operating-autonomy';

export interface HeroFloatingCard {
  label: string;
  image: string;
  alt: string;
  positionClass: string;
  gradientClass: string;
  overlayGradient: string;
}

export const HERO_DATA = {
  eyebrow: 'Our approach / Active ownership · 04',
  titleLines: ['Operating', 'Autonomy'] as const,
  subtitle:
    'We centralize the capabilities that create leverage while\nenabling operating businesses to make market-specific\nproduct and customer decisions.',
  callout:
    'Zoiko Markets sets portfolio strategy, capital discipline and common\nsafeguards. Operating teams retain category expertise, customer\nunderstanding and day-to-day execution.',
  primaryCta: { label: 'Who controls what', href: '#who-owns-what' },
  secondaryCta: { label: 'See it in practice', href: '#in-practice' },
  bgImage: `${IMG_BASE}/hero-bg.webp`,
} as const;

export const HERO_FLOATING_CARDS: HeroFloatingCard[] = [
  {
    label: 'Operating teams',
    image: `${IMG_BASE}/hero-operating-teams.webp`,
    alt: 'Team collaborating around a table',
    positionClass: 'left-0 top-[34.08px] w-[261.27px] h-[238.55px]',
    gradientClass: 'bg-[linear-gradient(152deg,#34243D_0%,#08111F_100%)]',
    overlayGradient:
      'bg-[linear-gradient(162deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.45)_100%)]',
  },
  {
    label: 'Markets',
    image: `${IMG_BASE}/hero-markets.webp`,
    alt: 'Market data screens',
    positionClass: 'left-[340.81px] top-0 w-[227.19px] h-[193.11px]',
    gradientClass: 'bg-[linear-gradient(154deg,#34243D_0%,#08111F_100%)]',
    overlayGradient:
      'bg-[linear-gradient(163deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.45)_100%)]',
  },
  {
    label: 'Local execution',
    image: `${IMG_BASE}/hero-local-execution.webp`,
    alt: 'Colleagues reviewing work',
    positionClass: 'left-[295.38px] top-[329.46px] w-[249.91px] h-[227.19px]',
    gradientClass: 'bg-[linear-gradient(152deg,#34243D_0%,#08111F_100%)]',
    overlayGradient:
      'bg-[linear-gradient(162deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.45)_100%)]',
  },
  {
    label: 'Shared core',
    image: `${IMG_BASE}/hero-shared-core.webp`,
    alt: 'Corporate office building',
    positionClass: 'left-[34.08px] top-[363.54px] w-[193.11px] h-[170.39px]',
    gradientClass: 'bg-[linear-gradient(153deg,#34243D_0%,#08111F_100%)]',
    overlayGradient:
      'bg-[linear-gradient(162deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.45)_100%)]',
  },
];

export const TOP_NOTE =
  'This page explains the ownership approach. It is not an operating-company account, decision portal or offer of regulated financial services.';

export const PRINCIPLE_DATA = {
  eyebrow: 'The principle',
  heading: 'Shared strength without operating drag',
  subtitle: 'One organizing idea shapes every decision about who controls what.',
  holding: {
    eyebrow: 'Holding company',
    title: 'Centralize what creates\nleverage.',
    body: 'Capital discipline, governance, shared platforms, strategic\ndata, security, architecture and portfolio standards.',
  },
  operating: {
    eyebrow: 'Operating businesses',
    title: 'Decentralize what creates\nspeed.',
    body: 'Customer intimacy, category expertise, product decisions,\noperating execution and market-specific speed.',
  },
  image: `${IMG_BASE}/principle-office.webp`,
  imageAlt: 'Modern open-plan office',
  points: [
    {
      icon: 'check' as const,
      text: 'Zoiko Markets sets portfolio strategy, capital discipline and\nstandards.',
    },
    {
      icon: 'check' as const,
      text: 'Operating teams run their markets day to day.',
    },
    {
      icon: 'cross' as const,
      text: 'Not an execution platform or licensed service.',
    },
    {
      icon: 'cross' as const,
      text: 'Autonomy doesn’t mean operating without legal, regulatory,\nsecurity or portfolio standards.',
    },
  ],
} as const;

export interface MosaicTile {
  title: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const MOSAIC_TILES: MosaicTile[] = [
  {
    title: 'Markets move fast',
    image: `${IMG_BASE}/mosaic-markets.webp`,
    alt: 'Market charts on screens',
    featured: true,
  },
  {
    title: 'Common safeguards',
    image: `${IMG_BASE}/mosaic-safeguards.webp`,
    alt: 'Governance and policy review',
  },
  {
    title: 'Teams close to customers',
    image: `${IMG_BASE}/mosaic-teams.webp`,
    alt: 'Team working closely around a table',
  },
  {
    title: 'Shared platforms',
    image: `${IMG_BASE}/mosaic-platforms.webp`,
    alt: 'Shared server infrastructure',
  },
  {
    title: 'Local decisions',
    image: `${IMG_BASE}/mosaic-decisions.webp`,
    alt: 'Local operating team discussion',
  },
];

export type CentralIconKey =
  | 'capital'
  | 'governance'
  | 'platforms'
  | 'data'
  | 'security'
  | 'architecture'
  | 'standards';

export type DecentralIconKey =
  | 'customer'
  | 'category'
  | 'product'
  | 'execution'
  | 'speed';

export const CENTRALIZED_FUNCTIONS: {
  icon: CentralIconKey;
  title: string;
  desc: string;
}[] = [
  { icon: 'capital', title: 'Capital', desc: 'Discipline and prioritization.' },
  {
    icon: 'governance',
    title: 'Governance',
    desc: 'Common standards and oversight.',
  },
  {
    icon: 'platforms',
    title: 'Shared platforms',
    desc: 'Reusable technology.',
  },
  {
    icon: 'data',
    title: 'Strategic data',
    desc: 'Data that benefits the whole portfolio.',
  },
  { icon: 'security', title: 'Security', desc: 'Baseline controls.' },
  { icon: 'architecture', title: 'Architecture', desc: 'Reference designs.' },
  {
    icon: 'standards',
    title: 'Portfolio standards',
    desc: 'Consistent expectations.',
  },
];

export const DECENTRALIZED_FUNCTIONS: {
  icon: DecentralIconKey;
  title: string;
  desc: string;
}[] = [
  {
    icon: 'customer',
    title: 'Customer intimacy',
    desc: 'Close relationships with customers.',
  },
  {
    icon: 'category',
    title: 'Category expertise',
    desc: 'Deep knowledge of their market.',
  },
  {
    icon: 'product',
    title: 'Product decisions',
    desc: 'Roadmap, pricing hypotheses and iteration.',
  },
  {
    icon: 'execution',
    title: 'Operating execution',
    desc: 'Running the business day to day.',
  },
  {
    icon: 'speed',
    title: 'Market-specific speed',
    desc: 'Moving at the pace their market needs.',
  },
];

export const WHO_OWNS_WHAT_NOTE =
  'Local accountability doesn’t mean an absence of controls — standards apply everywhere.';

export interface DecisionRightRow {
  area: string;
  centralized: string;
  operating: string;
  escalation: string;
}

export const DECISION_RIGHTS_ROWS: DecisionRightRow[] = [
  {
    area: 'Strategy',
    centralized: 'Portfolio mandate and ownership logic',
    operating: 'Category-specific strategy and customer\nresearch',
    escalation: 'Outside mandate; major new regulated\nmarket',
  },
  {
    area: 'Capital',
    centralized: 'Capital discipline and investment\nprioritization',
    operating: 'Execution within approved resources',
    escalation: 'Material unbudgeted exposure',
  },
  {
    area: 'Legal / risk',
    centralized: 'Common legal, regulatory and risk\nstandards',
    operating: 'Local implementation and jurisdictional\nrequirements',
    escalation: 'Policy conflict or incident',
  },
  {
    area: 'Security /\narchitecture',
    centralized: 'Baseline security and reference\narchitecture',
    operating: 'Local product and integration choices',
    escalation: 'Exception to required control',
  },
  {
    area: 'Data / platforms',
    centralized: 'Strategic data and reusable platforms',
    operating: 'Market-specific pipelines and user experience',
    escalation: 'Cross-portfolio sensitive-data sharing',
  },
  {
    area: 'Product',
    centralized: 'Portfolio-level strategic direction',
    operating: 'Product roadmap, pricing hypotheses, iteration',
    escalation: 'Business-model or permission change',
  },
  {
    area: 'Commercial',
    centralized: 'Portfolio partnerships where shared\nadvantage',
    operating: 'Customer relationships and market-specific\nsales',
    escalation: 'Exclusivity or material group dependency',
  },
  {
    area: 'People',
    centralized: 'Portfolio-level policies where approved',
    operating: 'Local hiring and team management',
    escalation: 'Sensitive conduct, conflict or group risk',
  },
];

export const DECISION_ROLE_CARDS = [
  { num: '01', title: 'Proposes', desc: 'Usually the operating team.' },
  { num: '02', title: 'Decides', desc: 'The accountable owner for that area.' },
  { num: '03', title: 'Consults', desc: 'Those affected or with expertise.' },
  { num: '04', title: 'Records', desc: 'The decision and its rationale.' },
] as const;

export const OPERATING_RHYTHM_DATA = {
  eyebrow: 'Operating rhythm',
  heading: 'How operating teams work',
  subtitle: 'An illustrative loop — not a live workflow.',
  bgImage: `${IMG_BASE}/rhythm-bg.webp`,
  steps: [
    {
      num: '01',
      title: 'Discovery',
      desc: 'Understand customers and the market.',
      circleX: 230.73,
      circleY: 25.64,
    },
    {
      num: '02',
      title: 'Delivery',
      desc: 'Build and ship.',
      circleX: 414.03,
      circleY: 158.94,
    },
    {
      num: '03',
      title: 'Measurement',
      desc: 'See what worked.',
      circleX: 343.53,
      circleY: 373.01,
    },
    {
      num: '04',
      title: 'Review',
      desc: 'Reflect with the right people.',
      circleX: 117.93,
      circleY: 373.01,
    },
    {
      num: '05',
      title: 'Adjustment',
      desc: 'Change course where needed.',
      circleX: 47.43,
      circleY: 158.94,
    },
  ],
} as const;

export type EscalationIconKey = 'regulatory' | 'security' | 'capital' | 'mandate';

export const ESCALATION_CARDS: {
  icon: EscalationIconKey;
  title: string;
  desc: string;
  image: string;
  alt: string;
}[] = [
  {
    icon: 'regulatory',
    title: 'Regulatory',
    desc: 'A new regulated market or\npermission change.',
    image: `${IMG_BASE}/escalation-regulatory.webp`,
    alt: 'Regulatory framework and scales',
  },
  {
    icon: 'security',
    title: 'Security',
    desc: 'An incident or exception to a\nrequired control.',
    image: `${IMG_BASE}/escalation-security.webp`,
    alt: 'Security infrastructure controls',
  },
  {
    icon: 'capital',
    title: 'Capital',
    desc: 'Material unbudgeted exposure.',
    image: `${IMG_BASE}/escalation-capital.webp`,
    alt: 'Financial discipline and capital budgeting',
  },
  {
    icon: 'mandate',
    title: 'Mandate',
    desc: 'Activity outside the portfolio\nmandate.',
    image: `${IMG_BASE}/escalation-mandate.webp`,
    alt: 'Portfolio mandate boundaries',
  },
];

export const REVIEW_STAGES = [
  {
    title: 'Early stage',
    desc: 'Focus on customer evidence and learning.',
    ringColor: '#34243D',
  },
  {
    title: 'Scaling',
    desc: 'Focus on economics, capacity and controls.',
    ringColor: '#7A5A60',
  },
  {
    title: 'Mature',
    desc: 'Focus on durability, defensibility and options.',
    ringColor: '#B4965A',
  },
] as const;

export const LOCAL_MARKETS_DATA = {
  eyebrow: 'Local markets',
  heading: 'Built for each market',
  skylineImage: `${IMG_BASE}/local-skyline.webp`,
  skylineAlt: 'City skyline at dusk',
  collaborationImage: `${IMG_BASE}/local-collaboration.webp`,
  collaborationAlt: 'Colleagues working together',
  requirementsHeading: 'Market-specific requirements',
  requirements: [
    {
      icon: 'customer' as const,
      title: 'Customer decisions',
      desc: 'Shaped by local customer needs.',
    },
    {
      icon: 'product' as const,
      title: 'Product decisions',
      desc: 'Adapted to how each market works.',
    },
    {
      icon: 'jurisdiction' as const,
      title: 'Jurisdictional decisions',
      desc: 'Aligned to local rules.',
    },
  ],
  priorityNote: 'Where local regulations apply, they take priority.',
  growthHeading: 'Growth without bureaucracy',
  growthSubtitle: 'Coordination should help teams move — not slow them down.',
  coordinationBenefits: [
    'Reuse instead of rebuilding',
    'Shared lessons across the portfolio',
    'Common safeguards in place from day one',
  ],
  antiBottleneckSafeguards: [
    'Decide at the lowest accountable level',
    'Escalate only on defined triggers',
    'Shared services stay optional unless required',
  ],
} as const;

export interface PracticeScenario {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  rows: {
    role: string;
    roleColorClass: string;
    detail: string;
  }[];
}

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: 'product-iteration',
    tabLabel: 'Product iteration',
    badge: 'Illustrative · not a real case',
    title: 'Product iteration',
    summary: 'A business wants to test a new feature with existing customers.',
    image: `${IMG_BASE}/scenario-preview.webp`,
    alt: 'Analytics and product workflow workspace',
    rows: [
      {
        role: 'Operating team',
        roleColorClass: 'text-[#B4965A]',
        detail: 'Designs, tests and decides — it’s their roadmap.',
      },
      {
        role: 'Holding\ncompany',
        roleColorClass: 'text-[#D9B8E8]',
        detail: 'No approval needed; standards still apply.',
      },
      {
        role: 'Escalate if',
        roleColorClass: 'text-[#F2B9A0]',
        detail: 'It changes the business model or permissions.',
      },
    ],
  },
  {
    id: 'security-incident',
    tabLabel: 'Security incident',
    badge: 'Illustrative · not a real case',
    title: 'Security incident',
    summary:
      'An operating team detects a suspected anomaly affecting customer-facing systems.',
    image: `${IMG_BASE}/escalation-security.webp`,
    alt: 'Security monitoring and incident response',
    rows: [
      {
        role: 'Operating team',
        roleColorClass: 'text-[#B4965A]',
        detail: 'Contains the issue immediately and preserves technical evidence.',
      },
      {
        role: 'Holding\ncompany',
        roleColorClass: 'text-[#D9B8E8]',
        detail:
          'Engaged under baseline incident standards for cross-portfolio coordination.',
      },
      {
        role: 'Escalate if',
        roleColorClass: 'text-[#F2B9A0]',
        detail: 'Any confirmed control exception, data exposure or policy conflict.',
      },
    ],
  },
  {
    id: 'strategic-capital-request',
    tabLabel: 'Strategic capital request',
    badge: 'Illustrative · not a real case',
    title: 'Strategic capital request',
    summary:
      'An operating business proposes expanding capacity beyond its approved budget.',
    image: `${IMG_BASE}/escalation-capital.webp`,
    alt: 'Capital allocation and portfolio review',
    rows: [
      {
        role: 'Operating team',
        roleColorClass: 'text-[#B4965A]',
        detail: 'Prepares customer evidence, unit economics and local execution plan.',
      },
      {
        role: 'Holding\ncompany',
        roleColorClass: 'text-[#D9B8E8]',
        detail: 'Assesses capital discipline, portfolio fit and group risk exposure.',
      },
      {
        role: 'Escalate if',
        roleColorClass: 'text-[#F2B9A0]',
        detail: 'Required exposure exceeds approved budget or alters portfolio mandate.',
      },
    ],
  },
];

export const INDEPENDENCE_DATA = {
  eyebrow: 'Independence',
  heading: 'What stays with each business',
  cards: [
    {
      title: 'Brand',
      desc: 'Each business can build its own\nmarket identity.',
      image: `${IMG_BASE}/indep-brand.webp`,
      alt: 'Team building brand identity together',
    },
    {
      title: 'Teams',
      desc: 'Hiring and team management stay\nlocal.',
      image: `${IMG_BASE}/indep-teams.webp`,
      alt: 'Local team collaborating in office',
    },
    {
      title: 'Customer relationships',
      desc: 'Owned by the business that serves\nthem.',
      image: `${IMG_BASE}/indep-customers.webp`,
      alt: 'Customer meeting with operating team',
    },
    {
      title: 'Local execution',
      desc: 'Day-to-day operations run locally.',
      image: `${IMG_BASE}/indep-execution.webp`,
      alt: 'Day-to-day operating execution',
    },
  ],
  footnote: 'This doesn’t imply that any business is separately incorporated.',
} as const;

export const EVIDENCE_DATA = {
  eyebrow: 'Evidence and transparency',
  heading: 'Decisions you can trace',
  bgImage: `${IMG_BASE}/evidence-bg.webp`,
  columns: [
    {
      icon: 'truth' as const,
      title: 'Source of truth',
      desc: 'One authoritative record for each decision area.',
    },
    {
      icon: 'ownership' as const,
      title: 'Decision ownership',
      desc: 'It’s always clear who decided.',
    },
    {
      icon: 'history' as const,
      title: 'Change history',
      desc: 'Changes are recorded with their reasons.',
    },
  ],
  disclaimer:
    'Internal records aren’t published. Examples on this page are illustrative governance patterns — not disclosures of internal systems or formally adopted committee\napprovals.',
} as const;

export const PHOTO_STRIP_ITEMS = [
  {
    eyebrow: 'MARKETS',
    caption: 'Speed where it matters',
    image: `${IMG_BASE}/strip-markets.webp`,
    alt: 'Market monitoring displays',
  },
  {
    eyebrow: 'STANDARDS',
    caption: 'Safeguards everywhere',
    image: `${IMG_BASE}/strip-standards.webp`,
    alt: 'Architectural standards and workspace',
  },
  {
    eyebrow: 'PARTNERS',
    caption: 'Shared advantage',
    image: `${IMG_BASE}/strip-partners.webp`,
    alt: 'Collaborative business partnership',
  },
  {
    eyebrow: 'LONG TERM',
    caption: 'Durable enterprise value',
    image: `${IMG_BASE}/strip-longterm.webp`,
    alt: 'Long-term institutional perspective',
  },
] as const;

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Does autonomy remove governance?',
    answer:
      'No. Operating autonomy does not mean operating without legal, regulatory, cybersecurity or\nportfolio standards.',
  },
  {
    question: 'Who owns the product roadmap?',
    answer:
      'The operating business — within the portfolio mandate. Business-model or permission changes\nescalate.',
  },
  {
    question: 'Are shared services mandatory?',
    answer:
      'No. Shared capabilities stay optional unless required by baseline security, legal or portfolio risk standards; operating teams adopt shared services when they improve speed or safety.',
  },
  {
    question: 'Who decides on capital?',
    answer:
      'Zoiko Markets retains portfolio capital discipline and investment prioritization, while operating teams manage day-to-day execution within approved resources. Material unbudgeted exposure escalates.',
  },
  {
    question: 'What happens in a security incident?',
    answer:
      'Security incidents or exceptions to required controls trigger defined escalation paths so the operating team and holding company baseline leads respond with a shared source of truth.',
  },
  {
    question: 'Is this a portal for operating companies?',
    answer:
      'No. This page explains the ownership model and proposed division of responsibilities. It is not an operating-company account, decision portal or formally adopted committee charter.',
  },
];

export const RELATED_PATHS = [
  {
    title: 'Our Approach Overview',
    subtitle: 'Active ownership',
    href: '/our-approach-overview',
    image: `${IMG_BASE}/related-approach.webp`,
    alt: 'Our approach architecture workspace',
  },
  {
    title: 'Portfolio Stewardship',
    subtitle: 'Mandates and review',
    href: '/portfolio-mandate',
    image: `${IMG_BASE}/related-stewardship.webp`,
    alt: 'Stewardship review discussion',
  },
  {
    title: 'Strategic Governance',
    subtitle: 'Baselines and escalation',
    href: '/ownership-model',
    image: `${IMG_BASE}/related-governance.webp`,
    alt: 'Governance documentation review',
  },
  {
    title: 'Capital Allocation',
    subtitle: 'Value creation · 01',
    href: '/portfolio',
    image: `${IMG_BASE}/related-capital.webp`,
    alt: 'Capital discipline and portfolio allocation',
  },
] as const;

export const STRATEGIC_BANNER = {
  eyebrow: 'Strategic opportunities',
  heading: 'Discuss a strategic opportunity',
  body: 'Contact opens only through an approved, staffed channel. Until then, explore the\napproach.',
  primaryCta: { label: 'Discuss a strategic opportunity', href: '/contact' },
  secondaryCta: { label: 'Read our approach', href: '/our-approach-overview' },
  image: `${IMG_BASE}/banner-handshake.webp`,
  alt: 'Business handshake',
} as const;

export const PUBLICATION_RECORD = [
  { term: 'Document', detail: 'ZM-OA-AO-04' },
  { term: 'Route', detail: 'Pending approval' },
  { term: 'Claims review', detail: 'Pending' },
  { term: 'Status', detail: 'Prepared for approval — not live' },
] as const;
