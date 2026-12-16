import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { CRITERIA, criterionId, type Criterion } from "./data";
import { EvidenceDisclosure } from "./EvidenceDisclosure";
import { Icon } from "./icons";
import { Container } from "./ui";

function CriterionRow({ criterion: c, reversed }: { criterion: Criterion; reversed: boolean }) {
  return (
    <article
      id={criterionId(c)}
      aria-labelledby={`${criterionId(c)}-title`}
      className="grid scroll-mt-24 items-center gap-10 border-b border-brand-ink/10 py-14 last:border-b-0 lg:grid-cols-2 lg:gap-16 lg:py-16"
    >
      <ScrollReveal className={cn("relative", reversed && "lg:order-2")}>
        {/* Artwork includes rounded corners and a soft shadow on a transparent canvas. */}
        <div className="relative aspect-[604/496]">
          <Image
            src={c.detailImage}
            alt={c.detailAlt}
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-contain"
          />
        </div>
        <span
          aria-hidden
          className="absolute bottom-[3%] right-[8%] text-6xl font-black leading-none tracking-tighter text-brand-gold drop-shadow-[0_2px_8px_rgba(52,36,61,0.5)] sm:text-7xl lg:text-[5.5rem]"
        >
          {c.number}
        </span>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-deep">
          <Icon name={c.icon} className="h-4 w-4" />
          Criterion {c.number}
        </p>
        <h3
          id={`${criterionId(c)}-title`}
          className="mt-3 text-3xl font-bold leading-tight tracking-tight text-brand-plum sm:text-4xl"
        >
          {c.title}
        </h3>

        <p className="mt-6 rounded-lg border-l-[3px] border-brand-gold bg-surface-lavender px-5 py-4 text-lg font-medium leading-snug text-brand-ink">
          {c.question}
        </p>

        {c.routes ? (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Possible routes">
            {c.routes.map((r) => (
              <li key={r} className="rounded-md bg-brand-plum px-3 py-1.5 text-xs font-semibold text-white">
                {r}
              </li>
            ))}
          </ul>
        ) : null}

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brand-ink/50">Evidence themes</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {c.themes.map((t) => (
            <li key={t} className="rounded-full border border-brand-ink/15 bg-white px-3.5 py-1.5 text-xs font-medium text-brand-ink">
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <EvidenceDisclosure items={c.evidence} />
        </div>

        <p className="mt-4 flex gap-2.5 rounded-lg border border-brand-gold/25 bg-[#fbf4e6] px-4 py-3 text-sm leading-relaxed text-[#6d5527]">
          <Icon name={c.noteIcon ?? "info"} className="mt-0.5 h-4 w-4 shrink-0" />
          {c.note}
        </p>
      </ScrollReveal>
    </article>
  );
}

export function CriteriaDetailSection() {
  return (
    <section aria-label="The eight criteria in detail" className="bg-white px-5 py-10 sm:px-8 lg:py-14">
      <Container>
        {CRITERIA.map((c, i) => (
          <CriterionRow key={c.number} criterion={c} reversed={i % 2 === 1} />
        ))}
      </Container>
    </section>
  );
}
