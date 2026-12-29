export const UNDERLINE_LINK_CLASS =
  "underline decoration-[0.75px] underline-offset-[2.5px]";

export const POLICY_TABS = [
  { label: "Privacy Notice", href: "/privacy-notice", active: true },
  { label: "Terms of Use", href: "/terms-of-use", active: false },
  { label: "Cookie Notice", href: "/cookie-notice", active: false },
] as const;

export const TOC_ITEMS = [
  { id: "who", label: ["Who we are"] },
  { id: "collect", label: ["Information we collect"] },
  { id: "use", label: ["How we use your information"] },
  { id: "share", label: ["How we share information"] },
  { id: "transfers", label: ["International transfers"] },
  { id: "retention", label: ["How long we keep", "information"] },
  { id: "security", label: ["How we protect information"] },
  { id: "rights", label: ["Your rights and choices"] },
  { id: "children", label: ["Children’s privacy"] },
  { id: "changes", label: ["Changes to this notice"] },
  { id: "contact", label: ["Contact us"] },
] as const;

export const IN_BRIEF_ITEMS = [
  [
    "Zoiko Markets Inc. is responsible for the personal information described in this notice.",
  ],
  [
    "We collect only what we need: details you give us, and limited technical data when you",
    "browse.",
  ],
  ["We don’t sell your personal information or use it for targeted advertising."],
  [
    "Analytics cookies are used only if you allow them, and you can change your mind at any",
    "time.",
  ],
  [
    "You can ask to access, correct or delete your information by emailing",
    "privacy@zoikomarkets.com.",
  ],
] as const;

export const PURPOSE_TABLE_ROWS = [
  {
    purposeLines: ["Send the email updates you", "asked for"],
    infoLines: ["Email address,", "subscription preferences"],
    basisLines: ["Consent, which you can withdraw at any", "time"],
  },
  {
    purposeLines: ["Respond to enquiries and", "manage relationships"],
    infoLines: ["Contact and enquiry", "details, correspondence"],
    basisLines: [
      "Legitimate interests in responding to and",
      "managing business contacts; steps",
      "before entering into a contract",
    ],
  },
  {
    purposeLines: ["Evaluate partnership and", "acquisition opportunities"],
    infoLines: ["Business contact details,", "company information"],
    basisLines: [
      "Legitimate interests in assessing",
      "opportunities; steps before entering into a",
      "contract",
    ],
  },
  {
    purposeLines: ["Operate, secure and", "maintain the website"],
    infoLines: ["Device and usage data,", "necessary cookies"],
    basisLines: ["Legitimate interests in running a secure,", "working website"],
  },
  {
    purposeLines: ["Understand how the", "website is used"],
    infoLines: ["Analytics cookie data"],
    basisLines: ["Consent"],
  },
  {
    purposeLines: [
      "Meet legal and regulatory",
      "obligations, and defend",
      "legal claims",
    ],
    infoLines: ["Any relevant information"],
    basisLines: [
      "Legal obligation; legitimate interests in",
      "protecting our rights",
    ],
  },
] as const;

export const RETENTION_TABLE_ROWS = [
  {
    infoLines: ["Subscription details"],
    periodLines: [
      "Until you unsubscribe. We then keep your email address on a",
      "suppression list so we don’t contact you again.",
    ],
  },
  {
    infoLines: ["Enquiries and", "correspondence"],
    periodLines: [
      "Up to 3 years after our last contact with you, unless a relationship",
      "continues",
    ],
  },
  {
    infoLines: ["Partnership and transaction", "records"],
    periodLines: [
      "For the duration of the relationship and up to 7 years after it ends, to",
      "meet legal and accounting requirements",
    ],
  },
  {
    infoLines: ["Analytics data"],
    periodLines: ["Up to 14 months"],
  },
  {
    infoLines: ["Website security logs"],
    periodLines: ["Up to 30 days, unless needed to investigate an incident"],
  },
] as const;

export const RIGHTS_BULLETS = [
  ["access the personal information we hold about you and get a copy;"],
  ["correct information that’s inaccurate or incomplete;"],
  ["delete your information;"],
  ["restrict or object to how we use it, including for direct marketing;"],
  ["receive your information in a portable format;"],
  ["withdraw consent at any time, without affecting earlier processing; and"],
  [
    "complain to a data protection authority, such as your local supervisory authority in the EEA or",
    "the Information Commissioner’s Office in the UK.",
  ],
] as const;

export const RELATED_POLICIES = [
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
