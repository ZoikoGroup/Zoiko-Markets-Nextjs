import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const PROBLEMS = [
  {
    title: "Fragmented research",
    body: "Notes, files and links live in different places, so the full picture is hard to rebuild.",
    image: `${IMAGES}/problem-01-fragmented-research.webp`,
  },
  {
    title: "Lost source links",
    body: "A conclusion survives, but the document it came from is no longer easy to find.",
    image: `${IMAGES}/problem-02-lost-source-links.webp`,
  },
  {
    title: "Stale conclusions",
    body: "Sources change quietly, and earlier views aren't revisited when they should be.",
    image: `${IMAGES}/problem-03-stale-conclusions.webp`,
  },
  {
    title: "Costly rechecks",
    body: "Teams repeat the same verification work because the evidence trail wasn't kept.",
    image: `${IMAGES}/problem-04-costly-rechecks.webp`,
  },
];

export function ProblemSection() {
  return (
    <section id={ANCHORS.problem} className={cn("scroll-mt-24 bg-surface-warm", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          wide
          eyebrow="The problem"
          title="Research loses its evidence over time"
          description="Four everyday problems Talvrin is designed around."
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p, i) => (
            <ScrollReveal as="li" key={p.title} delay={0.06 * i}>
              <article className="group h-full overflow-hidden rounded-2xl border border-brand-ink/10 bg-white">
                <div className="relative aspect-[283/213] overflow-hidden">
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 283px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="relative px-6 pb-7 pt-6">
                  <span className="absolute -top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-brand-plum text-sm font-semibold text-[#e6d5ae] ring-[3px] ring-white">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold text-brand-ink">{p.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-ink/65">{p.body}</p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
