export interface HeroQuadTile {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  key: "control" | "orchestration" | "integration" | "evidence";
  badgePosition: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export interface AnchorNavItem {
  label: string;
  href: string;
}

export interface SevenStepItem {
  num: string;
  title: string;
  image: string;
  alt: string;
  owner: string;
  shouldHappen: string;
  ifWrong: string;
  collapsedTheme?: "plum" | "cream";
}

export interface RoleCard {
  title: string;
  description: string;
  ownershipLabel: string;
  image: string;
  alt: string;
  highlighted?: boolean;
}

export interface ControlPatternCard {
  title: string;
  description: string;
  analogy: string;
  image: string;
  alt: string;
  span: "7" | "5";
}

export interface EvidenceRecordVersion {
  id: "v1" | "v2";
  buttonLabel: string;
  heading: string;
  badge: string;
  rows: {
    term: string;
    value: string;
    hint: string;
  }[];
  footerNote: string;
}

export interface GatewayCard {
  status: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface EntitlementScenario {
  id: string;
  label: string;
  results: Record<
    "tenant" | "role" | "institution" | "product" | "jurisdiction" | "consent" | "authorization",
    "Passes" | "Fails"
  >;
  statusSummary: string;
  passed: boolean;
}

export interface FailureProblemItem {
  id:
    | "reject"
    | "hold"
    | "duplicate"
    | "timeout"
    | "reversal"
    | "mismatch"
    | "review"
    | "escalation";
  label: string;
  means: string;
  next: string;
  neverMeans: string;
}

export interface MomentStageCard {
  title: string;
  description: string;
  notYet: string;
  highlightedBg?: boolean;
}

export interface ReconciliationResultRow {
  key: "matched" | "adjusted" | "missing" | "unresolved";
  title: string;
  description: string;
  statusLabel: string;
}

export interface SecurityPrincipleItem {
  key: "least" | "tamper" | "retention" | "logging" | "segregation" | "recovery";
  title: string;
  description: string;
  tallBottom?: boolean;
}

export interface ReadinessStepCard {
  num: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  offsetDown?: boolean;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface RelatedFocusItem {
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
}

export const HERO_QUAD_TILES: HeroQuadTile[] = [
  {
    key: "control",
    title: "Control",
    subtitle: "Check it is allowed.",
    image: "/images/transaction-enablement-infrastructure/hero-control.webp",
    alt: "A person checking a page line by line with a pen",
    badgePosition: "top-left",
  },
  {
    key: "orchestration",
    title: "Orchestration",
    subtitle: "Do steps in the right order.",
    image: "/images/transaction-enablement-infrastructure/hero-orchestration.webp",
    alt: "A dense city at night seen from above, its streets lit",
    badgePosition: "top-right",
  },
  {
    key: "integration",
    title: "Integration",
    subtitle: "Help systems understand\neach other.",
    image: "/images/transaction-enablement-infrastructure/hero-integration.webp",
    alt: "A person walking across a long suspension bridge",
    badgePosition: "bottom-left",
  },
  {
    key: "evidence",
    title: "Evidence",
    subtitle: "Keep a record anyone can\nfollow.",
    image: "/images/transaction-enablement-infrastructure/hero-evidence.webp",
    alt: "Personal items laid out one by one in neat rows",
    badgePosition: "bottom-right",
  },
];

export const ON_THIS_PAGE_ITEMS: AnchorNavItem[] = [
  { label: "The focus", href: "#the-focus" },
  { label: "The model", href: "#the-model" },
  { label: "Evidence", href: "#evidence" },
  { label: "When things go wrong", href: "#when-things-go-wrong" },
  { label: "Boundaries", href: "#boundaries" },
  { label: "Getting ready", href: "#getting-ready" },
  { label: "Questions", href: "#questions" },
];

export const AVAILABLE_TODAY_POINTS: string[] = [
  "No transactions are processed here",
  "No licensed service is offered or implied",
  "No connections or partners are claimed",
];

export const SEVEN_STEPS: SevenStepItem[] = [
  {
    num: "1",
    title: "Request",
    image: "/images/transaction-enablement-infrastructure/step-01.webp",
    alt: "Hands typing on a laptop",
    owner: "The originator",
    shouldHappen: "A workflow request is\ncreated with its\napproved context.",
    ifWrong: "A request is only a\nrequest. It never\nmeans approval.",
  },
  {
    num: "2",
    title: "Validation",
    image: "/images/transaction-enablement-infrastructure/step-02.webp",
    alt: "A fan of color samples used for matching",
    owner: "Validation rules owner",
    shouldHappen: "Format, identifiers and\nrequired fields pass\nstated schema checks.",
    ifWrong: "Malformed requests\nstop here with a clear\nreason code.",
  },
  {
    num: "3",
    title: "Authorization",
    image: "/images/transaction-enablement-infrastructure/step-03.webp",
    alt: "A person writing in a notebook",
    owner: "Authorized approver",
    shouldHappen: "Entitlements, limits,\njurisdiction and consent\nare confirmed.",
    ifWrong: "Unapproved items\nhold for human review\nand never advance.",
  },
  {
    num: "4",
    title: "Orchestration",
    image: "/images/transaction-enablement-infrastructure/step-04.webp",
    alt: "Trucks lined up in order, ready to leave",
    owner: "Workflow coordinator",
    shouldHappen: "Prerequisites complete\nin sequence and hand\noff cleanly.",
    ifWrong: "Out-of-order steps pause\nuntil earlier steps\ncomplete.",
  },
  {
    num: "5",
    title: "External processing",
    image: "/images/transaction-enablement-infrastructure/step-05.webp",
    alt: "Stacked sacks of goods in a warehouse",
    owner: "Authorized external\ninstitution",
    shouldHappen: "The licensed party makes\nregulated decisions and\nprocesses externally.",
    ifWrong: "Any regulated failure\nremains owned by that\nexternal institution.",
    collapsedTheme: "cream",
  },
  {
    num: "6",
    title: "Acknowledgement",
    image: "/images/transaction-enablement-infrastructure/step-06.webp",
    alt: "A smiling man taking a phone call",
    owner: "Receiving gateway",
    shouldHappen: "Structured response is\nreceived and recorded\nas confirmation only.",
    ifWrong: "Missing replies raise\ntimeouts without\nassuming completion.",
  },
  {
    num: "7",
    title: "Reconciliation",
    image: "/images/transaction-enablement-infrastructure/step-07.webp",
    alt: "People comparing notes on a large sheet of paper",
    owner: "Reconciliation owner",
    shouldHappen: "Expected records and\nconfirmed answers are\nmatched with evidence.",
    ifWrong: "Exceptions remain open\nand assigned to a\nnamed owner.",
  },
];

export const FIVE_ROLES: RoleCard[] = [
  {
    title: "Institution",
    description: "Starts the request and\ndecides whether to go\nahead.",
    ownershipLabel: "Owns its customers and\nits own records",
    image: "/images/transaction-enablement-infrastructure/role-01.webp",
    alt: "A team in discussion around a table",
  },
  {
    title: "Authorized provider",
    description: "Holds the license and\nmakes regulated decisions.",
    ownershipLabel: "Owns execution,\ncustody and settlement",
    image: "/images/transaction-enablement-infrastructure/role-02.webp",
    alt: "A man in a dark suit",
    highlighted: true,
  },
  {
    title: "External processor",
    description: "Carries out agreed\nprocessing and sends a\nreply.",
    ownershipLabel: "Owns its own systems\nand outcomes",
    image: "/images/transaction-enablement-infrastructure/role-03.webp",
    alt: "A person working at a laptop in the evening",
  },
  {
    title: "Data steward",
    description: "Looks after sources, usage\nrights and corrections.",
    ownershipLabel: "Owns data quality and\npermitted use",
    image: "/images/transaction-enablement-infrastructure/role-04.webp",
    alt: "A smiling woman wearing glasses outdoors",
  },
  {
    title: "Control operator",
    description: "Runs the checks and\nreviews anything on hold.",
    ownershipLabel: "Owns review decisions,\nnever the transaction",
    image: "/images/transaction-enablement-infrastructure/role-05.webp",
    alt: "A man with glasses in front of a gray wall",
  },
];

export const CONTROL_PATTERNS: ControlPatternCard[] = [
  {
    title: "Rule checks",
    description: "Compare each request with the rules before\nit moves.",
    analogy: "Like checking the map before you set off.",
    image: "/images/transaction-enablement-infrastructure/pattern-01.webp",
    alt: "Hands working together over an open map and notebook",
    span: "7",
  },
  {
    title: "Process sequencing",
    description: "Nothing starts until the step before it is\ncomplete.",
    analogy: "Like traffic moving in lanes.",
    image: "/images/transaction-enablement-infrastructure/pattern-02.webp",
    alt: "Streams of light flowing in one direction along a city road",
    span: "5",
  },
  {
    title: "Accountable handoffs",
    description: "Every handover names who gave it and who\ntook it.",
    analogy: "Like passing a baton, with both names written\ndown.",
    image: "/images/transaction-enablement-infrastructure/pattern-03.webp",
    alt: "Colleagues working side by side at a wooden table",
    span: "5",
  },
  {
    title: "Separation of duties",
    description: "The person who asks is never the only\nperson who approves.",
    analogy: "Like separate panels that share one frame.",
    image: "/images/transaction-enablement-infrastructure/pattern-04.webp",
    alt: "Tall colored panels standing side by side, each one separate",
    span: "7",
  },
];

export const EVIDENCE_VERSIONS: EvidenceRecordVersion[] = [
  {
    id: "v1",
    buttonLabel: "Version 1",
    heading: "Evidence record, version 1",
    badge: "Specimen, not real data",
    rows: [
      {
        term: "Source ID",
        value: "SPECIMEN-SOURCE-01",
        hint: "Where the information came from.",
      },
      {
        term: "Event time",
        value: "2026-01-15, 10:30 UTC (example)",
        hint: "When it happened, with the time zone.",
      },
      {
        term: "Actor",
        value: "Role: rules checker",
        hint: "Which role did it. No real names appear here.",
      },
      {
        term: "Decision version",
        value: "Policy 1.0 (example)",
        hint: "Which version of the rules was used.",
      },
      {
        term: "Status",
        value: "Validated",
        hint: "What is known at this moment.",
      },
      {
        term: "Audit reference",
        value: "SPECIMEN-AUDIT-01",
        hint: "How a reviewer can find it again.",
      },
    ],
    footerNote:
      "This is the first entry. The layout is designed for attributable records. We make no claim that\nthey cannot be changed.",
  },
  {
    id: "v2",
    buttonLabel: "Version 2, corrected",
    heading: "Evidence record, version 2",
    badge: "Specimen, not real data",
    rows: [
      {
        term: "Source ID",
        value: "SPECIMEN-SOURCE-01 (linked)",
        hint: "Links back to the original entry instead of overwriting it.",
      },
      {
        term: "Event time",
        value: "2026-01-15, 10:42 UTC (example)",
        hint: "Correction time recorded separately.",
      },
      {
        term: "Actor",
        value: "Role: control reviewer",
        hint: "Named role that approved the amendment.",
      },
      {
        term: "Decision version",
        value: "Policy 1.1 (example)",
        hint: "Updated rule reference preserved in the audit trail.",
      },
      {
        term: "Status",
        value: "Adjusted with note",
        hint: "Shows the amended state clearly.",
      },
      {
        term: "Audit reference",
        value: "SPECIMEN-AUDIT-02 → SPECIMEN-AUDIT-01",
        hint: "Cross-references the prior version cleanly.",
      },
    ],
    footerNote:
      "Version 2 preserves Version 1 in full and records who proposed and approved the correction.",
  },
];

export const GATEWAY_CARDS: GatewayCard[] = [
  {
    status: "Proposed",
    title: "Candidate connectors",
    description:
      "Possible links to outside systems. None is named\nuntil it is tested and approved.",
    image: "/images/transaction-enablement-infrastructure/gateway-01.webp",
    alt: "Bridge cables converging on a tall stone tower",
  },
  {
    status: "Proposed",
    title: "Format mapping",
    description:
      "Translates fields between systems and records\nwhich version of the mapping was used.",
    image: "/images/transaction-enablement-infrastructure/gateway-02.webp",
    alt: "A person writing notes beside several open books",
  },
  {
    status: "Proposed",
    title: "Fallback states",
    description:
      "If a link is down, the request waits as pending or\nnot sent. It never looks complete.",
    image: "/images/transaction-enablement-infrastructure/gateway-03.webp",
    alt: "Open umbrellas overlapping against the sky",
  },
];

export const ENTITLEMENT_CHECK_FIELDS: {
  id:
    | "tenant"
    | "role"
    | "institution"
    | "product"
    | "jurisdiction"
    | "consent"
    | "authorization";
  label: string;
  hint: string;
}[] = [
  { id: "tenant", label: "Tenant", hint: "The right customer space" },
  { id: "role", label: "Role", hint: "A job that needs it" },
  { id: "institution", label: "Institution", hint: "The right organization" },
  { id: "product", label: "Product", hint: "The right kind of product" },
  { id: "jurisdiction", label: "Jurisdiction", hint: "The right place" },
  { id: "consent", label: "Consent", hint: "Permission was given" },
  { id: "authorization", label: "Authorization", hint: "The action is approved" },
];

export const ENTITLEMENT_SCENARIOS: EntitlementScenario[] = [
  {
    id: "all-match",
    label: "Everything matches",
    results: {
      tenant: "Passes",
      role: "Passes",
      institution: "Passes",
      product: "Passes",
      jurisdiction: "Passes",
      consent: "Passes",
      authorization: "Passes",
    },
    statusSummary:
      "All seven checks pass. The request may move to the next step. It is still\nnot executed.",
    passed: true,
  },
  {
    id: "wrong-role",
    label: "Right person, wrong role",
    results: {
      tenant: "Passes",
      role: "Fails",
      institution: "Passes",
      product: "Passes",
      jurisdiction: "Passes",
      consent: "Passes",
      authorization: "Fails",
    },
    statusSummary:
      "Stopped at Role and Authorization. The request is held before forwarding and routed for review.",
    passed: false,
  },
  {
    id: "wrong-region",
    label: "Right team, wrong region",
    results: {
      tenant: "Passes",
      role: "Passes",
      institution: "Passes",
      product: "Passes",
      jurisdiction: "Fails",
      consent: "Passes",
      authorization: "Fails",
    },
    statusSummary:
      "Stopped at Jurisdiction and Authorization. Geographic scope mismatches block execution cleanly.",
    passed: false,
  },
  {
    id: "consent-ended",
    label: "Consent has ended",
    results: {
      tenant: "Passes",
      role: "Passes",
      institution: "Passes",
      product: "Passes",
      jurisdiction: "Passes",
      consent: "Fails",
      authorization: "Fails",
    },
    statusSummary:
      "Stopped at Consent. When an authorization or consent expires, downstream processing stops.",
    passed: false,
  },
];

export const FAILURE_PROBLEMS: FailureProblemItem[] = [
  {
    id: "reject",
    label: "Reject",
    means: "A check failed, and the request cannot go forward.",
    next: "Say why in plain words and record which rule was used.",
    neverMeans: "That it cannot be corrected and sent again.",
  },
  {
    id: "hold",
    label: "Hold",
    means: "The workflow pauses because a condition or sign-off is incomplete.",
    next: "Assign a named owner and show exactly what information is missing.",
    neverMeans: "That the request was accepted or processed.",
  },
  {
    id: "duplicate",
    label: "Duplicate",
    means: "The same request identifier was seen more than once.",
    next: "Retain the first record, flag the repeat and avoid acting twice.",
    neverMeans: "That a second transaction occurred.",
  },
  {
    id: "timeout",
    label: "Timeout",
    means: "No confirmation arrived from the downstream system within the window.",
    next: "Mark the state as unknown and verify before retrying or closing.",
    neverMeans: "That the message succeeded or failed automatically.",
  },
  {
    id: "reversal",
    label: "Reversal request",
    means: "An authorized requester has asked to unwind a prior step.",
    next: "Route to the licensed external institution that controls settlement.",
    neverMeans: "That a completed trade or transfer has already been undone.",
  },
  {
    id: "mismatch",
    label: "Mismatch",
    means: "Expected fields and external confirmations do not align.",
    next: "Isolate the record cleanly with both versions preserved for reconciliation.",
    neverMeans: "That either side should silently overwrite the other.",
  },
  {
    id: "review",
    label: "Manual review",
    means: "An exception triggered a mandatory human check before proceeding.",
    next: "Record who reviewed the context and what decision was logged.",
    neverMeans: "Automatic approval after a delay.",
  },
  {
    id: "escalation",
    label: "Escalation",
    means: "A conflict, risk limit or repeated failure requires senior oversight.",
    next: "Transfer ownership with full evidence to the accountable governance lead.",
    neverMeans: "That accountability leaves the named legal entity.",
  },
];

export const MOMENT_STAGES: MomentStageCard[] = [
  {
    title: "1. Requested",
    description: "Someone has asked.",
    notYet: "Not yet: approved",
  },
  {
    title: "2. Received",
    description: "The message arrived.",
    notYet: "Not yet: checked",
  },
  {
    title: "3. Validated",
    description: "It passed the stated\nchecks.",
    notYet: "Not yet: agreed to",
  },
  {
    title: "4. Accepted",
    description: "The responsible\nparty agreed to act.",
    notYet: "Not yet: executed",
    highlightedBg: true,
  },
  {
    title: "5. Processing",
    description: "Work is under way\noutside.",
    notYet: "Not yet: finished",
  },
  {
    title: "6. Confirmed",
    description: "The responsible\nparty sent its answer.",
    notYet: "Not yet: matched",
  },
  {
    title: "7. Reconciled",
    description: "Records on both\nsides agree.",
    notYet: "Not a new promise",
  },
];

export const RECONCILIATION_ROWS: ReconciliationResultRow[] = [
  {
    key: "matched",
    title: "Matched",
    description: "Both records agree, and the evidence is attached.",
    statusLabel: "Closed",
  },
  {
    key: "adjusted",
    title: "Adjusted",
    description: "A difference was explained, approved and added as a new version.",
    statusLabel: "Closed with note",
  },
  {
    key: "missing",
    title: "Missing",
    description: "One side has no confirmation yet, so someone asks for it.",
    statusLabel: "Open",
  },
  {
    key: "unresolved",
    title: "Unresolved",
    description: "The records disagree. A named owner keeps the case until it is resolved.",
    statusLabel: "Open",
  },
];

export const NOT_DO_ROLES: string[] = [
  "Broker-dealer",
  "Exchange",
  "Bank",
  "Custodian",
  "Asset manager",
  "Execution service",
];

export const BOUNDARY_NOTES: { title: string; description: string }[] = [
  {
    title: "Named legal accountability",
    description: "Each regulated step belongs to a specific, authorized legal entity.",
  },
  {
    title: "Careful product language",
    description:
      "Words such as “executed” or “settled” are used only when the\nresponsible party says so.",
  },
  {
    title: "Review before any claim",
    description:
      "Licensing is reviewed for each country. Rules are never assumed to be\nthe same everywhere.",
  },
];

export const SECURITY_PRINCIPLES: SecurityPrincipleItem[] = [
  {
    key: "least",
    title: "Least privilege",
    description: "People get only the\naccess their job needs.",
    tallBottom: true,
  },
  {
    key: "tamper",
    title: "Tamper resistance",
    description: "Changes should be hard\nto hide and easy to\ntrace.",
  },
  {
    key: "retention",
    title: "Retention",
    description: "Records are kept for an\nagreed time, then\nremoved.",
  },
  {
    key: "logging",
    title: "Logging",
    description: "Important actions leave a\nclear trail.",
    tallBottom: true,
  },
  {
    key: "segregation",
    title: "Segregation",
    description: "Each institution’s\ninformation stays\nseparate.",
  },
  {
    key: "recovery",
    title: "Recovery",
    description: "Plan and test how to get\nback to a known state.",
    tallBottom: true,
  },
];

export const READINESS_STEPS: ReadinessStepCard[] = [
  {
    num: "1",
    title: "Bring people together",
    description: "Agree who owns operations,\nrisk, technology and legal\ndecisions.",
    image: "/images/transaction-enablement-infrastructure/place-01.webp",
    alt: "Colleagues with laptops around a table",
  },
  {
    num: "2",
    title: "Map the process",
    description: "Draw today’s steps, handoffs\nand exceptions before changing\nany.",
    image: "/images/transaction-enablement-infrastructure/place-02.webp",
    alt: "A map covered with a camera, passport and coffee",
    offsetDown: true,
  },
  {
    num: "3",
    title: "Assess legal and\nsecurity needs",
    description: "Let the right experts review the\nscope, data and controls.",
    image: "/images/transaction-enablement-infrastructure/place-03.webp",
    alt: "Hands making notes beside a laptop",
  },
  {
    num: "4",
    title: "Agree the contracts",
    description: "Write down responsibilities, data\nrights and exit terms.",
    image: "/images/transaction-enablement-infrastructure/place-04.webp",
    alt: "A person about to write on a notepad",
    offsetDown: true,
  },
  {
    num: "5",
    title: "Manage the change",
    description: "Train people, start small and set\ndates to review progress.",
    image: "/images/transaction-enablement-infrastructure/place-05.webp",
    alt: "Calendar pages and a watch on a dark desk",
  },
];

export const WHY_PORTFOLIO_POINTS: {
  key: "workflows" | "evidence" | "patience";
  lead: string;
  body: string;
}[] = [
  {
    key: "workflows",
    lead: "It sits beneath many workflows.",
    body: " The same careful\npatterns can help in more than one place.",
  },
  {
    key: "evidence",
    lead: "It is built on evidence.",
    body: " That matches how we want\nevery business to work.",
  },
  {
    key: "patience",
    lead: "It rewards patience.",
    body: " Trust in controls grows over\nyears, not quarters.",
  },
];

export const PARTNER_HAVE_READY: string[] = [
  "Your organization and role",
  "A short, high-level summary",
  "The workflow problem you see",
];

export const PARTNER_NEVER_SEND: string[] = [
  "Transaction IDs or statements",
  "Customer documents",
  "Passwords, keys or account details",
];

export const TEI_FAQS: FaqEntry[] = [
  {
    question: "Does Zoiko Markets execute or settle transactions?",
    answer:
      "No. This page describes a strategic holding-company focus. It does not establish Zoiko\nMarkets as an execution, clearing or settlement service.",
  },
  {
    question: "What does transaction enablement mean here?",
    answer:
      "It refers to the surrounding controls, orchestration, integration and evidence layers that support governed workflows while regulated execution stays with appropriately authorized institutions.",
  },
  {
    question: "Does an acknowledgement mean a transaction settled?",
    answer:
      "No. Acknowledgement confirms receipt or an external reply only. Settlement or execution can only be confirmed by the authorized external institution.",
  },
  {
    question: "Are live APIs or counterparties available?",
    answer:
      "No. This page presents proposed design models and strategic portfolio direction. No live APIs, connections or operating services are claimed here.",
  },
  {
    question: "Who controls permissions and transaction data?",
    answer:
      "Each institution and data steward retains control over its own permissions, licensing and records, with segregation between organizations.",
  },
  {
    question: "Can financial institutions explore collaboration?",
    answer:
      "Zoiko Markets welcomes future conversations once its approved contact route opens. In the meantime, no online inquiry intake is active.",
  },
  {
    question: "What happens when a workflow fails?",
    answer:
      "Failure states (such as Reject, Hold, Duplicate, Timeout, Mismatch or Escalation) stop automation safely, preserve prior records and assign a named owner.",
  },
  {
    question: "Can AI approve transactions?",
    answer:
      "No. Governance and approval checks always require explicit authorization from named rules and accountable human or legal-entity owners.",
  },
];

export const RELATED_FOCUS_AREAS: RelatedFocusItem[] = [
  {
    title: "Market Infrastructure",
    description: "The connective layer beneath\nmarkets",
    href: "/market-infrastructure",
    image: "/images/transaction-enablement-infrastructure/rel-01.webp",
    alt: "A lit bridge over a calm river at dusk",
  },
  {
    title: "Market Connectivity",
    description: "See: one gateway in, one clear way\nthrough",
    href: "#gateway",
    image: "/images/transaction-enablement-infrastructure/rel-02.webp",
    alt: "Light trails flowing through a city at night",
  },
  {
    title: "Trading & Workflow\nTechnology",
    description: "See: seven steps, from request to\nreconciliation",
    href: "#the-model",
    image: "/images/transaction-enablement-infrastructure/rel-03.webp",
    alt: "A person working at a laptop on a wooden desk",
  },
  {
    title: "Portfolio Mandate",
    description: "See: why this belongs in our\nportfolio",
    href: "#why-portfolio",
    image: "/images/transaction-enablement-infrastructure/rel-04.webp",
    alt: "A long wooden pier reaching into still water",
  },
];
