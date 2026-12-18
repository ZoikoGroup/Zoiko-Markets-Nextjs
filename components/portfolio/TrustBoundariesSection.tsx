import Image from "next/image";
import type { ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const ROWS: { label: string; body: ReactNode }[] = [
  {
    label: "Company",
    body: (
      <>
        <strong className="font-semibold text-brand-ink">Zoiko Markets Inc.</strong> is a holding company within Zoiko
        Financial Group Inc.
      </>
    ),
  },
  {
    label: "Brand",
    body: (
      <>
        <strong className="font-semibold text-brand-ink">Talvrin</strong> is a trading name of Zoiko Markets, not a
        separate legal entity.
      </>
    ),
  },
  {
    label: "Regulated activity",
    body: "Nothing on this page states or implies trading, advisory, brokerage or other regulatory permissions.",
  },
];

export function TrustBoundariesSection() {
  return (
    <section id={ANCHORS.boundaries} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-[4.5rem]">
        <ScrollReveal>
          <Eyebrow>Trust and boundaries</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
            Company, brand and regulated activity are not the same
          </h2>

          <dl className="mt-8 space-y-3">
            {ROWS.map((r) => (
              <div
                key={r.label}
                className="grid gap-2 rounded-xl border border-brand-ink/10 bg-white px-5 py-5 sm:grid-cols-[170px_1fr] sm:items-center sm:gap-6"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-gold-deep">{r.label}</dt>
                <dd className="text-[15px] leading-relaxed text-brand-ink/75 sm:text-base">{r.body}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 flex items-start gap-3 rounded-xl bg-brand-plum px-6 py-5 text-[15px] leading-relaxed text-white/85">
            <Icon name="shieldCheck" className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold" />
            This page is for information only. It is not investment advice, a solicitation or an offer of any financial
            product.
          </p>
        </ScrollReveal>

        <ScrollReveal
          delay={0.1}
          className="relative mx-auto aspect-[508/635] w-full max-w-[508px] overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(29,26,33,0.55)]"
        >
          <Image
            src={`${IMAGES}/trust-writing-notes.webp`}
            alt="Close-up of a hand writing notes on paper with a pen"
            fill
            sizes="(min-width: 1024px) 508px, 100vw"
            className="object-cover"
          />
        </ScrollReveal>
      </Container>
    </section>
  );
}
