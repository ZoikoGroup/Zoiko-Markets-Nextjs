export const POLICY_TABS = [
  { label: "Privacy Notice", href: "/privacy-and-data-protection", active: false },
  { label: "Terms of Use", href: "/terms-of-use", active: true },
  { label: "Cookie Notice", href: "/legal-and-policies", active: false },
] as const;

export const TOC_ITEMS = [
  { id: "about", label: ["About these terms"] },
  { id: "info", label: ["Corporate information, not", "financial services"] },
  { id: "use", label: ["Using the website"] },
  { id: "ip", label: ["Intellectual property"] },
  { id: "submissions", label: ["Information you send us"] },
  { id: "links", label: ["Links to other websites"] },
  { id: "availability", label: ["Availability and changes to", "the website"] },
  { id: "disclaimers", label: ["Disclaimers"] },
  { id: "liability", label: ["Limitation of liability"] },
  { id: "indemnity", label: ["Indemnity"] },
  { id: "law", label: ["Governing law and disputes"] },
  { id: "changes", label: ["Changes to these terms"] },
  { id: "general", label: ["General"] },
  { id: "contact", label: ["Contact us"] },
] as const;

export const IN_BRIEF_ITEMS = [
  [
    "These terms are an agreement between you and Zoiko Markets Inc. about your use of",
    "www.zoikomarkets.com.",
  ],
  [
    "The website provides corporate information only. It isn’t investment advice or an offer to",
    "buy or sell anything.",
  ],
  [
    "You may view and share our content for personal or internal business use, but not copy it",
    "for commercial purposes.",
  ],
  ["The website is provided “as is”, and our liability is limited as set out below."],
  ["These terms are governed by the laws of the State of Delaware, USA."],
] as const;

export const RELATED_POLICIES = [
  {
    title: "Privacy Notice",
    descLines: ["How we handle personal information"],
    href: "/privacy-and-data-protection",
  },
  {
    title: "Cookie Notice",
    descLines: ["Cookies we use and your choices"],
    href: "/legal-and-policies",
  },
  {
    title: "Legal & Policies",
    descLines: ["All website notices in one place"],
    href: "/legal-and-policies",
  },
  {
    title: "Accessibility",
    descLines: ["How we make the website usable for", "everyone"],
    href: "/accessibility",
  },
] as const;
