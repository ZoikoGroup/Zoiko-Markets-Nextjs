import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const AREAS = [
  {
    title: "Market intelligence and financial data",
    body: "Evidence-led information that helps market participants understand prices, sources and change.",
    image: `${IMAGES}/focus-01-market-intelligence.webp`,
  },
  {
    title: "Trading and workflow technology",
    body: "Software that supports how market teams research, decide and record their work.",
    image: `${IMAGES}/focus-02-trading-workflow.webp`,
  },
  {
    title: "Market connectivity and infrastructure",
    body: "The underlying systems that move information reliably between market participants.",
    image: `${IMAGES}/focus-03-market-connectivity.webp`,
  },
];

export function FocusAreasSection() {
  return (
    <section id={ANCHORS.focus} className={cn("scroll-mt-24 bg-surface-warm", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          eyebrow="Investment focus"
          title="Three areas of focus"
          description="These describe where Zoiko Markets looks to build or acquire. They are a mandate, not a count of operating businesses."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {AREAS.map((a, i) => (
            <ScrollReveal as="li" key={a.title} delay={0.06 * i}>
              <article className="group h-full overflow-hidden rounded-2xl border border-brand-ink/10 bg-white">
                <div className="relative aspect-[382/287] overflow-hidden">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 382px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="relative px-7 pb-8 pt-7">
                  <span className="absolute -top-6 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-brand-plum text-sm font-semibold text-[#e6d5ae] ring-4 ring-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="pr-10 text-lg font-semibold leading-snug text-brand-ink sm:text-xl">{a.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-brand-ink/65">{a.body}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
