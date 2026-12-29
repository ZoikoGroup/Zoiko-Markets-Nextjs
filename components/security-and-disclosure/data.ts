export const UNDERLINE_LINK_CLASS =
  "underline decoration-[0.75px] underline-offset-[2.5px]";

export const POLICY_TABS = [
  { label: "Privacy Notice", href: "/privacy-notice", active: false },
  { label: "Terms of Use", href: "/terms-of-use", active: false },
  { label: "Cookie Notice", href: "/cookie-notice", active: false },
  { label: "Accessibility", href: "/accessibility", active: false },
  { label: "Security", href: "/security-and-disclosure", active: true },
] as const;

export const TOC_ITEMS = [
  { id: "scope", label: ["Scope of this page"] },
  { id: "governance", label: ["Governance and", "accountability"] },
  { id: "controls", label: ["How we protect information"] },
  { id: "suppliers", label: ["Suppliers and service", "providers"] },
  { id: "ai", label: ["Responsible use of AI"] },
  { id: "assurance", label: ["Security information for", "partners"] },
  { id: "report", label: ["Report a vulnerability"] },
  { id: "guidelines", label: ["Responsible disclosure", "guidelines"] },
  { id: "phishing", label: ["Phishing and impersonation"] },
  { id: "faq", label: ["Questions and answers"] },
  { id: "contact", label: ["Contact us"] },
] as const;

export const IN_BRIEF_ITEMS = [
  [
    "Security is overseen as part of Zoiko Markets Inc.’s governance and risk oversight.",
  ],
  [
    "We follow recognized good practice, including least-privilege access, multi-factor",
    "authentication and encryption in transit.",
  ],
  [
    "To report a potential vulnerability, email security@zoikomarkets.com. We welcome good-",
    "faith reports.",
  ],
  ["We don’t currently run a paid bug bounty program."],
  [
    "Zoiko Markets will never ask you for passwords or payment details by email.",
  ],
] as const;

export const REPORT_BULLETS = [
  "the website address or system affected;",
  "a description of the issue and its potential impact; and",
  "the steps needed to reproduce it, with screenshots if helpful.",
] as const;

export const DISCLOSURE_GUIDELINES = [
  ["Give us reasonable time to investigate and fix the issue before telling anyone else."],
  [
    "Don’t access, change or delete data that isn’t yours, and stop as soon as you can show the",
    "vulnerability exists.",
  ],
  ["Don’t degrade or disrupt our services, including through denial-of-service testing."],
  ["Don’t use social engineering, phishing or physical attacks against our people or premises."],
  ["Don’t use automated scanners in a way that generates heavy traffic."],
] as const;

export const OUT_OF_SCOPE_BULLETS = [
  [
    "Websites and services run by portfolio businesses or other companies, which should be",
    "reported to their owners.",
  ],
  ["Reports from automated tools without a demonstrated security impact."],
  [
    "Missing security headers or best-practice settings with no demonstrated way to exploit them.",
  ],
] as const;

export const FAQ_ITEMS = [
  {
    question: "Do you have a bug bounty program?",
    answer:
      "No. We don’t currently offer paid rewards or run a bug bounty program, though with your permission we’re happy to credit your good-faith report once an issue is resolved.",
  },
  {
    question: "How do I request your security documentation?",
    answer:
      "Partners, prospective portfolio companies and organizations carrying out due diligence can email security@zoikomarkets.com with the subject line “Security review request”. A confidentiality agreement may be required.",
  },
  {
    question:
      "I think my account with a portfolio business was compromised. Who do I contact?",
    answer:
      "Portfolio businesses operate independent systems and security programs. Please contact the relevant operating business directly using the support or security contact details published on its own website.",
  },
] as const;

export const RELATED_POLICIES = [
  {
    title: "Privacy Notice",
    descLines: ["How we handle personal information"],
    href: "/privacy-notice",
  },
  {
    title: "Terms of Use",
    descLines: ["The rules for using this website"],
    href: "/terms-of-use",
  },
  {
    title: "Cookie Notice",
    descLines: ["Cookies we use and your choices"],
    href: "/cookie-notice",
  },
  {
    title: "Accessibility",
    descLines: ["Our standard and how to get help"],
    href: "/accessibility",
  },
] as const;
