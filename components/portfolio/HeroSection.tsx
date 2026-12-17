import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, Eyebrow } from "./ui";
import { IMAGES, LINKS } from "./data";

const FRAME = "absolute overflow-hidden rounded-2xl shadow-[0_24px_50px_-24px_rgba(52,36,61,0.55)]";
const PILL = "absolute flex items-center gap-2.5 rounded-xl bg-white px-3 py-2 text-[11px] shadow-[0_16px_36px_-18px_rgba(52,36,61,0.45)] sm:px-4 sm:py-3 sm:text-sm";

/** Photo collage, positioned in percentages of a 475 x 530 design box so it scales down intact. */
function Collage() {
  return (
    <div className="relative mx-auto aspect-[475/530] w-full max-w-[475px]">
      <span
        aria-hidden
        className="pointer-events-none absolute left-[44%] top-[-10%] aspect-square w-[70%] rounded-full border border-brand-gold/40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-[52%] top-[-3%] aspect-square w-[54%] rounded-full border border-dashed border-brand-gold/40"
      />

      <div className={`${FRAME} left-0 top-0 h-[64%] w-[74%]`}>
        <Image
          src={`${IMAGES}/hero-office-team.webp`}
          alt="A team talking around desks in an open-plan office"
          fill
          priority
          sizes="(min-width: 1024px) 351px, 70vw"
          className="object-cover"
        />
      </div>

      <div className={`${FRAME} left-[48%] top-[30%] h-[49.5%] w-[52%] border-[5px] border-white`}>
        <Image
          src={`${IMAGES}/hero-chart-screen.webp`}
          alt="A hand pointing at a market chart on a monitor"
          fill
          priority
          sizes="(min-width: 1024px) 247px, 50vw"
          className="object-cover"
        />
      </div>

      <div className={`${FRAME} left-[10%] top-[70.5%] h-[29.5%] w-[35.5%] border-[5px] border-white`}>
        <Image
          src={`${IMAGES}/hero-light-trails.webp`}
          alt=""
          fill
          sizes="(min-width: 1024px) 168px, 35vw"
          className="object-cover"
        />
      </div>

      <p className={`${PILL} left-[40%] top-[6%] whitespace-nowrap`}>
        <span aria-hidden className="h-3.5 w-3.5 rounded-full border-[3px] border-[#ecd9ad] bg-brand-gold" />
        <span className="font-semibold text-brand-ink">Talvrin</span>
        <span className="text-brand-ink/65">Flagship brand · Concept</span>
      </p>

      <p className={`${PILL} left-[38%] right-0 top-[81.5%] text-brand-ink/75`}>
        <Icon name="layers" className="h-4 w-4 shrink-0 text-brand-gold-deep" />
        Intelligence · Data · Workflow · Infrastructure
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(135deg,#faf8f4_0%,#f7f3ec_60%,#f3ece2_100%)]">
      <Container className="grid items-center gap-16 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:pb-24 lg:pt-24">
        <ScrollReveal>
          <Eyebrow>
            <nav aria-label="Breadcrumb">
              <Link href="/" className="hover:underline">
                Zoiko Markets
              </Link>
              <span aria-hidden> / </span>
              <span aria-current="page">Portfolio</span>
            </nav>
          </Eyebrow>

          <h1 className="mt-6 text-6xl font-extrabold leading-[0.98] tracking-tight text-brand-plum sm:text-7xl lg:text-[5.25rem]">
            Portfolio
            <br />
            Overview
          </h1>

          <p className="mt-8 max-w-[42rem] text-xl font-medium leading-snug text-brand-ink sm:text-[1.65rem]">
            A specialist markets portfolio built around intelligence, data, workflow technology and infrastructure.
          </p>
          <p className="mt-5 max-w-[37rem] text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            Zoiko Markets builds, owns, governs and scales markets-focused businesses. Talvrin is its named flagship
            brand, currently described as being built.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={LINKS.talvrin}
              className="group inline-flex items-center gap-2.5 rounded-full bg-brand-plum px-7 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-12px_rgba(52,36,61,0.75)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#45304f]"
            >
              Explore Talvrin
              <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={LINKS.strategicPartnerships}
              className="inline-flex items-center rounded-full border border-brand-plum px-7 py-4 text-base font-semibold text-brand-plum transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-plum hover:text-white"
            >
              Discuss a strategic opportunity
            </Link>
          </div>

          <p className="mt-8 flex max-w-[33rem] items-start gap-3 rounded-xl border border-brand-ink/10 border-l-brand-gold bg-white px-5 py-4 text-[15px] leading-relaxed text-brand-ink/75 [border-left-width:3px]">
            <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold-deep" />
            A portfolio focus area is not evidence of an operating business, product availability or regulatory
            authorization.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <Collage />
        </ScrollReveal>
      </Container>
    </section>
  );
}
