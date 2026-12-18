import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES, LINKS } from "./data";

const CRITERIA = [
  "A clear problem in financial markets",
  "Fit with one of our three focus areas",
  "Evidence-led, verifiable products",
  "Readiness for group governance",
];

const CARD = "flex h-full flex-col overflow-hidden rounded-3xl border border-brand-ink/10 bg-white";
const TITLE = "mt-4 text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl";
const TEXT_LINK =
  "group mt-7 inline-flex w-fit items-center gap-2 border-b-2 border-brand-gold pb-1.5 text-base font-semibold text-brand-plum";

/** "What we look for" + "How we work with partners". The second card is the #building-and-scaling target. */
export function EvaluationSection() {
  return (
    <section className={cn("bg-surface-lavender", SECTION_PADDING)}>
      <Container className="grid gap-6 lg:grid-cols-2">
        <ScrollReveal>
          <article className={CARD}>
            <div className="relative aspect-[586/260]">
              <Image
                src={`${IMAGES}/evaluation-analysts.webp`}
                alt="Two analysts reviewing price charts together"
                fill
                sizes="(min-width: 1024px) 586px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-8 sm:p-10">
              <Eyebrow>Evaluation</Eyebrow>
              <h2 className={TITLE}>What we look for</h2>
              <ul className="mt-6 space-y-3.5">
                {CRITERIA.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-base text-brand-ink/85">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-plum text-white">
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
              <Link href={LINKS.admissionCriteria} className={TEXT_LINK}>
                Read Portfolio Criteria
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="mt-7 text-sm text-brand-ink/60">
                Meeting these factors is not a commitment to partner, fund or acquire.
              </p>
            </div>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <article id={ANCHORS.buildingScaling} className={cn(CARD, "scroll-mt-24")}>
            <div className="relative aspect-[586/260]">
              <Image
                src={`${IMAGES}/building-scaling-handshake.webp`}
                alt="Two colleagues shaking hands in front of trading screens"
                fill
                sizes="(min-width: 1024px) 586px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-8 sm:p-10">
              <Eyebrow>Building &amp; scaling</Eyebrow>
              <h2 className={TITLE}>How we work with partners</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-brand-plum p-5">
                  <h3 className="text-[15px] font-semibold text-[#e6d5ae]">Zoiko Markets brings</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/80">
                    Ownership, governance, capital discipline and group-level oversight.
                  </p>
                </div>
                <div className="rounded-xl border border-brand-ink/10 bg-surface-warm p-5">
                  <h3 className="text-[15px] font-semibold text-brand-ink">Partners bring</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-brand-ink/70">
                    Market expertise, product focus and day-to-day operating leadership.
                  </p>
                </div>
              </div>
              <Link href={LINKS.buildingScaling} className={TEXT_LINK}>
                Read Building &amp; Scaling
                <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        </ScrollReveal>
      </Container>
    </section>
  );
}
