const IMG_BASE = '/images/accessibility';

export type PillTone =
  | 'green'
  | 'purple'
  | 'neutral'
  | 'white-green'
  | 'white-neutral'
  | 'white-purple';

export const HERO_DATA = {
  eyebrow: 'Governance / Trust',
  title: 'Accessibility',
  lead: 'We aim to make Zoiko Markets’ public information and\ndigital experiences usable by a broad range of people. This\npage explains our accessibility approach and how to report\nbarriers.',
  calloutPrefix: 'Our design and testing target is ',
  calloutBold: 'WCAG 2.2 Level AA',
  calloutSuffix:
    '. A formal\nconformance statement may only be published when scoped\ntesting and accountable approval support it.',
  ctaLabel: 'Learn how accessibility issues are reviewed',
  ctaHref: '#feedback',
  pill: {
    label: 'Barrier reporting not yet available',
    tone: 'neutral' as const,
  },
  secondaryLinkLabel: 'What to include when it opens',
  secondaryLinkHref: '#feedback',
  tiles: [
    {
      letter: 'P',
      label: 'Perceivable',
      image: `${IMG_BASE}/hero-perceivable.webp`,
      alt: 'High-contrast workspace illustrating perceivable information design',
      radiusClass: 'rounded-[120px_26px_26px_26px]',
    },
    {
      letter: 'O',
      label: 'Operable',
      image: `${IMG_BASE}/hero-operable.webp`,
      alt: 'Keyboard and navigation controls for operable access',
      radiusClass: 'rounded-[26px]',
    },
    {
      letter: 'U',
      label: 'Understandable',
      image: `${IMG_BASE}/hero-understandable.webp`,
      alt: 'Structured written notes for understandable interaction',
      radiusClass: 'rounded-[26px]',
    },
    {
      letter: 'R',
      label: 'Robust',
      image: `${IMG_BASE}/hero-robust.webp`,
      alt: 'Standards-compliant HTML supporting robust assistive technologies',
      radiusClass: 'rounded-[26px_26px_120px_26px]',
    },
  ],
} as const;

export const STATUS_ACCURACY_DATA = {
  heading: 'Where accessibility stands today',
  note: 'Each status is written in words. Nothing here is a compliance badge.',
  items: [
    {
      eyebrow: 'Target',
      value: 'WCAG 2.2 Level AA',
      pill: {
        label: 'Set as the design target',
        tone: 'white-green' as const,
      },
    },
    {
      eyebrow: 'Evaluated',
      value: 'No scoped test published',
      pill: {
        label: 'Not yet evaluated',
        tone: 'white-neutral' as const,
      },
    },
    {
      eyebrow: 'Achieved',
      value: 'No conformance claimed',
      pill: {
        label: 'Not claimed',
        tone: 'white-neutral' as const,
      },
    },
    {
      eyebrow: 'Known gaps',
      value: 'None published yet',
      pill: {
        label: 'Register being prepared',
        tone: 'white-purple' as const,
      },
    },
  ],
} as const;

export const PRINCIPLES_DATA = {
  eyebrow: 'Accessibility design principles',
  heading: 'Four principles, in plain language',
  subtitle:
    'The ideas behind WCAG, with an everyday example of each. These describe how\nwe design, not a self-certification.',
  cards: [
    {
      badge: 'P',
      title: 'Perceivable',
      description: 'You can take in the information,\nwhatever senses you use.',
      example:
        'Example: images have text\nalternatives, and meaning never\nrelies on color alone.',
      image: `${IMG_BASE}/principle-perceivable.webp`,
      alt: 'A laptop and a plant on a bright white desk',
    },
    {
      badge: 'O',
      title: 'Operable',
      description: 'You can use every control, with or\nwithout a mouse.',
      example:
        'Example: menus open, close and\nmove with the keyboard, and focus\nstays visible.',
      image: `${IMG_BASE}/principle-operable.webp`,
      alt: 'Hands typing on a laptop beside a bowl of blueberries',
    },
    {
      badge: 'U',
      title: 'Understandable',
      description: 'Content and controls behave as\nyou’d expect.',
      example:
        'Example: plain language, consistent\nnavigation and clear error messages.',
      image: `${IMG_BASE}/principle-understandable.webp`,
      alt: 'A hand writing in a notebook next to a laptop',
    },
    {
      badge: 'R',
      title: 'Robust',
      description:
        'It works with a wide range of\nbrowsers and assistive\ntechnologies.',
      example:
        'Example: standard HTML elements\nwith proper names, roles and states.',
      image: `${IMG_BASE}/principle-robust.webp`,
      alt: 'Lines of code on a dark computer screen',
    },
  ],
} as const;

export type SupportIconKey = 'keyboard' | 'vision' | 'media' | 'forms';

export interface PracticalSupportArea {
  iconKey: SupportIconKey;
  eyebrow: string;
  title: string;
  bullets: string[];
  image: string;
  alt: string;
  imageFirst: boolean;
  keycapTip?: {
    keyLabel: string;
    text: string;
  };
  footnote?: string;
}

export const PRACTICAL_SUPPORT_DATA = {
  eyebrow: 'What we design for',
  heading: 'How the site is meant to\nwork for you',
  subtitle:
    'Design expectations for every page. Where something doesn’t\nwork as described, that’s a barrier we want to hear about.',
  areas: [
    {
      iconKey: 'keyboard',
      eyebrow: 'Navigation and keyboard',
      title: 'Find your way without a mouse',
      bullets: [
        'A “Skip to content” link as the first thing you reach',
        'Landmarks and a logical heading order',
        'Menus that open, close and move with the keyboard',
        'A visible focus outline that isn’t hidden by the header',
        'Links that make sense out of context',
      ],
      image: `${IMG_BASE}/support-keyboard.webp`,
      alt: 'A laptop, glasses, a phone and coffee on a white desk, seen from above',
      imageFirst: true,
      keycapTip: {
        keyLabel: 'Tab',
        text: 'Try it: press Tab at the top of this page to reveal the skip link.',
      },
    },
    {
      iconKey: 'vision',
      eyebrow: 'Vision and reading',
      title: 'Readable at any size',
      bullets: [
        'Text and controls designed for sufficient contrast',
        'Text that can be resized to 200%',
        'Content that reflows at 400% zoom, with no sideways scrolling',
        'Room for increased letter and line spacing',
        'Status shown with words and icons, not color alone',
      ],
      image: `${IMG_BASE}/support-vision.webp`,
      alt: 'A cup of coffee beside an open book on a marble table',
      imageFirst: false,
    },
    {
      iconKey: 'media',
      eyebrow: 'Motion, media and images',
      title: 'Calm by default, described in full',
      bullets: [
        'Animations pause when your device asks for reduced motion',
        'Captions and transcripts for any video or audio we publish',
        'Images described by their purpose; decorative images stay silent',
      ],
      image: `${IMG_BASE}/support-media.webp`,
      alt: 'People watching a presentation in a meeting room',
      imageFirst: true,
      footnote: 'No video or audio is published on this site yet.',
    },
    {
      iconKey: 'forms',
      eyebrow: 'Forms and feedback',
      title: 'Forms that explain themselves',
      bullets: [
        'Every field has a visible label, not just placeholder text',
        'Required fields are marked in words',
        'Errors explain what to fix, next to the field',
        'A clear message after sending: success, or what went wrong',
        'Never asking about health or disability as a condition',
      ],
      image: `${IMG_BASE}/support-forms.webp`,
      alt: 'Hands writing in a notebook beside a laptop',
      imageFirst: false,
    },
  ] satisfies PracticalSupportArea[],
} as const;

export const STANDARDS_DATA = {
  eyebrow: 'Assistive technology and standards',
  heading: 'Tested combinations, only when\nthey’re real',
  body: 'We design for screen readers, magnification, speech input and keyboard\nuse. Specific browser and assistive-technology combinations will be listed\nonly once they’ve been tested, with versions.',
  headers: ['Way of using the site', 'Test status'],
  rows: [
    { label: 'Screen reader', status: 'Not yet tested' },
    { label: 'Screen magnification', status: 'Not yet tested' },
    { label: 'Speech input', status: 'Not yet tested' },
    { label: 'Keyboard only', status: 'Not yet tested' },
  ],
  image: `${IMG_BASE}/standards-sofa.webp`,
  imageAlt: 'A woman relaxing on a sofa while working on a laptop',
} as const;

export const LIMITATIONS_DATA = {
  eyebrow: 'Known limitations',
  heading: 'No verified issues are published\nyet',
  body: 'That doesn’t mean there aren’t any. When an issue is confirmed, it will be\nlisted here with what you need to work around it.',
  bgImage: `${IMG_BASE}/limitations-bg.webp`,
  fields: [
    { term: 'What’s affected', detail: 'The page or task' },
    { term: 'Impact', detail: 'Who it affects, and how much' },
    { term: 'Workaround', detail: 'A safe alternative, if one exists' },
    {
      term: 'Status',
      detail: 'Being fixed, with a date only once\napproved',
    },
  ],
} as const;

export type FeedbackIconKey = 'where' | 'kind' | 'setup' | 'reply';

export const FEEDBACK_DATA = {
  eyebrow: 'Report an accessibility barrier',
  heading: 'Tell us what got in your way',
  subtitle:
    'A reporting channel will open once it’s staffed, secure and privacy-\nreviewed. Here’s what will help us when it does.',
  statusPill: 'Not yet available',
  statusText:
    'No form, email address or phone number is published yet. We won’t show one until\nit works.',
  prompts: [
    {
      iconKey: 'where' as FeedbackIconKey,
      title: 'Where',
      lines: ['The page address, or what you', 'were trying to do'],
    },
    {
      iconKey: 'kind' as FeedbackIconKey,
      title: 'What kind of barrier',
      lines: ['For example, keyboard,', 'reading, media or forms'],
    },
    {
      iconKey: 'setup' as FeedbackIconKey,
      title: 'Your setup, if you’re\ncomfortable',
      lines: ['Browser, device or assistive', 'technology'],
    },
    {
      iconKey: 'reply' as FeedbackIconKey,
      title: 'How to reply',
      lines: ['Your preferred way to hear', 'back'],
    },
  ],
  warningText:
    'Please avoid including medical details or other sensitive personal information\nunless specifically necessary and securely requested.',
  lifecycleTitle: 'How issues are reviewed',
  lifecycleBadge: 'Proposed',
  lifecycleBgImage: `${IMG_BASE}/lifecycle-bg.webp`,
  lifecycleSteps: [
    {
      title: 'Receipt',
      desc: 'Confirmed only once safely recorded',
    },
    {
      title: 'Triage',
      desc: 'Who’s affected, and how seriously',
    },
    {
      title: 'Investigation',
      desc: 'Reproduced and understood',
    },
    {
      title: 'Corrective action',
      desc: 'Fixed, or a safe alternative offered',
    },
    {
      title: 'Verification',
      desc: 'Checked with real assistive technology',
    },
    {
      title: 'Closure',
      desc: 'You’re told what changed',
    },
  ],
  lifecycleFootnote: 'No response times are promised until they’re approved.',
} as const;

export const DOCUMENTS_SUPPORT_DATA = {
  eyebrow: 'Documents and support',
  heading: 'Beyond the web page',
  cards: [
    {
      title: 'Accessible documents',
      body: 'Any downloadable file will have a clear title,\nfile type and size, a logical reading order and\ntext alternatives, with a web version first. No\ndocument is published yet.',
      image: `${IMG_BASE}/docs-reading.webp`,
      alt: 'A woman reading a book with a cup of coffee',
    },
    {
      title: 'Accessible support channels',
      body: 'Phone, email or other support options will\nappear here only once they’re staffed and\nverified. None is published yet.',
      image: `${IMG_BASE}/docs-lounge.webp`,
      alt: 'A relaxed lounge area in a modern office',
      pill: 'No verified channel yet',
    },
  ],
} as const;

export const PROCUREMENT_DATA = {
  eyebrow: 'Institutional and procurement questions',
  heading: 'Reviewing accessibility for\nprocurement?',
  body: 'Our target standard and current evidence status are above. A\ncorporate enquiry route will open once it’s staffed.',
  ctaLabel: 'See the current status',
  ctaHref: '#status',
  bgImage: `${IMG_BASE}/procurement-bg.webp`,
  cardPill: 'Enquiry route not yet available',
  cardStatement:
    'No accessibility certification, audit or legal\ncompliance is claimed on this page.',
  cardWarning:
    'Please don’t send personal or sensitive information\nthrough this website.',
} as const;

export const FAQ_DATA = {
  eyebrow: 'FAQs',
  heading: 'Accessibility, answered',
  subtitle:
    'Plain-language questions first, short answers after. The\nfirst three are open by default.',
  image: `${IMG_BASE}/faq-sofa.webp`,
  imageAlt: 'A teal sofa with cushions in a calm living room',
  items: [
    {
      question: 'How do I report an accessibility barrier?',
      answer:
        'A reporting channel isn’t open yet. When it is, it will be linked from this page. The\n“Tell us what got in your way” section explains what will help.',
    },
    {
      question: 'Does the site work with my screen reader?',
      answer:
        'It’s designed to, using standard HTML, landmarks and labels. Specific\ncombinations haven’t been tested yet; they’ll be listed once they are.',
    },
    {
      question: 'Is Zoiko Markets WCAG compliant?',
      answer:
        'WCAG 2.2 Level AA is our design target. No conformance is claimed until scoped\ntesting and approval support it.',
    },
    {
      question: 'Can I make the text bigger?',
      answer:
        'Yes. Content and layouts are built to remain readable when resized up to 200% and to reflow cleanly at 400% zoom without sideways scrolling.',
    },
    {
      question: 'Can I turn off animations?',
      answer:
        'Animations are designed to respect reduced-motion preferences enabled in your device or operating system settings.',
    },
    {
      question: 'How quickly will you fix a reported issue?',
      answer:
        'No response or resolution timelines are promised until the accessibility reporting workflow is staffed and approved.',
    },
  ],
} as const;

export interface RelatedTrustResourceCard {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  href?: string;
  inPreparation?: boolean;
}

export const RELATED_RESOURCES_DATA = {
  heading: 'More on governance and trust',
  cards: [
    {
      eyebrow: 'Trust · 01',
      title: 'Responsible Technology',
      subtitle: 'Page in preparation',
      image: `${IMG_BASE}/related-tech.webp`,
      alt: 'Responsible technology design preview',
      inPreparation: true,
    },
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
      eyebrow: 'Policies',
      title: 'Legal & Policies',
      subtitle: 'The website notices directory',
      image: `${IMG_BASE}/related-policies.webp`,
      alt: 'Legal and policies directory preview',
      href: '/legal',
    },
  ] satisfies RelatedTrustResourceCard[],
} as const;

export const LEDGER_DATA = {
  heading: 'Publishing and review',
  image: `${IMG_BASE}/ledger-coffee.webp`,
  imageAlt: 'A cup of coffee on a white table seen from above',
  statusPill: 'Draft, not approved',
  cards: [
    { term: 'Content owner', detail: 'Accessibility Lead (to\nbe confirmed)' },
    { term: 'Last reviewed', detail: 'Not yet reviewed' },
    { term: 'Conformance', detail: 'Not claimed' },
  ],
  sourcesPrefix: 'Sources:',
  sourcesBody:
    ' the Governance menu, the Zoiko Markets homepage and its footer Accessibility links, and W3C WCAG 2.2 as a\ndesign target. No audits, certifications, test results, contacts or response times are published. Talvrin is a trading name of Zoiko\nMarkets.',
} as const;
