export const IMAGES = "/images/market-intelligence";

export const ANCHORS = {
  whyEvidence: "why-evidence",
  pillars: "pillars",
  evidenceProvenance: "evidence-provenance",
  monitoring: "monitoring",
  workflows: "workflows",
  humanAi: "human-ai",
  dataRights: "data-rights",
  integration: "integration",
  talvrin: "talvrin",
  evidenceRegister: "evidence-register",
  rolePathways: "role-pathways",
  faq: "faq",
  conversion: "conversion",
} as const;

export const HERO_FRAGMENTED_CARDS = [
  {
    title: "Filing excerpt",
    question: "Source?",
    provenance: "Source: v2",
    image: `${IMAGES}/hero-card-01.webp`,
    style: { left: "2.66%", top: "5.59%", width: "44.67%", height: "38.46%" },
    rotateClass: "-rotate-[4deg]",
    zClass: "z-[11]",
    imgAspect: "h-[78%]",
    tagStyle: { left: "64.6%", top: "-3.6%" },
  },
  {
    title: "Dataset extract",
    question: "Date?",
    provenance: "Date: 2026-03-02",
    image: `${IMAGES}/hero-card-02.webp`,
    style: { left: "49.93%", top: "2.87%", width: "44.13%", height: "37.90%" },
    rotateClass: "rotate-[3deg]",
    zClass: "z-[13]",
    imgAspect: "h-[78%]",
    tagStyle: { left: "46%", top: "-4%" },
  },
  {
    title: "Event calendar",
    question: "Version?",
    provenance: "Version: v1.2",
    image: `${IMAGES}/hero-card-03.webp`,
    style: { left: "53.21%", top: "41.5%", width: "43.58%", height: "37.32%" },
    rotateClass: "-rotate-[2.5deg]",
    zClass: "z-[12]",
    imgAspect: "h-[78%]",
    tagStyle: { left: "56%", top: "-5.5%" },
  },
  {
    title: "Screen capture",
    question: "Still current?",
    provenance: "Verified",
    image: `${IMAGES}/hero-card-04.webp`,
    style: { left: "2.07%", top: "65.05%", width: "41.85%", height: "35.53%" },
    rotateClass: "rotate-[3.5deg]",
    zClass: "z-[11]",
    imgAspect: "h-[77%]",
    tagStyle: { left: "57.8%", top: "-5.2%" },
  },
  {
    title: "Archive copy",
    question: "Allowed to reuse?",
    provenance: "Rights checked",
    image: `${IMAGES}/hero-card-05.webp`,
    style: { left: "47.40%", top: "62.31%", width: "45.19%", height: "39.01%" },
    rotateClass: "-rotate-[3deg]",
    zClass: "z-[14]",
    imgAspect: "h-[79%]",
    tagStyle: { left: "48%", top: "-0.5%" },
  },
  {
    title: "Analyst notes",
    question: "Who wrote this?",
    provenance: "Reviewed",
    image: `${IMAGES}/hero-card-06.webp`,
    style: { left: "10.78%", top: "35.75%", width: "42.44%", height: "36.14%" },
    rotateClass: "rotate-[2deg]",
    zClass: "z-[15]",
    imgAspect: "h-[77%]",
    tagStyle: { left: "53.5%", top: "-4%" },
  },
] as const;

export const HERO_TRACEABLE_RECORDS = [
  { title: "Filing excerpt", badge: "Source: v2", meta: "Annual report · Sec. 4" },
  { title: "Dataset extract", badge: "Date: 2026-03-02", meta: "Timestamped snapshot" },
  { title: "Event calendar", badge: "Version: v1.2", meta: "Revision history kept" },
  { title: "Screen capture", badge: "Verified", meta: "Checked against source" },
  { title: "Archive copy", badge: "Rights checked", meta: "License scope logged" },
  { title: "Analyst notes", badge: "Reviewed", meta: "Role & rationale linked" },
] as const;

export const CAPABILITY_LEGEND_ITEMS = [
  {
    pill: "Strategic focus",
    variant: "amber" as const,
    description: "Where Zoiko Markets intends to\nbuild. Source: Zoiko Markets'\npublished About page.",
    isThisPage: true,
    padClass: "p-[18px]",
  },
  {
    pill: "Designed concept",
    variant: "purple" as const,
    description: "An approved plan or design. Still\nnot proof that anything is available.",
    isThisPage: false,
    padClass: "px-[18px] pt-[18.37px] pb-[40.4px]",
  },
  {
    pill: "Verified offering",
    variant: "green" as const,
    description: "Needs signed evidence, a release\nowner and a market scope. Nothing\nhere yet.",
    isThisPage: false,
    padClass: "p-[18px]",
  },
] as const;

export const AUDIENCE_JOBS = [
  {
    role: "Researchers and analysts",
    question: '"Can I stop rebuilding the\nsame research from\nscratch?"',
    linkLabel: "See the provenance model",
    href: `#${ANCHORS.evidenceProvenance}`,
    image: `${IMAGES}/audience-01.webp`,
    alt: "A researcher writing notes beside a stack of books in a café",
  },
  {
    role: "Institutions",
    question: '"How would intelligence\nconnect to how we\noperate?"',
    linkLabel: "See integration principles",
    href: `#${ANCHORS.integration}`,
    image: `${IMAGES}/audience-02.webp`,
    alt: "A glass-walled meeting room in a dark office",
  },
  {
    role: "Data and licensing teams",
    question: '"Can we rely on this data,\nand may we share it?"',
    linkLabel: "See data rights and coverage",
    href: `#${ANCHORS.dataRights}`,
    image: `${IMAGES}/audience-03.webp`,
    alt: "A desktop computer, keyboard and trackpad on a wooden desk",
  },
  {
    role: "Partners and founders",
    question: '"Where could a\ncollaboration or business\nfit?"',
    linkLabel: "See role pathways",
    href: `#${ANCHORS.rolePathways}`,
    image: `${IMAGES}/audience-04.webp`,
    alt: "Two people talking in a bright meeting space",
  },
] as const;

export const PROBLEM_POINTS = [
  {
    badge: { left: "18%", top: "22%" },
    title: "Fragmented sources",
    description: "Filings, data products, documents and notes live in different\nplaces and formats.",
  },
  {
    badge: { left: "64%", top: "16%" },
    title: "Stale context",
    description: "Information changes after it's collected, and copies rarely say\nwhen they were taken.",
  },
  {
    badge: { left: "30%", top: "54%" },
    title: "Opaque reasoning",
    description: "Conclusions arrive without the evidence, method or reviewer\nbehind them.",
  },
  {
    badge: { left: "72%", top: "48%" },
    title: "Repeated work",
    description: "Teams rebuild the same research because earlier work can't be\nchecked or reused.",
  },
] as const;

export const FIVE_CAPABILITIES = [
  {
    number: "01",
    title: "Source discovery",
    description: "Finding the primary\nsources that matter for a\nquestion.",
    image: `${IMAGES}/pillar-01.webp`,
    href: `#${ANCHORS.whyEvidence}`,
  },
  {
    number: "02",
    title: "Evidence linking",
    description: "Keeping each claim\nattached to its source and\nmethod.",
    image: `${IMAGES}/pillar-02.webp`,
    href: `#${ANCHORS.evidenceProvenance}`,
  },
  {
    number: "03",
    title: "Monitoring",
    description: "Noticing when sources\nchange, then checking\nwhat it means.",
    image: `${IMAGES}/pillar-03.webp`,
    href: `#${ANCHORS.monitoring}`,
  },
  {
    number: "04",
    title: "Research workflows",
    description: "Repeatable steps that\nothers can follow and\ncheck.",
    image: `${IMAGES}/pillar-04.webp`,
    href: `#${ANCHORS.workflows}`,
  },
  {
    number: "05",
    title: "Decision support",
    description: "Reviewed context for\npeople who stay\naccountable.",
    image: `${IMAGES}/pillar-05.webp`,
    href: `#${ANCHORS.humanAi}`,
  },
] as const;

export const PROVENANCE_CHAIN = [
  {
    label: "Source record",
    title: "Annual report, Example\nHoldings",
    fields: [
      { term: "Publisher", value: "Example Holdings (fictional)", isSample: false },
      { term: "Retrieved", value: "2026-03-02", isSample: true },
      { term: "Rights", value: "Reuse to be confirmed", isSample: false },
    ],
    highlighted: false,
  },
  {
    label: "Extracted\nobservation",
    title: "Pointer to section 4,\nparagraph 2",
    fields: [
      { term: "Parser", value: "v0.4", isSample: true },
      { term: "Confidence", value: "Needs a manual check", isSample: false },
    ],
    highlighted: false,
  },
  {
    label: "Method",
    title: "Compared with prior-\nyear report",
    fields: [
      { term: "Method", value: "Comparison v1", isSample: false },
      { term: "Limits", value: "Wording changes only", isSample: false },
    ],
    highlighted: false,
  },
  {
    label: "Reviewer",
    title: "Research reviewer",
    fields: [
      { term: "Role", value: "Analyst, not a named person", isSample: false },
      { term: "Status", value: "Reviewed", isSample: false },
    ],
    highlighted: false,
  },
  {
    label: "Versioned output",
    title: "Research note, v1.2",
    fields: [
      { term: "Evidence refs", value: "3 linked records", isSample: false },
      { term: "Last reviewed", value: "2026-03-03", isSample: true },
    ],
    highlighted: true,
  },
] as const;

export const MONITORING_STEPS = [
  { step: "1", title: "Capture baseline", description: "Record the source as it\nstands, with time and\nversion.", active: false },
  { step: "2", title: "Detect change", description: "Compare a new version\nagainst the baseline.", active: false },
  { step: "3", title: "Verify", description: "A person confirms the\nchange is real and correctly\nread.", active: true },
  { step: "4", title: "Classify", description: "Decide whether the change\nis material, with reasons.", active: false },
  { step: "5", title: "Communicate", description: "Share through a controlled,\napproved channel.", active: false },
] as const;

export type ChangeTabKey = "detected" | "verified" | "classified";

export const CHANGE_TAB_PANELS: Record<
  ChangeTabKey,
  {
    tabLabel: string;
    pillLabel: string;
    pillVariant: "neutral" | "amber" | "purple";
    note: string;
  }
> = {
  detected: {
    tabLabel: "Detected",
    pillLabel: "Detected, not verified",
    pillVariant: "neutral",
    note: "A wording difference was found automatically. It hasn't been checked, so it isn't treated as a confirmed event.",
  },
  verified: {
    tabLabel: "Verified",
    pillLabel: "Verified by reviewer",
    pillVariant: "amber",
    note: "A reviewer confirmed the revision between v1 and v2 in the primary source, with page and paragraph references attached.",
  },
  classified: {
    tabLabel: "Classified",
    pillLabel: "Classified · scope change",
    pillVariant: "purple",
    note: "Categorized as a stated regional expansion revision with rationale recorded. Informational classification only.",
  },
};

export const WORKFLOW_TABS = [
  {
    num: "01",
    label: "Screen",
    description:
      "Scope the question and choose which sources\nare relevant, recording why each was included\nor left out.",
    keptText: "scope note, source list,\ninclusion reasons",
  },
  {
    num: "02",
    label: "Compare",
    description:
      "Line up filings, snapshots, and prior versions\nside by side so wording shifts and restatements\nstand out.",
    keptText: "baseline snapshot, diff log,\nsource pointers",
  },
  {
    num: "03",
    label: "Annotate",
    description:
      "Attach structured notes, assumptions, and open\nquestions directly to the underlying paragraph\nor record.",
    keptText: "observation pointers, reviewer\nrole, confidence tag",
  },
  {
    num: "04",
    label: "Reproduce",
    description:
      "Package the inputs, method version, and\nassumptions together so another analyst can\nre-run the path.",
    keptText: "pinned source versions, method\nversion, limits",
  },
  {
    num: "05",
    label: "Share",
    description:
      "Distribute only where entitlement and license\nterms allow, keeping provenance and disclaimers\nintact.",
    keptText: "entitlement check, audit trail,\nlimitations note",
  },
] as const;

export const AI_BOUNDARIES = {
  may: [
    "Suggest sources worth reading",
    "Draft a summary, labeled as a\ndraft",
    "Flag possible changes for review",
  ],
  mayNot: [
    "Replace the primary source",
    "Publish without human review",
    "Make investment\nrecommendations",
  ],
} as const;

export const GOVERNANCE_RIGHTS_CARDS = [
  { icon: "key" as const, title: "Licenses", description: "Which sources may be used, and how.", status: "Not established" },
  { icon: "users" as const, title: "Entitlements", description: "Who may see which information.", status: "Not established" },
  { icon: "target" as const, title: "Market and asset scope", description: "Which markets and instruments are\ncovered.", status: "Unknown" },
  { icon: "refresh" as const, title: "Latency", description: "How quickly information arrives.", status: "No real-time claim" },
  { icon: "ban" as const, title: "Source withdrawal", description: "What happens when a source is\nremoved.", status: "Marked as withdrawn" },
  { icon: "link" as const, title: "Redistribution", description: "Whether outputs may be shared onward.", status: "Never assumed" },
] as const;

export const INTEGRATION_STEPS = [
  { code: "A", title: "The source system stays authoritative", description: "Copies point back to the original; they never replace it." },
  { code: "B", title: "Access is permissioned", description: "Each handoff respects the entitlements of the person receiving it." },
  { code: "C", title: "Audit context travels with the data", description: "Source, method and review status move together." },
] as const;

export const EVIDENCE_REGISTER_ROWS = [
  {
    claim: "Market intelligence is a strategic focus of\nZoiko Markets",
    source: "About\npage",
    review: "Pending",
    state: "Source-derived",
    stateVariant: "green" as const,
  },
  {
    claim: "The mandate covers source traceability,\nmonitoring, reproducibility and governed\nAI",
    source: "About\npage",
    review: "Pending",
    state: "Source-derived",
    stateVariant: "green" as const,
  },
  {
    claim: "Talvrin is being built around traceable\nevidence and change monitoring",
    source: "Homepage",
    review: "Pending",
    state: "Source-derived",
    stateVariant: "green" as const,
  },
  {
    claim: "A market intelligence service is available\nto customers",
    source: "None",
    review: "—",
    state: "Not verified",
    stateVariant: "neutral" as const,
  },
  {
    claim: "Licensed market-data access or real-\ntime coverage",
    source: "None",
    review: "—",
    state: "Not verified",
    stateVariant: "neutral" as const,
  },
] as const;

export const ROLE_PATHWAYS = [
  { role: "Researchers", label: "Evidence provenance, on this page", href: `#${ANCHORS.evidenceProvenance}`, inPrep: false },
  { role: "Institutions", label: "Financial Markets: scope and boundaries", href: "/our-approach#focus-areas", inPrep: false },
  { role: "Data teams", label: "Financial Data", href: "/financial-data", inPrep: true },
  { role: "Partners", label: "How partnership conversations will work", href: `#${ANCHORS.conversion}`, inPrep: false },
  { role: "Founders", label: "Portfolio Admission Criteria", href: "/portfolio-mandate", inPrep: false },
] as const;

export const MI_FAQS = [
  {
    question: "What is market intelligence?",
    answer:
      "Market intelligence is the organized process of discovering, interpreting and\nmonitoring relevant market information. Its quality improves when the evidence\nand methods behind it can be checked by someone else.",
  },
  {
    question: "What is evidence-linked market intelligence?",
    answer:
      "It is research where every statement retains pointers back to its primary source record, retrieval timestamp, comparison or extraction method, and human review status.",
  },
  {
    question: "Does Zoiko Markets offer market intelligence to customers today?",
    answer:
      "No. Market intelligence is described here as a strategic focus area within the Zoiko Markets mandate. Any future customer-facing service depends on verified operating-brand availability.",
  },
  {
    question: "How is market monitoring different from investment advice?",
    answer:
      "Monitoring tracks and verifies changes across primary documents and records without recommending transactions, allocations, or market positions.",
  },
  {
    question: "What is the relationship to Talvrin?",
    answer:
      "Talvrin is the confirmed flagship trading name within Zoiko Markets, being developed as a product concept around evidence-linked public-markets research and change monitoring. It is not a separate subsidiary.",
  },
  {
    question: "Can I access real-time data or an API?",
    answer:
      "No. No API, bulk export, real-time feed, or licensed market-data subscription is registered, approved, or available through this page.",
  },
  {
    question: "How does AI fit into market intelligence?",
    answer:
      "AI-assisted summarization may help surface candidate sources, label drafts, and flag changes for inspection, while people remain accountable and review every output before publication.",
  },
  {
    question: "Can my organization collaborate with Zoiko Markets?",
    answer:
      "Institutional and partnership discussions are planned to open only through a verified, privacy-reviewed inquiry channel; no commitment or timeline is implied here.",
  },
] as const;

export const MI_RELATED_AREAS = [
  {
    eyebrow: "Intelligence & Data · 01",
    title: "Financial Markets",
    description: "Scope, ecosystem and boundaries",
    image: `${IMAGES}/related-01.webp`,
    href: "/our-approach#focus-areas",
    inPrep: false,
  },
  {
    eyebrow: "Intelligence & Data · 03",
    title: "Financial Data",
    description: "Page in preparation",
    image: `${IMAGES}/related-02.webp`,
    href: "/financial-data",
    inPrep: true,
  },
  {
    eyebrow: "Intelligence & Data · 04",
    title: "Research & Discovery",
    description: "Page in preparation",
    image: `${IMAGES}/related-03.webp`,
    href: "/research-and-discovery",
    inPrep: true,
  },
  {
    eyebrow: "Intelligence & Data · 05",
    title: "Decision Infrastructure",
    description: "Page in preparation",
    image: `${IMAGES}/related-04.webp`,
    href: null,
    inPrep: true,
  },
] as const;

export const EDITORIAL_TRUST_FIELDS = [
  {
    term: "Status",
    value: "Draft, not approved for publication",
    isPill: true,
    colClass: "lg:w-[286.83px]",
    padClass: "pb-[24px] lg:pb-[57.75px]",
  },
  {
    term: "Last verified",
    value: "Not yet verified",
    isPill: false,
    colClass: "lg:w-[183.05px]",
    padClass: "pb-[24px] lg:pb-[62px]",
  },
  {
    term: "Content owner",
    value: "To be named before\nrelease",
    isPill: false,
    colClass: "lg:w-[183.06px]",
    padClass: "pb-[24px] lg:pb-[38px]",
  },
  {
    term: "Corrections",
    value: "A correction contact\nwill be listed once\nit's staffed",
    isPill: false,
    colClass: "lg:w-[183.06px]",
    padClass: "pb-[14px]",
  },
] as const;
