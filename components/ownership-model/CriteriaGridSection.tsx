import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { ANCHORS, CRITERIA, criterionId } from "./data";
import { Icon } from "./icons";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";

export function CriteriaGridSection() {
  return (
    <section id={ANCHORS.criteria} className={cn("scroll-mt-24 bg-surface-lavender", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          className="max-w-4xl"
          eyebrow="The eight criteria"
          title="Eight questions we ask about every opportunity"
          description="Each one has its own evidence themes and limits. Select a card to jump to the detail."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CRITERIA.map((c, i) => (
            <ScrollReveal as="li" key={c.number} delay={0.05 * (i % 4)}>
              <Link
                href={`#${criterionId(c)}`}
                className="group relative flex aspect-[287/300] flex-col justify-end overflow-hidden rounded-2xl p-6 shadow-[0_18px_40px_-24px_rgba(29,20,36,0.6)] transition-transform duration-500 hover:-translate-y-1"
              >
                <Image
                  src={c.cardImage}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 287px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-b from-[#1e1424]/30 via-[#1e1424]/45 to-[#1e1424]/95"
                />
                <span className="absolute left-6 top-6 text-xs font-semibold tracking-[0.18em] text-brand-gold">
                  {c.number}
                </span>
                <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 bg-white/10 text-white backdrop-blur-sm">
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <span className="relative text-xl font-bold leading-tight text-white">{c.title}</span>
                <span className="relative mt-2 text-sm leading-snug text-white/80">{c.summary}</span>
              </Link>
            </ScrollReveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
