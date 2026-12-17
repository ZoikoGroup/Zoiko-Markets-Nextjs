import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const POINTS: { icon: IconName; title: string; body: string }[] = [
  { icon: "key", title: "Data rights", body: "Sources are shown only as their rights allow. Restricted material isn't reproduced." },
  { icon: "globe", title: "Access limits", body: "Access depends on release, jurisdiction and entitlement." },
  { icon: "barChart", title: "Financial risk", body: "Markets carry risk. Research doesn't remove it." },
  { icon: "ban", title: "No guaranteed result", body: "No outcome, accuracy or prediction is promised." },
];

export function TrustBoundariesSection() {
  return (
    <section id={ANCHORS.boundaries} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container className="grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-[4.5rem]">
        <ScrollReveal className="relative mx-auto aspect-[479/599] w-full max-w-[479px] overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(29,26,33,0.55)]">
          <Image
            src={`${IMAGES}/boundaries-writing-notes.webp`}
            alt="A hand writing notes on paper with a pen"
            fill
            sizes="(min-width: 1024px) 479px, 100vw"
            className="object-cover"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Eyebrow>Trust and boundaries</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
            What to keep in mind
          </h2>

          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {POINTS.map((p) => (
              <li key={p.title} className="flex gap-4 rounded-2xl border border-brand-ink/10 bg-white p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-surface-lavender text-brand-plum">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-brand-ink">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-brand-ink/65">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 flex items-start gap-3 rounded-2xl bg-brand-plum px-6 py-5 text-[15px] leading-relaxed text-white/85">
            <Icon name="shieldCheck" className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
            Talvrin is not a broker, dealer, custodian, investment adviser, exchange or asset manager. No investment
            advice, portfolio management, trade execution or recommendations.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
}
