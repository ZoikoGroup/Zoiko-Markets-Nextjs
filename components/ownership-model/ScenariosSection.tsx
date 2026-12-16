import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";
import { Container, Footnote, SECTION_PADDING, SectionHeading } from "./ui";

const SCENARIOS = [
  {
    status: "Likely aligned for a conversation",
    statusClass: "bg-[#e3f2e8] text-[#24683f]",
    title: "A bond-data normalization startup",
    description:
      "Cleans and links public bond data with clear source rights. It fits the financial data mandate and has a plausible synergy story.",
    relevant: "01 · 04 · 06",
    image: `${IMAGES}/scenario-bond-data-startup.webp`,
    alt: "A workstation with trading screens in a dim room",
  },
  {
    status: "Needs further review",
    statusClass: "bg-[#f7ebd3] text-[#7a5a1d]",
    title: "A research workflow tool in several countries",
    description:
      "Strong product fit, but its activities in some jurisdictions aren't clearly classified yet, so regulatory questions would come first.",
    relevant: "02 · 05 · 07",
    image: `${IMAGES}/scenario-research-workflow-tool.webp`,
    alt: "A person working on a laptop between two armchairs",
  },
  {
    status: "Outside the mandate",
    statusClass: "bg-[#ecebea] text-[#4f4b47]",
    title: "A consumer café chain",
    description:
      "A good business, but not a markets, data, workflow or infrastructure business. It's out of scope, which says nothing about its quality.",
    relevant: "01",
    image: `${IMAGES}/scenario-consumer-cafe.webp`,
    alt: "A cup of coffee on a café table",
  },
];

export function ScenariosSection() {
  return (
    <section id={ANCHORS.scenarios} className={cn("scroll-mt-24 bg-surface-warm", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          eyebrow="Illustrative scenarios"
          title="How the lens might apply"
          description="Three fictional organizations, invented to show how the criteria are read. They don't predict any real decision."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {SCENARIOS.map((s, i) => (
            <ScrollReveal as="li" key={s.title} delay={0.08 * i}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-ink/10 bg-white">
                <div className="relative aspect-[382/210]">
                  <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 382px, 100vw" className="object-cover" />
                  <span className="absolute left-4 top-4 rounded-md bg-[#1d1421]/85 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                    Fictional
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-6 pb-6 pt-6">
                  <p className={cn("self-start rounded-full px-3 py-1.5 text-xs font-semibold", s.statusClass)}>
                    {s.status}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold leading-snug text-brand-ink">{s.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-brand-ink/70">{s.description}</p>
                  <p className="mt-6 border-t border-dashed border-brand-ink/15 pt-4 text-sm font-semibold text-brand-ink">
                    Most relevant: {s.relevant}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </ul>

        <Footnote className="mt-8 justify-center text-center">
          Fictional and non-determinative. Real reviews depend on evidence and governance approval.
        </Footnote>
      </Container>
    </section>
  );
}
