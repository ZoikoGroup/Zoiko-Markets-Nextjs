import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { StatusPill } from "./StatusPill";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const TIERS: {
  icon: IconName;
  label: string;
  name: string;
  indent: string;
  tone: "white" | "plum" | "cream";
}[] = [
  { icon: "building", label: "Parent group", name: "Zoiko Financial Group Inc.", indent: "sm:ml-0", tone: "white" },
  {
    icon: "layers",
    label: "Specialist markets holding company",
    name: "Zoiko Markets Inc.",
    indent: "sm:ml-4",
    tone: "plum",
  },
  { icon: "network", label: "Portfolio", name: "Markets-focused businesses and brands", indent: "sm:ml-9", tone: "white" },
  { icon: "compass", label: "Flagship brand", name: "Talvrin", indent: "sm:ml-14", tone: "cream" },
];

const TONES = {
  white: { card: "border-brand-ink/10 bg-white", label: "text-brand-ink/55", name: "text-brand-ink", icon: "text-brand-ink/70" },
  plum: { card: "border-brand-plum bg-brand-plum", label: "text-[#e6d5ae]", name: "text-white", icon: "text-brand-gold" },
  cream: { card: "border-brand-gold/50 bg-[#fdf8ee]", label: "text-brand-ink/55", name: "text-brand-ink", icon: "text-brand-ink/70" },
};

export function StructureSection() {
  return (
    <section id={ANCHORS.structure} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-[4.5rem]">
        <ScrollReveal className="relative mx-auto aspect-[564/705] w-full max-w-[564px] overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(52,36,61,0.6)]">
          <Image
            src={`${IMAGES}/structure-trading-floor.webp`}
            alt="An analyst with a tablet in front of a wall of market data screens"
            fill
            sizes="(min-width: 1024px) 564px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-x-5 bottom-5 rounded-xl bg-[#221726]/85 px-6 py-5 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#e6d5ae]">Ownership structure</p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              Brand identity and legal form are shown separately on every portfolio record.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Eyebrow>Portfolio definition</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
            How the portfolio is structured
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            Zoiko Markets Inc. is the specialist markets holding company within Zoiko Financial Group Inc. It builds,
            owns, governs and scales markets-focused businesses and brands.
          </p>

          <ol className="relative mt-9 space-y-3">
            <span
              aria-hidden
              className="absolute bottom-10 left-7 top-10 hidden border-l border-dashed border-brand-gold/70 sm:block"
            />
            {TIERS.map((t) => {
              const tone = TONES[t.tone];
              return (
                <li
                  key={t.label}
                  className={cn(
                    "relative flex items-start gap-4 rounded-2xl border px-5 py-4 shadow-[0_14px_30px_-22px_rgba(52,36,61,0.5)]",
                    tone.card,
                    t.indent
                  )}
                >
                  <Icon name={t.icon} className={cn("mt-3 h-5 w-5 shrink-0", tone.icon)} />
                  <div>
                    <p className={cn("text-xs font-semibold uppercase tracking-[0.12em]", tone.label)}>{t.label}</p>
                    <p className={cn("mt-1 text-base font-semibold sm:text-[17px]", tone.name)}>{t.name}</p>
                    {t.tone === "cream" ? (
                      <>
                        <StatusPill status="Concept" label="Concept: being built" className="mt-3" />
                        <p className="mt-3 text-[13px] text-brand-ink/60">
                          Trading name of Zoiko Markets, not a separate subsidiary
                        </p>
                      </>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </ScrollReveal>
      </Container>
    </section>
  );
}
