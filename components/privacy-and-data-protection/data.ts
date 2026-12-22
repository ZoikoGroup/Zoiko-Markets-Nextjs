import type { BadgeTone } from "./ui";

const IMG = "/images/privacy-and-data-protection";

export const HERO_PILLS = [
  {
    icon: `${IMG}/icon-pill-collect.svg`,
    label: "Collect only what’s needed",
    posClass: "left-0 sm:left-[-11.52px] top-[230px]",
  },
  {
    icon: `${IMG}/icon-pill-choices.svg`,
    label: "Choices you can change",
    posClass: "right-0 sm:right-auto sm:left-[365.33px] top-[90px]",
  },
  {
    icon: `${IMG}/icon-pill-access.svg`,
    label: "Access on a need-to-know basis",
    posClass: "left-0 sm:left-[11.52px] top-[402px]",
  },
];

export const HERO_ASSETS = {
  rings: `${IMG}/hero-rings.svg`,
  main: `${IMG}/hero-main.webp`,
  topCircle: `${IMG}/hero-top-circle.webp`,
  bottomCircle: `${IMG}/hero-bottom-circle.webp`,
  arrow: `${IMG}/icon-arrow-right.svg`,
  info: `${IMG}/icon-hero-info.svg`,
  shield: `${IMG}/icon-hero-shield.svg`,
};

export const QUICK_STATUS_ITEMS = [
  {
    title: "Privacy Notice",
    badge: "Not yet published",
    description:
      "The binding notice will be linked here once it’s legally approved.",
    icon: `${IMG}/icon-status-notice.svg`,
  },
  {
    title: "Cookie preferences",
    badge: "Not yet available",
    description:
      "Choices will be offered only through a working, accessible tool.",
    icon: `${IMG}/icon-status-cookies.svg`,
  },
  {
    title: "Privacy contact",
    badge: "Not yet available",
    description:
      "A secure, staffed route is needed before requests can be taken.",
    icon: `${IMG}/icon-status-contact.svg`,
  },
];

export const TRUTH_LEGEND_ITEMS: Array<{
  badge: string;
  tone: BadgeTone;
  hollowDot?: boolean;
  description: string;
}> = [
  {
    badge: "Principle",
    tone: "green",
    description:
      "Privacy and security governance at portfolio level, as described on the About page.",
  },
  {
    badge: "Proposed practice",
    tone: "lilac",
    description: "How things should work. Not yet confirmed as operating.",
  },
  {
    badge: "Pending disclosure",
    tone: "gray",
    hollowDot: true,
    description:
      "Details such as retention periods, vendors and transfers, which need signed evidence.",
  },
];

export const RESPONSIBILITY_CARDS = [
  {
    badge: "Holding company",
    title: "Zoiko Markets Inc.",
    description:
      "Corporate interactions, such as this website and corporate inquiries.",
    noticeLabel: "Own notice:",
    noticeStatus: "pending",
    image: `${IMG}/responsibility-holding.webp`,
    imageAlt: "An empty boardroom with a long table",
    icon: `${IMG}/icon-notice-doc-1.svg`,
  },
  {
    badge: "Trading name",
    title: "Talvrin",
    description:
      "Its own products and services. Product privacy terms stay with Talvrin.",
    noticeLabel: "Product notice:",
    noticeStatus: "separate",
    image: `${IMG}/responsibility-talvrin.webp`,
    imageAlt: "Monitors glowing on a desk in a dark room",
    icon: `${IMG}/icon-notice-doc-2.svg`,
  },
  {
    badge: "Operating businesses",
    title: "Portfolio businesses",
    description:
      "Their own customers and services, under their own notices where they apply.",
    noticeLabel: "Own notices:",
    noticeStatus: "per business",
    image: `${IMG}/responsibility-operating.webp`,
    imageAlt: "A team meeting around a table with laptops",
    icon: `${IMG}/icon-notice-doc-3.svg`,
  },
];

export const LIFECYCLE_STAGES = [
  {
    step: "1",
    title: "Collect",
    description: "Only what’s needed for a stated purpose",
    image: `${IMG}/lifecycle-collect.webp`,
  },
  {
    step: "2",
    title: "Use",
    description: "Only for the purpose it was collected for",
    image: `${IMG}/lifecycle-use.webp`,
  },
  {
    step: "3",
    title: "Store",
    description: "Protected, with access on a need-to-know basis",
    image: `${IMG}/lifecycle-store.webp`,
  },
  {
    step: "4",
    title: "Share",
    description: "Only with documented recipients",
    image: `${IMG}/lifecycle-share.webp`,
  },
  {
    step: "5",
    title: "Delete",
    description: "When an approved schedule says it’s no longer needed",
    image: `${IMG}/lifecycle-delete.webp`,
  },
];

export const PURPOSE_CARDS: Array<{
  title: string;
  badge: string;
  tone: BadgeTone;
  highlighted?: boolean;
  description: string;
  image: string;
  imageAlt: string;
}> = [
  {
    title: "Newsletter",
    badge: "Visible, terms pending",
    tone: "green",
    highlighted: true,
    description:
      "A sign-up field appears on the homepage. Its legal terms, opt-in method and unsubscribe process still need verification.",
    image: `${IMG}/purpose-newsletter.webp`,
    imageAlt: "A woman working on a laptop at a desk with flowers",
  },
  {
    title: "Contact",
    badge: "To be verified",
    tone: "lilac",
    description:
      "Answering messages sent through an approved contact route.",
    image: `${IMG}/purpose-contact.webp`,
    imageAlt: "A woman relaxing on a sofa while working on a laptop",
  },
  {
    title: "Analytics",
    badge: "To be verified",
    tone: "lilac",
    description:
      "Understanding how the site is used, without capturing what people type.",
    image: `${IMG}/purpose-analytics.webp`,
    imageAlt: "Lines of code on a dark computer screen",
  },
  {
    title: "Business inquiries",
    badge: "To be verified",
    tone: "lilac",
    description:
      "Responding to partnership or corporate questions through approved routes.",
    image: `${IMG}/purpose-inquiries.webp`,
    imageAlt: "People watching a presentation in a meeting room",
  },
];

export const CONSENT_RULES = [
  {
    icon: `${IMG}/icon-choice-optional.svg`,
    title: "Optional means optional",
    description: "Nothing optional is bundled with something you need.",
  },
  {
    icon: `${IMG}/icon-choice-equal.svg`,
    title: "Equal buttons",
    description: "Rejecting is as easy as accepting.",
  },
  {
    icon: `${IMG}/icon-choice-unticked.svg`,
    title: "No pre-ticked boxes",
    description: "Optional choices start switched off.",
  },
  {
    icon: `${IMG}/icon-choice-withdraw.svg`,
    title: "Change your mind any time",
    description: "Withdrawing should be as easy as agreeing.",
  },
];

export const USER_RIGHTS = [
  {
    icon: `${IMG}/icon-right-access.svg`,
    title: "Access",
    description: "Ask what’s held about you",
  },
  {
    icon: `${IMG}/icon-right-correction.svg`,
    title: "Correction",
    description: "Fix what’s wrong",
  },
  {
    icon: `${IMG}/icon-right-deletion.svg`,
    title: "Deletion",
    description: "Ask for it to be erased",
  },
  {
    icon: `${IMG}/icon-right-objection.svg`,
    title: "Objection",
    description: "Say no to certain uses",
  },
  {
    icon: `${IMG}/icon-right-withdraw.svg`,
    title: "Withdraw consent",
    description: "Change an earlier yes",
  },
  {
    icon: `${IMG}/icon-right-portability.svg`,
    title: "Portability",
    description: "Get a copy to take elsewhere",
  },
];

export const RETENTION_STEPS = [
  {
    title: "Created",
    subtitle: "For a stated purpose",
    filled: false,
  },
  {
    title: "Kept",
    subtitle: "[Approved period]",
    filled: false,
  },
  {
    title: "Reviewed",
    subtitle: "Still needed?",
    filled: false,
  },
  {
    title: "Deleted",
    subtitle: "Or anonymized",
    filled: true,
  },
];

export const ENGINEERING_PILLARS = [
  {
    icon: `${IMG}/icon-eng-minimization.svg`,
    title: "Minimization",
    description: "Fewer fields, less risk",
  },
  {
    icon: `${IMG}/icon-eng-access.svg`,
    title: "Role-based access",
    description: "Only the people who need it",
  },
  {
    icon: `${IMG}/icon-eng-audit.svg`,
    title: "Audit trails",
    description: "Who did what, and when",
  },
  {
    icon: `${IMG}/icon-eng-storage.svg`,
    title: "Secure storage",
    description: "Protected where it’s kept",
  },
  {
    icon: `${IMG}/icon-eng-triage.svg`,
    title: "Breach triage",
    description: "Fast, owned response",
  },
];

export const INCIDENT_STEPS = [
  {
    step: "1",
    title: "Report",
    description: "Through a secure channel, once one is active",
  },
  {
    step: "2",
    title: "Triage",
    description: "Assess what happened and who is affected",
  },
  {
    step: "3",
    title: "Escalate",
    description: "To the accountable owner",
  },
  {
    step: "4",
    title: "Communicate",
    description: "Tell the people affected, as the law requires",
  },
  {
    step: "5",
    title: "Correct",
    description: "Fix the cause and record the lesson",
  },
];

export const TRANSPARENCY_REGISTER_ROWS: Array<{
  item: string;
  status: string;
  tone: BadgeTone;
  hollowDot?: boolean;
  owner: string;
}> = [
  {
    item: "Privacy Notice",
    status: "Not published",
    tone: "gray",
    hollowDot: true,
    owner: "Corporate Legal (to be confirmed)",
  },
  {
    item: "Cookie Notice",
    status: "Not published",
    tone: "gray",
    hollowDot: true,
    owner: "Corporate Legal (to be confirmed)",
  },
  {
    item: "Consent tool",
    status: "Not active",
    tone: "gray",
    hollowDot: true,
    owner: "Product and Privacy (to be confirmed)",
  },
  {
    item: "Rights request route",
    status: "Not active",
    tone: "gray",
    hollowDot: true,
    owner: "Privacy (to be confirmed)",
  },
  {
    item: "Vendor register",
    status: "Pending",
    tone: "green",
    owner: "Legal and Security (to be confirmed)",
  },
  {
    item: "Retention schedule",
    status: "Pending",
    tone: "green",
    owner: "Legal (to be confirmed)",
  },
  {
    item: "Transfer register",
    status: "Pending",
    tone: "green",
    owner: "Legal (to be confirmed)",
  },
];

export const BOUNDARY_EXCLUSIONS = [
  "Replace a Privacy Notice",
  "Claim certifications",
  "Promise response times",
  "Collect personal information",
];

export const FAQ_ITEMS = [
  {
    question: "Is this the Privacy Notice?",
    answer:
      "No. This page explains the approach. The binding Privacy Notice isn’t published yet and will be linked once it’s legally approved.",
    defaultOpen: true,
  },
  {
    question: "Who is responsible for my information?",
    answer:
      "It depends on which business you’re dealing with. Zoiko Markets, Talvrin and each operating business may have their own responsibilities and notices.",
    defaultOpen: true,
  },
  {
    question: "How do I make a privacy request?",
    answer:
      "A secure request route isn’t active yet. Please don’t send personal details or ID through this website.",
    defaultOpen: true,
  },
  {
    question: "What happens to my newsletter email address?",
    answer:
      "A sign-up field appears on the homepage, and its legal terms, opt-in method and unsubscribe process still need verification before being formally published.",
    defaultOpen: false,
  },
  {
    question: "Can I manage cookie preferences?",
    answer:
      "No approved cookie list or consent tool is published yet. Preferences will be offered only through a working, accessible tool once active.",
    defaultOpen: false,
  },
  {
    question: "How long is information kept?",
    answer:
      "Retention periods must come from an owner-approved schedule. No specific retention periods are published yet.",
    defaultOpen: false,
  },
  {
    question: "Is Zoiko Markets certified for privacy or security?",
    answer:
      "This page sets out proposed engineering practices rather than claiming certifications. Approved controls will be covered on the Security page once published.",
    defaultOpen: false,
  },
];

export const RELATED_TRUST_CARDS = [
  {
    eyebrow: "Trust · 01",
    title: "Responsible Technology",
    caption: "Page in preparation",
    image: `${IMG}/related-responsible-tech.webp`,
    href: null as string | null,
  },
  {
    eyebrow: "Trust · 03",
    title: "Security",
    caption: "Page in preparation",
    image: `${IMG}/related-security.webp`,
    href: null as string | null,
  },
  {
    eyebrow: "Trust · 04",
    title: "Accessibility",
    caption: "Page in preparation",
    image: `${IMG}/related-accessibility.webp`,
    href: null as string | null,
  },
  {
    eyebrow: "Our Approach",
    title: "Strategic Governance",
    caption: "How decisions are governed",
    image: `${IMG}/related-strategic-governance.webp`,
    href: "/our-approach-overview",
  },
];

export const SECTION_ASSETS = {
  responsibilityInfo: `${IMG}/icon-responsibility-info.svg`,
  choiceConsent: `${IMG}/choice-consent.webp`,
  rightsOverview: `${IMG}/rights-overview.webp`,
  cookiesDesk: `${IMG}/cookies-desk.webp`,
  retentionClock: `${IMG}/retention-clock.webp`,
  transfersBg: `${IMG}/transfers-bg.webp`,
  transfersMap: `${IMG}/transfers-map.webp`,
  transfersProcessorsIcon: `${IMG}/icon-transfers-processors.svg`,
  transfersInternationalIcon: `${IMG}/icon-transfers-international.svg`,
  engineeringBg: `${IMG}/engineering-bg.webp`,
  incidentsWarning: `${IMG}/icon-incidents-warning.svg`,
  incidentsMountains: `${IMG}/incidents-mountains.webp`,
  registerSide: `${IMG}/register-side.webp`,
  boundaryBan: `${IMG}/icon-boundary-ban.svg`,
  nextStepsBg: `${IMG}/next-steps-bg.webp`,
  nextStepsArrow: `${IMG}/icon-nextsteps-arrow.svg`,
  nextStepsWarning: `${IMG}/icon-nextsteps-warning.svg`,
  faqSofa: `${IMG}/faq-sofa.webp`,
  faqOpenIcon: `${IMG}/icon-faq-open.svg`,
  faqClosedIcon: `${IMG}/icon-faq-closed.svg`,
  publicationCoffee: `${IMG}/publication-coffee.webp`,
};
