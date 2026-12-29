export const UNDERLINE_LINK_CLASS =
  "underline decoration-[0.75px] underline-offset-[2.5px]";

export const POLICY_TABS = [
  { label: "Privacy Notice", href: "/privacy-and-data-protection", active: false },
  { label: "Terms of Use", href: "/terms-of-use", active: false },
  { label: "Cookie Notice", href: "/cookie-notice", active: true },
] as const;

export const TOC_ITEMS = [
  { id: "what", label: ["What cookies are"] },
  { id: "how", label: ["How we use cookies"] },
  { id: "list", label: ["Cookies we use"] },
  { id: "preferences", label: ["Manage your cookie", "preferences"] },
  { id: "browser", label: ["Browser controls"] },
  { id: "third", label: ["Third-party providers"] },
  { id: "changes", label: ["Changes to this notice"] },
  { id: "contact", label: ["Contact us"] },
] as const;

export const IN_BRIEF_ITEMS = [
  [
    "We use a small number of cookies: some are needed for the website to work and stay",
    "secure.",
  ],
  [
    "Analytics cookies from Google Analytics help us understand how the website is used.",
    "They’re only set if you allow them.",
  ],
  ["We don’t use advertising or social media tracking cookies."],
  ["You can change your choice at any time using the preferences panel on this page."],
] as const;

export const COOKIE_TABLE_ROWS = [
  {
    codeLines: ["zm_consent"],
    providerLines: ["Zoiko Markets", "(first party)"],
    purposeLines: [
      "Stores your cookie choices so",
      "we don’t ask again on every",
      "visit",
    ],
    categoryLines: ["Strictly", "necessary"],
    durationLines: ["12 months"],
  },
  {
    codeLines: ["__cf_bm"],
    providerLines: ["Cloudflare", "(third party)"],
    purposeLines: [
      "Distinguishes people from",
      "bots to protect the website",
      "from malicious traffic",
    ],
    categoryLines: ["Strictly", "necessary"],
    durationLines: ["30", "minutes"],
  },
  {
    codeLines: ["_ga"],
    providerLines: ["Google", "(Google", "Analytics)"],
    purposeLines: [
      "Distinguishes unique visitors",
      "to produce usage statistics",
    ],
    categoryLines: ["Analytics"],
    durationLines: ["2 years"],
  },
  {
    codeLines: ["_ga_<container-", "id>"],
    providerLines: ["Google", "(Google", "Analytics)"],
    purposeLines: [
      "Keeps track of the current",
      "session for usage statistics",
    ],
    categoryLines: ["Analytics"],
    durationLines: ["2 years"],
  },
] as const;

export const BROWSER_HELP_LINKS = [
  {
    label: "Google Chrome",
    href: "https://support.google.com/chrome/answer/95647",
  },
  {
    label: "Mozilla Firefox",
    href: "https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop",
  },
  {
    label: "Apple Safari",
    href: "https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac",
  },
  {
    label: "Microsoft Edge",
    href: "https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09",
  },
] as const;

export const RELATED_POLICIES = [
  {
    title: "Privacy Notice",
    descLines: ["How we handle personal information"],
    href: "/privacy-and-data-protection",
  },
  {
    title: "Terms of Use",
    descLines: ["The rules for using this website"],
    href: "/terms-of-use",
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
