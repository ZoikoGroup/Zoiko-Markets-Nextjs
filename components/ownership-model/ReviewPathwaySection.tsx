import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";
import { Container, Footnote, SECTION_PADDING, SectionHeading } from "./ui";

const STEPS = [
  { title: "Discover", description: "An initial, high-level conversation.", gate: "Corporate Development" },
  { title: "Screen", description: "A first look against the eight criteria.", gate: "Portfolio Strategy" },
  { title: "Diligence", description: "Evidence reviewed through a separate, secure process.", gate: "Legal, Finance, Security" },
  { title: "Committee", description: "A governed decision on whether to proceed.", gate: "Approval committee" },
  { title: "Agreement", description: "Terms, only if every gate is passed.", gate: "Executive sign-off" },
];

export function ReviewPathwaySection() {
  return (
    <section
      id={ANCHORS.reviewPathway}
      className={cn("relative isolate scroll-mt-24 overflow-hidden bg-[#241829]", SECTION_PADDING)}
    >
      <Image src={`${IMAGES}/review-pathway-bg.webp`} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-60" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#241829]/40 via-[#241829]/70 to-[#241829]" />

      <Container>
        <SectionHeading
          tone="dark"
          className="max-w-3xl"
          eyebrow="Review pathway"
          title="How a review could progress"
          description="An illustration of the phases and who signs off at each gate. It is not a live portal, and most conversations end well before the later stages."
        />

        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {STEPS.map((step, i) => (
            <ScrollReveal as="li" key={step.title} delay={0.08 * i} className="relative">
              <div className="flex items-center">
                <span className="relative z-10 flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full border-2 border-brand-gold bg-[#3a2943] text-lg font-bold text-brand-gold shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]">
                  {i + 1}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "ml-2 hidden h-0.5 flex-1 lg:block",
                    i === STEPS.length - 1
                      ? "bg-gradient-to-r from-brand-gold/50 to-transparent"
                      : "bg-brand-gold/70"
                  )}
                />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{step.description}</p>
              <p className="mt-4 inline-block rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#eadfca]">
                Gate: {step.gate}
              </p>
            </ScrollReveal>
          ))}
        </ol>

        <Footnote tone="dark" className="mt-10">
          Illustrative only. Phases, gates and timing are not commitments.
        </Footnote>
      </Container>
    </section>
  );
}
