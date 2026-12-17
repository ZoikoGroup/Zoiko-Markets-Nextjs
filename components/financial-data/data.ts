export const IMAGES = "/images/financial-data";

export const ANCHORS = {
  sourceRights: "source-rights",
  normalization: "normalization",
  provenance: "provenance",
  derivedAnalytics: "derived-analytics",
  entitlements: "entitlements",
  talvrin: "talvrin",
  governance: "governance",
  partnerConversion: "partner-conversion",
} as const;

export const CLAIM_LEGEND_ITEMS = [
  {
    pill: "Strategic focus",
    variant: "amber" as const,
    description: "Source: Zoiko Markets' published About\npage. Evidence date: pending review.",
    isThisPage: true,
  },
  {
    pill: "Designed concept",
    variant: "purple" as const,
    description: "An approved design. Not proof of\navailability.",
    isThisPage: false,
  },
  {
    pill: "Verified available",
    variant: "green" as const,
    description: "Needs signed evidence, owner, scope and\nexpiry. Nothing listed.",
    isThisPage: false,
  },
] as const;

export const AUDIENCE_NAV_ITEMS = [
  {
    icon: "key" as const,
    title: "Institutional data buyers",
    subtitle: "Rights and licensing",
    href: `#${ANCHORS.entitlements}`,
  },
  {
    icon: "cpu" as const,
    title: "Data engineers",
    subtitle: "Normalization and identity",
    href: `#${ANCHORS.normalization}`,
  },
  {
    icon: "search" as const,
    title: "Research analysts",
    subtitle: "Provenance and versions",
    href: `#${ANCHORS.provenance}`,
  },
  {
    icon: "gavel" as const,
    title: "Risk and compliance",
    subtitle: "Entitlements and governance",
    href: `#${ANCHORS.governance}`,
  },
  {
    icon: "handshake" as const,
    title: "Partners",
    subtitle: "Collaboration fit",
    href: `#${ANCHORS.partnerConversion}`,
  },
  {
    icon: "building" as const,
    title: "Founders",
    subtitle: "Portfolio mandate",
    href: "/portfolio-mandate",
  },
] as const;

export const PROBLEM_MAP_CARDS = [
  {
    eyebrow: "Formats",
    chips: ["12/03/26", "2026-03-12", "Mar 12"],
    title: "Inconsistent formats",
    explanation:
      "The same calendar date arrives in DD/MM/YY, ISO 8601, and prose conventions across different filings and feeds.",
    gridClass: "lg:col-span-2 lg:row-start-1",
  },
  {
    eyebrow: "Gaps",
    chips: ["—", "0", "blank"],
    title: "Missing values",
    explanation:
      "An unreported field is not the same as zero. Keeping null distinct from zero prevents silent distortion in ratios and averages.",
    gridClass: "lg:col-span-2 lg:row-start-1",
  },
  {
    eyebrow: "Identifiers",
    chips: ["EX-ID 123", "EXH", "Example Hldgs"],
    title: "Fragmented identifiers",
    explanation:
      "Issuer names, venue tickers, and proprietary scheme IDs vary by source and jurisdiction; unverified name matches are never auto-merged.",
    gridClass: "lg:col-span-2 lg:row-start-1",
  },
  {
    eyebrow: "Time",
    chips: ["effective", "observed", "ingested"],
    title: "Lineage and time breaks",
    explanation:
      "When a figure applied, when a publisher disclosed it, and when a pipeline collected it are separate clocks that cannot be collapsed.",
    gridClass: "lg:col-start-2 lg:col-span-2 lg:row-start-2",
  },
  {
    eyebrow: "Licensing",
    chips: ["viewable", "≠", "shareable"],
    title: "License ambiguity",
    explanation:
      "Permission to read a record internally does not authorize redistribution, derived-product resale, or downstream client display.",
    gridClass: "lg:col-start-4 lg:col-span-2 lg:row-start-2",
  },
] as const;

export const FIVE_PILLARS = [
  {
    number: "01",
    title: "Source acquisition",
    description: "Know the publisher, version\nand rights.",
    image: `${IMAGES}/pillar-01-acquisition.webp`,
    href: `#${ANCHORS.sourceRights}`,
  },
  {
    number: "02",
    title: "Normalization",
    description: "Common definitions, originals\nkept.",
    image: `${IMAGES}/pillar-02-normalization.webp`,
    href: `#${ANCHORS.normalization}`,
  },
  {
    number: "03",
    title: "Provenance",
    description: "Every value traceable to its\nsource.",
    image: `${IMAGES}/pillar-03-provenance.webp`,
    href: `#${ANCHORS.provenance}`,
  },
  {
    number: "04",
    title: "Analytics",
    description: "Derived values with method\nversions.",
    image: `${IMAGES}/pillar-04-analytics.webp`,
    href: `#${ANCHORS.derivedAnalytics}`,
  },
  {
    number: "05",
    title: "Governed delivery",
    description: "Rights travel with the data.",
    image: `${IMAGES}/pillar-05-delivery.webp`,
    href: null,
  },
] as const;

export const SOURCE_RECORD_ROWS = [
  { term: "Publisher", value: "Example Holdings (fictional)", isMono: false, isSample: false, isPill: false },
  { term: "Record locator", value: "example.org/reports/2025", isMono: true, isSample: false, isPill: false },
  { term: "Source version", value: "v2, amended", isMono: false, isSample: false, isPill: false },
  { term: "Retrieved", value: "2026-03-12 09:40 UTC", isMono: false, isSample: true, isPill: false },
  { term: "License status", value: "Not confirmed", isMono: false, isSample: false, isPill: true },
] as const;

export const SOURCE_CARDS = [
  {
    icon: "building" as const,
    title: "Publisher identity",
    description: "Who created the record, recorded at intake.",
  },
  {
    icon: "key" as const,
    title: "Data rights and permission",
    description: "Reuse is checked against an agreement before anything is shown.",
  },
  {
    icon: "refresh" as const,
    title: "Acquisition time and source version",
    description: "When it was collected and which version it was.",
  },
] as const;

export type NormalizationStageKey = "raw" | "mapped" | "normalized";

export type NormalizationRow = {
  field: string;
  value: string;
  originalKept: string;
  statusLabel: string;
  statusVariant: "green" | "amber" | "neutral";
  highlightRow?: boolean;
};

export const NORMALIZATION_STAGES: Record<
  NormalizationStageKey,
  {
    tabLabel: string;
    middleColHeader: string;
    rows: NormalizationRow[];
  }
> = {
  raw: {
    tabLabel: "1 · Raw",
    middleColHeader: "Raw input",
    rows: [
      {
        field: "period_end",
        value: "12/03/26",
        originalKept: "12/03/26 (as filed)",
        statusLabel: "Captured",
        statusVariant: "neutral",
      },
      {
        field: "currency_unit",
        value: "USD k",
        originalKept: "USD k (as filed)",
        statusLabel: "Captured",
        statusVariant: "neutral",
      },
      {
        field: "issuer_ref",
        value: "Example Hldgs",
        originalKept: "Example Hldgs · EXH",
        statusLabel: "Captured",
        statusVariant: "neutral",
      },
      {
        field: "segment_count",
        value: "— / 0",
        originalKept: "— (null) · 0",
        statusLabel: "Needs review",
        statusVariant: "amber",
        highlightRow: true,
      },
    ],
  },
  mapped: {
    tabLabel: "2 · Mapped",
    middleColHeader: "Mapped rule",
    rows: [
      {
        field: "period_end",
        value: "ISO 8601 date parser v1",
        originalKept: "12/03/26 · 2026-03-12",
        statusLabel: "Rule applied",
        statusVariant: "neutral",
      },
      {
        field: "currency_unit",
        value: "unit map v2 (thousands)",
        originalKept: "USD k · thousands of dollars",
        statusLabel: "Rule applied",
        statusVariant: "neutral",
      },
      {
        field: "issuer_ref",
        value: "scheme v1 lookup",
        originalKept: "Example Hldgs · EXH",
        statusLabel: "Rule applied",
        statusVariant: "neutral",
      },
      {
        field: "segment_count",
        value: "Null vs zero conflict",
        originalKept: "— (null) · 0",
        statusLabel: "Needs review",
        statusVariant: "amber",
        highlightRow: true,
      },
    ],
  },
  normalized: {
    tabLabel: "3 · Normalized",
    middleColHeader: "Normalized",
    rows: [
      {
        field: "period_end",
        value: "2026-03-12",
        originalKept: "12/03/26 · 2026-03-12",
        statusLabel: "Matched",
        statusVariant: "green",
      },
      {
        field: "currency_unit",
        value: "USD, thousands",
        originalKept: "USD k · thousands of dollars",
        statusLabel: "Matched",
        statusVariant: "green",
      },
      {
        field: "issuer_ref",
        value: "EX-ID 000123",
        originalKept: "Example Hldgs · EXH",
        statusLabel: "Matched",
        statusVariant: "green",
      },
      {
        field: "segment_count",
        value: "Conflict",
        originalKept: "— (null) · 0",
        statusLabel: "Needs review",
        statusVariant: "amber",
        highlightRow: true,
      },
    ],
  },
};

export const NORMALIZATION_PILLARS = [
  { title: "Schemas", description: "Named fields with definitions" },
  { title: "Units and currency", description: "Explicit, never assumed" },
  { title: "Calendars and timestamps", description: "Time zone always stated" },
  { title: "Null policy", description: "Missing ≠ zero ≠ estimated" },
] as const;

export const PROVENANCE_STEPS = [
  {
    eyebrow: "Input",
    title: "Source record, v2",
    descriptionPrefix: "Example Holdings report, retrieved 2026-03-12 ",
    descriptionAccent: "(sample)",
    isDark: false,
  },
  {
    eyebrow: "Transformation",
    title: "Date and unit mapping",
    descriptionPrefix: "Rules: date format v1, unit map v2. Originals kept.",
    descriptionAccent: null,
    isDark: false,
  },
  {
    eyebrow: "Quality check",
    title: "Validity and consistency",
    descriptionPrefix: "3 checks passed, 1 conflict flagged for review.",
    descriptionAccent: null,
    isDark: false,
  },
  {
    eyebrow: "Review",
    title: "Data reviewer",
    descriptionPrefix: "A role, not a named person. Conflict resolved with a note.",
    descriptionAccent: null,
    isDark: false,
  },
  {
    eyebrow: "Dataset version",
    title: "Synthetic dataset 1.3",
    descriptionPrefix: 'Every value links back up this chain. Missing lineage means "unverified".',
    descriptionAccent: null,
    isDark: true,
  },
] as const;

export const QUALITY_DIMENSIONS = [
  {
    title: "Completeness",
    line1: "Are expected values present, and are",
    line2: "gaps labeled?",
  },
  {
    title: "Validity",
    line1: "Do values fit their definitions, types",
    line2: "and ranges?",
  },
  {
    title: "Consistency",
    line1: "Do related values agree across",
    line2: "sources and time?",
  },
  {
    title: "Timeliness",
    line1: "Is the value current for its stated time?",
    line2: "Never assumed.",
  },
] as const;

export const CORRECTION_STEPS = [
  { step: "1", title: "Issue received", description: "From a check or a report" },
  { step: "2", title: "Verified", description: "A person confirms the problem" },
  { step: "3", title: "Corrected release", description: "v1.3 → v1.4; v1.3 kept as superseded" },
  { step: "4", title: "Dependents flagged", description: "Analyses using v1.3 marked for\nreview" },
] as const;

export const TEMPORAL_CLOCKS = [
  {
    icon: "target" as const,
    title: "Effective time",
    description: "When the fact applies,\nsuch as a period end.",
    timestamp: "2026-03-12",
  },
  {
    icon: "search" as const,
    title: "Observed time",
    description: "When the source\npublished or showed it.",
    timestamp: "2026-04-30 16:00 UTC",
  },
  {
    icon: "layers" as const,
    title: "Ingested time",
    description: "When it entered a\ndataset.",
    timestamp: "2026-05-01 08:12 UTC",
  },
] as const;

export const ENTITLEMENT_ROWS = [
  {
    use: "View internally",
    dependsOn: "Provider agreement, recipient entitlements",
    defaultState: "Not granted",
  },
  {
    use: "Use in research",
    dependsOn: "Purpose, geography, user count",
    defaultState: "Not granted",
  },
  {
    use: "Redistribute",
    dependsOn: "Redistribution scope, recipients",
    defaultState: "Never assumed",
  },
  {
    use: "Retain",
    dependsOn: "Retention terms, withdrawal rules",
    defaultState: "Not granted",
  },
] as const;

export const DELIVERY_PATTERNS = [
  {
    icon: "link" as const,
    title: "API",
    description:
      "Versioned, authenticated requests, where\nrights and provenance travel with each\nresponse.",
  },
  {
    icon: "cube" as const,
    title: "Bulk file",
    description:
      "Dated dataset versions with a manifest of\nsources, rules and known issues.",
  },
  {
    icon: "layers" as const,
    title: "Embedded workflow",
    description:
      "Data shown inside another tool, with lineage\none click away.",
  },
] as const;

export const GOVERNANCE_TABLE_ROWS = [
  {
    area: "Ownership",
    principle: "Every dataset has a named\nowner",
    failure: "Unowned data isn't published",
  },
  {
    area: "Access separation",
    principle: "Least access, by entitlement",
    failure: "Access is revoked, then reviewed",
  },
  {
    area: "Security and audit",
    principle: "Actions leave audit evidence",
    failure: "Incident owner investigates",
  },
  {
    area: "Source correction",
    principle: "Corrections are versioned",
    failure: "Dependents are flagged",
  },
  {
    area: "Withdrawal",
    principle: "Withdrawn sources are\nmarked",
    failure: "Affected records go under review",
  },
  {
    area: "Vendors and\noutages",
    principle: "Obligations are tracked",
    failure: "Informational fallback, no stale\nclaims",
  },
] as const;

export const BENTO_USE_CASES = [
  {
    eyebrow: "Data procurement",
    title: "Compare sources by rights, lineage\nand definitions, not just price.",
    image: `${IMAGES}/usecase-01-procurement.webp`,
    alt: "An open-plan office with people at desks",
    variant: "featured" as const,
  },
  {
    eyebrow: "Research",
    title: "Reproduce a result from\nversioned inputs.",
    image: `${IMAGES}/usecase-02-research.webp`,
    alt: "Hands holding an open book beside a cup",
    variant: "compact" as const,
  },
  {
    eyebrow: "Operations",
    title: "Reconcile identifiers without\nmanual merging.",
    image: `${IMAGES}/usecase-03-operations.webp`,
    alt: "Computer screens glowing in a dim room",
    variant: "compact" as const,
  },
  {
    eyebrow: "Compliance",
    title: "Show which agreement\npermits each use.",
    image: `${IMAGES}/usecase-04-compliance.webp`,
    alt: "A person writing in a notebook at a desk",
    variant: "compact" as const,
  },
  {
    eyebrow: "Product engineering",
    title: "Build on documented schemas\nand null rules.",
    image: `${IMAGES}/usecase-05-engineering.webp`,
    alt: "A team working on laptops around a wooden table",
    variant: "compact" as const,
  },
  {
    eyebrow: "Strategic collaboration",
    title: "Founders and partners exploring portfolio fit.",
    image: `${IMAGES}/usecase-06-collaboration.webp`,
    alt: "A team talking around desks in an open office",
    variant: "wide" as const,
  },
] as const;

export type FdFaqItem = { question: string; answer: string };

export const FD_FAQS: FdFaqItem[] = [
  {
    question: "What is financial data infrastructure?",
    answer:
      "The systems and processes that organize financial information into structured,\ndocumented and usable records, with appropriate provenance and controls.",
  },
  {
    question: "What is financial-data normalization?",
    answer:
      "Normalization maps differing formats, identifiers, units, and calendar conventions to explicit common definitions while preserving the original source value and transformation rule.",
  },
  {
    question: "What's the difference between raw, normalized and derived data?",
    answer:
      "Raw data preserves the source record as received; normalized data aligns fields to documented schemas and units without discarding originals; derived data computes new outputs with stated inputs, method versions, assumptions, and review status.",
  },
  {
    question: "What does data provenance mean?",
    answer:
      "Provenance is a verifiable lineage from an observation back to its source record, recording every transformation rule, quality check, version, and human review step.",
  },
  {
    question: "Is Zoiko Markets offering a live data API or feed?",
    answer:
      "No. This page describes a strategic portfolio focus and conceptual architecture. No live Zoiko Markets dataset, commercial API, or feed subscription is available.",
  },
  {
    question: "Are market-data licenses transferable?",
    answer:
      "No. Licenses are not automatically transferable; internal viewing, research use, redistribution, and retention each depend on an explicit agreement and server-side entitlements.",
  },
  {
    question: "How should corrections be handled?",
    answer:
      "Corrections should be verified by a person, released as a new version while keeping the superseded version on record, and flagged across dependent analyses rather than silently overwritten.",
  },
  {
    question: "Are all financial data values real-time and accurate?",
    answer:
      "No. Refresh frequency and freshness depend on signed service levels and source agreements, and each quality dimension (completeness, validity, consistency, timeliness) is evaluated separately.",
  },
  {
    question: "How does Talvrin relate to financial data?",
    answer:
      "Talvrin is the confirmed flagship trading name within Zoiko Markets, being built around source-linked evidence, traceable calculations, and monitoring. It is not a separate subsidiary and no live dataset is released.",
  },
  {
    question: "Does this page provide investment recommendations?",
    answer:
      "No. This page provides corporate and educational information only. Zoiko Markets is not a broker, execution platform, or investment adviser.",
  },
];

export const FD_RELATED_AREAS = [
  {
    eyebrow: "Intelligence & Data · 01",
    title: "Financial Markets",
    description: "Scope, ecosystem and boundaries",
    image: `${IMAGES}/related-01-financial-markets.webp`,
    href: "/our-approach#focus-areas",
    inPrep: false,
  },
  {
    eyebrow: "Intelligence & Data · 02",
    title: "Market Intelligence",
    description: "Evidence-linked research and\nmonitoring",
    image: `${IMAGES}/related-02-market-intelligence.webp`,
    href: "/our-approach#market-intelligence",
    inPrep: false,
  },
  {
    eyebrow: "Intelligence & Data · 04",
    title: "Research & Discovery",
    description: "Page in preparation",
    image: `${IMAGES}/related-03-research-discovery.webp`,
    href: null,
    inPrep: true,
  },
  {
    eyebrow: "Intelligence & Data · 05",
    title: "Decision Infrastructure",
    description: "Page in preparation",
    image: `${IMAGES}/related-04-decision-infra.webp`,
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
