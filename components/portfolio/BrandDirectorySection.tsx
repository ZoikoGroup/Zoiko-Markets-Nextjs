import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { StatusPill } from "./StatusPill";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES, LINKS } from "./data";

const FACTS = [
  ["Role", "Flagship brand"],
  ["Legal form", "Trading name of Zoiko Markets"],
  ["Focus area", "Market intelligence & financial data"],
];

export function BrandDirectorySection() {
  return (
    <section id={ANCHORS.brands} className={cn("scroll-mt-24 bg-white", SECTION_PADDING, "pt-4 lg:pt-8")}>
      <Container>
        <ScrollReveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Brand directory</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              Portfolio brands
            </h2>
          </div>
          <p className="text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            Only reviewed, approved records appear here. Filters will appear once there are four or more published
            brands.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <ScrollReveal>
            <article className="relative grid h-full gap-8 rounded-3xl border border-brand-ink/10 bg-white p-6 shadow-[0_24px_50px_-30px_rgba(52,36,61,0.5)] sm:grid-cols-[1fr_1.05fr] sm:p-8">
              <StatusPill status="Concept" className="absolute left-4 top-4" />
              <div className="relative mt-10 aspect-[361/407] w-full max-w-[320px] justify-self-center sm:mt-6 sm:self-center">
                <Image
                  src={`${IMAGES}/brand-talvrin-monitor.webp`}
                  alt="Illustrative Talvrin research interface shown on a desktop monitor"
                  fill
                  sizes="(min-width: 640px) 320px, 80vw"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col">
                <h3 className="text-2xl font-bold tracking-tight text-brand-plum sm:text-[1.75rem]">Talvrin</h3>
                <p className="mt-3 text-base leading-relaxed text-brand-ink/70 sm:text-[17px]">
                  Source-linked public markets intelligence, starting with UK gilts and US Treasuries.
                </p>
                <dl className="mt-5 divide-y divide-dashed divide-brand-ink/15 border-y border-dashed border-brand-ink/15 text-[15px]">
                  {FACTS.map(([k, v]) => (
                    <div key={k} className="flex items-start justify-between gap-6 py-3">
                      <dt className="text-brand-ink/60">{k}</dt>
                      <dd className="text-right font-medium text-brand-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
                <Link
                  href={LINKS.talvrin}
                  className="group mt-7 inline-flex w-fit items-center gap-2 border-b-2 border-brand-gold pb-1.5 text-base font-semibold text-brand-plum"
                >
                  View Talvrin
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="flex h-full min-h-[320px] flex-col justify-center rounded-3xl border-2 border-dashed border-[#ddd0e3] bg-[repeating-linear-gradient(135deg,#f6f2f7_0,#f6f2f7_14px,#ffffff_14px,#ffffff_28px)] p-8 sm:p-10">
              <span className="flex h-13 w-13 items-center justify-center rounded-full border border-[#ddd0e3] bg-white text-brand-ink">
                <Icon name="plus" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-brand-ink">More brands to come</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-brand-ink/70">
                Additional portfolio businesses will appear here only after their identities and availability are
                approved for publication.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
