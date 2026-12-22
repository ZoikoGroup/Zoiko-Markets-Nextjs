export const IMG_BASE = '/images/security';

export interface StatusPillConfig {
  label: string;
  tone: 'green' | 'purple' | 'amber' | 'neutral';
}

export const HERO_DATA = {
  eyebrow: 'Zoiko Markets / Governance / Trust',
  title: 'Security',
  lead:
    'Security is a governance and design consideration across\nZoiko Markets’ specialist businesses. Specific technical\nsafeguards and assurance materials must be verified for\nthe relevant entity and service.',
  subcopy:
    'Explore the security principles, operating boundaries and evidence-\nrequest approach used to inform responsible partnerships.',
  ctaLabel: 'Explore security principles',
  ctaHref: '#principles',
  pill: {
    label: 'Security information requests not yet available',
    tone: 'neutral' as const,
  },
  bgImage: `${IMG_BASE}/hero-bg.webp`,
  deskImage: `${IMG_BASE}/hero-desk.webp`,
  deskAlt: 'A dimly lit desk with two monitors, suggesting focused, careful work',
  overlayImage: `${IMG_BASE}/hero-overlay.webp`,
  overlayAlt: 'Focused security review workspace detail',
  evidenceCardTitle: 'Evidence on this page',
  evidenceRows: [
    { term: 'Verified controls', detail: 'None published yet' },
    { term: 'Content type', detail: 'Design principles' },
    { term: 'Certifications', detail: 'None claimed' },
  ],
} as const;

export const EVIDENCE_KEY_DATA = {
  heading: 'How to read this page',
  subtitle:
    'Every statement carries one of four evidence states, written in words. What follows describes\ngovernance priorities; it doesn’t by itself establish a certification or an audited implementation.',
  cards: [
    {
      pill: { label: 'Verified for this scope', tone: 'green' as const },
      body: 'Backed by signed, time-bound\nevidence for a named entity and\nservice.',
      footer: 'On this page: none',
      active: false,
    },
    {
      pill: { label: 'Design principle', tone: 'purple' as const },
      body: 'How we intend to approach\nsecurity. Not a claim that a\ncontrol is in place.',
      footer: 'On this page: all sections',
      active: true,
    },
    {
      pill: { label: 'Pending verification', tone: 'amber' as const },
      body: 'Evidence exists or is planned but\nhasn’t completed security and\nlegal review.',
      footer: 'On this page: none',
      active: false,
    },
    {
      pill: { label: 'Withdrawn or expired', tone: 'neutral' as const },
      body: 'Previously stated, now removed\nbecause evidence lapsed or was\nsuperseded.',
      footer: 'On this page: none',
      active: false,
    },
  ],
} as const;

export const BOUNDARIES_DATA = {
  eyebrow: 'Scope and entity boundaries',
  heading: 'Whose security, exactly?',
  subtitle:
    'Assurance belongs to the legal entity and service it was issued for.\nOne entity’s evidence isn’t inherited by another, in either direction.',
  parentEyebrow: 'Parent group',
  parentName: 'Zoiko Financial Group Inc.',
  coveredEyebrow: 'This page covers',
  coveredName: 'Zoiko Markets Inc.',
  coveredDesc:
    'Specialist markets holding company: sets security governance standards for\nits portfolio.',
  subEntities: [
    {
      eyebrow: 'Flagship · trading name',
      title: 'Talvrin',
      desc: 'Product controls are published\nseparately, only once verified.',
    },
    {
      eyebrow: 'Future',
      title: 'Operating businesses',
      desc: 'Each carries its own evidence\nand owners.',
    },
  ],
  skylineImage: `${IMG_BASE}/boundaries-skyline.webp`,
  skylineAlt: 'A city skyline at night in black and white',
  primaryStatementPrefix: 'Zoiko Markets is a specialist holding company, ',
  primaryStatementBold:
    'not a broker-dealer, exchange, bank, custodian or trade execution service.',
  secondaryStatement:
    'Holding-level standards guide operating teams. Implementing\nand evidencing controls stays with each operating business.',
} as const;

export type PrincipleIconKey =
  | 'governance'
  | 'data'
  | 'identity'
  | 'engineering'
  | 'third-parties'
  | 'resilience'
  | 'ai';

export interface PrincipleCardItem {
  id: string;
  iconKey: PrincipleIconKey;
  eyebrow: string;
  title: string;
  bullets: string[];
  note?: string;
  image: string;
  alt: string;
  variant: 'wide-light' | 'vertical' | 'wide-dark';
}

export const PRINCIPLES_SECTION_DATA = {
  eyebrow: 'Security principles',
  heading: 'Seven areas we design around',
  subtitle:
    'Categories, not an inventory. Each describes intent and is marked as a design\nprinciple until evidence is verified for a specific scope.',
  jumpLinks: [
    { label: 'Governance', href: '#area-governance' },
    { label: 'Data', href: '#area-data' },
    { label: 'Identity and access', href: '#area-identity' },
    { label: 'Engineering', href: '#area-engineering' },
    { label: 'Third parties', href: '#area-third-parties' },
    { label: 'Resilience', href: '#area-resilience' },
    { label: 'AI and models', href: '#area-ai' },
  ],
  cards: [
    {
      id: 'area-governance',
      iconKey: 'governance',
      eyebrow: 'Security governance',
      title: 'Clear accountability, reviewed risk',
      bullets: [
        'Named owners for security decisions',
        'Risk assessed before, not after, launch',
        'Exceptions recorded, time-limited and reviewed',
      ],
      image: `${IMG_BASE}/principle-governance.webp`,
      alt: 'A dark meeting room where a small team works at a long table',
      variant: 'wide-light',
    },
    {
      id: 'area-data',
      iconKey: 'data',
      eyebrow: 'Data protection',
      title: 'Collect less, protect what’s kept',
      bullets: [
        'Data handled by class and purpose',
        'Minimization by default',
        'Defined retention and deletion',
      ],
      image: `${IMG_BASE}/principle-data.webp`,
      alt: 'A leather notebook and small objects arranged on a dark wooden table',
      variant: 'vertical',
    },
    {
      id: 'area-identity',
      iconKey: 'identity',
      eyebrow: 'Identity and access',
      title: 'Least privilege, by role',
      bullets: [
        'Access tied to role and need',
        'Strong authentication where it matters',
        'Access reviewed and removed promptly',
      ],
      note: 'MFA or SSO availability is product-specific and isn’t\nclaimed here.',
      image: `${IMG_BASE}/principle-identity.webp`,
      alt: 'Personal items, including a wallet and a phone, laid out on a dark surface',
      variant: 'vertical',
    },
    {
      id: 'area-engineering',
      iconKey: 'engineering',
      eyebrow: 'Infrastructure and applications',
      title: 'Secure engineering habits',
      bullets: [
        'Separate environments for build, test and\nlive',
        'Reviewed, traceable changes',
        'Deployment and hosting choices assessed\nfor risk',
      ],
      image: `${IMG_BASE}/principle-engineering.webp`,
      alt: 'A laptop on a dark desk in a quiet home office',
      variant: 'vertical',
    },
    {
      id: 'area-third-parties',
      iconKey: 'third-parties',
      eyebrow: 'Third parties and supply chain',
      title: 'Providers checked, not assumed',
      bullets: [
        'Due diligence before onboarding',
        'Permissions and dependencies kept to need',
        'Contract review and exit planning',
      ],
      note: 'A provider’s assurance isn’t inherited as ours.',
      image: `${IMG_BASE}/principle-third-parties.webp`,
      alt: 'A long bridge lit at dusk over still water',
      variant: 'vertical',
    },
    {
      id: 'area-resilience',
      iconKey: 'resilience',
      eyebrow: 'Resilience and continuity',
      title: 'Ready to recover',
      bullets: [
        'Recovery has a named owner',
        'Backups and restores are planned',
        'Continuity plans are tested over time',
      ],
      note: 'No recovery time or uptime targets are published.',
      image: `${IMG_BASE}/principle-resilience.webp`,
      alt: 'A snow-topped mountain above a rocky river under heavy cloud',
      variant: 'vertical',
    },
    {
      id: 'area-ai',
      iconKey: 'ai',
      eyebrow: 'Responsible technology and AI',
      title: 'Models used with boundaries',
      bullets: [
        'Controls on which models are used, and for\nwhat',
        'Care over what data is placed in prompts',
        'Access boundaries around model tools',
        'Human review of consequential outputs',
      ],
      note: 'No claims are made here about model training or\nisolation.',
      image: `${IMG_BASE}/principle-ai.webp`,
      alt: 'Long-exposure light trails along a city street at night',
      variant: 'wide-dark',
    },
  ] satisfies PrincipleCardItem[],
} as const;

export const READINESS_DATA = {
  eyebrow: 'Vulnerabilities and incidents',
  heading: 'When something needs\nattention',
  subtitle:
    'Two proposed lifecycles. They describe the stages we design for, with ownership at\neach step. They’re not service commitments.',
  bgImage: `${IMG_BASE}/readiness-bg.webp`,
  cards: [
    {
      key: 'vuln' as const,
      title: 'Vulnerability management',
      badge: 'Proposed',
      image: `${IMG_BASE}/readiness-vuln.webp`,
      alt: 'Security analyst reviewing diagnostic telemetry screens',
      steps: [
        'Discovery',
        'Triage',
        'Remediation',
        'Validation',
        'Disclosure ownership',
      ],
      footnote:
        'No response times, bug bounty or external\ntesting are claimed.',
    },
    {
      key: 'incident' as const,
      title: 'Incident readiness',
      badge: 'Proposed',
      image: `${IMG_BASE}/readiness-incident.webp`,
      alt: 'Security operations coordination across monitoring screens',
      steps: [
        'Identification',
        'Containment',
        'Escalation',
        'Communication',
        'Recovery',
        'Post-incident review',
      ],
      footnote:
        'No emergency support or notification deadlines\nare promised.',
    },
  ],
} as const;

export const ASSURANCE_EVIDENCE_DATA = {
  eyebrow: 'Assurance evidence',
  heading: 'What can be shared, and\nhow',
  subtitle:
    'Security information is released in four tiers. Nothing is offered for\ndownload today, and no reports are listed until they’re current,\nowned and approved.',
  tiers: [
    {
      num: '01',
      title: 'Public',
      desc: 'Summaries on pages like this one.',
      pill: { label: 'This page only', tone: 'purple' as const },
      indentClass: '',
      surfaceClass: 'border-[#E7E1E9] border-l-[4px] border-l-[#B4965A] bg-white',
      dark: false,
    },
    {
      num: '02',
      title: 'Redacted',
      desc: 'Shareable versions with sensitive detail removed.',
      pill: { label: 'None available', tone: 'neutral' as const },
      indentClass: 'sm:pl-[24px]',
      surfaceClass: 'border-[#E7E1E9] bg-[#FBF9F5]',
      dark: false,
    },
    {
      num: '03',
      title: 'Under NDA',
      desc: 'Questionnaires or reports, through an approved,\naccess-controlled route.',
      pill: { label: 'Route not yet available', tone: 'neutral' as const },
      indentClass: 'sm:pl-[48px]',
      surfaceClass: 'border-[#E7E1E9] bg-[#F7F3F8]',
      dark: false,
    },
    {
      num: '04',
      title: 'Internal',
      desc: 'Architecture and control detail that isn’t\npublished.',
      pill: { label: 'Not shared externally', tone: 'white-neutral' as const },
      indentClass: 'sm:pl-[72px]',
      surfaceClass: 'border-[#150C1B] bg-[#150C1B]',
      dark: true,
    },
  ],
  asideImage: `${IMG_BASE}/evidence-aside.webp`,
  asideAlt: 'Hands taking notes in a notebook next to a laptop',
  asideHeading: 'Every artifact must state',
  asideItems: [
    'The issuing legal entity',
    'Its scope: which services, which systems',
    'When it was last reviewed',
    'Who it may be shared with',
    'When it expires, and is then withdrawn',
  ],
} as const;

export const CONCERNS_DATA = {
  eyebrow: 'Security concerns',
  heading: 'Noticed a security concern?',
  image: `${IMG_BASE}/concerns-cliff.webp`,
  imageAlt: 'A person standing on a cliff edge looking out over the sea',
  channelPill: 'Security reporting channel not yet available',
  channelNote:
    'No email address, form or phone number is published, because none is staffed yet.\nOne will be linked here once it is.',
  goodCard: {
    title: 'Useful to describe',
    items: [
      'Which page or service is affected',
      'What you observed, in plain words',
      'When you noticed it',
    ],
  },
  badCard: {
    title: 'Please never send',
    items: [
      'Passwords, tokens or access keys',
      'Personal or customer data',
      'Exploit code or payloads',
    ],
  },
  alertBold: 'Please don’t test, probe or access our systems or data.',
  alertBody:
    ' This page doesn’t\nauthorize security testing, and no vulnerability disclosure program is in operation.',
} as const;

export const PROCUREMENT_DATA = {
  eyebrow: 'Partners and security reviewers',
  heading: 'Assessing Zoiko Markets as a\npartner?',
  body: 'Start with the scope boundaries and disclosure tiers. A security\ninformation request route will open only once it’s staffed,\nsecure and privacy-reviewed.',
  ctaLabel: 'Review the scope boundaries',
  ctaHref: '#boundaries',
  bgImage: `${IMG_BASE}/procurement-bg.webp`,
  cardPill: 'Request route not yet available',
  cardStatement:
    'No SOC 2, ISO 27001, PCI DSS or other\ncertification is claimed on this page.',
  cardWarning:
    'Please don’t send credentials, personal data or\nsensitive information through this website.',
} as const;

export const FAQ_DATA = {
  eyebrow: 'FAQs',
  heading: 'Security questions,\nanswered',
  subtitle:
    'Each answer says what’s confirmed and what isn’t.\nNone is a legal guarantee.',
  image: `${IMG_BASE}/faq-desk.webp`,
  imageAlt: 'A laptop and a vase of white flowers on a tidy white desk',
  items: [
    {
      question: 'How does Zoiko Markets approach security?',
      answer:
        'As a governance priority across its specialist businesses: named ownership, risk\nreview and the seven design areas above. Technical safeguards are verified per\nentity and service.',
    },
    {
      question: 'Which safeguards are verified?',
      answer:
        'None is published as verified yet. Verified items will appear with their entity,\nscope, review date and expiry.',
    },
    {
      question: 'Do these statements apply to Talvrin?',
      answer:
        'Not automatically. Talvrin’s product-specific controls will be described separately,\nand only once they’re verified.',
    },
    {
      question: 'Is data encrypted?',
      answer:
        'Encryption and data handling sit within our Data protection design principle. Specific encryption standards and verified technical controls are confirmed per operating entity and service.',
    },
    {
      question: 'Do you offer MFA or single sign-on?',
      answer:
        'MFA or SSO availability is product-specific and isn’t claimed here.',
    },
    {
      question: 'Are you SOC 2 or ISO 27001 certified?',
      answer:
        'No SOC 2, ISO 27001, PCI DSS or other certification is claimed on this page.',
    },
    {
      question: 'How are security incidents handled?',
      answer:
        'Incident readiness is structured around a proposed six-stage lifecycle: identification, containment, escalation, communication, recovery and post-incident review. No emergency support or notification deadlines are promised.',
    },
    {
      question: 'Can I test your systems for vulnerabilities?',
      answer:
        'No. This page doesn’t authorize security testing, and no vulnerability disclosure program is in operation.',
    },
  ],
} as const;

export interface RelatedTrustCard {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  href?: string;
  inPreparation?: boolean;
}

export const RELATED_TRUST_CARDS: RelatedTrustCard[] = [
  {
    eyebrow: 'Trust · 02',
    title: 'Privacy & Data\nProtection',
    subtitle: 'How personal information is\napproached',
    image: `${IMG_BASE}/related-privacy.webp`,
    alt: 'Privacy and data protection documentation',
    href: '/privacy',
  },
  {
    eyebrow: 'Trust · 01',
    title: 'Responsible\nTechnology',
    subtitle: 'Page in preparation',
    image: `${IMG_BASE}/related-tech.webp`,
    alt: 'Responsible technology workspace',
    inPreparation: true,
  },
  {
    eyebrow: 'Trust · 04',
    title: 'Accessibility',
    subtitle: 'Our approach and design\ntarget',
    image: `${IMG_BASE}/related-accessibility.webp`,
    alt: 'Accessible digital experience',
    href: '/accessibility',
  },
  {
    eyebrow: 'Oversight',
    title: 'Risk & Oversight',
    subtitle: 'Page in preparation',
    image: `${IMG_BASE}/related-risk.webp`,
    alt: 'Governance and oversight review',
    inPreparation: true,
  },
  {
    eyebrow: 'Policies',
    title: 'Legal & Policies',
    subtitle: 'The website notices\ndirectory',
    image: `${IMG_BASE}/related-policies.webp`,
    alt: 'Legal notices and corporate directory',
    href: '/legal',
  },
];

export const LEDGER_DATA = {
  heading: 'Publishing and review',
  image: `${IMG_BASE}/ledger-book.webp`,
  imageAlt: 'An open book beside a cup of black coffee on a marble table',
  statusPill: 'Draft, not approved',
  cards: [
    { term: 'Content owner', detail: 'Security (to be\nconfirmed)' },
    { term: 'Last reviewed', detail: 'Not yet reviewed' },
    { term: 'Evidence state', detail: 'Design principles only' },
  ],
  sourcesPrefix: 'Sources:',
  sourcesBody:
    ' the Governance menu, and the Zoiko Markets homepage and About page, which name security among the group’s\ngovernance standards. No certifications, audits, test results, contacts, response times or hosting details are published. Talvrin\nis a trading name of Zoiko Markets.',
} as const;
