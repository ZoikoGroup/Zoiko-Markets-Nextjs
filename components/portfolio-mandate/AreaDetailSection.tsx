import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { MANDATE_AREAS, areaId, type MandateArea } from "./data";
import { StatusPill } from "./StatusPill";

function AreaRow({ area: a, reversed }: { area: MandateArea; reversed: boolean }) {
  return (
    <article
      id={areaId(a)}
      aria-labelledby={`${areaId(a)}-title`}
      className="grid scroll-mt-24 items-center gap-10 border-b border-brand-ink/10 py-14 last:border-b-0 lg:grid-cols-2 lg:gap-14 lg:py-16"
    >
      <ScrollReveal className={cn("relative", reversed && "lg:order-2")}>
        <div className="relative aspect-[632/490]">
          <Image src={a.detailImage} alt={a.alt} fill sizes="(min-width: 1024px) 600px, 100vw" className="object-contain" />
        </div>
        <span
          aria-hidden
          className={cn(
            "absolute top-[1%] flex h-14 w-14 items-center justify-center rounded-xl bg-brand-plum text-lg font-bold text-brand-gold shadow-[0_10px_24px_-10px_rgba(52,36,61,0.8)]",
            reversed ? "right-[1%]" : "left-[1%]"
          )}
        >
          {a.number}
        </span>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <StatusPill status="Strategic category" label="Strategic mandate area" />
        <h3
          id={`${areaId(a)}-title`}
          className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-plum sm:text-4xl"
        >
          <span className="sr-only">{a.number} </span>
          {a.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-brand-ink/70 sm:text-[17px]">{a.description}</p>

        {a.bullets.length ? (
          <ul className="mt-5 space-y-2.5">
            {a.bullets.map((b) => (
              <li key={b} className="flex items-center gap-3 text-[15px] text-brand-ink/80">
                <span aria-hidden className="h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px] bg-brand-gold" />
                {b}
              </li>
            ))}
          </ul>
        ) : null}

        {a.flow ? (
          <div className="mt-5">
            <ol className="flex flex-wrap items-center gap-2" aria-label="Layers">
              {a.flow.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-md bg-brand-plum px-3.5 py-2 text-sm font-semibold text-white">{step}</span>
                  {i < a.flow!.length - 1 ? <Icon name="arrowRight" className="h-4 w-4 text-brand-gold" /> : null}
                </li>
              ))}
            </ol>
            {a.outOfScope ? (
              <p className="mt-3 rounded-md border border-dashed border-brand-ink/30 px-3.5 py-2 text-sm text-brand-ink/50 line-through decoration-brand-ink/40">
                {a.outOfScope}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-6 rounded-lg border border-brand-gold/40 bg-surface-warm px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-deep">Illustrative use case</p>
          <p className="mt-2 text-[15px] leading-relaxed text-brand-ink">{a.useCase}</p>
        </div>

        <p className="mt-4 flex gap-2.5 rounded-lg bg-[#fcefea] px-5 py-3.5 text-[15px] leading-relaxed text-[#9a3b24]">
          <Icon name="ban" className="mt-1 h-4 w-4 shrink-0" />
          {a.boundary}
        </p>
      </ScrollReveal>
    </article>
  );
}

export function AreaDetailSection() {
  return (
    <section className="bg-white px-5 pt-20 pb-10 sm:px-8 lg:pt-28">
      <Container>
        <SectionHeading
          centered
          wide
          eyebrow="In detail"
          title={<span className="lg:whitespace-nowrap lg:text-[2.2rem] xl:text-[2.75rem]">Each mandate area, and where its boundaries sit</span>}
          description="Examples are illustrative. They describe design aims and possible use cases, not live services."
        />
        <div className="mt-8">
          {MANDATE_AREAS.map((a, i) => (
            <AreaRow key={a.number} area={a} reversed={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
