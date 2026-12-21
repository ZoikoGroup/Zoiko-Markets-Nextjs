const IMG = "/images/contact";

export interface EnquiryCategory {
  id: string;
  anchorId: string;
  pillLabel: string;
  cardTitle: string;
  selectLabel: string;
  eyebrow: string;
  heading: string;
  description: string;
  include: readonly string[];
  dontSend: readonly string[];
  statusLabel: string;
  linkLabel: string;
  linkHref: string;
  cardImage: string;
  briefingImage: string;
  briefingImageAlt: string;
  icon: string;
  isLightIconByDefault?: boolean;
}

export const CONTACT_ASSETS = {
  heroMain: `${IMG}/hero-main.webp`,
  heroInset: `${IMG}/hero-inset.webp`,
  heroArrow: `${IMG}/icon-hero-arrow.svg`,
  readyDot: `${IMG}/icon-ready-dot.svg`,
  categoryCheck: `${IMG}/icon-category-check.svg`,
  briefingArrow: `${IMG}/icon-briefing-arrow.svg`,
  scopeBg: `${IMG}/scope-bg.webp`,
  enquiryDesk: `${IMG}/enquiry-desk.webp`,
  gateLock: `${IMG}/icon-gate-lock.svg`,
  cautionWarning: `${IMG}/icon-caution-warning.svg`,
  submitArrow: `${IMG}/icon-submit-arrow.svg`,
  faqDesk: `${IMG}/faq-desk.webp`,
  faqOpen: `${IMG}/icon-faq-open.svg`,
  faqClosed: `${IMG}/icon-faq-closed.svg`,
  ledgerCoffee: `${IMG}/ledger-coffee.webp`,
};

export const ENQUIRY_CATEGORIES: readonly EnquiryCategory[] = [
  {
    id: "corporate",
    anchorId: "corporate-enquiries",
    pillLabel: "Corporate",
    cardTitle: "Corporate enquiries",
    selectLabel: "Corporate enquiries",
    eyebrow: "Corporate enquiries",
    heading: "Questions for the holding company",
    description:
      "For questions about Zoiko Markets Inc., its place within Zoiko Financial Group Inc., and its portfolio. Talvrin is a trading name of Zoiko Markets; product questions belong with Talvrin.",
    include: ["Your organization", "The topic, in a sentence or two"],
    dontSend: ["Confidential documents", "Account or financial details"],
    statusLabel: "Channel being verified",
    linkLabel: "Read About Zoiko Markets",
    linkHref: "/about-us",
    cardImage: `${IMG}/category-01-corporate.webp`,
    briefingImage: `${IMG}/briefing-corporate.webp`,
    briefingImageAlt: "A grand hall with an ornate gilded ceiling",
    icon: `${IMG}/icon-category-01-corporate.svg`,
    isLightIconByDefault: true,
  },
  {
    id: "partnerships",
    anchorId: "strategic-partnerships",
    pillLabel: "Partnerships",
    cardTitle: "Strategic\npartnerships",
    selectLabel: "Strategic partnerships",
    eyebrow: "Strategic partnerships",
    heading: "Explore commercial and technology alignment",
    description:
      "For prospective partners exploring market infrastructure, data distribution, workflow technology, or institutional collaboration aligned with Zoiko Markets' long-term mandate.",
    include: [
      "Your organization and role",
      "The area of strategic or technical alignment",
    ],
    dontSend: [
      "Unverified client data",
      "Signed contracts or confidential pricing",
    ],
    statusLabel: "Channel being verified",
    linkLabel: "Explore Strategic Partnership",
    linkHref: "/strategic-partnership",
    cardImage: `${IMG}/category-02-partnerships.webp`,
    briefingImage: `${IMG}/category-02-partnerships.webp`,
    briefingImageAlt: "Business leaders collaborating around a table",
    icon: `${IMG}/icon-category-02-partnerships.svg`,
  },
  {
    id: "portfolio",
    anchorId: "portfolio-opportunities",
    pillLabel: "Portfolio",
    cardTitle: "Portfolio\nopportunities",
    selectLabel: "Portfolio opportunities",
    eyebrow: "Portfolio opportunities",
    heading: "Founders and operating businesses",
    description:
      "For founders and specialist businesses across market intelligence, financial data, and workflow infrastructure looking to understand Zoiko Markets' permanent ownership approach.",
    include: [
      "Your business name and market focus",
      "High-level stage and ownership context",
    ],
    dontSend: [
      "Non-public financial statements",
      "Confidential investor or cap-table files",
    ],
    statusLabel: "Channel being verified",
    linkLabel: "Read Ownership Model",
    linkHref: "/ownership-model",
    cardImage: `${IMG}/category-03-portfolio.webp`,
    briefingImage: `${IMG}/category-03-portfolio.webp`,
    briefingImageAlt: "Architectural interior of an investment office",
    icon: `${IMG}/icon-category-03-portfolio.svg`,
  },
  {
    id: "media",
    anchorId: "media-enquiries",
    pillLabel: "Media",
    cardTitle: "Media enquiries",
    selectLabel: "Media enquiries",
    eyebrow: "Media enquiries",
    heading: "Press, publications and attribution",
    description:
      "For journalists, editors and researchers seeking verified corporate context, citation clarification, or formal comment regarding Zoiko Markets publications.",
    include: [
      "Publication name and deadline context",
      "Specific page, report or statement referenced",
    ],
    dontSend: [
      "Off-record financial materials",
      "Personal contact details of third parties",
    ],
    statusLabel: "Channel being verified",
    linkLabel: "Visit Insights Overview",
    linkHref: "/insights-overview",
    cardImage: `${IMG}/category-04-media.webp`,
    briefingImage: `${IMG}/category-04-media.webp`,
    briefingImageAlt: "Editorial desk with documents and reference notes",
    icon: `${IMG}/icon-category-04-media.svg`,
  },
  {
    id: "legal",
    anchorId: "legal-and-compliance",
    pillLabel: "Legal",
    cardTitle: "Legal & compliance",
    selectLabel: "Legal & compliance",
    eyebrow: "Legal & compliance",
    heading: "Governance, privacy and formal notices",
    description:
      "For regulatory, privacy and governance enquiries concerning Zoiko Markets Inc., data protection commitments, and corporate disclosures.",
    include: [
      "Authority or organization name",
      "Nature of the governance or privacy question",
    ],
    dontSend: [
      "Personal identity documents",
      "Sensitive account or payment credentials",
    ],
    statusLabel: "Channel being verified",
    linkLabel: "Read Privacy & Data Protection",
    linkHref: "/privacy-and-data-protection",
    cardImage: `${IMG}/category-05-legal.webp`,
    briefingImage: `${IMG}/category-05-legal.webp`,
    briefingImageAlt: "Governance and compliance reference documentation",
    icon: `${IMG}/icon-category-05-legal.svg`,
  },
  {
    id: "accessibility",
    anchorId: "accessibility-feedback",
    pillLabel: "Accessibility",
    cardTitle: "Accessibility\nfeedback",
    selectLabel: "Accessibility feedback",
    eyebrow: "Accessibility feedback",
    heading: "Improving access across our site",
    description:
      "For reporting barriers, assistive technology issues, or readability feedback on Zoiko Markets digital properties while contact channels are being finalized.",
    include: [
      "The page URL where the issue appeared",
      "Browser or assistive tool used, if relevant",
    ],
    dontSend: [
      "Personal health information",
      "Passwords or unrelated private records",
    ],
    statusLabel: "Channel being verified",
    linkLabel: "Read About Zoiko Markets",
    linkHref: "/about-us",
    cardImage: `${IMG}/category-06-accessibility.webp`,
    briefingImage: `${IMG}/category-06-accessibility.webp`,
    briefingImageAlt: "Accessible digital workspace environment",
    icon: `${IMG}/icon-category-06-accessibility.svg`,
  },
];

export const SCOPE_EXCLUSIONS = [
  {
    label: "Trading or\nexecution",
    icon: `${IMG}/icon-scope-01-trading.svg`,
  },
  {
    label: "Custody or\nbrokerage",
    icon: `${IMG}/icon-scope-02-custody.svg`,
  },
  {
    label: "Investment\nadvice",
    icon: `${IMG}/icon-scope-03-advice.svg`,
  },
  {
    label: "Urgent client\nsupport",
    icon: `${IMG}/icon-scope-04-support.svg`,
  },
] as const;

export const FORM_STEPS = [
  {
    step: "1",
    title: "You send it",
    description: "A few business details and a short summary",
  },
  {
    step: "2",
    title: "We confirm receipt",
    description: "Only once it’s safely recorded, with a reference",
  },
  {
    step: "3",
    title: "It’s routed",
    description: "To the team accountable for that category",
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Can I send a message today?",
    answer:
      "Not yet. Submission channels are being verified, and we won’t show a working form until a staffed, secure, privacy-reviewed intake exists.",
    defaultOpen: true,
  },
  {
    question: "Which category should I choose?",
    answer:
      "Pick the closest match in Step 1. Each one explains who it’s for, what to include and the best page to read now.",
    defaultOpen: true,
  },
  {
    question: "What should I never send?",
    answer:
      "Passwords, account numbers, financial credentials, personal financial records or confidential deal documents.",
    defaultOpen: true,
  },
  {
    question: "How quickly will you reply?",
    answer:
      "Submission channels are currently inactive, and no response time is promised until an approved intake workflow is in place.",
    defaultOpen: false,
  },
  {
    question: "Is there a phone number, email address or office to visit?",
    answer:
      "No email addresses, phone numbers, offices, response times or form endpoints are currently published while channels are being verified.",
    defaultOpen: false,
  },
  {
    question: "Can you help with trading or investment questions?",
    answer:
      "No. Zoiko Markets provides educational corporate information only and does not provide trading or execution, custody or brokerage, investment advice or urgent client support.",
    defaultOpen: false,
  },
] as const;

export const RELATED_PAGES = [
  {
    eyebrow: "Portfolio",
    title: "Portfolio Overview",
    description: "The businesses and the mandate",
    href: "/portfolio",
    image: `${IMG}/related-01-portfolio.webp`,
    imageAlt: "Portfolio overview visual",
  },
  {
    eyebrow: "Our Approach",
    title: "How we build and own",
    description: "Mandate, criteria and value creation",
    href: "/our-approach-overview",
    image: `${IMG}/related-02-approach.webp`,
    imageAlt: "Our approach visual",
  },
  {
    eyebrow: "Governance",
    title: "Privacy & Data Protection",
    description: "How information is handled",
    href: "/privacy-and-data-protection",
    image: `${IMG}/related-03-privacy.webp`,
    imageAlt: "Privacy and data protection visual",
  },
  {
    eyebrow: "Insights",
    title: "Insights Overview",
    description: "Our perspectives, when published",
    href: "/insights-overview",
    image: `${IMG}/related-04-insights.webp`,
    imageAlt: "Insights overview visual",
  },
] as const;

export const LEDGER_CARDS = [
  {
    label: "Content owner",
    value: "Corporate Communications (to be confirmed)",
  },
  {
    label: "Review date",
    value: "Not yet reviewed",
  },
  {
    label: "Intake",
    value: "Not active",
  },
] as const;
