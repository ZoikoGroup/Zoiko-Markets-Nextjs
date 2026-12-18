import { ScrollReveal } from "./ScrollReveal";
import { StatusPill } from "./StatusPill";
import { Container, Footnote, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, type StatusName } from "./data";

const STATUSES: { status: StatusName; body: string }[] = [
  { status: "Concept", body: "An idea or brand being defined. Not available to customers." },
  { status: "In development", body: "Being actively built. Scope and timing are not yet confirmed." },
  { status: "Verified live", body: "Shown only with registry evidence that it is operating and available." },
  { status: "Suspended", body: "Temporarily unavailable. Related actions are removed." },
  { status: "Retired", body: "No longer offered. Kept on record for transparency." },
];

export function StatusKeySection() {
  return (
    <section id={ANCHORS.status} className={cn("scroll-mt-24 bg-surface-lavender", SECTION_PADDING, "lg:pb-44")}>
      <Container>
        <SectionHeading
          centered
          eyebrow="Portfolio status"
          title="What each status label means"
          description="Every portfolio record carries one status. Mentioning a sector or focus area never means a business has launched."
        />

        <dl className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STATUSES.map((s, i) => (
            <ScrollReveal key={s.status} delay={0.05 * i} className="rounded-xl border border-brand-ink/10 bg-white p-5">
              <dt>
                <StatusPill status={s.status} />
              </dt>
              <dd className="mt-4 text-[15px] leading-relaxed text-brand-ink/75">{s.body}</dd>
            </ScrollReveal>
          ))}
        </dl>

        <Footnote className="mt-8 justify-center text-center">
          Concept is not Verified live. Statuses are reviewed and change only when evidence changes.
        </Footnote>
      </Container>
    </section>
  );
}
