export const IMG_BASE = '/images/our-approach-value-creation-capital-allocation';

export const HERO_DATA = {
  eyebrow: 'Our approach / Value creation · 01',
  titleLines: ['Capital', 'Allocation'] as const,
  subtitle:
    'Zoiko Markets directs capital and strategic resources\ntoward businesses and capabilities with strong\nstrategic fit, risk-adjusted economics and evidence\nof customer value.',
  secondaryCopy:
    'Allocation is a holding-company discipline. It supports the\nportfolio mandate while leaving market-specific execution with\noperating teams.',
  primaryCta: { label: 'See the three lenses', href: '#three-lenses' },
  secondaryCta: {
    label: 'Explore our portfolio approach',
    href: '/our-approach-overview',
  },
  bgImage: `${IMG_BASE}/hero-bg.webp`,
  evidenceCardImage: `${IMG_BASE}/hero-evidence-card.webp`,
} as const;

export const HERO_OUTCOME_PATHS = [
  { label: 'Build', y: 50.1, stroke: 'rgba(232, 217, 181, 0.85)', boxStroke: 'rgba(232, 217, 181, 0.8)', dashed: false },
  { label: 'Grow', y: 115.04, stroke: 'rgba(232, 217, 181, 0.85)', boxStroke: 'rgba(232, 217, 181, 0.8)', dashed: false },
  { label: 'Partner', y: 179.99, stroke: 'rgba(232, 217, 181, 0.85)', boxStroke: 'rgba(232, 217, 181, 0.8)', dashed: false },
  { label: 'Acquire', y: 244.93, stroke: 'rgba(232, 217, 181, 0.85)', boxStroke: 'rgba(232, 217, 181, 0.8)', dashed: false },
  { label: 'Hold', y: 309.87, stroke: 'rgba(201, 168, 216, 0.85)', boxStroke: 'rgba(201, 168, 216, 0.8)', dashed: true },
  { label: 'Defer', y: 374.82, stroke: 'rgba(201, 168, 216, 0.85)', boxStroke: 'rgba(201, 168, 216, 0.8)', dashed: true },
  { label: 'Exit', y: 439.76, stroke: 'rgba(143, 153, 166, 0.85)', boxStroke: 'rgba(143, 153, 166, 0.8)', dashed: true },
] as const;

export const TOP_NOTE =
  'This page explains a strategic ownership approach. It is not an offer of investment, financing, securities, advice or a commitment to provide capital.';

export const ALLOCATION_COVERS = {
  eyebrow: 'Capital discipline',
  heading: 'What “allocation” covers',
  subtitle:
    'Capital is only part of it. Strategic resources matter too — and both have clear owners.',
  capital: {
    eyebrow: 'Capital',
    heading: 'Financial resources',
    body: 'Money directed to building, growing or acquiring capabilities.',
    items: [
      'Prioritized against the portfolio mandate',
      'Committed only through approved decisions',
    ],
    owner: 'Owner: the holding company, under capital discipline.',
  },
  resources: {
    eyebrow: 'Shared strategic resources',
    heading: 'Capabilities and leverage',
    body: 'Technical, data, architecture, security and commercial resources\nthat can help a business move.',
    items: [
      'Offered where they create real leverage',
      'Not guaranteed to every business',
    ],
    owner:
      'Owner: the holding company stewards; operating teams choose how to use\nthem.',
  },
} as const;

export interface LensMosaicTile {
  title: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export const THREE_LENSES_DATA = {
  eyebrow: 'Three decision lenses',
  heading: 'Three lenses, equal weight',
  subtitle: 'Narrative themes used together — not a scorecard.',
  cards: [
    {
      num: '01',
      title: 'Strategic fit',
      desc: 'Does it strengthen the markets, data, workflow or infrastructure\nmandate?',
      accentColor: '#34243D',
    },
    {
      num: '02',
      title: 'Risk-adjusted economics',
      desc: 'Is the value proportionate to execution, regulatory and capital risk?',
      accentColor: '#B4965A',
    },
    {
      num: '03',
      title: 'Customer-value evidence',
      desc: 'Is there real evidence that customers need it?',
      accentColor: '#5C7A6B',
    },
  ],
  mosaic: [
    {
      title: 'Evidence over instinct',
      image: `${IMG_BASE}/mosaic-evidence.webp`,
      alt: 'Financial records and evidence review',
      featured: true,
    },
    {
      title: 'Strategic fit',
      image: `${IMG_BASE}/mosaic-fit.webp`,
      alt: 'Architectural alignment perspective',
    },
    {
      title: 'Economics',
      image: `${IMG_BASE}/mosaic-economics.webp`,
      alt: 'Economic analysis dashboard',
    },
    {
      title: 'Customer value',
      image: `${IMG_BASE}/mosaic-customer.webp`,
      alt: 'Customer discovery collaboration',
    },
    {
      title: 'Monitored outcomes',
      image: `${IMG_BASE}/mosaic-outcomes.webp`,
      alt: 'Monitoring metrics on screen',
    },
  ] as readonly LensMosaicTile[],
  footnote: 'No lens outweighs another, and there are no public scoring weights.',
} as const;

export const DECISION_FLOW_DATA = {
  eyebrow: 'Decision flow',
  heading: 'From thesis to monitored outcome',
  subtitle: 'A conceptual path — not a live application process.',
  bgImage: `${IMG_BASE}/flow-bg.webp`,
  steps: [
    {
      id: '01',
      title: 'Portfolio thesis',
      lines: ['Where the portfolio wants to', 'go.'],
    },
    {
      id: '02',
      title: 'Evidence request',
      lines: ['What’s needed to decide.'],
    },
    {
      id: '03',
      title: 'Risk & legal review',
      lines: ['Regulatory, conflict and risk', 'checks.'],
    },
    {
      id: '04',
      title: 'Allocation choice',
      lines: ['One of several possible paths.'],
    },
    {
      id: '05',
      title: 'Monitored outcome',
      lines: ['Progress reviewed over time.'],
    },
  ],
} as const;

export type PathKey =
  | 'build'
  | 'grow'
  | 'partner'
  | 'acquire'
  | 'hold'
  | 'defer'
  | 'exit';

export const SEVEN_PATHS_DATA: {
  key: PathKey;
  title: string;
  desc: string;
  image: string;
  alt: string;
  topBarColor: string;
}[] = [
  {
    key: 'build',
    title: 'Build',
    desc: 'Create a new\ncapability or\nbusiness.',
    image: `${IMG_BASE}/path-build.webp`,
    alt: 'Server infrastructure capability build',
    topBarColor: '#34243D',
  },
  {
    key: 'grow',
    title: 'Grow',
    desc: 'Invest further in\nwhat’s working.',
    image: `${IMG_BASE}/path-grow.webp`,
    alt: 'Market growth screens',
    topBarColor: '#34243D',
  },
  {
    key: 'partner',
    title: 'Partner',
    desc: 'Work with others\ninstead of owning.',
    image: `${IMG_BASE}/path-partner.webp`,
    alt: 'Strategic partnership discussion',
    topBarColor: '#34243D',
  },
  {
    key: 'acquire',
    title: 'Acquire',
    desc: 'Bring an existing\nbusiness in.',
    image: `${IMG_BASE}/path-acquire.webp`,
    alt: 'Architectural tower acquisition overview',
    topBarColor: '#34243D',
  },
  {
    key: 'hold',
    title: 'Hold',
    desc: 'Keep steady while\nevidence builds.',
    image: `${IMG_BASE}/path-hold.webp`,
    alt: 'Steady office operations',
    topBarColor: '#B4965A',
  },
  {
    key: 'defer',
    title: 'Defer',
    desc: 'Wait — revisit with\nnew evidence.',
    image: `${IMG_BASE}/path-defer.webp`,
    alt: 'Reviewing further evidence',
    topBarColor: '#B4965A',
  },
  {
    key: 'exit',
    title: 'Exit',
    desc: 'Step back where fit\nhas gone.',
    image: `${IMG_BASE}/path-exit.webp`,
    alt: 'Long-term portfolio transition',
    topBarColor: '#5F6863',
  },
];

export const SEVEN_PATHS_NOTE =
  'These are potential strategic paths — not operational funding statuses or commitments.';

export const ADMISSION_VS_ALLOCATION = {
  eyebrow: 'Admission vs allocation',
  heading: 'Two different questions',
  subtitle:
    'Admission asks whether something fits the portfolio. Allocation is a later, comparative\nchoice about limited resources.',
  bannerImage: `${IMG_BASE}/admission-team.webp`,
  bannerAlt: 'Team discussing a decision in a meeting room',
  bannerEyebrow: 'TWO SEPARATE DECISIONS',
  bannerCaption: 'Fit gets you in the room. It doesn’t decide where resources go.',
  rows: [
    {
      dimension: 'Strategic fit',
      admission: 'Strengthens markets, data, workflow or infrastructure mandate',
      allocation: 'Comparative mission fit and portfolio opportunity cost',
    },
    {
      dimension: 'Regulatory fit',
      admission: 'Clear governable legal and regulatory posture',
      allocation: 'Cost and conditions of safe execution',
    },
    {
      dimension: 'Scalable economics',
      admission: 'Credible repeatable and capital-efficient economics',
      allocation: 'Scenario sensitivity, runway and resourcing trade-offs',
    },
    {
      dimension: 'Defensible IP / data',
      admission: 'Evidence of advantage or differentiated workflow',
      allocation: 'Resources needed to maintain or develop defensibility',
    },
    {
      dimension: 'Technology leverage',
      admission: 'Meaningful shared-platform opportunity',
      allocation: 'Build-versus-share architecture and lifecycle cost',
    },
    {
      dimension: 'Portfolio synergy',
      admission: 'Contribution to distribution, data, infrastructure or optionality',
      allocation: 'Potential value and dependencies across businesses',
    },
    {
      dimension: 'Risk-adjusted return',
      admission: 'Value proportionate to execution, regulatory and capital risks',
      allocation: 'Downside cases, liquidity and concentration visibility',
    },
    {
      dimension: 'Ownership clarity',
      admission: 'Why Zoiko should own, build, partner or acquire',
      allocation: 'Rights, decision authority and stewardship cost',
    },
  ],
  calloutTitle: 'Passing one never implies approval of the other.',
  calloutBody:
    'Admission is a qualitative fit assessment; there are no automatic scores or binding funding decisions on this site.',
  calloutLinkLabel: 'Admission criteria →',
  calloutHref: '/portfolio-mandate',
} as const;

export const GUARDRAILS_DATA = {
  eyebrow: 'Risk and regulatory guardrails',
  heading: 'What’s reviewed before any choice',
  subtitle: 'Proposed review dimensions.',
  cards: [
    {
      key: 'regulatory' as const,
      title: 'Regulatory fit',
      desc: 'Can it operate safely within the\nright permissions?',
      image: `${IMG_BASE}/guardrail-regulatory.webp`,
      alt: 'Regulatory posture and legal review',
    },
    {
      key: 'conflicts' as const,
      title: 'Conflicts',
      desc: 'Are there conflicts of interest to\nmanage?',
      image: `${IMG_BASE}/guardrail-conflicts.webp`,
      alt: 'Conflict of interest controls',
    },
    {
      key: 'liquidity' as const,
      title: 'Liquidity',
      desc: 'What are the liquidity implications?',
      image: `${IMG_BASE}/guardrail-liquidity.webp`,
      alt: 'Liquidity analysis and horizon',
    },
    {
      key: 'concentration' as const,
      title: 'Concentration',
      desc: 'Does it concentrate risk in one\nplace?',
      image: `${IMG_BASE}/guardrail-concentration.webp`,
      alt: 'Concentration visibility dashboard',
    },
  ],
  evidenceEyebrow: 'Evidence requirements',
  evidenceHeading: 'What evidence helps',
  evidenceFolders: [
    {
      label: 'Governance documents',
      desc: 'The controls that would apply.',
      fill: '#F7F8F3',
      x: 76.91,
      y: 58.96,
      barWidth: 153.82,
    },
    {
      label: 'Operating capacity',
      desc: 'The team’s ability to deliver.',
      fill: '#EFEAE0',
      x: 94.86,
      y: 125.62,
      barWidth: 143.56,
    },
    {
      label: 'Product proof',
      desc: 'Evidence the product works.',
      fill: '#E8EEE7',
      x: 112.8,
      y: 192.27,
      barWidth: 133.31,
    },
    {
      label: 'Economics',
      desc: 'How it could work financially.',
      fill: '#F2EEE3',
      x: 130.75,
      y: 258.93,
      barWidth: 123.05,
    },
    {
      label: 'Customer demand',
      desc: 'Signs that customers need it.',
      fill: '#FFFFFF',
      x: 148.69,
      y: 325.58,
      barWidth: 112.8,
    },
  ],
  evidenceList: [
    { title: 'Customer demand', desc: 'Signs that customers need it.' },
    { title: 'Economics', desc: 'How it could work financially.' },
    { title: 'Product proof', desc: 'Evidence the product works.' },
    { title: 'Operating capacity', desc: 'The team’s ability to deliver.' },
    { title: 'Governance documents', desc: 'The controls that would apply.' },
  ],
} as const;

export const RIGHTS_SECTION_DATA = {
  eyebrow: 'Capital, capabilities and rights',
  heading: 'More than money — and clear about who\ndecides',
  leftCard: {
    image: `${IMG_BASE}/rights-servers.webp`,
    alt: 'Server racks in a data center',
    title: 'Capital + capabilities',
    items: [
      { key: 'tech' as const, label: 'Technical leverage' },
      { key: 'data' as const, label: 'Data' },
      { key: 'arch' as const, label: 'Architecture' },
      { key: 'security' as const, label: 'Security' },
      { key: 'commercial' as const, label: 'Commercial leverage' },
    ],
    footnote: 'Resources can include these — no service is guaranteed.',
  },
  rightCard: {
    title: 'Central vs local rights',
    body: 'The holding company reserves capital discipline. Operators keep\nmarket-led execution.',
    holding: {
      heading: 'Holding company',
      items: ['Capital discipline', 'Allocation decisions', 'Portfolio priorities'],
    },
    operating: {
      heading: 'Operating teams',
      items: [
        'Market-led execution',
        'Proposals and evidence',
        'Use of approved resources',
      ],
    },
    linkLabel: 'How operating autonomy works',
    href: '/our-approach-active-ownership-operating-autonomy',
  },
} as const;

export const EXAMPLE_DECISION_CARDS = {
  eyebrow: 'Example decision cards',
  heading: 'How trade-offs might be weighed',
  subtitle:
    'Synthetic scenarios — no real businesses, portfolio data or financial figures.',
  cards: [
    {
      title: 'Expanding a proven product',
      summary:
        'A business with early customer evidence asks\nfor resources to reach a new segment.',
      forText: 'Strong customer pull; fit with\nmandate.',
      againstText: 'Execution capacity; new\nregulatory needs.',
      pathOutcome: 'Grow — with a review point',
      image: `${IMG_BASE}/scenario-expand.webp`,
      alt: 'Analytics workspace for product expansion',
    },
    {
      title: 'A shared data capability',
      summary:
        'Two businesses could both use the same data\ncapability.',
      forText: 'Leverage across the portfolio.',
      againstText: 'Dependency between\nbusinesses.',
      pathOutcome: 'Build — as a shared resource',
      image: `${IMG_BASE}/scenario-shared.webp`,
      alt: 'Shared data analytics metrics',
    },
    {
      title: 'An idea outside the core',
      summary:
        'A promising opportunity sits at the edge of the\nmandate.',
      forText: 'Possible new option.',
      againstText: 'Weak strategic fit; unclear\nownership.',
      pathOutcome: 'Defer — revisit with evidence',
      image: `${IMG_BASE}/scenario-outside.webp`,
      alt: 'City skyline outside portfolio core',
    },
  ],
} as const;

export const REVIEW_REVISIT_DATA = {
  eyebrow: 'Review, change and exit',
  heading: 'Decisions are revisited',
  subtitle: 'Hypothetical follow-up pathways after an allocation choice.',
  bgImage: `${IMG_BASE}/review-section-bg.webp`,
  steps: [
    {
      id: '1',
      label: 'Follow-up',
      desc: 'Progress is checked against what was expected.',
      pill: { x: 222.91, y: 60.43, w: 116.83 },
    },
    {
      id: '2',
      label: 'Variance review',
      desc: 'Differences are understood, not ignored.',
      pill: { x: 374.66, y: 190.69, w: 173.23 },
    },
    {
      id: '3',
      label: 'Escalation',
      desc: 'Material issues go to the accountable owner.',
      pill: { x: 329.0, y: 400.17, w: 126.23 },
    },
    {
      id: '4',
      label: 'Revision',
      desc: 'The plan can change as evidence changes.',
      pill: { x: 118.17, y: 400.17, w: 107.43 },
    },
    {
      id: '5',
      label: 'Exit option',
      desc: 'Stepping back is a legitimate outcome.',
      pill: { x: 34.91, y: 190.69, w: 135.63 },
    },
  ],
} as const;

export const RESPONSIBLE_ALLOCATION_DATA = {
  eyebrow: 'Responsible allocation',
  heading: 'What this page doesn’t offer',
  bgImage: `${IMG_BASE}/offers-bg.webp`,
  statement:
    'No public offers, commitments, regulated\nrepresentation or return guarantees are made\nhere. This is an explanation of how a holding\ncompany thinks about allocation.',
  items: [
    'No offer of investment, financing or securities',
    'No investment advice',
    'No numeric allocation targets or guaranteed returns',
    'No decision timelines or success rates',
    'No applications for capital through this page',
  ],
} as const;

export const DISCIPLINE_MATTERS_DATA = {
  eyebrow: 'Portfolio value',
  heading: 'Why discipline matters',
  title: 'Durable enterprise value',
  body: 'Careful allocation is how a holding company builds lasting enterprise value\n— putting resources where fit, economics and evidence line up, and\nstepping back where they don’t.',
  callout: 'Long-term enterprise value, rather than short-term returns.',
  note: 'No financial performance is claimed or implied.',
  image: `${IMG_BASE}/discipline-skyline.webp`,
  imageAlt: 'City skyline at dusk',
} as const;

export const PHOTO_STRIP_ITEMS = [
  {
    eyebrow: 'DISCIPLINE',
    caption: 'Resources follow evidence',
    image: `${IMG_BASE}/strip-discipline.webp`,
    alt: 'Financial records and analysis',
  },
  {
    eyebrow: 'CAPABILITIES',
    caption: 'More than capital',
    image: `${IMG_BASE}/strip-capabilities.webp`,
    alt: 'Shared server infrastructure capabilities',
  },
  {
    eyebrow: 'OPERATORS',
    caption: 'Execution stays local',
    image: `${IMG_BASE}/strip-operators.webp`,
    alt: 'Operating team collaboration',
  },
  {
    eyebrow: 'HORIZON',
    caption: 'Built for the long term',
    image: `${IMG_BASE}/strip-horizon.webp`,
    alt: 'Long-term urban horizon',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Who is eligible?',
    answer:
      'There’s no open eligibility. Allocation is a holding-company discipline applied to businesses and\ncapabilities within the portfolio mandate.',
  },
  {
    question: 'Can I apply for capital here?',
    answer:
      'No. This page doesn’t take applications, and nothing on it is an offer of capital.',
  },
  {
    question: 'Does Zoiko Markets provide financing?',
    answer:
      'No. Zoiko Markets is a specialist holding company that stewards capital and shared capabilities within its portfolio — it is not a lender, bank, broker-dealer, or external financing provider.',
  },
  {
    question: 'How long do decisions take?',
    answer:
      'There are no fixed decision timelines, public scoring templates, or guaranteed review cadences. Proposals progress only as fit, risk posture, and customer-value evidence warrant.',
  },
  {
    question: 'Does passing admission mean funding?',
    answer:
      'No. Portfolio admission asks whether a capability or business fits the mandate; capital allocation is a separate comparative choice among limited resources where Hold, Defer, Partner, or Exit are all valid outcomes.',
  },
  {
    question: 'Is this investment advice?',
    answer:
      'No. Nothing on this page constitutes investment advice, an offer of securities, a commitment to fund, or any representation regarding regulated financial services.',
  },
] as const;

export const RELATED_DESTINATIONS = [
  {
    title: 'Portfolio Stewardship',
    subtitle: 'Our approach',
    href: '/portfolio-mandate',
    image: `${IMG_BASE}/related-stewardship.webp`,
    alt: 'Portfolio stewardship discussion',
  },
  {
    title: 'Operating Autonomy',
    subtitle: 'Active ownership · 04',
    href: '/our-approach-active-ownership-operating-autonomy',
    image: `${IMG_BASE}/related-autonomy.webp`,
    alt: 'Operating teams collaborating',
  },
  {
    title: 'Portfolio Admission\nCriteria',
    subtitle: 'The eight tests',
    href: '/portfolio-mandate',
    image: `${IMG_BASE}/related-admission.webp`,
    alt: 'Portfolio admission review',
  },
  {
    title: 'Strategic Partnerships',
    subtitle: 'Pathways',
    href: '/ownership-model',
    image: `${IMG_BASE}/related-partnerships.webp`,
    alt: 'Strategic partnership collaboration',
  },
] as const;

export const ALIGNMENT_BANNER = {
  eyebrow: 'Strategic alignment',
  heading: 'Discuss strategic alignment',
  body: 'A conversation route opens only once a staffed inquiry service is live. Until then,\nexplore how the approach works.',
  primaryCta: { label: 'Discuss strategic alignment', href: '/contact' },
  secondaryCta: {
    label: 'Explore our portfolio approach',
    href: '/our-approach-overview',
  },
  image: `${IMG_BASE}/banner-meeting.webp`,
  alt: 'Modern office meeting space',
} as const;

export const PUBLICATION_RECORD = [
  { term: 'Document', detail: 'ZM-OA-VC-01' },
  { term: 'Route', detail: 'Pending approval' },
  { term: 'Claims review', detail: 'Pending' },
  { term: 'Status', detail: 'Prepared for approval — not live' },
] as const;
