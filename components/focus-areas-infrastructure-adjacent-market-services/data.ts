export const ON_PAGE_ANCHORS = [
  { label: 'What adjacent means', href: '#what-adjacent-means' },
  { label: 'Inclusion test', href: '#inclusion-test' },
  { label: 'Candidate areas', href: '#candidate-areas' },
  { label: 'Core vs adjacent', href: '#core-vs-adjacent' },
  { label: 'Examples', href: '#examples' },
  { label: 'Value & audiences', href: '#value-audiences' },
  { label: 'Admission', href: '#admission' },
  { label: 'Responsibilities', href: '#responsibilities' },
  { label: 'Boundaries', href: '#boundaries' },
  { label: 'Status', href: '#status' },
  { label: 'Pathways', href: '#pathways' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Related', href: '#related' },
] as const;

export const SHORT_ANSWER_CALLOUTS = [
  {
    prefix: 'Availability:',
    lines: [
      ' portfolio focus doesn’t mean a service is available or that a',
      'business has been launched.',
    ],
  },
  {
    prefix: 'Regulatory:',
    lines: [
      ' Zoiko Markets is a specialist holding company — not a',
      'broker-dealer, adviser, trading venue, bank or custodian.',
    ],
  },
] as const;

export const ADJACENT_SWATCH_LEGEND = [
  {
    kind: 'solid' as const,
    title: 'Core mandate',
    lines: [' — market intelligence, data, trading and workflow,', 'connectivity and infrastructure.'],
  },
  {
    kind: 'striped' as const,
    title: 'Adjacent',
    lines: [' — selective services that strengthen the core, evaluated case by', 'case.'],
  },
  {
    kind: 'dashed' as const,
    title: 'Outside',
    lines: [' — unrelated services the portfolio doesn’t pursue.'],
  },
] as const;

export const INCLUSION_CRITERIA = [
  {
    number: '01',
    title: 'Strategic fit',
    lines: ['Strengthens the markets-focused', 'mandate.'],
  },
  {
    number: '02',
    title: 'Regulatory fit',
    lines: ['Can be operated within the right', 'permissions.'],
  },
  {
    number: '03',
    title: 'Economics',
    lines: ['Sound unit economics over time.'],
  },
  {
    number: '04',
    title: 'Defensibility',
    lines: ['Hard to replicate; durable', 'advantage.'],
  },
  {
    number: '05',
    title: 'Leverage',
    lines: ['Uses shared capability already in', 'place.'],
  },
  {
    number: '06',
    title: 'Synergy',
    lines: ['Makes other portfolio businesses', 'stronger.'],
  },
  {
    number: '07',
    title: 'Risk-adjusted return',
    lines: ['Return justifies the risks taken.'],
  },
  {
    number: '08',
    title: 'Ownership clarity',
    lines: ['Clear accountable owner and legal', 'operator.'],
  },
] as const;

export const CANDIDATE_AREAS = [
  {
    number: '01',
    image: '/images/focus-areas-infrastructure-adjacent-market-services/candidate-research.webp',
    alt: 'Research support',
    title: 'Research support',
    lines: ['Services that help specialist research teams find, check and cite source', 'material.'],
  },
  {
    number: '02',
    image: '/images/focus-areas-infrastructure-adjacent-market-services/candidate-data.webp',
    alt: 'Data enablement',
    title: 'Data enablement',
    lines: ['Services that make structured financial data easier to access, prepare and', 'govern.'],
  },
  {
    number: '03',
    image: '/images/focus-areas-infrastructure-adjacent-market-services/candidate-workflow.webp',
    alt: 'Workflow services',
    title: 'Workflow services',
    lines: ['Services that connect research and data to governed, repeatable', 'workflows.'],
  },
  {
    number: '04',
    image: '/images/focus-areas-infrastructure-adjacent-market-services/candidate-connectivity.webp',
    alt: 'Connectivity support',
    title: 'Connectivity support',
    lines: ['Services that help participants, venues and data move between systems.'],
  },
  {
    number: '05',
    image: '/images/focus-areas-infrastructure-adjacent-market-services/candidate-operations.webp',
    alt: 'Infrastructure-adjacent operations',
    title: 'Infrastructure-adjacent operations',
    lines: ['Operational services around markets infrastructure — not the infrastructure', 'itself.'],
  },
] as const;

export const CORE_VS_ADJACENT_ROWS = [
  {
    aspect: 'Role',
    coreLines: ['The primary reason the portfolio exists'],
    adjacentLines: ['Optional extensions that strengthen the core'],
  },
  {
    aspect: 'Scope',
    coreLines: ['Market intelligence, financial data, trading and workflow,', 'connectivity and infrastructure'],
    adjacentLines: ['Selective services closely related to the core'],
  },
  {
    aspect: 'Status',
    coreLines: ['Published portfolio focus areas'],
    adjacentLines: ['Evaluated case by case; unknown defaults to', 'not verified'],
  },
  {
    aspect: 'Approval',
    coreLines: ['Set by the portfolio mandate'],
    adjacentLines: ['All eight criteria plus formal approval'],
  },
  {
    aspect: 'Availability',
    coreLines: ['Only where a business is live and evidenced'],
    adjacentLines: ['No service implied as available'],
  },
] as const;

export const ILLUSTRATIVE_EXAMPLES = [
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/example-workflow.webp',
    alt: 'Team reviewing research documents and workflows',
    title: 'From research to a governed workflow',
    steps: [
      'A research team flags a change in a source document.',
      'A workflow service routes it for review with the evidence attached.',
      'The operating company decides what to do with it.',
    ],
  },
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/example-operations.webp',
    alt: 'Structured financial data systems',
    title: 'From data to connected operations',
    steps: [
      'Structured data is prepared to an agreed standard.',
      'A connectivity service passes it to the right internal system.',
      'The legal operator remains accountable for its use.',
    ],
  },
] as const;

export const VALUE_PILLARS = [
  {
    title: 'Less friction',
    lines: ['Could reduce hand-offs between research, data', 'and workflows.'],
  },
  {
    title: 'More evidence',
    lines: ['Could add traceable evidence to decisions.'],
  },
  {
    title: 'Stronger companies',
    lines: ['Could strengthen operating companies', 'through shared capability.'],
  },
] as const;

export const AUDIENCE_CARDS = [
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/audience-operators.webp',
    alt: 'Institutional market participants',
    title: 'Institutional operators',
    descriptionLines: ['Market participants with', 'established workflows.'],
    quoteLines: ['“Could this complement what we', 'already run?”'],
  },
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/audience-technology.webp',
    alt: 'Technology architecture teams',
    title: 'Technology teams',
    descriptionLines: ['Architects and engineers in', 'markets technology.'],
    quoteLines: ['“Who owns the interface, and', 'what’s its status?”'],
  },
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/audience-founders.webp',
    alt: 'Founders and business operators',
    title: 'Founders and operators',
    descriptionLines: ['People building markets-focused', 'businesses.'],
    quoteLines: ['“What would the owner need to', 'see?”'],
  },
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/audience-partners.webp',
    alt: 'Strategic partnership meetings',
    title: 'Strategic partners',
    descriptionLines: ['Data, distribution, technology and', 'research partners.'],
    quoteLines: ['“Which proposal category fits us?”'],
  },
] as const;

export const ADMISSION_STEPS = [
  {
    titleLines: ['Discover'],
    descriptionLines: ['An opportunity is identified.'],
    highlighted: false,
  },
  {
    titleLines: ['Qualify fit'],
    descriptionLines: ['Checked against the strategic', 'mandate.'],
    highlighted: false,
  },
  {
    titleLines: ['Regulatory & ownership', 'review'],
    descriptionLines: ['Permissions, operator and', 'owner confirmed.'],
    highlighted: false,
  },
  {
    titleLines: ['Evidence'],
    descriptionLines: ['Proof is gathered and recorded.'],
    highlighted: false,
  },
  {
    titleLines: ['Decision'],
    descriptionLines: ['Formal approval — or not.'],
    highlighted: true,
  },
] as const;

export const RESPONSIBILITY_COLUMNS = [
  {
    eyebrow: 'Holding company',
    title: 'Zoiko Markets',
    topBorderClass: 'border-t-[3px] border-t-[#34243D]',
    eyebrowClass: 'text-[#34243D]',
    bullets: [
      'Portfolio strategy and mandate',
      'Admission criteria and approval',
      'Governance baselines',
    ],
  },
  {
    eyebrow: 'Operating company',
    title: 'The business that runs it',
    topBorderClass: 'border-t-[3px] border-t-[#8A6E35]',
    eyebrowClass: 'text-[#8A6E35]',
    bullets: [
      'Day-to-day execution',
      'Customers and product',
      'Regulatory obligations as legal operator',
    ],
  },
  {
    eyebrow: 'Third-party provider',
    title: 'Where one is involved',
    topBorderClass: 'border-t-[3px] border-t-[#08111F]',
    eyebrowClass: 'text-[#08111F]',
    bullets: [
      'Its own services and permissions',
      'Its own contractual obligations',
      'Named only with approved evidence',
    ],
  },
] as const;

export const BOUNDARY_LIST_ITEMS = [
  {
    title: 'Licensing',
    description: 'Any regulated activity sits with an appropriately authorized operator.',
  },
  {
    title: 'Data protection',
    description: 'Personal data is handled under the applicable privacy notice.',
  },
  {
    title: 'Security',
    description: 'Security expectations follow the governance baseline.',
  },
  {
    title: 'Rights and territory',
    description: 'Data rights and territories are confirmed before anything launches.',
  },
  {
    title: 'No certifications claimed',
    description: 'None are shown without evidence.',
  },
] as const;

export const MATURITY_STAGES = [
  {
    number: '1',
    title: 'Vision',
    description: 'An idea consistent with the mandate.',
    hasBadge: false,
  },
  {
    number: '2',
    title: 'Under evaluation',
    description: 'Being assessed against the eight criteria.',
    hasBadge: false,
  },
  {
    number: '3',
    title: 'Approved portfolio area',
    description: 'Formally approved as part of the mandate.',
    hasBadge: false,
  },
  {
    number: '4',
    title: 'Verified live',
    description: 'Only with published evidence.',
    hasBadge: true,
  },
] as const;

export const EVIDENCE_RECORD_ROWS = [
  { label: 'Evidence type', value: 'Not yet recorded' },
  { label: 'Approver', value: 'Not yet recorded' },
  { label: 'Status', value: 'Not yet recorded' },
  { label: 'Issued / expires', value: 'Not yet recorded' },
  { label: 'Scope', value: 'Not yet recorded' },
  { label: 'Limitation', value: 'Not yet recorded' },
] as const;

export const PARTNERSHIP_TAGS = [
  'Data',
  'Distribution',
  'Technology',
  'Research',
  'Infrastructure',
] as const;

export const FAQ_GRID_ITEMS = [
  {
    question: 'Are adjacent market services available today?',
    answerLines: [
      'No adjacent service is verified as live. This page explains a strategic focus',
      'area, not a product catalog.',
    ],
  },
  {
    question: 'How does a service become part of the portfolio?',
    answerLines: [
      'It must pass all eight admission criteria and receive formal corporate approval.',
    ],
  },
  {
    question: 'Does Zoiko Markets provide regulated financial services?',
    answerLines: [
      'Zoiko Markets is a specialist holding company, not a broker-dealer, adviser,',
      'trading venue, bank or custodian. Any regulated activity sits with an',
      'appropriately authorized operator.',
    ],
  },
  {
    question: 'What should I do if I’m interested?',
    answerLines: [
      'Review the criteria and our approach. A partnership inquiry route will be',
      'published once it is staffed and privacy-reviewed.',
    ],
  },
] as const;

export const RELATED_FOCUS_AREA_CARDS = [
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/related-infrastructure.webp',
    alt: 'Market Infrastructure',
    titleLines: ['Market Infrastructure'],
    subtitle: 'The foundations markets run on.',
    href: '/financial-markets',
  },
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/related-transaction.webp',
    alt: 'Transaction-Enablement Infrastructure',
    titleLines: ['Transaction-Enablement', 'Infrastructure'],
    subtitle: 'What helps transactions move.',
    href: '/financial-data',
  },
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/related-connectivity.webp',
    alt: 'Market Connectivity',
    titleLines: ['Market Connectivity'],
    subtitle: 'Linking participants, venues and data.',
    href: '/market-intelligence',
  },
  {
    image: '/images/focus-areas-infrastructure-adjacent-market-services/related-research.webp',
    alt: 'Research & Discovery',
    titleLines: ['Research & Discovery'],
    subtitle: 'Finding and checking what matters.',
    href: '/research-and-discovery',
  },
] as const;
