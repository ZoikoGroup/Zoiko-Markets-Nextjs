import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Footnote, SectionHeading } from "./ui";
import { ANCHORS, IMAGES } from "./data";

const PILLARS: { icon: IconName; title: string; body: string }[] = [
  { icon: "compass", title: "Portfolio stewardship", body: "Long-term ownership with a clear mandate for each business." },
  { icon: "database", title: "Capital allocation", body: "Deliberate choices about where to build, acquire or hold back." },
  { icon: "shieldCheck", title: "Governance and risk oversight", body: "Group-level oversight of controls, conduct and risk." },
  { icon: "network", title: "Shared strategic infrastructure", body: "Common capabilities that portfolio businesses can draw on." },
  { icon: "trendingUp", title: "Enterprise value creation", body: "Building durable businesses, measured over the long term." },
];

export function ApproachSection() {
  return (
    <section
      id={ANCHORS.approach}
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#221726] px-5 py-20 sm:px-8 lg:py-28"
    >
      <Image src={`${IMAGES}/approach-bg.webp`} alt="" fill sizes="100vw" className="-z-10 object-cover" />

      <Container>
        <SectionHeading
          tone="dark"
          eyebrow="Our approach"
          title="How Zoiko Markets creates value"
          description="A holding-company model that brings long-term ownership, discipline and shared capability to each business."
          className="max-w-3xl"
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PILLARS.map((p, i) => (
            <ScrollReveal as="li" key={p.title} delay={0.05 * i} distance={24}>
              <div className="h-full rounded-xl border border-white/12 bg-white/[0.05] p-6 backdrop-blur-sm transition-colors hover:border-brand-gold/50">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#d2b377] to-[#9b7c3f] text-[#2a1d33]">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-7 text-base font-semibold leading-snug text-white sm:text-[17px]">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/60">{p.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </ul>

        <Footnote tone="dark" className="mt-8">
          This describes our approach. It is not a promise of returns or an offer of investment.
        </Footnote>
      </Container>
    </section>
  );
}
