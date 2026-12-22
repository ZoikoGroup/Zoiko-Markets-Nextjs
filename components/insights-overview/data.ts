const IMG = "/images/insights-overview";

export const HERO_ASSETS = {
  bg: `${IMG}/hero-bg.webp`,
  arrow: `${IMG}/icon-hero-arrow.svg`,
  trust: `${IMG}/icon-hero-trust.svg`,
};

export const HERO_DOORWAYS = [
  {
    badge: "You are here",
    title: "Insights Overview",
    subtitle: "Start here for corporate perspectives.",
    image: `${IMG}/door-01-insights.webp`,
    imageAlt: "Insights Overview gateway",
    active: true,
    offsetClass: "lg:mt-[15px]",
    href: null as string | null,
  },
  {
    badge: "Explore",
    title: "Perspectives",
    subtitle: "Views on markets, data and infrastructure.",
    image: `${IMG}/door-02-perspectives.webp`,
    imageAlt: "Perspectives gateway",
    active: false,
    offsetClass: "lg:-mt-[15px]",
    href: "/perspectives",
  },
  {
    badge: "Explore",
    title: "Reports & Publications",
    subtitle: "Longer-form corporate publications.",
    image: `${IMG}/door-03-reports.webp`,
    imageAlt: "Reports and Publications gateway",
    active: false,
    offsetClass: "",
    href: "/reports-and-publications",
  },
];

export const MARQUEE_ITEMS = [
  "Market structure",
  "Financial data",
  "Research provenance",
  "Workflow technology",
  "Connectivity",
  "Governance",
];

export const SCOPE_COVERS = [
  "How market information is produced and checked",
  "Data, technology and infrastructure ideas",
  "Governance and evidence practices",
  "The thinking behind our portfolio approach",
];

export const SCOPE_DOESNT_COVER = [
  "Personalized investment advice",
  "Buy, sell or hold recommendations",
  "Trading or brokerage services",
  "Claims about products that aren’t live",
];

export const LATEST_LIST_FIELDS = [
  "Published [verified date]",
  "Updated [if meaningful]",
  "Category [approved label]",
  "Attribution per editorial policy",
];

export const LATEST_LINKS = [
  {
    label: "About Zoiko Markets",
    href: "/about-us",
    icon: `${IMG}/icon-latest-about.svg`,
  },
  {
    label: "Our approach",
    href: "/our-approach-overview",
    icon: `${IMG}/icon-latest-approach.svg`,
  },
  {
    label: "Focus areas",
    href: "/financial-markets",
    icon: `${IMG}/icon-latest-focus.svg`,
  },
];

export const TOPIC_CARDS = [
  {
    title: "Market structure",
    description: "How do markets fit together, and where do they strain?",
    cta: "Financial Markets",
    href: "/financial-markets",
    image: `${IMG}/topic-01-market-structure.webp`,
    icon: `${IMG}/icon-topic-01.svg`,
    arrow: `${IMG}/icon-topic-arrow-01.svg`,
  },
  {
    title: "Financial data",
    description: "What makes data trustworthy enough to rely on?",
    cta: "Financial Data",
    href: "/financial-data",
    image: `${IMG}/topic-02-financial-data.webp`,
    icon: `${IMG}/icon-topic-02.svg`,
    arrow: `${IMG}/icon-topic-arrow-02.svg`,
  },
  {
    title: "Research provenance",
    description: "Can every claim be traced to its source?",
    cta: "Research & Discovery",
    href: "/research-and-discovery",
    image: `${IMG}/topic-03-research-provenance.webp`,
    icon: `${IMG}/icon-topic-03.svg`,
    arrow: `${IMG}/icon-topic-arrow-03.svg`,
  },
  {
    title: "Workflow technology",
    description: "Where does software genuinely save time?",
    cta: "Trading & Workflow Technology",
    href: "/trading-and-workflow-technology",
    image: `${IMG}/topic-04-workflow-tech.webp`,
    icon: `${IMG}/icon-topic-04.svg`,
    arrow: `${IMG}/icon-topic-arrow-04.svg`,
  },
  {
    title: "Connectivity",
    description: "How do systems connect without hidden fragility?",
    cta: "Market Connectivity",
    href: "/market-connectivity",
    image: `${IMG}/topic-05-connectivity.webp`,
    icon: `${IMG}/icon-topic-05.svg`,
    arrow: `${IMG}/icon-topic-arrow-05.svg`,
  },
  {
    title: "Governance",
    description: "How do decisions stay explainable later?",
    cta: "Strategic Governance",
    href: "/our-approach-overview",
    image: `${IMG}/topic-06-governance.webp`,
    icon: `${IMG}/icon-topic-06.svg`,
    arrow: `${IMG}/icon-topic-arrow-06.svg`,
  },
];

export const PATHWAY_CARDS = [
  {
    eyebrow: "Shorter · viewpoints",
    title: "Perspectives",
    description:
      "Corporate viewpoints on markets, data and infrastructure, with sources and dates shown.",
    bestFor: "Understanding how we think",
    status: "0 published",
    cta: "Explore Perspectives",
    href: "/perspectives",
    image: `${IMG}/topic-03-research-provenance.webp`,
    imageAlt: "A winding road through green hills",
    arrow: `${IMG}/icon-pathway-perspectives-arrow.svg`,
    primary: true,
  },
  {
    eyebrow: "Longer · sourced · versioned",
    title: "Reports & Publications",
    description:
      "Longer-form corporate publications with methods, citations and version history.",
    bestFor: "Depth, citation and reference",
    status: "0 published",
    cta: "See how reports will work",
    href: "/reports-and-publications",
    image: `${IMG}/pathway-reports.webp`,
    imageAlt: "A woman reading a book with a cup of coffee",
    arrow: `${IMG}/icon-pathway-reports-arrow.svg`,
    primary: false,
  },
];

export const AUDIENCE_CARDS = [
  {
    audience: "Institutional partners",
    question: "What does Zoiko Markets think about data and infrastructure?",
    cta: "Browse topics",
    href: "#topics",
    image: `${IMG}/audience-institutional.webp`,
    imageAlt: "A team working together at desks in a bright office",
    arrow: `${IMG}/icon-audience-arrow-01.svg`,
  },
  {
    audience: "Research professionals",
    question: "What’s current, traceable and properly sourced?",
    cta: "Our evidence standard",
    href: "#evidence-standard",
    image: `${IMG}/audience-researchers.webp`,
    imageAlt: "People taking handwritten notes around a table",
    arrow: `${IMG}/icon-audience-arrow-02.svg`,
  },
  {
    audience: "Journalists and analysts",
    question: "Is this a corporate position, or something else?",
    cta: "What we cover",
    href: "#editorial-scope",
    image: `${IMG}/audience-journalists.webp`,
    imageAlt:
      "People around a table, one filming with a phone on a small tripod",
    arrow: `${IMG}/icon-audience-arrow-03.svg`,
  },
  {
    audience: "Founders and operators",
    question: "How do these ideas shape the portfolio?",
    cta: "Company context",
    href: "#company-context",
    image: `${IMG}/audience-founders.webp`,
    imageAlt: "A relaxed lounge area in a modern office",
    arrow: `${IMG}/icon-audience-arrow-04.svg`,
  },
  {
    audience: "Data and technology leaders",
    question: "Is there thinking on provenance and workflow?",
    cta: "Evidence and Talvrin",
    href: "#context-talvrin",
    image: `${IMG}/audience-leaders.webp`,
    imageAlt: "Two monitors on a desk in a dim room",
    arrow: `${IMG}/icon-audience-arrow-05.svg`,
  },
];

export const EVIDENCE_STANDARDS = [
  {
    number: "01",
    title: "Sourced facts",
    description: "Material claims link to their sources",
    icon: `${IMG}/icon-evidence-01.svg`,
  },
  {
    number: "02",
    title: "Revision history",
    description: "Changes are dated and summarized",
    icon: `${IMG}/icon-evidence-02.svg`,
  },
  {
    number: "03",
    title: "Clear ownership",
    description: "Who stands behind it, by policy",
    icon: `${IMG}/icon-evidence-03.svg`,
  },
  {
    number: "04",
    title: "Opinion labels",
    description: "Views are marked as views",
    icon: `${IMG}/icon-evidence-04.svg`,
  },
  {
    number: "05",
    title: "Disclosures nearby",
    description: "Next to the claim, not buried",
    icon: `${IMG}/icon-evidence-05.svg`,
  },
];

export const CORRECTION_STATES = [
  {
    label: "Updated",
    icon: `${IMG}/icon-status-updated.svg`,
    description: "A visible updated date when something meaningful changes.",
    variant: "soft-whisper" as const,
  },
  {
    label: "Corrected",
    icon: `${IMG}/icon-status-corrected.svg`,
    description: "A correction note saying what changed and why.",
    variant: "solid-raffia" as const,
  },
  {
    label: "Withdrawn",
    icon: `${IMG}/icon-status-withdrawn.svg`,
    description: "An explanation, not a silent disappearance.",
    variant: "dashed-gray" as const,
  },
];

export const COMPANY_CONTEXT_CARDS = [
  {
    eyebrow: "Company",
    title: "About Zoiko Markets",
    description: "Who we are, and the principles we work by",
    image: `${IMG}/context-about.webp`,
    href: "/about-us",
  },
  {
    eyebrow: "Focus areas",
    title: "Where we focus",
    description: "Markets, data, workflow and infrastructure",
    image: `${IMG}/context-focus.webp`,
    href: "/financial-markets",
  },
  {
    eyebrow: "Our approach",
    title: "How we build and own",
    description: "Mandate, criteria and governance",
    image: `${IMG}/context-approach.webp`,
    href: "/our-approach-overview",
  },
];

export const BOUNDARY_PILLS = [
  "Give investment advice",
  "Recommend trades",
  "Invent titles, authors or dates",
  "Offer a newsletter without consent",
];

export const FAQ_ITEMS = [
  {
    question: "What is the Insights hub for?",
    answer:
      "It’s the starting point for Zoiko Markets’ corporate perspectives and publications on markets, data, technology and governance.",
    defaultOpen: true,
  },
  {
    question: "Is this investment advice?",
    answer:
      "No. It’s general corporate information. Zoiko Markets doesn’t provide trading or advisory services.",
    defaultOpen: true,
  },
  {
    question: "Where do insights get their facts?",
    answer:
      "From named primary sources, linked next to the claim and dated, with a human editor accountable.",
    defaultOpen: true,
  },
  {
    question: "Why aren’t there any articles yet?",
    answer:
      "None has been approved for publication yet. Only approved, published items will ever appear here rather than placeholders.",
    defaultOpen: false,
  },
  {
    question: "How do I ask a research question?",
    answer:
      "A staffed, privacy-reviewed contact route will open once approved. Until then, please explore our approach and focus-area pages.",
    defaultOpen: false,
  },
  {
    question: "Can I subscribe?",
    answer:
      "No subscription or newsletter is active yet. Updates will only launch with explicit consent and a working unsubscribe option.",
    defaultOpen: false,
  },
];

export const SECTION_ASSETS = {
  scopeCovers: `${IMG}/scope-covers.webp`,
  scopeCoversIcon: `${IMG}/icon-scope-covers.svg`,
  scopeDoesnt: `${IMG}/scope-doesnt-cover.webp`,
  scopeDoesntIcon: `${IMG}/icon-scope-doesnt.svg`,
  latestEmpty: `${IMG}/latest-empty.webp`,
  evidenceBg: `${IMG}/evidence-bg.webp`,
  correctionsNotebook: `${IMG}/corrections-notebook.webp`,
  talvrinScreens: `${IMG}/talvrin-screens.webp`,
  talvrinInfo: `${IMG}/icon-talvrin-info.svg`,
  talvrinArrow: `${IMG}/icon-talvrin-arrow.svg`,
  boundaryBan: `${IMG}/icon-boundary-ban.svg`,
  questionBg: `${IMG}/question-bg.webp`,
  questionArrow: `${IMG}/icon-question-arrow.svg`,
  questionWarning: `${IMG}/icon-question-warning.svg`,
  faqDesk: `${IMG}/faq-desk.webp`,
  faqOpenIcon: `${IMG}/icon-faq-open.svg`,
  faqClosedIcon: `${IMG}/icon-faq-closed.svg`,
  publicationCoffee: `${IMG}/publication-coffee.webp`,
};
