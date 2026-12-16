"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icons";
import { ScrollReveal } from "./ScrollReveal";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";

export type FaqItem = { question: string; answer: string };

/** Heading + photo on the left, accordion cards on the right. First item starts open. */
export function FaqSplit({
  eyebrow = "FAQ",
  title,
  description,
  image,
  imageAlt,
  faqs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  faqs: FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={cn("bg-white", SECTION_PADDING)}>
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <ScrollReveal delay={0.1} className="relative mt-10 hidden aspect-[480/360] overflow-hidden rounded-2xl lg:block">
            <Image src={image} alt={imageAlt} fill sizes="480px" className="object-cover" />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.1} className="space-y-3 lg:pt-8">
          {faqs.map((faq, i) => {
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
