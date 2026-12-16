import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, MANDATE_AREAS, areaId } from "./data";
import { StatusPill } from "./StatusPill";

export function MandateAreasSection() {
  return (
    <section id={ANCHORS.areas} className={cn("scroll-mt-24 bg-surface-lavender", SECTION_PADDING)}>
      <Container>
        <ScrollReveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Six mandate areas</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              Where Zoiko Markets focuses
            </h2>
          </div>
          <p className="text-base leading-relaxed text-brand-ink/60 sm:text-lg lg:pb-1">
            Six published categories, in order. Each is a strategic mandate area. None is, by itself, a launched business.
          </p>
        </ScrollReveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MANDATE_AREAS.map((a, i) => (
            <ScrollReveal as="li" key={a.number} delay={0.06 * (i % 3)}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-ink/10 bg-white">
                <div className="relative aspect-[382/239]">
                  <Image src={a.cardImage} alt={a.alt} fill sizes="(min-width: 1024px) 382px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1d1421]/70" />
                  <span className="absolute bottom-3 left-5 text-5xl font-extrabold tracking-tight text-white">{a.number}</span>
                </div>
                <div className="flex flex-1 flex-col px-6 pb-7 pt-6">
                  <StatusPill status="Strategic category" label="Strategic mandate area" className="self-start" />
                  <h3 className="mt-4 text-xl font-semibold leading-snug text-brand-ink">{a.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-brand-ink/70">{a.summary}</p>
                  <Link
                    href={`#${areaId(a)}`}
                    className="group mt-6 inline-flex items-center gap-2 self-start border-b-2 border-brand-gold pb-1.5 text-[15px] font-semibold text-brand-ink"
                  >
                    Read more
                    <span className="sr-only"> about {a.title}</span>
                    <Icon name="arrowDown" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
