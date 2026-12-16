import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { IMAGES } from "./data";

const PILLARS: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "target",
    title: "Active strategic ownership",
    description: "We build, own and govern businesses directly, not as passive investors.",
  },
  {
    icon: "layers",
    title: "Coherent markets specialization",
    description: "Every area relates to how financial markets find, use and move information.",
  },
  {
    icon: "shieldCheck",
    title: "Governance-first expansion",
    description: "New activity grows only once oversight and controls are in place.",
  },
  {
    icon: "clock",
    title: "Long-term enterprise value",
    description: "Decisions are made for durable businesses, not short-term gains.",
  },
];

function Collage() {
  return (
    <div className="relative mx-auto aspect-[580/610] w-full max-w-[580px]">
      {/* Both photos are exported with rounded corners + soft shadow on a transparent canvas. */}
      <div className="absolute left-0 top-0 aspect-[417/532] w-[71.9%]">
        <Image
          src={`${IMAGES}/thesis-open-plan-office.webp`}
          alt="An open-plan office with workstations and meeting tables"
          fill
          sizes="(min-width: 1024px) 417px, 72vw"
          className="object-contain"
        />
      </div>
      <div className="absolute left-[36%] top-[47%] aspect-[395/376] w-[66%]">
        <Image
          src={`${IMAGES}/thesis-boardroom.webp`}
          alt="A team meeting in a glass-walled boardroom"
          fill
          sizes="(min-width: 1024px) 395px, 66vw"
          className="object-contain"
        />
      </div>
      <div className="absolute left-[4%] top-[74%] w-[44%] rounded-xl bg-brand-plum px-5 py-4 shadow-[0_18px_40px_-16px_rgba(52,36,61,0.8)]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-gold">Our thesis</p>
        <p className="mt-2 text-sm font-semibold leading-snug text-white sm:text-base">
          Focused, active ownership of specialist markets businesses.
        </p>
      </div>
    </div>
  );
}

export function MandateThesisSection() {
  return (
    <section className={cn("bg-white", SECTION_PADDING)}>
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <ScrollReveal>
          <Collage />
        </ScrollReveal>

        <div>
          <SectionHeading
            eyebrow="Mandate thesis"
            title="Why a focused mandate"
            description="Zoiko Markets is a specialist markets holding company within Zoiko Financial Group Inc. It concentrates on a coherent set of market-facing capabilities rather than spreading across unrelated sectors."
          />

          <ScrollReveal delay={0.1}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <li key={p.title} className="flex gap-4 rounded-xl border border-brand-ink/10 bg-white p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-surface-lavender text-brand-plum">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold leading-snug text-brand-ink">{p.title}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-brand-ink/60">{p.description}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 grid items-center gap-5 rounded-2xl border border-brand-ink/10 bg-surface-warm px-6 py-6 sm:grid-cols-[1fr_auto_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-deep">Holding company</p>
                <p className="mt-2 text-lg font-semibold text-brand-ink">Zoiko Markets Inc.</p>
                <p className="mt-1 text-sm text-brand-ink/60">Owns and governs the portfolio.</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center justify-self-start rounded-full bg-brand-plum text-xs font-bold uppercase text-brand-gold sm:justify-self-center">
                vs
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-deep">Software brand</p>
                <p className="mt-2 text-lg font-semibold text-brand-ink">Talvrin</p>
                <p className="mt-1 text-sm text-brand-ink/60">A trading name of Zoiko Markets, not a separate company.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
