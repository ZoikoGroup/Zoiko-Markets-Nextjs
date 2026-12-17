"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow, ExternalLink, Footnote, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES, TALVRIN_LINKS } from "./data";

const STEPS: { icon: IconName; title: string; body: string; image: string; alt: string }[] = [
  {
    icon: "helpCircle",
    title: "Ask",
    body: "Start with a clear research question, so every later step has a purpose.",
    image: `${IMAGES}/workflow-traders.webp`,
    alt: "Two analysts discussing market charts on a bank of monitors",
  },
  {
    icon: "search",
    title: "Discover",
    body: "Find the public sources that bear on the question, each one linked rather than pasted.",
    image: `${IMAGES}/faq-laptop-flowers.webp`,
    alt: "A person typing on a laptop beside a vase of white flowers",
  },
  {
    icon: "eye",
    title: "Inspect",
    body: "Open each source to check who published it, when it applies and what use its rights allow.",
    image: `${IMAGES}/source-inspection-laptop.webp`,
    alt: "Hands resting on a laptop keyboard on a light desk",
  },
  {
    icon: "layers",
    title: "Build",
    body: "Form a research view that keeps its links back to every source it rests on.",
    image: `${IMAGES}/persona-navy-room.webp`,
    alt: "A professional working on a laptop in a navy meeting room",
  },
  {
    icon: "activity",
    title: "Monitor",
    body: "Track the linked sources over time, so a new version doesn't slip past unnoticed.",
    image: `${IMAGES}/monitoring-dim-desk.webp`,
    alt: "A dim desk with monitors showing research software",
  },
  {
    icon: "refresh",
    title: "Reassess",
    body: "When the evidence moves, a person decides whether the conclusion still holds.",
    image: `${IMAGES}/boundaries-writing-notes.webp`,
    alt: "A hand writing notes on paper with a pen",
  },
];

export function WorkflowSection() {
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = STEPS[active];

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowRight: (active + 1) % STEPS.length,
      ArrowLeft: (active - 1 + STEPS.length) % STEPS.length,
      Home: 0,
      End: STEPS.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    setActive(keys[e.key]);
    tabs.current[keys[e.key]]?.focus();
  }

  return (
    <section id={ANCHORS.workflow} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container>
        <ScrollReveal className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Research workflow</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:whitespace-nowrap lg:text-[2.75rem]">
              Six steps, one evidence trail
            </h2>
          </div>
          <p className="text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            An illustration of the workflow Talvrin is designed around. Select a step to see what happens.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Research workflow steps"
            onKeyDown={onKeyDown}
            className="mt-12 grid grid-cols-3 gap-2.5 sm:grid-cols-6"
          >
            {STEPS.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.title}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  type="button"
                  id={`${baseId}-tab-${i}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative flex flex-col items-center gap-2 rounded-xl border px-2 pb-5 pt-7 text-[15px] font-semibold transition-colors",
                    selected
                      ? "border-brand-plum bg-brand-plum text-white"
                      : "border-brand-ink/10 bg-white text-brand-ink hover:border-brand-plum/40"
                  )}
                >
                  <span
                    className={cn(
                      "absolute left-3 top-2.5 text-[11px] font-medium",
                      selected ? "text-white/70" : "text-brand-ink/50"
                    )}
                  >
                    {i + 1}
                  </span>
                  <Icon name={s.icon} className={cn("h-6 w-6", selected ? "text-brand-gold" : "text-brand-plum")} />
                  {s.title}
                </button>
              );
            })}
          </div>

          <div
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active}`}
            className="mt-5 grid overflow-hidden rounded-2xl border border-brand-ink/10 bg-surface-lavender md:grid-cols-[1.5fr_1fr]"
          >
            <motion.div
              key={`img-${active}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="relative aspect-[660/440] md:aspect-auto md:min-h-[440px]"
            >
              <Image src={step.image} alt={step.alt} fill sizes="(min-width: 768px) 660px, 100vw" className="object-cover" />
            </motion.div>
            <motion.div
              key={`text-${active}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col justify-center p-8 sm:p-12"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-deep">Step {active + 1}</p>
              <h3 className="mt-3 text-4xl font-bold tracking-tight text-brand-plum">{step.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-brand-ink/70">{step.body}</p>
            </motion.div>
          </div>
        </ScrollReveal>

        <Footnote className="mt-6">
          Illustrative. The official workflow is described on{" "}
          <ExternalLink
            href={TALVRIN_LINKS.howItWorks}
            className="inline-flex items-center gap-1 font-semibold text-brand-plum underline underline-offset-2"
            iconClassName="h-3.5 w-3.5"
          >
            talvrin.com
          </ExternalLink>
          .
        </Footnote>
      </Container>
    </section>
  );
}
