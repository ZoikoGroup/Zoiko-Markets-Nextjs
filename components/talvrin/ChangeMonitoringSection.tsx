import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Container, Eyebrow, Footnote, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const EVENTS = [
  {
    status: "New",
    pill: "bg-[#e3ebf8] text-[#2c4f8a]",
    title: "Source added",
    body: "A new public source is linked to the question.",
  },
  {
    status: "Unchanged",
    pill: "bg-[#ecebea] text-[#55504c]",
    title: "Checked, no change",
    body: "The view still rests on the same version.",
  },
  {
    status: "Updated",
    pill: "bg-[#f6ead3] text-[#7a5a1d]",
    title: "A new version appears",
    body: "The earlier version is marked superseded, not deleted.",
  },
  {
    status: "Re-evaluate",
    pill: "bg-brand-plum text-[#e6d5ae]",
    title: "The view is flagged",
    body: "A person decides whether the conclusion still holds.",
  },
];

export function ChangeMonitoringSection() {
  return (
    <section id={ANCHORS.monitoring} className={cn("scroll-mt-24 bg-surface-warm", SECTION_PADDING)}>
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-[4.5rem]">
        <ScrollReveal className="relative aspect-[507/634] w-full max-w-[507px] overflow-hidden rounded-3xl shadow-[0_30px_60px_-30px_rgba(29,26,33,0.55)]">
          <Image
            src={`${IMAGES}/monitoring-dim-desk.webp`}
            alt="A dim desk with monitors showing research software"
            fill
            sizes="(min-width: 1024px) 507px, 100vw"
            className="object-cover"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <Eyebrow>Change monitoring</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
            Knowing when evidence moves
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            An illustration of how a linked source&apos;s status can be tracked over time.
          </p>

          <ol className="mt-10 space-y-0">
            {EVENTS.map((e, i) => (
              <li key={e.status} className="grid grid-cols-[104px_1fr] gap-5">
                <div className="flex flex-col items-center">
                  <span className={cn("rounded-full px-3 py-1 text-xs font-semibold", e.pill)}>{e.status}</span>
                  <span aria-hidden className={cn("mt-2 w-px flex-1 bg-brand-ink/15", i === EVENTS.length - 1 && "max-h-3")} />
                </div>
                <div className="pb-7">
                  <h3 className="text-base font-semibold text-brand-ink">{e.title}</h3>
                  <p className="mt-1 text-[15px] text-brand-ink/65">{e.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <Footnote className="mt-2">Illustrative. No promise of exhaustive or real-time alerts.</Footnote>
        </ScrollReveal>
      </Container>
    </section>
  );
}
