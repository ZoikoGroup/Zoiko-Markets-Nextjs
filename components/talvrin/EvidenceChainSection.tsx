import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, SectionHeading } from "./ui";
import { ANCHORS, IMAGES } from "./data";

const LINKS: { icon: IconName; title: string; body: string }[] = [
  { icon: "helpCircle", title: "Question", body: "What you set out to learn" },
  { icon: "fileText", title: "Source", body: "The original document" },
  { icon: "key", title: "Authority & rights", body: "Who published it, and what use is allowed" },
  { icon: "clock", title: "Time & jurisdiction", body: "When and where it applies" },
  { icon: "lightbulb", title: "Interpretation", body: "What the source is taken to mean" },
  { icon: "layers", title: "Research view", body: "The conclusion you form" },
  { icon: "history", title: "Change record", body: "What changed, and when" },
];

export function EvidenceChainSection() {
  return (
    <section
      id={ANCHORS.evidence}
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#221726] px-5 py-20 sm:px-8 lg:py-28"
    >
      <Image src={`${IMAGES}/evidence-chain-bg.webp`} alt="" fill sizes="100vw" className="-z-10 object-cover" />

      <Container>
        <SectionHeading
          tone="dark"
          eyebrow="Evidence chain"
          title="Every view keeps its links back to the source"
          description="Seven links, from the question you asked to the record of what changed."
        />

        <ol className="relative mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          <span
            aria-hidden
            className="absolute inset-x-[6%] top-[60px] hidden h-px bg-gradient-to-r from-brand-gold/30 via-brand-gold/70 to-brand-gold/30 lg:block"
          />
          {LINKS.map((l, i) => (
            <ScrollReveal as="li" key={l.title} delay={0.05 * i} distance={24} className="relative">
              <div className="flex h-full flex-col items-center rounded-xl border border-white/15 bg-white/[0.06] px-3 pb-6 pt-4 text-center backdrop-blur-sm transition-colors hover:border-brand-gold/50">
                <span className="self-start text-xs font-semibold text-brand-gold">{i + 1}</span>
                <span className="mt-1 flex h-11 w-11 items-center justify-center rounded-full border border-brand-gold/70 bg-[#221726] text-brand-gold">
                  <Icon name={l.icon} className="h-5 w-5" />
                </span>
                <span className="mt-4 text-[15px] font-semibold leading-tight text-white">{l.title}</span>
                <span className="mt-1.5 text-[13px] leading-snug text-white/60">{l.body}</span>
              </div>
            </ScrollReveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
