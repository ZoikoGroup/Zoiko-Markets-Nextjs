const IMG = "/images/reports-and-publications";

export const HERO_ASSETS = {
  statusDot: `${IMG}/icon-hero-dot.svg`,
  arrow: `${IMG}/icon-hero-arrow.svg`,
  collageMain: `${IMG}/hero-collage-main.webp`,
  collageTop: `${IMG}/hero-collage-top.webp`,
  collageBottom: `${IMG}/hero-collage-bottom.webp`,
};

export const HERO_LIBRARY_STATUS = [
  { term: "Approved publications", details: "None yet" },
  { term: "Search and filters", details: "Appear with real inventory" },
  { term: "Downloads", details: "Only checked, accessible files" },
];

export const TASK_ROUTER_CARDS = [
  {
    eyebrow: "Researchers",
    title: "Find a publication",
    description: "Check what's available today",
    image: `${IMG}/task-researchers.webp`,
    icon: `${IMG}/icon-task-researchers.svg`,
    href: "#library",
  },
  {
    eyebrow: "Journalists and analysts",
    title: "Cite it accurately",
    description: "Title, date, version and link",
    image: `${IMG}/task-journalists.webp`,
    icon: `${IMG}/icon-task-journalists.svg`,
    href: "#citation",
  },
  {
    eyebrow: "Returning readers",
    title: "Check for corrections",
    description: "See what changed and when",
    image: `${IMG}/task-readers.webp`,
    icon: `${IMG}/icon-task-readers.svg`,
    href: "#corrections",
  },
  {
    eyebrow: "Assistive-technology users",
    title: "Read it your way",
    description: "HTML first, accessible files",
    image: `${IMG}/task-accessibility.webp`,
    icon: `${IMG}/icon-task-accessibility.svg`,
    href: "#formats",
  },
];

export const PUBLICATION_TYPES = [
  {
    title: "Corporate report",
    description:
      "How the company is organized, its mandate and its portfolio approach.",
    image: `${IMG}/type-corporate-report.webp`,
    imageAlt: "An empty boardroom with a long table and chairs",
    icon: `${IMG}/icon-type-corporate.svg`,
  },
  {
    title: "Research publication",
    description: "Longer analysis with clear sources, scope and an as-of date.",
    image: `${IMG}/type-research-pub.webp`,
    imageAlt: "A cup of coffee beside an open book on a marble table",
    icon: `${IMG}/icon-type-research.svg`,
  },
  {
    title: "Methodology note",
    description:
      "How data or analysis was produced, including its limitations.",
    image: `${IMG}/type-methodology-note.webp`,
    imageAlt: "An open notebook, a pencil and a phone on a white desk",
    icon: `${IMG}/icon-type-methodology.svg`,
  },
  {
    title: "Governance publication",
    description: "Policies and standards that explain how the company is run.",
    image: `${IMG}/type-governance-pub.webp`,
    imageAlt: "A hand signing a document at a desk",
    icon: `${IMG}/icon-type-governance.svg`,
  },
];

export const INSIGHTS_FIT_CARDS = [
  {
    category: "Insights Overview",
    title: "The starting point",
    status: "Page in preparation",
    active: false,
    image: `${IMG}/insights-fit-overview.webp`,
  },
  {
    category: "Perspectives",
    title: "Shorter viewpoints",
    status: "Page in preparation",
    active: false,
    image: `${IMG}/insights-fit-perspectives.webp`,
  },
  {
    category: "Reports & Publications",
    title: "Longer, sourced, versioned",
    status: "You are here",
    active: true,
    image: `${IMG}/insights-fit-reports.webp`,
  },
];

export const LIBRARY_LINKS = [
  {
    label: "Read about Zoiko Markets",
    href: "/about-us",
    icon: `${IMG}/icon-library-about.svg`,
  },
  {
    label: "Explore the Portfolio Overview",
    href: "/portfolio",
    icon: `${IMG}/icon-library-portfolio.svg`,
  },
  {
    label: "See our capital allocation approach",
    href: "/our-approach-overview",
    icon: `${IMG}/icon-library-capital.svg`,
  },
];

export const RECORD_ANATOMY_STEPS = [
  {
    step: "1",
    title: "Type and status",
    description:
      "Corporate report, research publication, methodology note or governance publication. Status is always written out, never shown by color alone.",
  },
  {
    step: "2",
    title: "Title",
    description: "The editor-approved title, exactly as it should be cited.",
  },
  {
    step: "3",
    title: "Publisher, date and version",
    description:
      "A verified corporate author, the original publication date and the current revision.",
  },
  {
    step: "4",
    title: "Summary and scope",
    description: "What it covers, and what it doesn't.",
  },
  {
    step: "5",
    title: "Methods and limits",
    description: "Sources, as-of date and known limitations.",
  },
  {
    step: "6",
    title: "Formats",
    description: "Shown only for real files that have passed every check.",
  },
  {
    step: "7",
    title: "Citation",
    description: "A ready-to-copy reference with a stable link.",
  },
];

export const CITATION_NOTES = [
  {
    icon: `${IMG}/icon-citation-check-1.svg`,
    text: "Cite the original publication date and the version you read",
  },
  {
    icon: `${IMG}/icon-citation-check-2.svg`,
    text: "Dates are stored in a standard format and shown in your local style",
  },
  {
    icon: `${IMG}/icon-citation-check-3.svg`,
    text: "No DOI, ISBN, peer-review or audit label unless one was actually assigned",
  },
];

export const METHODOLOGY_CARDS = [
  {
    badge: "Verified fact",
    badgeTone: "panache" as const,
    title: "Backed by a named source",
    description: "Linked to evidence that has been checked.",
  },
  {
    badge: "Analysis",
    badgeTone: "whisper" as const,
    title: "Reasoned from evidence",
    description: "Shows its method, scope and limitations.",
  },
  {
    badge: "Opinion",
    badgeTone: "raffia" as const,
    title: "A clearly marked viewpoint",
    description: "Never presented as fact or advice.",
  },
  {
    badge: "External evidence",
    badgeTone: "white" as const,
    title: "Someone else's data",
    description: "Credited, dated and used within its license.",
  },
];

export const CORRECTION_STATUSES = [
  {
    label: "Published",
    icon: `${IMG}/icon-status-published.svg`,
    description: "The current, approved version.",
    variant: "solid-purple" as const,
  },
  {
    label: "Corrected",
    icon: `${IMG}/icon-status-corrected.svg`,
    description: "Fixed, with a public summary of what changed.",
    variant: "solid-raffia" as const,
  },
  {
    label: "Superseded",
    icon: `${IMG}/icon-status-superseded.svg`,
    description: "Replaced by a newer version, which is linked.",
    variant: "soft-whisper" as const,
  },
  {
    label: "Withdrawn",
    icon: `${IMG}/icon-status-withdrawn.svg`,
    description: "Removed, with a clear reason. Never promoted.",
    variant: "dashed-gray" as const,
  },
];

export const FORMAT_FEATURES = [
  {
    icon: `${IMG}/icon-format-web.svg`,
    title: "Web page first",
    description:
      "Readable at 320px wide and at 400% zoom, with headings you can navigate.",
  },
  {
    icon: `${IMG}/icon-format-files.svg`,
    title: "Accessible files",
    description:
      "Tagged documents, with format, size and language shown only when verified.",
  },
  {
    icon: `${IMG}/icon-format-retry.svg`,
    title: "If a download fails",
    description: "You'll get a retry and the web version, never a dead link.",
  },
];

export const CLEAR_STATES = [
  {
    icon: `${IMG}/icon-state-nomatches.svg`,
    title: "No matches",
    description:
      "Your search stays in place, with one button to reset filters.",
  },
  {
    icon: `${IMG}/icon-state-superseded.svg`,
    title: "Superseded",
    description: "A link takes you to the version that replaced it.",
  },
  {
    icon: `${IMG}/icon-state-withdrawn.svg`,
    title: "Withdrawn",
    description: "A plain explanation of why, and a useful alternative.",
  },
  {
    icon: `${IMG}/icon-state-outage.svg`,
    title: "Temporary outage",
    description: "A retry, and never a false “no reports” message.",
  },
];

export const EDITORIAL_STEPS = [
  {
    step: "1",
    title: "Source check",
    description: "Every claim traced to evidence",
    accent: false,
  },
  {
    step: "2",
    title: "Editorial review",
    description: "Accuracy, clarity and labelling",
    accent: false,
  },
  {
    step: "3",
    title: "Legal and rights",
    description: "Claims, licensing and distribution",
    accent: false,
  },
  {
    step: "4",
    title: "Accessibility",
    description: "Page and files checked",
    accent: false,
  },
  {
    step: "5",
    title: "Publish and monitor",
    description: "Reviewed, corrected or withdrawn as needed",
    accent: true,
  },
];

export const BOUNDARY_PILLS = [
  "Corporate information only",
  "No personalized investment advice",
  "No trade execution or brokerage",
  "No subscription or newsletter yet",
];

export const FAQ_ITEMS = [
  {
    question: "Are there any reports I can read or download?",
    answer:
      "Not yet. No publications have been approved for this library. When one is, it will appear in the library with its full record.",
    defaultOpen: true,
  },
  {
    question: "Why can't I search or filter?",
    answer:
      "Search and filters will be added once there are enough approved publications for them to help. A search box over an empty library wouldn't.",
    defaultOpen: true,
  },
  {
    question: "How is this different from Perspectives?",
    answer:
      "Perspectives are shorter viewpoints. Reports are longer, sourced and versioned, with a citation and correction history.",
    defaultOpen: true,
  },
  {
    question: "How will corrections be handled?",
    answer:
      "Whenever a published item is updated, its status label, public summary of what changed, and version history will be shown near the title and any download.",
    defaultOpen: false,
  },
  {
    question: "Can I subscribe for new publications?",
    answer:
      "No subscription or publication alert service is active yet. Approved publications will appear directly in the library once released.",
    defaultOpen: false,
  },
  {
    question: "Is this investment advice?",
    answer:
      "No. Publications on Zoiko Markets are educational corporate information and never provide personalized investment advice or trade execution services.",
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
    eyebrow: "Insights · 02",
    title: "Perspectives",
    caption: "Page in preparation",
    image: `${IMG}/related-perspectives.webp`,
    href: null as string | null,
  },
  {
    eyebrow: "Our Approach",
    title: "Capital Allocation",
    caption: "Three lenses behind resource choices",
    image: `${IMG}/related-capital-allocation.webp`,
    href: "/our-approach-overview",
  },
  {
    eyebrow: "Portfolio",
    title: "Portfolio Overview",
    caption: "The businesses and the mandate",
    image: `${IMG}/related-portfolio-overview.webp`,
    href: "/portfolio",
  },
];

export const SECTION_ASSETS = {
  libraryEmpty: `${IMG}/library-empty.webp`,
  libraryFeatured: `${IMG}/icon-library-featured.svg`,
  librarySearch: `${IMG}/icon-library-search.svg`,
  citationDesk: `${IMG}/citation-desk.webp`,
  copyPatternIcon: `${IMG}/icon-copy-pattern.svg`,
  methodologyBg: `${IMG}/methodology-bg.webp`,
  methodologyInfo: `${IMG}/icon-methodology-info.svg`,
  correctionsNotebook: `${IMG}/corrections-notebook.webp`,
  formatsSofa: `${IMG}/formats-sofa.webp`,
  editorialOffice: `${IMG}/editorial-office.webp`,
  boundaryBan: `${IMG}/icon-boundary-ban.svg`,
  nextStepsBg: `${IMG}/next-steps-bg.webp`,
  conversionArrow: `${IMG}/icon-conversion-arrow.svg`,
  conversionWarning: `${IMG}/icon-conversion-warning.svg`,
  faqDesk: `${IMG}/faq-desk.webp`,
  faqOpenIcon: `${IMG}/icon-faq-open.svg`,
  faqClosedIcon: `${IMG}/icon-faq-closed.svg`,
  publicationTea: `${IMG}/publication-tea.webp`,
};
