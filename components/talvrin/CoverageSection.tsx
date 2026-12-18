import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, Footnote, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const LEVELS = [
  { title: "Architecture-ready", body: "The design can support it", fill: "w-1/4" },
  { title: "Planned", body: "Intended, not yet released", fill: "w-1/2" },
  { title: "Limited / beta", body: "Restricted access, with stated limits", fill: "w-3/4" },
  { title: "Supported", body: "Released, with verified availability", fill: "w-full" },
];

const MARKETS = [
  { name: "UK gilts", image: `${IMAGES}/coverage-uk-gilts.webp` },
  { name: "US Treasuries", image: `${IMAGES}/coverage-us-treasuries.webp` },
];

export function CoverageSection() {
  return (
    <section id={ANCHORS.coverage} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          wide
          eyebrow="Coverage and release status"
          title="Designed for a market is not the same as available in it"
          description="Four status levels keep design and availability apart. Only approved release records can move a market up."
        />

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((l, i) => (
            <ScrollReveal as="li" key={l.title} delay={0.06 * i}>
              <div className="h-full rounded-xl border border-brand-ink/10 bg-white px-5 pb-6 pt-5">
                <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-[#efe8f2]">
                  <span className={cn("block h-full rounded-full bg-gradient-to-r from-[#b4965a] to-brand-plum", l.fill)} />
                </span>
                <h3 className="mt-5 text-base font-semibold text-brand-ink">
                  <span className="sr-only">Level {i + 1} of 4: </span>
                  {l.title}
                </h3>
                <p className="mt-1 text-sm text-brand-ink/65">{l.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </ol>

        <ul className="mt-7 grid gap-5 md:grid-cols-2">
          {MARKETS.map((m, i) => (
            <ScrollReveal as="li" key={m.name} delay={0.08 * i}>
              <div className="relative isolate flex aspect-[590/240] min-h-[220px] flex-col justify-end overflow-hidden rounded-2xl p-7">
                <Image src={m.image} alt="" fill sizes="(min-width: 768px) 590px, 100vw" className="-z-10 object-cover" />
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#2a1d33]/45 to-[#1d1422]/90"
                />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e6d5ae]">Initial concept focus</p>
                <h3 className="mt-1.5 text-3xl font-bold tracking-tight text-white">{m.name}</h3>
                <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                  <Icon name="info" className="h-4 w-4" />
                  Availability not verified
                </span>
              </div>
            </ScrollReveal>
          ))}
        </ul>

        <Footnote className="mt-7 justify-center text-center">
          Capability and coverage depend on approved release, jurisdiction, entitlement and source rights. Don&apos;t
          infer availability from this overview.
        </Footnote>
      </Container>
    </section>
  );
}
