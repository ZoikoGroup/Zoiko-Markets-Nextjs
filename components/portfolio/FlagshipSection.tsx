import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow } from "./ui";
import { ANCHORS, IMAGES, LINKS } from "./data";

const FEATURES: { icon: IconName; title: string; body: string }[] = [
  { icon: "link", title: "Source-linked evidence", body: "Each figure is designed to point back to its public source." },
  {
    icon: "calculator",
    title: "Traceable calculations",
    body: "The steps behind a result are meant to be visible and checkable.",
  },
  { icon: "activity", title: "Change monitoring", body: "Designed to flag when the underlying sources change." },
];

/** Dark feature card that overlaps the lavender status section above it. */
export function FlagshipSection() {
  return (
    <section id={ANCHORS.flagship} className="scroll-mt-24 bg-white px-5 pb-20 sm:px-8 lg:pb-28">
      <Container className="relative lg:-mt-24">
        <ScrollReveal className="grid overflow-hidden rounded-3xl bg-[#1d1422] shadow-[0_40px_80px_-40px_rgba(29,20,34,0.9)] lg:grid-cols-[1.05fr_1fr]">
          <div className="relative min-h-[360px] lg:min-h-[680px]">
            <Image
              src={`${IMAGES}/flagship-talvrin-analyst.webp`}
              alt="An analyst pointing at a live market chart on a large screen"
              fill
              sizes="(min-width: 1024px) 586px, 100vw"
              className="object-cover"
            />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#1d1422]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 flex flex-wrap items-center gap-2.5">
              <span className="mr-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#e6d5ae]">Initial scope</span>
              {["UK gilts", "US Treasuries"].map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-14">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <Eyebrow tone="dark">Flagship brand</Eyebrow>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1.5 text-[13px] font-semibold text-[#e6d5ae]">
                <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#e6d5ae]" />
                Concept: being built
              </span>
            </div>

            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Talvrin: source-linked public markets intelligence
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Talvrin is being built around source-linked evidence, traceable calculations and change monitoring,
              starting with UK gilts and US Treasuries.
            </p>

            <ul className="mt-8 space-y-5">
              {FEATURES.map((f) => (
                <li key={f.title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-[#e6d5ae]">
                    <Icon name={f.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">{f.title}</h3>
                    <p className="mt-1 text-[15px] text-white/65">{f.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <Link
              href={LINKS.talvrin}
              className="group mt-9 inline-flex w-fit items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-brand-plum transition-colors hover:bg-[#ecd9ad]"
            >
              Explore Talvrin
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <p className="mt-8 border-t border-white/10 pt-7 text-base leading-relaxed text-white/55">
              Talvrin is a trading name of Zoiko Markets, a Zoiko Financial Group company. It is not currently offered
              as a live product, and no live quotes or data are shown here.
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
