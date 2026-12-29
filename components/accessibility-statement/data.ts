export const UNDERLINE_LINK_CLASS =
  "underline decoration-[0.75px] underline-offset-[2.5px]";

export const POLICY_TABS = [
  { label: "Privacy Notice", href: "/privacy-notice", active: false },
  { label: "Terms of Use", href: "/terms-of-use", active: false },
  { label: "Cookie Notice", href: "/cookie-notice", active: false },
  { label: "Accessibility", href: "/accessibility-statement", active: true },
  { label: "Security", href: "/security-and-disclosure", active: false },
] as const;

export const TOC_ITEMS = [
  { id: "commitment", label: ["Our commitment"] },
  { id: "status", label: ["Conformance status"] },
  { id: "features", label: ["Accessibility features"] },
  { id: "testing", label: ["How we test"] },
  { id: "limitations", label: ["Known limitations"] },
  { id: "report", label: ["Report a barrier or request a", "format"] },
  { id: "next", label: ["What happens next"] },
  { id: "faq", label: ["Questions and answers"] },
  { id: "contact", label: ["Contact us"] },
] as const;

export const IN_BRIEF_ITEMS = [
  [
    "We design and build to the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA.",
  ],
  [
    "The website is partially conformant: most pages meet the standard, and we list the known",
    "exceptions below.",
  ],
  [
    "You can report a barrier or ask for information in another format by emailing",
    "accessibility@zoikomarkets.com, or by using the form on this page.",
  ],
  ["You don’t need to tell us about a disability or provide any proof to get help."],
] as const;

export const ACCESSIBILITY_FEATURES = [
  ["A “Skip to main content” link at the start of every page."],
  [
    "One main heading per page, with headings in a logical order, and labelled page regions for",
    "screen reader navigation.",
  ],
  [
    "Full keyboard access to menus, tabs and expandable sections, with a clearly visible focus",
    "outline.",
  ],
  [
    "Layouts that reflow to a single column down to 320 pixels wide, so you can zoom up to 400%",
    "without scrolling sideways.",
  ],
  [
    "Text and controls that meet WCAG contrast requirements, and status labels that use words as",
    "well as color.",
  ],
  [
    "Decorative photographs hidden from screen readers, and descriptive text for meaningful",
    "images.",
  ],
  [
    "Animations and hover effects that stop when your device is set to reduce motion.",
  ],
  ["Pages that print cleanly, without menus or photographs."],
] as const;

export const TESTING_BULLETS = [
  [
    "automated testing with the axe-core engine against WCAG 2.0, 2.1 and 2.2 Level A and AA",
    "rules, at desktop and mobile screen sizes;",
  ],
  ["manual keyboard-only testing of navigation, menus, tabs and forms;"],
  ["checks of reflow and zoom at 320 pixels wide, and at 200% text size; and"],
  ["checks of color contrast, heading structure and image text alternatives."],
] as const;

export const LIMITATIONS_TABLE_ROWS = [
  {
    areaLines: ["Large data", "tables"],
    noticeLines: [
      "On small screens, some wide tables",
      "scroll sideways inside their own box",
      "rather than reflowing.",
    ],
    actionLines: [
      "Scroll the table with touch, a trackpad",
      "or arrow keys once it has focus, or ask",
      "us for the information as text.",
    ],
  },
  {
    areaLines: ["Diagrams and", "visual", "explainers"],
    noticeLines: [
      "Some diagrams on our insight and",
      "approach pages are described in nearby",
      "text, rather than in a full long description.",
    ],
    actionLines: ["Contact us and we’ll send a written", "description."],
  },
  {
    areaLines: ["Screen reader", "testing"],
    noticeLines: [
      "We haven’t yet completed full testing",
      "with every major screen reader, so you",
      "may find issues we don’t know about.",
    ],
    actionLines: ["Please tell us, and we’ll prioritize a fix."],
  },
  {
    areaLines: ["Linked third-", "party sites"],
    noticeLines: [
      "Websites run by others that we link to",
      "may not meet the same standard.",
    ],
    actionLines: [
      "Contact us and we’ll try to provide the",
      "information another way.",
    ],
  },
] as const;

export const WHAT_HAPPENS_NEXT_STEPS = [
  "We aim to acknowledge your message within 5 business days.",
  "A member of our team reviews the issue and, if needed, asks you for more detail.",
  "Where we can, we provide the information you need in another way while we work on a fix.",
  "We let you know what we’ve done, or our plan if a fix will take longer.",
] as const;

export const FAQ_ITEMS = [
  {
    question: "Do I need to explain my disability or provide proof?",
    answer:
      "No. You don’t need to share details of a disability or provide documentation to report a barrier or request an alternative format.",
  },
  {
    question: "Which formats can I ask for?",
    answer:
      "You can request information from this website in plain text, large print, structured accessible documents, or another format that works for your assistive technology.",
  },
  {
    question: "Can I report a problem without using the form?",
    answer:
      "Yes. Email accessibility@zoikomarkets.com directly from any email client with the page address (if known) and a short description of what you need.",
  },
  {
    question: "Does this cover Talvrin and portfolio businesses?",
    answer:
      "This statement covers www.zoikomarkets.com. Websites operated independently by portfolio businesses publish and maintain their own accessibility information.",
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
    title: "Security",
    descLines: ["Our approach and how to report an", "issue"],
    href: "/security-and-disclosure",
  },
] as const;
