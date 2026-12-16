import Image from "next/image";
import { Button } from "./Button";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { IMAGES } from "./data";

const FEATURES: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "link",
    title: "Source-linked evidence",
    description: "Designed so each figure points back to its public source.",
  },
  { icon: "compass", title: "Mandate area 01", description: "Market intelligence." },
];

export function TalvrinSection() {
  return (
    <section className={cn("bg-white", SECTION_PADDING)}>
      <Container>
        <ScrollReveal>
          <article className="grid overflow-hidden rounded-3xl shadow-[0_40px_80px_-40px_rgba(29,20,36,0.55)] lg:grid-cols-[1fr_1fr]">
            <div className="relative min-h-[360px] lg:min-h-0">
              <Image
                src={`${IMAGES}/talvrin-city-night.webp`}
                alt="Aerial view of a city financial district at night, in black and white"
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#1f1424]/10 via-[#1f1424]/20 to-[#1f1424]/60" />
              <div className="absolute bottom-6 left-6 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">Starting focus</span>
                {["UK gilts", "US Treasuries"].map((t) => (
                  <span key={t} className="rounded-full border border-white/30 bg-white/15 px-3.5 py-2 text-sm text-white backdrop-blur-sm">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#1f1424] px-6 py-12 sm:px-12 sm:py-16">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Eyebrow tone="dark">Flagship proof point</Eyebrow>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#ecd9ae]">
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[#ecd9ae]" />
                  Concept: being built
                </span>
              </div>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-[2.6rem]">
                Talvrin: the mandate in practice
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-[17px]">
                Talvrin is the confirmed flagship brand and trading name of Zoiko Markets. It&apos;s a source-linked
                market-intelligence concept, starting with UK gilts and US Treasuries, and sits in mandate area 01.
              </p>

              <ul className="mt-7 space-y-5">
                {FEATURES.map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-brand-gold">
                      <Icon name={f.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-white">{f.title}</span>
                      <span className="mt-1 block text-sm text-white/70">{f.description}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                href="/portfolio/talvrin"
                tone="white"
                variant="solid"
                roundedClassName="rounded-full"
                className="mt-8"
              >
                Discover Talvrin
              </Button>

              <p className="mt-8 border-t border-white/10 pt-6 text-[15px] leading-relaxed text-white/50">
                Talvrin is a trading name of Zoiko Markets, a Zoiko Financial Group company. Development and coverage
                are described only as verified. It is not offered as a live product.
              </p>
            </div>
          </article>
        </ScrollReveal>
      </Container>
    </section>
  );
}
