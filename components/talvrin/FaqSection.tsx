"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icons";
import { ScrollReveal } from "./ScrollReveal";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { ANCHORS, IMAGES } from "./data";

const FAQS = [
  {
    question: "What is Talvrin?",
    answer:
      "Talvrin is a trading name of Zoiko Markets developing source-linked public-markets research and monitoring. It isn't a brokerage or investment adviser.",
  },
  {
    question: "Who uses Talvrin?",
    answer:
      "Talvrin is designed for people who need research they can check: institutional research teams, self-directed researchers and analysts who want every view tied back to its source.",
  },
  {
    question: "Is Talvrin a trading platform?",
    answer:
      "No. Talvrin doesn't execute trades, hold assets, manage portfolios or give recommendations. It's research and market intelligence only.",
  },
  {
    question: "What role does AI play?",
    answer:
      "AI helps with search, summarizing and comparing sources. The original source stays authoritative and open to inspect, and people make the final call.",
  },
  {
    question: "Is Talvrin available now?",
    answer:
      "Availability depends on approved release, jurisdiction, entitlement and source rights. Check talvrin.com for current status, and don't infer availability from this overview.",
  },
  {
    question: "Who owns Talvrin?",
    answer:
      "Talvrin is a brand of Zoiko Markets Inc., part of Zoiko Financial Group within Zoiko Group. It's a trading name, not a separate company.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id={ANCHORS.faq} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title="Talvrin, in short answers"
            description="Direct answers to the most common questions."
          />
          <ScrollReveal delay={0.1} className="relative mt-10 hidden aspect-[480/360] overflow-hidden rounded-2xl lg:block">
            <Image
              src={`${IMAGES}/faq-laptop-flowers.webp`}
              alt="A person working on a laptop at a desk with flowers"
              fill
              sizes="480px"
              className="object-cover"
            />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1} className="space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const panelId = `${baseId}-panel-${i}`;
            return (
              <div
                key={faq.question}
                className={cn(
                  "rounded-xl border bg-white transition-shadow",
                  isOpen ? "border-[#e5dbea] shadow-[0_16px_36px_-24px_rgba(52,36,61,0.45)]" : "border-brand-ink/10"
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-6 text-left text-base font-semibold text-brand-ink sm:text-[17px]"
                  >
                    {faq.question}
                    <span
                      className={cn(
                        "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors",
                        isOpen ? "bg-brand-plum text-white" : "bg-surface-lavender text-brand-ink"
                      )}
                    >
                      <Icon name={isOpen ? "x" : "plus"} className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <p className="min-h-0 overflow-hidden px-6 text-[15px] leading-relaxed text-brand-ink/70">
                    <span className="block pb-6">{faq.answer}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </Container>
    </section>
  );
}
