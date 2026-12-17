import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow, Footnote, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS } from "./data";

const CHAIN: { icon: IconName; label: string; name: string; highlight?: boolean }[] = [
  { icon: "globe", label: "Group", name: "Zoiko Group" },
  { icon: "building", label: "Financial group", name: "Zoiko Financial Group Inc." },
  { icon: "layers", label: "Specialist markets holding company", name: "Zoiko Markets Inc." },
  { icon: "compass", label: "Trading name", name: "Talvrin", highlight: true },
];

export function FlagshipIdentitySection() {
  return (
    <section id={ANCHORS.identity} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container>
        <ScrollReveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Flagship identity</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              Where Talvrin sits
            </h2>
          </div>
          <p className="text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            Talvrin is a brand, not a separate company. It&apos;s a trading name of Zoiko Markets, which sits within Zoiko
            Financial Group.
          </p>
        </ScrollReveal>

        <ol className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute inset-x-[12%] top-1/2 hidden h-px bg-brand-gold/70 lg:block" />
          {CHAIN.map((c, i) => (
            <ScrollReveal as="li" key={c.name} delay={0.08 * i} className="relative">
              <div
                className={cn(
                  "flex h-full flex-col rounded-2xl border p-6 shadow-[0_18px_40px_-28px_rgba(52,36,61,0.55)]",
                  c.highlight ? "border-brand-plum bg-brand-plum" : "border-brand-ink/10 bg-white"
                )}
              >
                <span
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-xl",
                    c.highlight ? "bg-white/10 text-brand-gold" : "bg-surface-lavender text-brand-plum"
                  )}
                >
                  <Icon name={c.icon} className="h-5 w-5" />
                </span>
                <span
                  className={cn(
                    "mt-6 text-[11px] font-semibold uppercase tracking-[0.14em]",
                    c.highlight ? "text-[#e6d5ae]" : "text-brand-ink/55"
                  )}
                >
                  {c.label}
                </span>
                <span
                  className={cn(
                    "mt-1.5 font-semibold",
                    c.highlight ? "text-2xl text-white" : "text-lg text-brand-ink"
                  )}
                >
                  {c.name}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </ol>

        <Footnote className="mt-6 justify-center text-center">
          A brand relationship diagram, not a legal subsidiary chart.
        </Footnote>
      </Container>
    </section>
  );
}
