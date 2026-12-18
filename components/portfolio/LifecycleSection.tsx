import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const STAGES = [
  { title: "Explore", body: "Identify a market problem worth solving." },
  { title: "Validate", body: "Test demand, evidence and fit with the mandate." },
  { title: "Build or acquire", body: "Create the business or bring an existing one in." },
  { title: "Govern", body: "Apply group oversight, controls and review." },
  { title: "Scale", body: "Grow carefully once the foundations are proven." },
];

/** Connector colours step from gold to plum along the lifecycle. */
const CONNECTORS = ["from-[#b4965a] to-[#a48659]", "from-[#a48659] to-[#7b6152]", "from-[#7b6152] to-[#56404f]", "from-[#56404f] to-brand-plum"];

export function LifecycleSection() {
  return (
    <section id={ANCHORS.lifecycle} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container>
        <ScrollReveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Portfolio lifecycle</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              From first look to scale
            </h2>
          </div>
          <p className="text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            An illustration of how a business moves through the portfolio. It does not mean every stage is currently
            active.
          </p>
        </ScrollReveal>

        <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          {STAGES.map((s, i) => (
            <ScrollReveal as="li" key={s.title} delay={0.06 * i} distance={24} className="relative flex flex-col items-center text-center">
              {i < STAGES.length - 1 ? (
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-[calc(50%+36px)] right-[calc(-50%+36px)] top-7 hidden h-0.5 bg-gradient-to-r lg:block",
                    CONNECTORS[i]
                  )}
                />
              ) : null}
              <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-brand-gold bg-white text-lg font-semibold text-brand-plum">
                {i + 1}
              </span>
              <h3 className="mt-5 text-lg font-semibold text-brand-ink">{s.title}</h3>
              <p className="mt-2 max-w-[13rem] text-[15px] leading-relaxed text-brand-ink/65">{s.body}</p>
            </ScrollReveal>
          ))}
        </ol>

        <ScrollReveal className="relative isolate mt-16 flex min-h-[220px] items-center overflow-hidden rounded-2xl px-8 py-12 sm:px-10 lg:min-h-[260px]">
          <Image
            src={`${IMAGES}/lifecycle-banner-calendar.webp`}
            alt=""
            fill
            sizes="(min-width: 1280px) 1200px, 100vw"
            className="-z-10 object-cover"
          />
          <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2a1d33]/90 via-[#2a1d33]/60 to-[#2a1d33]/15" />
          <p className="max-w-xl text-xl font-semibold leading-snug text-white sm:text-2xl">
            Illustrative only. Stages are explanatory, not a historical record.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
}
