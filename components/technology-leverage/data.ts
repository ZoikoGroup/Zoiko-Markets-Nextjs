export interface LensQuickLink {
  label: string;
  href: string;
}

export interface LensRoleTab {
  id: string;
  label: string;
  quote: string;
  image: string;
  alt: string;
  links: LensQuickLink[];
}

export const LENS_ROLES: LensRoleTab[] = [
  {
    id: "cto",
    label: "CTO or engineering lead",
    quote: "“What cross-portfolio technical capability might be reusable?”",
    image: "/images/technology-leverage/lens-cto.webp",
    alt: "Engineering and technical leaders collaborating",
    links: [
      { label: "The five capability areas", href: "#capabilities" },
      { label: "Developer infrastructure", href: "#explorer" },
      { label: "How adoption is decided", href: "#adoption-path" },
    ],
  },
  {
    id: "founder",
    label: "Founder or operator",
    quote: "“How much autonomy do we keep when reusing group foundations?”",
    image: "/images/technology-leverage/local-team.webp",
    alt: "Operating team discussing product priorities",
    links: [
      { label: "Center vs operating business", href: "#center-vs-local" },
      { label: "Six adoption gates", href: "#adoption-path" },
      { label: "Shared strategic infrastructure", href: "#related" },
    ],
  },
  {
    id: "ciso",
    label: "CISO or risk officer",
    quote: "“How are isolation, security baselines and rollbacks enforced?”",
    image: "/images/technology-leverage/cap-03-cybersecurity.webp",
    alt: "Cybersecurity controls and monitoring",
    links: [
      { label: "Risk & rollback steps", href: "#risk-rollback" },
      { label: "Security & identity pattern", href: "#explorer" },
      { label: "Security review gate", href: "#adoption-path" },
    ],
  },
  {
    id: "data-ai",
    label: "Data or AI lead",
    quote: "“Where does governed AI assistance stop and human review begin?”",
    image: "/images/technology-leverage/cap-02-ai.webp",
    alt: "Governed AI workflow and data analysis",
    links: [
      { label: "AI & governed assistance", href: "#explorer" },
      { label: "Hypotheses vs non-claims", href: "#evidence" },
      { label: "AI output fallback rule", href: "#risk-rollback" },
    ],
  },
  {
    id: "partner",
    label: "Enterprise partner",
    quote: "“Which claims are published principles versus verified live deployments?”",
    image: "/images/technology-leverage/related-01-shared-infra.webp",
    alt: "Enterprise collaboration environment",
    links: [
      { label: "How to read claims here", href: "#hero-claims" },
      { label: "Publishing ledger", href: "#ledger" },
      { label: "Talvrin illustration", href: "#talvrin" },
    ],
  },
  {
    id: "governance",
    label: "Governance reviewer",
    quote: "“Who signs off on reuse, and what cannot be claimed today?”",
    image: "/images/technology-leverage/adoption-notes.webp",
    alt: "Structured governance review notes",
    links: [
      { label: "Value evidence & anti-claims", href: "#evidence" },
      { label: "Leverage mechanics", href: "#mechanics" },
      { label: "Publishing and evidence", href: "#ledger" },
    ],
  },
];

export interface CapabilityAreaCard {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  icon: string;
  href?: string;
  pill?: string;
  gridClass: string;
  isNoteCard?: boolean;
}

export const CAPABILITY_CARDS: CapabilityAreaCard[] = [
  {
    id: "cloud",
    title: "Cloud",
    description: "Environments, resilience and portability",
    image: "/images/technology-leverage/cap-01-cloud.webp",
    alt: "Cloud infrastructure environment",
    icon: "/images/technology-leverage/icon-cap-01-cloud.svg",
    href: "#explorer",
    pill: "Published principle",
    gridClass: "lg:col-span-2",
  },
  {
    id: "ai",
    title: "AI",
    description: "Governed assistance with human oversight",
    image: "/images/technology-leverage/cap-02-ai.webp",
    alt: "Governed AI systems with human oversight",
    icon: "/images/technology-leverage/icon-cap-02-ai.svg",
    href: "#explorer",
    pill: "Published principle",
    gridClass: "lg:row-span-2",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Isolation, least privilege, reviews",
    image: "/images/technology-leverage/cap-03-cybersecurity.webp",
    alt: "Cybersecurity operations and access isolation",
    icon: "/images/technology-leverage/icon-cap-03-cybersecurity.svg",
    href: "#explorer",
    pill: "Published principle",
    gridClass: "",
  },
  {
    id: "identity",
    title: "Identity",
    description: "Authentication, authorization, tenancy",
    image: "/images/technology-leverage/cap-04-identity.webp",
    alt: "Identity and tenancy isolation controls",
    icon: "/images/technology-leverage/icon-cap-04-identity.svg",
    href: "#explorer",
    pill: "Published principle",
    gridClass: "",
  },
  {
    id: "developer",
    title: "Developer\ninfrastructure",
    description: "APIs, pipelines, tests, documentation",
    image: "/images/technology-leverage/cap-05-developer.webp",
    alt: "Developer pipelines, APIs and testing infrastructure",
    icon: "/images/technology-leverage/icon-cap-05-developer.svg",
    href: "#explorer",
    pill: "Published principle",
    gridClass: "",
  },
  {
    id: "enterprise",
    title: "Plus: enterprise\nsoftware",
    description:
      "Wider Zoiko enterprise software, when strategically appropriate. No brand list is published until verified.",
    image: "/images/technology-leverage/cap-06-enterprise.webp",
    alt: "Enterprise software suite environment",
    icon: "/images/technology-leverage/icon-cap-06-enterprise.svg",
    gridClass: "",
    isNoteCard: true,
  },
];

export interface MechanicsStep {
  num: string;
  title: string;
  description: string;
}

export const MECHANICS_STEPS: MechanicsStep[] = [
  {
    num: "01",
    title: "Reuse",
    description: "Spot a capability that could help.",
  },
  {
    num: "02",
    title: "Evaluate",
    description: "Test fit, risk and real value.",
  },
  {
    num: "03",
    title: "Approve",
    description: "Accountable owners sign off.",
  },
  {
    num: "04",
    title: "Operate",
    description: "Run it inside agreed boundaries.",
  },
  {
    num: "05",
    title: "Monitor",
    description: "Review, and roll back if needed.",
  },
];

export const CENTER_VS_LOCAL = {
  center: {
    badge: "The center may standardize",
    image: "/images/technology-leverage/center-skyline.webp",
    alt: "A city skyline at night in black and white",
    items: [
      "Security and identity baselines",
      "Architecture principles",
      "AI governance rules",
      "Evaluation and approval gates",
    ],
  },
  local: {
    badge: "The operating business keeps",
    image: "/images/technology-leverage/local-team.webp",
    alt: "A team talking around a shared desk in a busy office",
    items: [
      "Product decisions",
      "Customer relationships",
      "Day-to-day execution",
      "The choice to adopt or not",
    ],
  },
};

export interface ExplorerTabItem {
  id: string;
  num: string;
  tabLabel: string;
  pill: string;
  heading: string;
  image: string;
  alt: string;
  bullets: string[];
  boundaryNotice: string;
}

export const EXPLORER_TABS: ExplorerTabItem[] = [
  {
    id: "cloud",
    num: "01",
    tabLabel: "Cloud & platform",
    pill: "Proposed pattern",
    heading: "Cloud and platform foundations",
    image: "/images/technology-leverage/explorer-cloud.webp",
    alt: "Mist drifting over a dark forested mountainside",
    bullets: [
      "Separate environments for build, test and live",
      "Resilience planned in, not bolted on",
      "Portability where contracts and architecture allow",
      "Observability: see what’s happening",
    ],
    boundaryNotice:
      "No providers, regions, uptime or portability guarantees are claimed.",
  },
  {
    id: "ai",
    num: "02",
    tabLabel: "AI & governed assistance",
    pill: "Proposed pattern",
    heading: "Governed AI with human sign-off",
    image: "/images/technology-leverage/cap-02-ai.webp",
    alt: "AI assistance workflow with human review",
    bullets: [
      "Human review before external or regulated output",
      "Scoped prompts, logging and boundary controls",
      "Clear fallback when model behavior drifts",
      "Separation from sensitive customer training sets",
    ],
    boundaryNotice:
      "No autonomous model deployments or live AI accuracy claims are made.",
  },
  {
    id: "security",
    num: "03",
    tabLabel: "Security & identity",
    pill: "Proposed pattern",
    heading: "Isolation, least privilege and tenancy",
    image: "/images/technology-leverage/cap-03-cybersecurity.webp",
    alt: "Security architecture and isolated environments",
    bullets: [
      "Tenant boundaries between operating businesses",
      "Least-privilege access and auditable authorization",
      "Independent security review before adoption",
      "Containment and escalation paths for suspected issues",
    ],
    boundaryNotice:
      "No external security certifications or penetration-test results are implied.",
  },
  {
    id: "developer",
    num: "04",
    tabLabel: "Developer infrastructure",
    pill: "Proposed pattern",
    heading: "Shared APIs, pipelines and test patterns",
    image: "/images/technology-leverage/cap-05-developer.webp",
    alt: "Developer pipelines and API tooling",
    bullets: [
      "Consistent release checks and automated test harnesses",
      "Versioned contracts and clear internal documentation",
      "Local team discretion over product-facing tooling",
      "Reversible integration without core lock-in",
    ],
    boundaryNotice:
      "No delivery velocity multiples, SLA numbers or live endpoints are claimed.",
  },
  {
    id: "data-rights",
    num: "05",
    tabLabel: "Data rights",
    pill: "Proposed pattern",
    heading: "Ownership, tenancy and lawful use",
    image: "/images/technology-leverage/cap-04-identity.webp",
    alt: "Data governance and access boundaries",
    bullets: [
      "Operating businesses retain ownership of customer data",
      "Cross-portfolio reuse requires explicit legal basis",
      "Dated, signed-off evidence before reporting metrics",
      "Automatic withdrawal when source evidence expires",
    ],
    boundaryNotice:
      "No cross-business data pooling or unapproved commercial analytics are assumed.",
  },
];

export interface AdoptionGate {
  num: string;
  title: string;
  description: string;
  gold?: boolean;
}

export const ADOPTION_GATES: AdoptionGate[] = [
  {
    num: "1",
    title: "Eligibility",
    description: "Is the business in scope for this capability?",
  },
  {
    num: "2",
    title: "Fit",
    description: "Does it solve a real problem better than the alternatives?",
  },
  {
    num: "3",
    title: "Security review",
    description: "Isolation, access and data handling checked.",
  },
  {
    num: "4",
    title: "Engineering validation",
    description: "Tested in the business’s own context.",
  },
  {
    num: "5",
    title: "Contracts",
    description: "Licenses, terms and responsibilities agreed.",
  },
  {
    num: "6",
    title: "Rollout",
    description: "Staged, monitored and reversible.",
    gold: true,
  },
];

export const EVIDENCE_HYPOTHESES: string[] = [
  "Less duplicated engineering effort",
  "Fewer security gaps from inconsistent setups",
  "Faster, safer onboarding of new tools",
  "More focus on customers and product",
];

export const EVIDENCE_ANTI_CLAIMS: string[] = [
  "“Cuts costs by X%”",
  "“Ships features X times faster”",
  "“Certified across the portfolio”",
  "“Available to every business today”",
];

export interface RiskCardItem {
  title: string;
  description: string;
  icon: string;
}

export const RISK_ROLLBACK_ITEMS: RiskCardItem[] = [
  {
    title: "Outage",
    description: "Switch to a safe fallback and tell affected teams.",
    icon: "/images/technology-leverage/icon-risk-01-outage.svg",
  },
  {
    title: "Unapproved system",
    description: "Stop use until it passes the gates.",
    icon: "/images/technology-leverage/icon-risk-02-unapproved.svg",
  },
  {
    title: "Stale evidence",
    description: "Withdraw the claim until it’s reverified.",
    icon: "/images/technology-leverage/icon-risk-03-stale.svg",
  },
  {
    title: "AI output issue",
    description: "Pause the feature; a person reviews.",
    icon: "/images/technology-leverage/icon-risk-04-ai.svg",
  },
  {
    title: "Suspected breach",
    description: "Contain, escalate and follow incident steps.",
    icon: "/images/technology-leverage/icon-risk-05-breach.svg",
  },
];

export interface TlFaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const TL_FAQ_ITEMS: TlFaqItem[] = [
  {
    question: "What is shared?",
    answer:
      "Potentially, capabilities in cloud, AI, cybersecurity, identity, developer infrastructure and enterprise software, each only after evaluation.",
    defaultOpen: true,
  },
  {
    question: "Is it mandatory?",
    answer:
      "No. Adoption is optional and decided case by case through six gates.",
    defaultOpen: true,
  },
  {
    question: "Who owns the product?",
    answer:
      "The operating business keeps product decisions, customer relationships, day-to-day execution and the choice to adopt or decline shared capabilities.",
  },
  {
    question: "Is it secure?",
    answer:
      "Every candidate capability must pass security review for isolation, least-privilege access and data handling before any rollout, with rollback procedures built in.",
  },
  {
    question: "Does Zoiko use AI here?",
    answer:
      "Only as governed assistance with human oversight; if an AI output issue occurs, the feature is paused for person-led review.",
  },
  {
    question: "Is any of this regulated financial activity?",
    answer:
      "No. Zoiko Markets is a specialist strategic holding company, not a broker-dealer, investment adviser, exchange, custodian or securities execution service.",
  },
];

export interface RelatedDestination {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  href?: string;
  inPrep?: boolean;
}

export const RELATED_DESTINATIONS: RelatedDestination[] = [
  {
    eyebrow: "Value Creation · 02",
    title: "Shared Strategic\nInfrastructure",
    subtitle: "Capabilities built once, shared where they fit",
    image: "/images/technology-leverage/related-01-shared-infra.webp",
    alt: "Shared Strategic Infrastructure",
    href: "/shared-strategic-infrastructure",
  },
  {
    eyebrow: "Value Creation · 01",
    title: "Capital Allocation",
    subtitle: "Three decision lenses",
    image: "/images/technology-leverage/related-02-capital-allocation.webp",
    alt: "Capital Allocation",
    href: "/capital-allocation",
  },
  {
    eyebrow: "Active Ownership",
    title: "Portfolio Stewardship",
    subtitle: "Long-term care of each business",
    image: "/images/technology-leverage/related-03-stewardship.webp",
    alt: "Portfolio Stewardship",
    href: "/our-approach-active-ownership-operating-autonomy",
  },
  {
    eyebrow: "Active Ownership",
    title: "Operating Autonomy",
    subtitle: "Page in preparation",
    image: "/images/technology-leverage/related-04-autonomy.webp",
    alt: "Operating Autonomy in preparation",
    inPrep: true,
  },
];

export interface LedgerCell {
  term: string;
  detail: string;
  isStatusPill?: boolean;
}

export const PUBLISHING_LEDGER_CELLS: LedgerCell[] = [
  {
    term: "Status",
    detail: "Prepared for approval, not live",
    isStatusPill: true,
  },
  {
    term: "Claim owner",
    detail: "Corporate Product (to\nbe confirmed)",
  },
  {
    term: "Source",
    detail: "Zoiko Markets About\nUs",
  },
  {
    term: "Verified live items",
    detail: "None yet",
  },
];
