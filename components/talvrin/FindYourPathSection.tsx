"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useId, useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, ExternalLink, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, CORPORATE_LINKS, IMAGES, TALVRIN_LINKS } from "./data";

type Persona = {
  icon: IconName;
  label: string;
  question: string;
  body: string;
  chips: { label: string; href: string }[];
  cta: { label: string; href: string; external: boolean };
  image: string;
  alt: string;
};

const PERSONAS: Persona[] = [
  {
    icon: "barChart",
    label: "Institutional research buyer",
    question: "Does Talvrin fit my research evidence needs?",
    body: "Talvrin is designed around inspectable primary sources. Read how the workflow and evidence chain fit together, then see the official overview.",
    chips: [
      { label: "Workflow", href: `#${ANCHORS.workflow}` },
      { label: "Boundaries", href: `#${ANCHORS.boundaries}` },
    ],
    cta: { label: "Product overview on talvrin.com", href: TALVRIN_LINKS.product, external: true },
    image: `${IMAGES}/persona-navy-room.webp`,
    alt: "A professional working on a laptop in a navy meeting room",
  },
  {
    icon: "user",
    label: "Self-directed researcher",
    question: "Can I see where a conclusion came from?",
    body: "Every research view is designed to keep its links back to the original source, so you can check the evidence yourself.",
    chips: [
      { label: "Evidence chain", href: `#${ANCHORS.evidence}` },
      { label: "Source inspection", href: `#${ANCHORS.source}` },
    ],
    cta: { label: "Explore Talvrin", href: TALVRIN_LINKS.home, external: true },
    image: `${IMAGES}/faq-laptop-flowers.webp`,
    alt: "A person working on a laptop at a desk with flowers",
  },
  {
    icon: "building",
    label: "Investment or asset manager",
    question: "Does Talvrin manage money or give advice?",
    body: "No. Talvrin is research and market intelligence only. It doesn't manage portfolios, execute trades or make recommendations.",
    chips: [
      { label: "Boundaries", href: `#${ANCHORS.boundaries}` },
      { label: "Coverage", href: `#${ANCHORS.coverage}` },
    ],
    cta: { label: "Read the official FAQs", href: TALVRIN_LINKS.faqs, external: true },
    image: `${IMAGES}/workflow-traders.webp`,
    alt: "Two analysts discussing market charts on a bank of monitors",
  },
  {
    icon: "handshake",
    label: "Partner or source owner",
    question: "How would my data or source be treated?",
    body: "Sources are shown only as their rights allow. Data, infrastructure and distribution cooperation runs through Zoiko Markets.",
    chips: [
      { label: "Source inspection", href: `#${ANCHORS.source}` },
      { label: "Roles", href: `#${ANCHORS.roles}` },
    ],
    cta: { label: "Explore partnerships", href: CORPORATE_LINKS.partnerships, external: false },
    image: `${IMAGES}/source-inspection-laptop.webp`,
    alt: "Hands resting on a laptop keyboard on a light desk",
  },
  {
    icon: "mic",
    label: "Analyst or journalist",
    question: "Where can I get factual information?",
    body: "For facts about Zoiko Markets and the Talvrin brand, use corporate contact. Please keep first contact high-level.",
    chips: [
      { label: "Where Talvrin sits", href: `#${ANCHORS.identity}` },
      { label: "FAQ", href: `#${ANCHORS.faq}` },
    ],
    cta: { label: "Contact Zoiko Markets", href: CORPORATE_LINKS.corporateContact, external: false },
    image: `${IMAGES}/boundaries-writing-notes.webp`,
    alt: "A hand writing notes on paper with a pen",
  },
  {
    icon: "logIn",
    label: "Existing Talvrin user",
    question: "Where do I sign in or get support?",
    body: "Sign-in and support for Talvrin users are handled on talvrin.com, not on this corporate page.",
    chips: [{ label: "Roles", href: `#${ANCHORS.roles}` }],
    cta: { label: "Sign in on talvrin.com", href: TALVRIN_LINKS.signIn, external: true },
    image: `${IMAGES}/ai-dim-workstation.webp`,
    alt: "A workstation with two monitors in a dim room",
  },
];

const CTA_CLASS =
  "group mt-7 inline-flex w-fit items-center gap-2.5 rounded-full bg-brand-plum px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(52,36,61,0.7)] transition-colors hover:bg-[#45304f]";

export function FindYourPathSection() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const p = PERSONAS[active];

  return (
    <section id={ANCHORS.personas} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          eyebrow="Find your path"
          title="Who are you here as?"
          description="Choose the closest match for a direct answer and the best next step."
        />

        <ScrollReveal delay={0.1}>
          <div role="radiogroup" aria-label="Choose who you are" className="mt-12 flex flex-wrap justify-center gap-2.5">
            {PERSONAS.map((persona, i) => {
              const selected = i === active;
              return (
                <button
                  key={persona.label}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-controls={`${baseId}-answer`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "inline-flex items-center gap-2.5 rounded-full border px-5 py-3 text-[15px] font-semibold transition-colors",
                    selected
                      ? "border-brand-plum bg-brand-plum text-white"
                      : "border-brand-ink/12 bg-white text-brand-ink hover:border-brand-plum/40"
                  )}
                >
                  <Icon name={persona.icon} className={cn("h-4 w-4", selected ? "text-brand-gold" : "text-brand-ink/70")} />
                  {persona.label}
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-answer`}
            aria-live="polite"
            className="mt-7 grid overflow-hidden rounded-3xl border border-brand-ink/10 bg-surface-lavender md:grid-cols-2"
          >
            <motion.div
              key={`img-${active}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="relative aspect-[600/385] md:aspect-auto md:min-h-[385px]"
            >
              <Image src={p.image} alt={p.alt} fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover" />
            </motion.div>

            <motion.div
              key={`text-${active}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center p-8 sm:p-12"
            >
              <h3 className="text-2xl font-bold leading-tight tracking-tight text-brand-plum sm:text-[1.75rem]">
                &ldquo;{p.question}&rdquo;
              </h3>
              <p className="mt-4 text-base leading-relaxed text-brand-ink/70">{p.body}</p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {p.chips.map((c) => (
                  <li key={c.label}>
                    <Link
                      href={c.href}
                      className="inline-block rounded-lg border border-brand-ink/12 bg-white px-4 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-plum/50"
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {p.cta.external ? (
                <ExternalLink href={p.cta.href} className={CTA_CLASS}>
                  {p.cta.label}
                </ExternalLink>
              ) : (
                <Link href={p.cta.href} className={CTA_CLASS}>
                  {p.cta.label}
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </motion.div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
