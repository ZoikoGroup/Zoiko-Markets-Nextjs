"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { Button } from "./Button";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";
import { Icon, type IconName } from "./icons";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";

type Persona = {
  label: string;
  icon: IconName;
  question: string;
  body: string;
  startWith: { label: string; href: string }[];
};

const PERSONAS: Persona[] = [
  {
    label: "Founder or operator",
    icon: "user",
    question: "“Does our specialist business fit the markets mandate?”",
    body: "Read all eight criteria, then look closely at strategic fit and ownership clarity. Use the prep checklist to organize your thinking before you get in touch.",
    startWith: [
      { label: "01 Strategic fit", href: "#criterion-01" },
      { label: "08 Ownership clarity", href: "#criterion-08" },
      { label: "Prep checklist", href: `#${ANCHORS.prepChecklist}` },
    ],
  },
  {
    label: "Corporate development",
    icon: "search",
    question: "“How would a combination with the portfolio be judged?”",
    body: "Start with portfolio synergy and technology leverage to see how combinations are assessed, then read the review pathway to understand who signs off at each gate.",
    startWith: [
      { label: "06 Portfolio synergy", href: "#criterion-06" },
      { label: "05 Technology leverage", href: "#criterion-05" },
      { label: "Review pathway", href: `#${ANCHORS.reviewPathway}` },
    ],
  },
  {
    label: "Strategic partner",
    icon: "handshake",
    question: "“Is partnership a better route than ownership?”",
    body: "Ownership clarity explains when partnership, not acquisition, makes more sense. Portfolio synergy shows how collaboration is judged without assuming access to other businesses.",
    startWith: [
      { label: "08 Ownership clarity", href: "#criterion-08" },
      { label: "06 Portfolio synergy", href: "#criterion-06" },
      { label: "Next steps", href: `#${ANCHORS.nextSteps}` },
    ],
  },
  {
    label: "Legal or regulatory reviewer",
    icon: "gavel",
    question: "“How are legal and regulatory questions handled?”",
    body: "Regulatory fit sets the bar for a clear, governable legal posture, and it comes before everything else. The eligibility boundary explains what this page is not.",
    startWith: [
      { label: "02 Regulatory fit", href: "#criterion-02" },
      { label: "07 Risk-adjusted return", href: "#criterion-07" },
      { label: "Eligibility boundary", href: `#${ANCHORS.eligibility}` },
    ],
  },
  {
    label: "Investor, analyst or press",
    icon: "barChart",
    question: "“How does Zoiko Markets decide what belongs in the portfolio?”",
    body: "All eight criteria are public. The illustrative scenarios show how they are read in practice, without predicting any real decision.",
    startWith: [
      { label: "01 Strategic fit", href: "#criterion-01" },
      { label: "03 Scalable economics", href: "#criterion-03" },
      { label: "Scenarios", href: `#${ANCHORS.scenarios}` },
    ],
  },
];

export function PersonaSection() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const persona = PERSONAS[active];

  return (
    <section className={cn("bg-white", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          eyebrow="Start with your question"
          title="What brings you here?"
          description="Pick the description closest to you. We'll point you to the criteria and next step most relevant to your question. Nothing is scored or saved."
        />

        <ScrollReveal delay={0.1}>
          <div role="tablist" aria-label="Choose your role" className="mt-12 flex flex-wrap justify-center gap-3">
            {PERSONAS.map((p, i) => {
              const selected = i === active;
              return (
                <button
                  key={p.label}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "inline-flex items-center gap-2.5 rounded-full border px-5 py-3 text-sm font-semibold transition-colors sm:text-base",
                    selected
                      ? "border-brand-plum bg-brand-plum text-white"
                      : "border-brand-ink/15 bg-white text-brand-ink hover:border-brand-plum/40"
                  )}
                >
                  <Icon name={p.icon} className={cn("h-4 w-4", selected ? "text-brand-gold" : "text-brand-ink/80")} />
                  {p.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${active}`}
            className="mt-8 grid overflow-hidden rounded-3xl border border-brand-ink/10 lg:grid-cols-2"
          >
            <div className="relative min-h-[260px] sm:min-h-[340px]">
              <Image
                src={`${IMAGES}/persona-founder-laptop.webp`}
                alt="A founder working at a laptop in a bright office"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
            <div key={active} className="bg-surface-lavender px-6 py-10 sm:px-12 sm:py-14">
              <h3 className="text-2xl font-bold leading-tight tracking-tight text-brand-plum sm:text-3xl">
                {persona.question}
              </h3>
              <p className="mt-5 text-base leading-relaxed text-brand-ink/70">{persona.body}</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-deep">Start with</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {persona.startWith.map((s) => (
                  <Link
                    key={s.label}
                    href={s.href}
                    className="rounded-lg border border-brand-ink/10 bg-white px-4 py-2.5 text-sm font-semibold text-brand-ink transition-colors hover:border-brand-plum/40"
                  >
                    {s.label}
                  </Link>
                ))}
              </div>
              <Button
                href={`#${ANCHORS.nextSteps}`}
                tone="plum"
                variant="solid"
                roundedClassName="rounded-full"
                size="lg"
                className="mt-7 shadow-[0_14px_30px_-12px_rgba(52,36,61,0.7)]"
              >
                See your next steps
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
