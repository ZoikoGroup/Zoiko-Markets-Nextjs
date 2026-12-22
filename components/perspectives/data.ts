const IMG = "/images/perspectives";

export const HERO_ASSETS = {
  info: `${IMG}/icon-hero-info.svg`,
  arrow: `${IMG}/icon-hero-arrow.svg`,
};

export const FAN_TOPICS = [
  {
    number: "01",
    title: "Market intelligence",
    href: "/market-intelligence",
    image: `${IMG}/fan-01-market-intelligence.webp`,
    rotateClass: "lg:-rotate-[12deg] lg:translate-y-[28px] lg:z-10",
  },
  {
    number: "02",
    title: "Financial data",
    href: "/financial-data",
    image: `${IMG}/fan-02-financial-data.webp`,
    rotateClass: "lg:-rotate-[8deg] lg:translate-y-[12px] lg:z-20",
  },
  {
    number: "03",
    title: "Workflow technology",
    href: "/trading-and-workflow-technology",
    image: `${IMG}/fan-03-workflow-technology.webp`,
    rotateClass: "lg:-rotate-[4deg] lg:translate-y-[4px] lg:z-30",
  },
  {
    number: "04",
    title: "Connectivity",
    href: "/market-connectivity",
    image: `${IMG}/fan-04-connectivity.webp`,
    rotateClass: "lg:rotate-0 lg:translate-y-0 lg:z-40",
  },
  {
    number: "05",
    title: "Infrastructure",
    href: "/market-technology",
    image: `${IMG}/fan-05-infrastructure.webp`,
    rotateClass: "lg:rotate-[4deg] lg:translate-y-[4px] lg:z-30",
  },
  {
    number: "06",
    title: "Governance",
    href: "/our-approach-overview",
    image: `${IMG}/fan-06-governance.webp`,
    rotateClass: "lg:rotate-[8deg] lg:translate-y-[12px] lg:z-20",
  },
  {
    number: "07",
    title: "Evidence provenance",
    href: "/talvrin",
    image: `${IMG}/fan-07-evidence-provenance.webp`,
    rotateClass: "lg:rotate-[12deg] lg:translate-y-[28px] lg:z-10",
  },
];

export const CLASSIFICATION_CARDS = [
  {
    eyebrow: "You are here",
    title: "Perspectives",
    description:
      "Corporate viewpoints and educational commentary from Zoiko Markets.",
    image: `${IMG}/class-perspectives.webp`,
    imageAlt: "A person standing on a clifftop looking out over the sea",
    active: true,
    ctaLabel: null as string | null,
    ctaHref: null as string | null,
  },
  {
    eyebrow: "Reports & Publications",
    title: "Research and reports",
    description: "Longer, sourced, versioned publications.",
    image: `${IMG}/class-reports.webp`,
    imageAlt: "A cup of coffee beside an open book",
    active: false,
    ctaLabel: "Go to Reports & Publications",
    ctaHref: "/reports-and-publications",
  },
  {
    eyebrow: "Company news",
    title: "Announcements",
    description: "Corporate updates. Not published on this page.",
    image: `${IMG}/class-news.webp`,
    imageAlt: "People watching a presentation in a meeting room",
    active: false,
    ctaLabel: null as string | null,
    ctaHref: null as string | null,
  },
];

export const LIBRARY_LINKS = [
  {
    label: "Explore our approach",
    href: "/our-approach-overview",
    icon: `${IMG}/icon-library-approach.svg`,
  },
  {
    label: "Market Intelligence focus area",
    href: "/market-intelligence",
    icon: `${IMG}/icon-library-intel.svg`,
  },
  {
    label: "Reports & Publications",
    href: "/reports-and-publications",
    icon: `${IMG}/icon-library-reports.svg`,
  },
];

export const TOPIC_CARDS = [
  {
    number: "01",
    title: "Market intelligence",
    description:
      "How can signals be read without overstating what they mean?",
    cta: "Market Intelligence",
    href: "/market-intelligence",
    image: `${IMG}/topic-01-market-intelligence.webp`,
    imageAlt: "Monitors glowing on a desk in a dark room",
    arrowIcon: `${IMG}/icon-topic-arrow-01.svg`,
    spanClass: "md:col-span-2 md:row-span-2 min-h-[340px] md:min-h-[574px]",
    featured: true,
  },
  {
    number: "02",
    title: "Financial data",
    description: "What makes data trustworthy enough to rely on?",
    cta: "Financial Data",
    href: "/financial-data",
    image: `${IMG}/topic-02-financial-data.webp`,
    imageAlt: "Hands typing on a laptop on a white desk",
    arrowIcon: `${IMG}/icon-topic-arrow-02.svg`,
    spanClass: "min-h-[280px]",
    featured: false,
  },
  {
    number: "03",
    title: "Workflow technology",
    description: "Where does software genuinely save professionals time?",
    cta: "Trading & Workflow Technology",
    href: "/trading-and-workflow-technology",
    image: `${IMG}/topic-03-workflow-technology.webp`,
    imageAlt: "A team working together at desks in a bright office",
    arrowIcon: `${IMG}/icon-topic-arrow-03.svg`,
    spanClass: "min-h-[280px]",
    featured: false,
  },
  {
    number: "04",
    title: "Connectivity",
    description: "How do systems connect without creating hidden fragility?",
    cta: "Market Connectivity",
    href: "/market-connectivity",
    image: `${IMG}/topic-04-connectivity.webp`,
    imageAlt: "Blurred city lights reflected in dark water at night",
    arrowIcon: `${IMG}/icon-topic-arrow-04.svg`,
    spanClass: "min-h-[280px]",
    featured: false,
  },
  {
    number: "05",
    title: "Infrastructure",
    description: "What does durable market infrastructure need?",
    cta: "Market Technology",
    href: "/market-technology",
    image: `${IMG}/topic-05-infrastructure.webp`,
    imageAlt: "City towers seen from above",
    arrowIcon: `${IMG}/icon-topic-arrow-05.svg`,
    spanClass: "min-h-[280px]",
    featured: false,
  },
  {
    number: "06",
    title: "Governance",
    description: "How do good decisions stay explainable later?",
    cta: "Strategic Governance",
    href: "/our-approach-overview",
    image: `${IMG}/topic-06-governance.webp`,
    imageAlt: "A grand hall with an ornate gilded ceiling",
    arrowIcon: `${IMG}/icon-topic-arrow-06.svg`,
    spanClass: "min-h-[280px]",
    featured: false,
  },
  {
    number: "07",
    title: "Evidence provenance",
    description:
      "Can every number be traced back to where it came from? Talvrin is being built around source-linked evidence, traceable calculations and change monitoring.",
    cta: "Talvrin: Flagship Business",
    href: "/talvrin",
    image: `${IMG}/topic-07-evidence-provenance.webp`,
    imageAlt: "Hands holding an open book beside a cup of coffee",
    arrowIcon: `${IMG}/icon-topic-arrow-07.svg`,
    spanClass: "md:col-span-2 lg:col-span-3 min-h-[280px]",
    featured: false,
  },
];

export const AUDIENCE_CARDS = [
  {
    audience: "Institutional readers",
    title: "The thesis, without the hype",
    description:
      "Check the content type and date, then follow the link to the company mandate.",
    linkLabel: "Portfolio Overview",
    href: "/portfolio",
    image: `${IMG}/audience-institutional.webp`,
    imageAlt: "A bright office with a grey chair at a desk",
    arrowIcon: `${IMG}/icon-audience-arrow-01.svg`,
  },
  {
    audience: "Research and data professionals",
    title: "Sources and limits",
    description:
      "Every perspective will show its sources, their dates and known limitations.",
    linkLabel: "How sources are shown",
    href: "#sources",
    image: `${IMG}/audience-researchers.webp`,
    imageAlt: "People taking handwritten notes around a table",
    arrowIcon: `${IMG}/icon-audience-arrow-02.svg`,
  },
  {
    audience: "Founders and partners",
    title: "Fit with our mandate",
    description:
      "Perspectives explain our thinking. Partnership routes are separate and gated.",
    linkLabel: "Strategic Partnerships",
    href: "/strategic-partnership",
    image: `${IMG}/audience-founders.webp`,
    imageAlt: "A team meeting around a table with laptops",
    arrowIcon: `${IMG}/icon-audience-arrow-03.svg`,
  },
  {
    audience: "Journalists and media",
    title: "Who is speaking",
    description:
      "Each perspective names the entity it speaks for. No individual is quoted without approval.",
    linkLabel: "Attribution policy",
    href: "#sources",
    image: `${IMG}/audience-media.webp`,
    imageAlt: "People around a table, one filming with a phone on a small tripod",
    arrowIcon: `${IMG}/icon-audience-arrow-04.svg`,
  },
];

export const EDITORIAL_LAYERS = [
  {
    layer: "Layer 1",
    title: "Source evidence",
    description: "What a named source says, with its date",
    variant: "white" as const,
  },
  {
    layer: "Layer 2",
    title: "Interpretation",
    description: "What we think it means, and why",
    variant: "whisper" as const,
  },
  {
    layer: "Layer 3",
    title: "Forward-looking idea",
    description: "Where it could go. Clearly marked as uncertain",
    variant: "raffia" as const,
  },
];

export const SOURCE_CARDS = [
  {
    icon: `${IMG}/icon-source-notes.svg`,
    title: "Source notes",
    description:
      "Each material claim links to its source, with the source’s date and license.",
  },
  {
    icon: `${IMG}/icon-source-limits.svg`,
    title: "Limits and uncertainty",
    description: "What the evidence can’t tell us is stated, not hidden.",
  },
  {
    icon: `${IMG}/icon-source-speaker.svg`,
    title: "Who is speaking",
    description:
      "Views are attributed to Zoiko Markets. Individual authors appear only once their identity is approved.",
  },
  {
    icon: `${IMG}/icon-source-ai.svg`,
    title: "AI assistance",
    description:
      "If AI materially helped, we say so. A human editor reviews and is accountable. AI is never treated as a source.",
  },
];

export const ANATOMY_LEFT_ITEMS = [
  {
    step: "1",
    title: "Content type",
    description: "Perspective, clearly labelled",
  },
  {
    step: "2",
    title: "Headline and summary",
    description: "Wraps in full, never cut off",
  },
  {
    step: "3",
    title: "Real dates",
    description: "First published and last updated",
  },
];

export const ANATOMY_RIGHT_ITEMS = [
  {
    step: "4",
    title: "Corrections",
    description: "Visible near the headline",
  },
  {
    step: "5",
    title: "Source list",
    description: "Dated, licensed, linked",
  },
  {
    step: "6",
    title: "Scope note",
    description: "What it is, and isn’t",
  },
];

export const CORRECTION_STATES = [
  {
    label: "Updated",
    icon: `${IMG}/icon-status-updated.svg`,
    description: "New information added. The original argument stands.",
    variant: "soft-whisper" as const,
  },
  {
    label: "Corrected",
    icon: `${IMG}/icon-status-corrected.svg`,
    description: "A material error fixed, with a summary of what changed.",
    variant: "solid-raffia" as const,
  },
  {
    label: "Withdrawn",
    icon: `${IMG}/icon-status-withdrawn.svg`,
    description:
      "No longer stands. A notice explains why, and it’s removed from listings.",
    variant: "dashed-gray" as const,
  },
];

export const BOUNDARY_PILLS = [
  "Give personalized investment advice",
  "Recommend trades",
  "Invent authors, quotes or dates",
  "Imply a live product or service",
];

export const FAQ_ITEMS = [
  {
    question: "What is a perspective?",
    answer:
      "A corporate viewpoint from Zoiko Markets on markets-related systems and ideas, labelled and sourced. It isn’t news or a formal report.",
    defaultOpen: true,
  },
  {
    question: "Is a perspective investment advice?",
    answer:
      "No. Perspectives are educational corporate commentary. They don’t recommend securities, trades or strategies.",
    defaultOpen: true,
  },
  {
    question: "Why aren’t there any perspectives yet?",
    answer:
      "None has been approved for publication. We’d rather show an honest empty library than fill it with placeholders.",
    defaultOpen: true,
  },
  {
    question: "Where are reports?",
    answer:
      "Longer-form corporate reports, research publications and methodology materials live in Reports & Publications.",
    defaultOpen: false,
  },
  {
    question: "How are corrections handled?",
    answer:
      "Every material change is labelled as Updated, Corrected, or Withdrawn near the headline with its date and a clear summary of what changed.",
    defaultOpen: false,
  },
  {
    question: "Who writes perspectives? Is AI used?",
    answer:
      "Views are attributed to Zoiko Markets, with individual authors named only once approved. If AI tools materially assist, that is disclosed and a human editor stays accountable.",
    defaultOpen: false,
  },
  {
    question: "Can I subscribe to updates?",
    answer:
      "Email updates are not yet available and will open only with clear consent and a working unsubscribe mechanism.",
    defaultOpen: false,
  },
];

export const RELATED_PATHWAYS = [
  {
    eyebrow: "Insights · 01",
    title: "Insights Overview",
    caption: "Page in preparation",
    image: `${IMG}/related-insights-overview.webp`,
    href: null as string | null,
  },
  {
    eyebrow: "Insights · 03",
    title: "Reports & Publications",
    caption: "Longer, sourced, versioned",
    image: `${IMG}/related-reports.webp`,
    href: "/reports-and-publications",
  },
  {
    eyebrow: "Company",
    title: "About Zoiko Markets",
    caption: "Who we are and our mandate",
    image: `${IMG}/related-about.webp`,
    href: "/about-us",
  },
  {
    eyebrow: "Our Approach",
    title: "Strategic Governance",
    caption: "How decisions are governed",
    image: `${IMG}/related-governance.webp`,
    href: "/our-approach-overview",
  },
];

export const SECTION_ASSETS = {
  classArrow: `${IMG}/icon-class-arrow.svg`,
  classAdvice: `${IMG}/icon-class-advice.svg`,
  libraryBg: `${IMG}/library-bg.webp`,
  gateFeatured: `${IMG}/icon-gate-featured.svg`,
  gateSearch: `${IMG}/icon-gate-search.svg`,
  standardsBg: `${IMG}/standards-bg.webp`,
  sourcesDesk: `${IMG}/sources-desk.webp`,
  correctionsTeam: `${IMG}/corrections-team.webp`,
  boundaryBan: `${IMG}/icon-boundary-ban.svg`,
  contactBg: `${IMG}/contact-bg.webp`,
  contactArrow: `${IMG}/icon-contact-arrow.svg`,
  contactWarning: `${IMG}/icon-contact-warning.svg`,
  faqDesk: `${IMG}/faq-desk.webp`,
  faqOpenIcon: `${IMG}/icon-faq-open.svg`,
  faqClosedIcon: `${IMG}/icon-faq-closed.svg`,
  publicationTea: `${IMG}/publication-tea.webp`,
};
