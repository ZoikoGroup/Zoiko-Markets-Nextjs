import type { ClaimStatus } from "./ui";

export const IMG_BASE = "/images/technology-leverage";

export type StackLayer = {
  id: string;
  title: string;
  subtitle: string;
  yOffset: number;
  leaderY: number;
  labelTop: number;
};

export const HERO_STACK_LAYERS: StackLayer[] = [
  {
    id: "devtools",
    title: "Developer infrastructure",
    subtitle: "Build · release · APIs",
    yOffset: 95.85,
    leaderY: 189.93,
    labelTop: 175.72,
  },
  {
    id: "identity",
    title: "Identity",
    subtitle: "Authn · authz · tenancy",
    yOffset: 140.22,
    leaderY: 234.3,
    labelTop: 220.1,
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    subtitle: "Controls · response",
    yOffset: 184.6,
    leaderY: 278.68,
    labelTop: 264.47,
  },
  {
    id: "ai",
    title: "AI",
    subtitle: "Governed assistance",
    yOffset: 228.97,
    leaderY: 323.05,
    labelTop: 308.85,
  },
  {
    id: "cloud",
    title: "Cloud",
    subtitle: "Foundations · resilience",
    yOffset: 273.35,
    leaderY: 367.43,
    labelTop: 353.22,
  },
];

export const WHAT_IT_IS_ITEMS = [
  "Optional reuse of group-level capabilities",
  "Evaluated case by case, with evidence",
  "Governed by clear decision rights",
  "A way to focus effort on what’s distinctive",
];

export const WHAT_IT_ISNT_ITEMS = [
  "A software storefront or price list",
  "A mandate to adopt any specific tool",
  "A claim that a capability is live everywhere",
  "An inherited certification or guarantee",
];

export type ClaimKeyCard = {
  status: ClaimStatus;
  topBarClass: string;
  title: string;
  description: string;
  footer: string;
};

export const CLAIM_KEY_CARDS: ClaimKeyCard[] = [
  {
    status: "published",
    topBarClass: "bg-[#34243D]",
    title: "What we believe",
    description:
      "Source-supported corporate positioning from Zoiko Markets’ published materials.",
    footer:
      "The idea of leverage, the five capability areas and operating autonomy.",
  },
  {
    status: "proposed",
    topBarClass: "bg-[#C7913F]",
    title: "How it could work",
    description:
      "Conceptual, illustrative architecture and workflows that are not yet verified.",
    footer: "Mechanics, adoption gates, deep dives and the stack illustration.",
  },
  {
    status: "verified",
    topBarClass: "bg-[#2F5A3F]",
    title: "What’s proven",
    description:
      "Approved evidence with an owner, date, geography and expiry.",
    footer: "None. No capability is presented as verified live.",
  },
  {
    status: "withdrawn",
    topBarClass: "bg-[#8A2E2E]",
    title: "What’s pulled",
    description:
      "Claims removed after evidence expires or is revoked, with a neutral fallback.",
    footer: "None currently — the rule applies if evidence lapses.",
  },
];

export type CapabilityArea = {
  id: string;
  title: string;
  description: string;
  mustBeValidated: string;
  accountableFunction: string;
  image: string;
  alt: string;
  icon: string;
  colSpan: 2 | 3;
};

export const CAPABILITY_AREAS: CapabilityArea[] = [
  {
    id: "cloud",
    title: "Cloud",
    description:
      "Reusable deployment foundations, monitoring and environment patterns.",
    mustBeValidated:
      "Approved cloud posture, residency, contracts, tenancy, backup and restore evidence",
    accountableFunction: "Engineering + Security",
    image: `${IMG_BASE}/capability-cloud.webp`,
    alt: "Server racks in a data center",
    icon: `${IMG_BASE}/icon-capability-cloud.svg`,
    colSpan: 2,
  },
  {
    id: "ai",
    title: "AI",
    description:
      "Governed assistance for evidence-linked research and operations.",
    mustBeValidated:
      "Training and data rights, evaluation, model risk, human accountability",
    accountableFunction: "AI / Product Risk",
    image: `${IMG_BASE}/capability-ai.webp`,
    alt: "Abstract visualization of a neural network",
    icon: `${IMG_BASE}/icon-capability-ai.svg`,
    colSpan: 2,
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "A common control library and security architecture.",
    mustBeValidated:
      "Control evidence, threat modeling, response and access reviews",
    accountableFunction: "Security / Legal",
    image: `${IMG_BASE}/capability-cybersecurity.webp`,
    alt: "Security monitoring on screens",
    icon: `${IMG_BASE}/icon-capability-cybersecurity.svg`,
    colSpan: 2,
  },
  {
    id: "identity",
    title: "Identity",
    description: "Authentication and authorization architecture.",
    mustBeValidated:
      "Tenant boundaries, lifecycle, privileged access, auditability",
    accountableFunction: "Identity / Security",
    image: `${IMG_BASE}/capability-identity.webp`,
    alt: "Person using a secure device",
    icon: `${IMG_BASE}/icon-capability-identity.svg`,
    colSpan: 3,
  },
  {
    id: "developer-infrastructure",
    title: "Developer infrastructure",
    description: "Build and release templates and interoperable tooling.",
    mustBeValidated:
      "API and version contract, security review, service-level evidence, rollback",
    accountableFunction: "Platform Engineering",
    image: `${IMG_BASE}/capability-devtools.webp`,
    alt: "Source code on a monitor",
    icon: `${IMG_BASE}/icon-capability-devtools.svg`,
    colSpan: 3,
  },
];

export const ENTERPRISE_SOFTWARE_TAGS = [
  "Vendor & license validation",
  "Integration feasibility",
  "Support ownership",
  "Accountable: Portfolio Operations",
];

export type MechanicsStep = {
  number: string;
  title: string;
  subtitle: string;
};

export const MECHANICS_STEPS: MechanicsStep[] = [
  { number: "01", title: "Reuse", subtitle: "Identify a capability" },
  { number: "02", title: "Evaluate", subtitle: "Fit, rights, risk" },
  { number: "03", title: "Approve", subtitle: "Accountable sign-off" },
  { number: "04", title: "Operate", subtitle: "Run with owners" },
  { number: "05", title: "Monitor", subtitle: "Evidence & expiry" },
];

export const MECHANICS_HIGHLIGHTS = [
  {
    eyebrow: "Evaluate",
    caption: "Teams test fit before relying on it",
    image: `${IMG_BASE}/mechanics-evaluate.webp`,
  },
  {
    eyebrow: "Approve",
    caption: "Sign-off sits with accountable owners",
    image: `${IMG_BASE}/mechanics-approve.webp`,
  },
  {
    eyebrow: "Monitor",
    caption: "Evidence is checked and can expire",
    image: `${IMG_BASE}/mechanics-monitor.webp`,
  },
];

export type DecisionRow = {
  decision: string;
  holding: string;
  operating: string;
  boundary: string;
};

export const DECISION_ROWS: DecisionRow[] = [
  {
    decision: "Architecture\nstandard",
    holding: "May define a\ncommon baseline",
    operating: "Selects implementation\nwithin approved risk\nbounds",
    boundary: "invisible requirement to\nadopt a specific tool",
  },
  {
    decision: "Product &\nmarket",
    holding: "Reviews strategic\nalignment",
    operating: "Owns category and\ncustomer execution",
    boundary: "central claim for local\nfunctionality without\nevidence",
  },
  {
    decision: "Security\nminimum",
    holding: "Sets proportionate\nrequired controls",
    operating: "Implements controls\nand reports exceptions",
    boundary: "inherited certification\nclaim",
  },
  {
    decision: "Data & AI",
    holding: "Defines governance\nand evidence\nrequirements",
    operating: "Owns use-case data\nrights and output\nreview",
    boundary: "cross-tenant data access\nby default",
  },
  {
    decision: "Commercial &\nvendor",
    holding: "Sets an approved\ncontract framework",
    operating: "Evaluates operational\nand financial fit",
    boundary: "guarantee of favorable\nterms or savings",
  },
];

export type StripPanel = {
  eyebrow: string;
  caption: string;
  image: string;
  wide?: boolean;
};

export const PHOTO_STRIP_1: StripPanel[] = [
  {
    eyebrow: "FOUNDATIONS",
    caption: "Proven building blocks",
    image: `${IMG_BASE}/strip1-01-foundations.webp`,
    wide: true,
  },
  {
    eyebrow: "IDENTITY",
    caption: "Clear boundaries",
    image: `${IMG_BASE}/strip1-02-identity.webp`,
  },
  {
    eyebrow: "BUILD",
    caption: "Shared tooling",
    image: `${IMG_BASE}/strip1-03-build.webp`,
  },
  {
    eyebrow: "AUTONOMY",
    caption: "Teams own the product",
    image: `${IMG_BASE}/strip1-04-autonomy.webp`,
    wide: true,
  },
];

export type DeepDiveTab = {
  id: string;
  tabLabel: string;
  tabIcon: string;
  image: string;
  imageCaption: string;
  heading: string;
  description: string;
  items: { title: string; body: string }[];
  notice: string;
};

export const DEEP_DIVE_TABS: DeepDiveTab[] = [
  {
    id: "cloud-platform",
    tabLabel: "Cloud & platform",
    tabIcon: `${IMG_BASE}/icon-tab-cloud.svg`,
    image: `${IMG_BASE}/deepdive-cloud.webp`,
    imageCaption: "Cloud & platform",
    heading: "Cloud and platform foundations",
    description:
      "Shared patterns for environments and resilience could shorten the path from idea to dependable service — if architecture and contracts support it.",
    items: [
      {
        title: "Environments",
        body: "Consistent build, test and production separation",
      },
      {
        title: "Resilience",
        body: "Backup and restore patterns, tested before claimed",
      },
      {
        title: "Portability",
        body: "Qualified by architecture and contract — never assumed",
      },
      {
        title: "Observability",
        body: "Monitoring and logs owned by the operating team",
      },
    ],
    notice:
      "Proposed patterns only. No cloud provider, region, uptime figure or residency commitment is stated on this page.",
  },
  {
    id: "ai-governed",
    tabLabel: "AI & governed assistance",
    tabIcon: `${IMG_BASE}/icon-tab-ai.svg`,
    image: `${IMG_BASE}/capability-ai.webp`,
    imageCaption: "AI & governed assistance",
    heading: "AI with explicit human oversight",
    description:
      "AI capabilities may support internal research and workflow efficiency where data rights, evaluation criteria and human review responsibilities are explicitly agreed.",
    items: [
      {
        title: "Human accountability",
        body: "Outputs require human review before any market action",
      },
      {
        title: "Data boundaries",
        body: "No training or sharing across tenants without explicit consent",
      },
      {
        title: "Evaluation baselines",
        body: "Quality, drift and error patterns tested against use cases",
      },
      {
        title: "Reversible use",
        body: "Teams retain fallback workflows if an AI model is paused",
      },
    ],
    notice:
      "Proposed governance only. No autonomous trading, advisory or unsupervised model deployment is stated on this page.",
  },
  {
    id: "security-identity",
    tabLabel: "Security & identity",
    tabIcon: `${IMG_BASE}/icon-tab-security.svg`,
    image: `${IMG_BASE}/capability-cybersecurity.webp`,
    imageCaption: "Security & identity",
    heading: "Proportionate controls & tenant isolation",
    description:
      "A common control library and authentication baseline help businesses protect boundaries while keeping auditability and local risk ownership intact.",
    items: [
      {
        title: "Tenant boundaries",
        body: "Strict logical separation between operating entities",
      },
      {
        title: "Control library",
        body: "Shared templates adapted to local regulatory scope",
      },
      {
        title: "Privileged access",
        body: "Scoped permissions, logging and periodic access reviews",
      },
      {
        title: "Incident readiness",
        body: "Clear escalation paths owned per business unit",
      },
    ],
    notice:
      "Proposed architecture only. No compliance certification or inherited security status is granted automatically.",
  },
  {
    id: "developer-infra",
    tabLabel: "Developer infrastructure",
    tabIcon: `${IMG_BASE}/icon-tab-devtools.svg`,
    image: `${IMG_BASE}/capability-devtools.webp`,
    imageCaption: "Developer infrastructure",
    heading: "Interoperable release & build foundations",
    description:
      "Optional build pipelines, versioning standards and interface contracts help engineering teams ship reliably without forcing monolithic tooling.",
    items: [
      {
        title: "Release pipelines",
        body: "Reusable CI/CD templates with documented rollback gates",
      },
      {
        title: "API contracts",
        body: "Versioned schemas so businesses integrate on clear terms",
      },
      {
        title: "Testing discipline",
        body: "Automated verification before production changes",
      },
      {
        title: "Exit optionality",
        body: "No lock-in to internal tooling where local choices win",
      },
    ],
    notice:
      "Proposed engineering patterns only. Operating teams remain responsible for release cadence and product stability.",
  },
  {
    id: "data-rights",
    tabLabel: "Data rights",
    tabIcon: `${IMG_BASE}/icon-tab-data-rights.svg`,
    image: `${IMG_BASE}/strip2-04-interoperability.webp`,
    imageCaption: "Data rights",
    heading: "Explicit data stewardship & contracts",
    description:
      "Interoperability depends on knowing who owns data, what licensing restricts, and which uses are permitted across legal entities.",
    items: [
      {
        title: "Clear ownership",
        body: "Customer and product data stays scoped to each business",
      },
      {
        title: "Licensing checks",
        body: "Third-party feed and software rights verified upfront",
      },
      {
        title: "No default pooling",
        body: "No automatic cross-portfolio data mixing",
      },
      {
        title: "Audit trails",
        body: "Documented lineage, access scope and retention limits",
      },
    ],
    notice:
      "Proposed framework only. Any data sharing requires separate legal, licensing and privacy sign-off.",
  },
];

export type AdoptionGate = {
  number: string;
  title: string;
  description: string;
  owner: string;
  ownerGold?: boolean;
};

export const ADOPTION_GATES: AdoptionGate[] = [
  {
    number: "1",
    title: "Eligibility",
    description: "Is the business in scope\nand the capability relevant?",
    owner: "Portfolio Operations",
  },
  {
    number: "2",
    title: "Fit",
    description: "Does reuse beat building\nor buying locally?",
    owner: "Operating business",
    ownerGold: true,
  },
  {
    number: "3",
    title: "Security review",
    description: "Controls, isolation and\naccess assessed",
    owner: "Security",
  },
  {
    number: "4",
    title: "Engineering validation",
    description: "Integration, testing and\nrollback proven",
    owner: "Platform Engineering",
  },
  {
    number: "5",
    title: "Contracts",
    description: "Licensing, data terms and\nsupport ownership",
    owner: "Legal / Procurement",
  },
  {
    number: "6",
    title: "Rollout",
    description: "Phased, monitored and\nreversible",
    owner: "Operating business",
    ownerGold: true,
  },
];

export const HYPOTHESES_TO_TEST = [
  "Less time rebuilding common foundations",
  "More consistent security baselines",
  "Faster onboarding to shared tooling",
  "Clearer ownership of technical risk",
  "More engineering time on the product",
];

export const WHAT_WE_WONT_SAY = [
  "Percentage cost savings",
  "Speed or uptime figures",
  "Return on investment",
  "Certifications by association",
  "That any tool is available to all",
];

export const EVIDENCE_RECORD_ROWS = [
  { term: "Claim status", detail: "Proposed" },
  { term: "Source", detail: "Pending" },
  { term: "Owner", detail: "Unassigned" },
  { term: "Last checked", detail: "—" },
  { term: "Expiry", detail: "—" },
  { term: "Market scope", detail: "Not set" },
];

export type RiskCard = {
  title: string;
  trigger: string;
  response: string;
  image: string;
};

export const RISK_CARDS: RiskCard[] = [
  {
    title: "Outage",
    trigger: "A shared service becomes unavailable",
    response: "Fail to a documented fallback; communicate plainly",
    image: `${IMG_BASE}/risk-01-outage.webp`,
  },
  {
    title: "Unapproved system",
    trigger: "A tool is used without review",
    response: "Pause use, assess, approve or retire",
    image: `${IMG_BASE}/risk-02-unapproved.webp`,
  },
  {
    title: "Stale evidence",
    trigger: "A control record passes its expiry",
    response: "Suppress the claim until re-verified",
    image: `${IMG_BASE}/risk-03-stale.webp`,
  },
  {
    title: "AI output issue",
    trigger: "An output is wrong or unsupported",
    response: "Withdraw, correct and review the model",
    image: `${IMG_BASE}/risk-04-ai-output.webp`,
  },
  {
    title: "Breach suspicion",
    trigger: "Possible unauthorized access",
    response: "Contain, isolate, investigate, notify as required",
    image: `${IMG_BASE}/risk-05-breach.webp`,
  },
];

export const TALVRIN_POINTS = [
  {
    text: "Confirmed flagship of Zoiko Markets",
    icon: `${IMG_BASE}/icon-talvrin-check.svg`,
  },
  {
    text: "Used here as an illustration of the thinking",
    icon: `${IMG_BASE}/icon-talvrin-check.svg`,
  },
  {
    text: "No claim that any shared system is deployed at Talvrin",
    icon: `${IMG_BASE}/icon-talvrin-ban.svg`,
  },
  {
    text: "No performance, ownership or technical details are stated",
    icon: `${IMG_BASE}/icon-talvrin-ban.svg`,
  },
];

export const PHOTO_STRIP_2: StripPanel[] = [
  {
    eyebrow: "MARKETS",
    caption: "Specialist focus",
    image: `${IMG_BASE}/strip2-01-markets.webp`,
    wide: true,
  },
  {
    eyebrow: "GOVERNED AI",
    caption: "Human accountability",
    image: `${IMG_BASE}/strip2-02-governed-ai.webp`,
  },
  {
    eyebrow: "SECURITY",
    caption: "Proportionate controls",
    image: `${IMG_BASE}/strip2-03-security.webp`,
  },
  {
    eyebrow: "INTEROPERABILITY",
    caption: "With clear data rights",
    image: `${IMG_BASE}/strip2-04-interoperability.webp`,
    wide: true,
  },
];

export const FAQS = [
  {
    question: "What exactly is shared?",
    answer:
      "Capability categories — cloud, AI, cybersecurity, identity, developer infrastructure and some enterprise software — may be reused where strategically appropriate. This page doesn’t list specific live services.",
    defaultOpen: true,
  },
  {
    question: "Is adoption mandatory?",
    answer:
      "No. Reuse is optional and evaluated case by case. An operating business may decide not to adopt a shared capability if building or procuring locally better serves its product and market.",
    defaultOpen: false,
  },
  {
    question: "Who owns the data and the product?",
    answer:
      "Each operating business retains product, customer and execution ownership as well as use-case data rights. There is no default cross-tenant pooling across the portfolio.",
    defaultOpen: false,
  },
  {
    question: "Is it secure?",
    answer:
      "Every capability requires proportionate security controls, tenant isolation assessment and explicit evidence review before relying on it. No capability inherits a certification by association.",
    defaultOpen: false,
  },
  {
    question: "Does Zoiko use AI here?",
    answer:
      "Where AI assistance is explored, training and data rights, model evaluation, fallback handling and human accountability are assessed per use case. Unverified claims are never shown as live.",
    defaultOpen: false,
  },
  {
    question: "Is this a regulated service?",
    answer:
      "Zoiko Markets is a specialist strategic holding company — not a broker-dealer, investment adviser, exchange, custodian or securities execution service.",
    defaultOpen: false,
  },
];

export type RelatedDestination = {
  eyebrow: string;
  title: string;
  href: string | null;
  image: string;
  unpublished?: boolean;
};

export const RELATED_DESTINATIONS: RelatedDestination[] = [
  {
    eyebrow: "Value creation · 02 · Not yet\npublished",
    title: "Shared Strategic\nInfrastructure",
    href: null,
    image: `${IMG_BASE}/related-01-shared-infra.webp`,
    unpublished: true,
  },
  {
    eyebrow: "Value creation · 01",
    title: "Capital Allocation",
    href: "/our-approach-overview#capital-allocation",
    image: `${IMG_BASE}/related-02-capital-allocation.webp`,
  },
  {
    eyebrow: "Active ownership · 04",
    title: "Operating Autonomy",
    href: "/our-approach-overview#operating-autonomy",
    image: `${IMG_BASE}/related-03-operating-autonomy.webp`,
  },
  {
    eyebrow: "Value creation · 04",
    title: "Enterprise Value Creation",
    href: "/value-creation",
    image: `${IMG_BASE}/related-04-value-creation.webp`,
  },
];

export const PUBLICATION_RECORD = [
  { term: "Document", detail: "ZM-OA-VC-03" },
  { term: "Route", detail: "Pending registry approval" },
  { term: "Claims review", detail: "Pending" },
  { term: "Status", detail: "Prepared for approval — not live" },
];
