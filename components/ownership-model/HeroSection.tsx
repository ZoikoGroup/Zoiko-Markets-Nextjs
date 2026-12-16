import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import { ScrollReveal } from "./ScrollReveal";
import { ANCHORS, CRITERIA, IMAGES, criterionId } from "./data";
import { Icon } from "./icons";
import { Container, Eyebrow } from "./ui";

/** Chip radius from the orbit centre, as a % of the orbit box width. */
const ORBIT_RADIUS = 41.8;

function orbitPosition(index: number) {
  const angle = (index * 45 * Math.PI) / 180; // 01 at 12 o'clock, clockwise
  return {
    left: `${50 + ORBIT_RADIUS * Math.sin(angle)}%`,
    top: `${50 - ORBIT_RADIUS * Math.cos(angle)}%`,
  };
}

function CriteriaOrbit() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {/* Rings */}
      <span aria-hidden className="absolute inset-[2%] rounded-full border border-brand-gold/40" />
      <span aria-hidden className="absolute inset-[10%] rounded-full border border-dashed border-brand-gold/40" />

      {/* Tilted photo cards (artwork is pre-rotated with transparent corners) */}
      <div className="absolute left-[-2.9%] top-[26.8%] h-[33%] w-[27.1%] drop-shadow-xl">
        <Image src={`${IMAGES}/hero-taking-notes.webp`} alt="" fill sizes="160px" className="object-contain" />
      </div>
      <div className="absolute left-[75%] top-[44.5%] h-[33.4%] w-[27.7%] drop-shadow-xl">
        <Image src={`${IMAGES}/hero-dim-workstation.webp`} alt="" fill sizes="160px" className="object-contain" />
      </div>

      {/* Centre photo + badge */}
      <div className="absolute left-1/2 top-1/2 aspect-square w-[56.4%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-[6px] border-white shadow-[0_24px_60px_-20px_rgba(52,36,61,0.45)]">
        <Image
          src={`${IMAGES}/hero-team-office.webp`}
          alt="A team reviewing work together in an open-plan office"
          fill
          priority
          sizes="(min-width: 1024px) 316px, 56vw"
          className="object-cover"
        />
      </div>
      <div className="absolute left-1/2 top-1/2 flex aspect-square w-[19.3%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-2 border-brand-gold/70 bg-brand-plum/90 text-center backdrop-blur-sm">
        <span className="text-3xl font-bold leading-none text-brand-gold sm:text-5xl">8</span>
        <span className="mt-1 text-[7px] font-medium uppercase leading-tight tracking-wider text-white sm:text-[11px]">
          Public
          <br />
          criteria
        </span>
      </div>

      {/* Criterion chips */}
      {CRITERIA.map((c, i) => (
        <Link
          key={c.number}
          href={`#${criterionId(c)}`}
          style={orbitPosition(i)}
          className="absolute z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-white p-1 text-sm font-medium text-brand-ink shadow-[0_8px_24px_-10px_rgba(29,26,33,0.35)] ring-1 ring-brand-ink/5 transition-transform hover:-translate-y-[calc(50%+2px)] sm:py-1.5 sm:pl-1.5 sm:pr-3"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-plum text-[10px] font-bold text-brand-gold sm:h-7 sm:w-7 sm:text-[11px]">
            {c.number}
          </span>
          <span className="sr-only sm:not-sr-only">{c.shortTitle}</span>
        </Link>
      ))}
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface-warm px-5 pb-20 pt-14 sm:px-8 lg:pb-28 lg:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_55%_at_75%_40%,rgba(255,255,255,0.9),transparent_70%),radial-gradient(ellipse_50%_40%_at_0%_100%,rgba(180,150,90,0.08),transparent_70%)]"
      />
      <Container className="relative grid items-center gap-16 lg:grid-cols-[1fr_1fr] lg:gap-8">
        <ScrollReveal>
          <Eyebrow>
            <nav aria-label="Breadcrumb">
              <Link href="/" className="hover:underline">
                Zoiko Markets
              </Link>
              <span aria-hidden> / </span>
              <span aria-current="page">Ownership Model</span>
            </nav>
          </Eyebrow>

          <h1 className="mt-6 text-5xl font-extrabold leading-[0.98] tracking-tight text-brand-plum sm:text-6xl lg:text-7xl xl:text-[5rem]">
            Portfolio
            <br />
            Admission
            <br />
            <span className="bg-gradient-to-r from-[#a3844a] to-[#7f6431] bg-clip-text text-transparent">
              Criteria
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-xl font-medium leading-snug text-brand-ink sm:text-2xl lg:text-[1.65rem]">
            How we assess whether a business strengthens our focused markets portfolio.
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            Our public framework considers eight things: strategic fit, regulatory fit, scalable economics,
            defensible IP or data advantage, technology leverage, portfolio synergy, risk-adjusted return and
            ownership clarity.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button
              href={`#${ANCHORS.criteria}`}
              tone="plum"
              variant="solid"
              size="lg"
              showArrow={false}
              roundedClassName="rounded-full"
              className="shadow-[0_14px_30px_-12px_rgba(52,36,61,0.7)]"
            >
              Explore the criteria
              <Icon name="arrowDown" className="h-4 w-4" />
            </Button>
            <Button
              href="/contact#portfolio-opportunities"
              tone="plum"
              variant="outline"
              size="lg"
              showArrow={false}
              roundedClassName="rounded-full"
            >
              Discuss a strategic opportunity
            </Button>
          </div>

          <div className="mt-8 flex max-w-xl gap-3 rounded-xl border border-brand-ink/10 border-l-[3px] border-l-brand-gold bg-white px-5 py-4 text-sm leading-relaxed text-brand-ink/70">
            <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold-deep" />
            <p>
              These are public evaluation principles. They are not an offer, an automated qualification process or
              confirmation that an acquisition program is accepting submissions.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15} className="px-6 sm:px-10 lg:px-0">
          <CriteriaOrbit />
        </ScrollReveal>
      </Container>
    </section>
  );
}
