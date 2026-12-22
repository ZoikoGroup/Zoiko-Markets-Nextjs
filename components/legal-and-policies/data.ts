const IMG_BASE = '/images/legal-and-policies';

export const HERO_DATA = {
  eyebrow: 'Governance / Policies',
  titleTop: 'Legal &',
  titleBottom: 'Policies',
  lead: 'Find the legal notices and policy information that apply to\nusing the Zoiko Markets website.',
  summary:
    'This directory helps you locate approved documents. The full\npublished notice governs where applicable; this summary is not a\nsubstitute.',
  statusTitle: 'Some policy documents are not yet available here.',
  statusBody: 'Do not rely on placeholder text as an approved notice.',
  primaryCta: {
    label: 'See the notices index',
    href: '#notices',
  },
  secondaryCta: {
    label: 'How policies are published',
    href: '#lifecycle',
  },
  bgImage: `${IMG_BASE}/hero-bg.webp`,
} as const;

export const AUDIENCE_ROUTER_DATA = {
  heading: 'What are you looking for?',
  subtitle: 'Six common questions, each with the right place to start.',
  items: [
    {
      eyebrow: 'Website visitors',
      title: 'Which terms apply to\nthis site?',
      image: `${IMG_BASE}/router-visitors.webp`,
      alt: 'Website terms orientation',
      href: '#notices',
    },
    {
      eyebrow: 'Newsletter\nsubscribers',
      title: 'How is my email\nhandled?',
      image: `${IMG_BASE}/router-newsletter.webp`,
      alt: 'Newsletter email handling orientation',
      href: '#notices',
    },
    {
      eyebrow: 'Privacy-conscious\nvisitors',
      title: 'How do cookies and\nchoices work?',
      image: `${IMG_BASE}/router-privacy.webp`,
      alt: 'Cookie notice and choices orientation',
      href: '#explainers',
    },
    {
      eyebrow: 'Partners and\nfounders',
      title: 'Which entity do\npolicies cover?',
      image: `${IMG_BASE}/router-partners.webp`,
      alt: 'Entity boundaries for policies',
      href: '#boundaries',
    },
    {
      eyebrow: 'Legal and compliance\nreviewers',
      title: 'Which version is\ncurrent?',
      image: `${IMG_BASE}/router-compliance.webp`,
      alt: 'Policy version and currency table',
      href: '#currency',
    },
    {
      eyebrow: 'Assistive-technology\nusers',
      title: 'What if a document\nis missing?',
      image: `${IMG_BASE}/router-assistive.webp`,
      alt: 'Document availability states',
      href: '#states',
    },
  ],
} as const;

export type NoticeKey = 'terms' | 'privacy' | 'cookies' | 'prefs';

export const NOTICES_INDEX_DATA = {
  eyebrow: 'Primary notices',
  heading: 'The four website notices',
  subtitle:
    'Each card becomes a link only once its full, legally approved\ndocument is published and working. Until then, you’ll see its honest\nstatus, never a dead link.',
  items: [
    {
      key: 'terms' as NoticeKey,
      title: 'Terms of Use',
      description:
        'The terms for using this website, and\nwhat acceptable conduct looks like.',
      pill: 'Not yet published',
      actionText: 'Review Terms of Use appears here\nonce published',
      image: `${IMG_BASE}/notice-terms.webp`,
      alt: 'An open notebook, a pencil and a phone on a white desk',
    },
    {
      key: 'privacy' as NoticeKey,
      title: 'Privacy Notice',
      description:
        'How personal information is handled\non this website, including newsletter\nsign-ups.',
      pill: 'Not yet published',
      actionText: 'Read Privacy Notice appears here once\npublished',
      image: `${IMG_BASE}/notice-privacy.webp`,
      alt: 'A person working at a desk in a calm home office',
    },
    {
      key: 'cookies' as NoticeKey,
      title: 'Cookie Notice',
      description:
        'Which cookies and similar\ntechnologies may be used, and why.',
      pill: 'Not yet published',
      actionText: 'Read Cookie Notice appears here once\npublished',
      image: `${IMG_BASE}/notice-cookies.webp`,
      alt: 'A cup of coffee and glasses on a café table',
    },
    {
      key: 'prefs' as NoticeKey,
      title: 'Cookie Preferences',
      description:
        'A control for choosing which optional\ncookies to allow, and changing your\nmind later.',
      pill: 'Control not yet available',
      actionText: 'Manage Cookie Preferences appears\nhere once tested',
      image: `${IMG_BASE}/notice-prefs.webp`,
      alt: 'A woman in a yellow sweater working on a laptop on a sofa',
    },
  ],
  infoPrefix: 'Looking for how we approach privacy? ',
  infoLinkLabel: 'Privacy & Data Protection',
  infoLinkHref: '/privacy',
  infoSuffix: ' explains it in plain language. It isn’t the Privacy Notice.',
} as const;

export const CURRENCY_DATA = {
  eyebrow: 'Document currency',
  heading: 'Versions and dates, only when\nthey’re real',
  subtitle:
    'Each notice will show its version, effective date and last update, all taken from\nthe legal policy registry. None has been established yet.',
  image: `${IMG_BASE}/currency-desk.webp`,
  imageAlt: 'A laptop, a coffee maker and a phone on a bright white desk',
  headers: ['Notice', 'Version', 'Effective', 'Updated'],
  rows: [
    {
      notice: 'Terms of Use',
      version: 'Not established',
      effective: 'Not established',
      updated: 'Not established',
    },
    {
      notice: 'Privacy Notice',
      version: 'Not established',
      effective: 'Not established',
      updated: 'Not established',
    },
    {
      notice: 'Cookie Notice',
      version: 'Not established',
      effective: 'Not established',
      updated: 'Not established',
    },
    {
      notice: 'Cookie Preferences',
      version: 'Not established',
      effective: 'Not applicable',
      updated: 'Not established',
    },
  ],
} as const;

export const EXPLAINERS_DATA = {
  eyebrow: 'What each one is for',
  heading: 'Four documents, four jobs',
  subtitle:
    'Plain-language orientation only. The operative wording will come from the approved\nnotices, not from this page.',
  cards: [
    {
      num: '01',
      title: 'Terms of Use',
      desc: 'Sets out the conditions for using\nthis website and the conduct\nexpected of visitors.',
      bullets: [
        'Which entity it’s with, once\nconfirmed',
        'An effective date and version',
      ],
      image: `${IMG_BASE}/explainer-terms.webp`,
      alt: 'A team meeting around a table with laptops',
    },
    {
      num: '02',
      title: 'Privacy Notice',
      desc: 'Explains what personal information\nis collected, why, and the rights\nthat may apply.',
      bullets: [
        'Purposes, recipients and\nretention',
        'How to make a request, once a\nroute exists',
      ],
      image: `${IMG_BASE}/explainer-privacy.webp`,
      alt: 'Hands typing on a laptop beside a bowl of blueberries',
    },
    {
      num: '03',
      title: 'Cookie Notice',
      desc: 'Describes the categories of\ncookies and similar technologies,\nbased on an audited inventory.',
      bullets: [
        'Essential versus optional\ncategories',
        'Each provider, once verified',
      ],
      image: `${IMG_BASE}/explainer-cookies.webp`,
      alt: 'Hands typing on a laptop on a white desk',
    },
    {
      num: '04',
      title: 'Cookie Preferences',
      desc: 'A working control, not a document.\nChoices are granular, start\nswitched off and can be changed\nany time.',
      bullets: [
        'Equal Accept and Reject options',
        'Choices saved and respected',
      ],
      image: `${IMG_BASE}/explainer-prefs.webp`,
      alt: 'A woman working on a laptop at a desk with flowers',
    },
  ],
} as const;

export const BOUNDARIES_DATA = {
  eyebrow: 'Corporate and brand boundaries',
  heading: 'Who these notices concern',
  subtitle:
    'Zoiko Markets Inc. is a specialist markets holding company within Zoiko Financial\nGroup Inc. Which entity each notice applies to will be confirmed by Legal.',
  bgImage: `${IMG_BASE}/boundaries-bg.webp`,
  parentLabel: 'Parent company',
  parentName: 'Zoiko Financial Group Inc.',
  holdingLabel: 'Holding company · this website',
  holdingName: 'Zoiko Markets Inc.',
  holdingNote:
    'Website notices are expected to concern this entity,\npending legal confirmation',
  children: [
    {
      eyebrow: 'Trading name',
      title: 'Talvrin',
      desc: 'A trading name of Zoiko Markets, not a separate\ncorporation',
      dashed: false,
    },
    {
      eyebrow: 'Portfolio businesses',
      title: 'Their own notices',
      desc: 'Not covered here unless a notice says so',
      dashed: true,
    },
  ],
  footnote:
    'A policy directory doesn’t provide investment advice, regulated services or account access.',
} as const;

export const LIFECYCLE_DATA = {
  eyebrow: 'Policy lifecycle and change record',
  heading: 'How a notice gets published,\nand changed',
  subtitle:
    'Every step is owned. Material changes are dated, and older versions are\narchived, not silently replaced.',
  steps: [
    { num: '1', title: 'Draft', desc: 'Written by Legal, not from a template', highlight: false },
    { num: '2', title: 'Legal review', desc: 'Entity, territory and version confirmed', highlight: false },
    { num: '3', title: 'Accessibility check', desc: 'HTML first, readable at 320px', highlight: false },
    { num: '4', title: 'Approve and publish', desc: 'Link tested before the card goes live', highlight: false },
    { num: '5', title: 'Correct or withdraw', desc: 'With a record of what changed', highlight: true },
  ],
  image: `${IMG_BASE}/lifecycle-desk.webp`,
  imageAlt: 'Designers sketching and editing on paper around a table',
  badgeLabel: 'Synthetic example',
  cardTitle: 'Version [x.y] · Updated [date]',
  cardDesc:
    'Summary of material changes appears here, with a link to the\narchived version.',
} as const;

export type StateIconKey = 'unpublished' | 'pending' | 'withdrawn' | 'unavailable';

export const STATES_DATA = {
  eyebrow: 'If a document isn’t there',
  heading: 'You’ll always see why',
  items: [
    {
      iconKey: 'unpublished' as StateIconKey,
      title: 'Not yet published',
      desc: 'The document is being prepared.\nNo placeholder text is shown as a\nnotice.',
    },
    {
      iconKey: 'pending' as StateIconKey,
      title: 'Pending review',
      desc: 'A revision is with Legal. The current\napproved version stays available.',
    },
    {
      iconKey: 'withdrawn' as StateIconKey,
      title: 'Withdrawn',
      desc: 'A short explanation, and a link to its\nreplacement once approved.',
    },
    {
      iconKey: 'unavailable' as StateIconKey,
      title: 'Temporarily unavailable',
      desc: 'Try again shortly. We won’t show a\nfalse “not found”.',
    },
  ],
} as const;

export const RIGHTS_CONTACT_DATA = {
  heading: 'Requests and legal contact',
  body: 'Privacy requests and legal correspondence will be linked here only once a staffed,\nsecure route exists. No legal address, regulator or response time is published.',
  bgImage: `${IMG_BASE}/contact-bg.webp`,
  pills: [
    'Rights requests: not yet available',
    'Legal contact: not yet available',
  ],
  warningText:
    'Don’t send personal or confidential information through this website.',
} as const;

export const FAQ_DATA = {
  eyebrow: 'FAQs',
  heading: 'Legal and policies,\nanswered',
  subtitle:
    'Direct answers that point to documents, not legal\ninterpretations. The first three are open by default.',
  image: `${IMG_BASE}/faq-desk.webp`,
  imageAlt: 'A laptop and a plant on a bright white desk',
  items: [
    {
      question: 'Is this page the Terms of Use?',
      answer:
        'No. It’s a directory. The Terms of Use, Privacy Notice and Cookie Notice will each\nbe separate, legally approved documents.',
    },
    {
      question: 'Where can I read the Terms of Use or Privacy Notice?',
      answer:
        'They aren’t published yet. Each card in the notices index becomes a link as soon\nas its approved document is live.',
    },
    {
      question: 'Which version is current?',
      answer:
        'No versions or effective dates have been established yet. When they are, they’ll\nappear in the document currency table.',
    },
    {
      question: 'Can I manage cookie preferences?',
      answer:
        'A granular Cookie Preferences control will appear once tested. Until then, no cookie preference control is active on this page.',
    },
    {
      question: 'Which company do these notices cover?',
      answer:
        'Website notices are expected to concern Zoiko Markets Inc., pending legal confirmation. Portfolio businesses publish their own separate notices.',
    },
    {
      question: 'How do I report a broken link?',
      answer:
        'Legal correspondence channels will be linked here only once a staffed, secure route is available.',
    },
  ],
} as const;

export interface GovernanceTrustCard {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  href?: string;
  inPreparation?: boolean;
}

export const GOVERNANCE_TRUST_DATA = {
  heading: 'Governance and trust',
  cards: [
    {
      eyebrow: 'Trust · 02',
      title: 'Privacy & Data Protection',
      subtitle: 'How privacy is approached',
      image: `${IMG_BASE}/related-privacy.webp`,
      alt: 'Privacy and data protection preview',
      href: '/privacy',
    },
    {
      eyebrow: 'Trust · 03',
      title: 'Security',
      subtitle: 'Page in preparation',
      image: `${IMG_BASE}/related-security.webp`,
      alt: 'Security governance preview',
      inPreparation: true,
    },
    {
      eyebrow: 'Trust · 04',
      title: 'Accessibility',
      subtitle: 'Page in preparation',
      image: `${IMG_BASE}/related-accessibility.webp`,
      alt: 'Accessibility preview',
      inPreparation: true,
    },
    {
      eyebrow: 'Trust · 01',
      title: 'Responsible Technology',
      subtitle: 'Page in preparation',
      image: `${IMG_BASE}/related-tech.webp`,
      alt: 'Responsible technology preview',
      inPreparation: true,
    },
  ] satisfies GovernanceTrustCard[],
} as const;

export const LEDGER_DATA = {
  heading: 'Publishing and monitoring',
  image: `${IMG_BASE}/ledger-coffee.webp`,
  imageAlt: 'A cup of coffee on a white table seen from above',
  statusPill: 'Draft, not approved',
  cards: [
    { term: 'Content owner', detail: 'Legal (to be confirmed)' },
    { term: 'Review date', detail: 'Not yet reviewed' },
    { term: 'Notices published', detail: '0 of 4' },
  ],
  sourcesPrefix: 'Sources:',
  sourcesBody:
    ' the Governance menu, the Zoiko Markets homepage and its footer legal links (which returned “not found” when\nchecked), and the About Us page. No legal text, dates, governing law, jurisdictions or contact details are published here.\nTalvrin is a trading name of Zoiko Markets.',
} as const;
