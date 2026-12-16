import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, Eyebrow } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES, MANDATE_AREAS, areaId, type MandateArea } from "./data";

/** Tiles whose number/label sit on the right edge, per the design. */
const RIGHT_ALIGNED = new Set(["03", "05"]);

function MosaicTile({ area, tall }: { area: MandateArea; tall?: boolean }) {
  const right = RIGHT_ALIGNED.has(area.number);
  return (
    <Link
      href={`#${areaId(area)}`}
      className={cn(
        "group relative flex overflow-hidden rounded-xl border border-white/10 p-3.5 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.7)] sm:p-4",
        tall ? "aspect-[231/310]" : "aspect-[231/148]",
        right ? "flex-col items-end text-right" : "flex-col items-start"
      )}
    >
      <Image
        src={area.heroImage}
        alt=""
        fill
        sizes="(min-width: 1024px) 231px, 45vw"
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#2a1d33]/30 via-[#2a1d33]/35 to-[#22172a]/90" />
      <span className="relative text-[11px] font-semibold tracking-[0.18em] text-brand-gold">{area.number}</span>
      <span className="relative mt-auto max-w-[11rem] text-sm font-semibold leading-tight text-white sm:text-[15px]">
        {area.shortTitle}
      </span>
    </Link>
  );
}

function CentreBadge() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 aspect-square w-[34%] max-w-[164px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2a1d33] p-[5%] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)] ring-4 ring-[#2a1d33]/70">
      <div className="relative h-full w-full rounded-full border border-brand-gold/70">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_40s_linear_infinite]" aria-hidden>
          <defs>
            <path id="pm-badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text className="fill-[#e6d5ae] text-[8.5px] font-semibold uppercase" letterSpacing="2.1">
            <textPath href="#pm-badge-circle">Focused · Active · Governed · Ownership ·</textPath>
          </text>
        </svg>
        <div className="absolute inset-[30%] flex items-center justify-center">
          <Image src={`${IMAGES}/hero-logo-light.webp`} alt="Zoiko Markets" width={62} height={22} className="h-auto w-full" />
        </div>
      </div>
    </div>
  );
}

function Mosaic() {
  const [a1, a2, a3, a4, a5, a6] = MANDATE_AREAS;
  return (
    <div className="relative mx-auto grid w-full max-w-[476px] grid-cols-2 gap-3.5">
      <div className="flex flex-col gap-3.5">
        <MosaicTile area={a1} tall />
        <MosaicTile area={a4} tall />
      </div>
      <div className="flex flex-col gap-3.5">
        <MosaicTile area={a2} />
        <MosaicTile area={a3} />
        <MosaicTile area={a5} />
        <MosaicTile area={a6} />
      </div>
      <CentreBadge />
    </div>
  );
}

function Marquee() {
  const items = MANDATE_AREAS.map((a) => a.title);
  return (
    <div className="relative overflow-hidden border-t border-white/10 py-6" aria-hidden>
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((label, i) => (
          <span key={i} className="flex items-center whitespace-nowrap text-sm font-medium uppercase tracking-[0.18em] text-white/80 sm:text-base">
            <span className="px-8">{label}</span>
            <span className="h-2 w-2 rotate-45 bg-brand-gold" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#2a1d33]">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_85%_30%,rgba(110,88,120,0.45),transparent_70%),linear-gradient(135deg,#251a2c_0%,#2e2136_55%,#4a3d50_100%)]"
      />

      <Container className="grid items-center gap-14 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-[1.4fr_1fr] md:gap-8 lg:gap-10 lg:pb-20 lg:pt-24">
        <ScrollReveal>
          <Eyebrow tone="dark">
            <nav aria-label="Breadcrumb">
              <Link href="/portfolio" className="hover:underline">
                Portfolio
              </Link>
              <span aria-hidden> / </span>
              <span>Ownership Model</span>
            </nav>
          </Eyebrow>

          <h1 className="mt-6 text-6xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-7xl lg:text-[6.5rem]">
            Portfolio
            <br />
            <span className="bg-gradient-to-r from-[#e2c98f] via-[#c9a965] to-[#9b7c3f] bg-clip-text text-transparent">
              Mandate
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-xl font-medium leading-snug text-white sm:text-2xl">
            Zoiko Markets builds, owns, governs and scales markets-focused businesses across intelligence, financial
            data, workflows and market infrastructure.
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/60">
            Our mandate is selective and governed. The categories below describe strategic intent. They don&apos;t, by
            themselves, identify launched companies.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button
              href={`#${ANCHORS.areas}`}
              tone="plum"
              variant="solid"
              size="lg"
              showArrow={false}
              roundedClassName="rounded-full"
              className="ring-1 ring-brand-gold/70 shadow-[0_10px_30px_-8px_rgba(201,169,101,0.45)]"
            >
              Explore the six mandate areas
              <Icon name="arrowDown" className="h-4 w-4" />
            </Button>
            <Button
              href="/contact#strategic-partnerships"
              tone="white"
              variant="outline"
              size="lg"
              showArrow={false}
              roundedClassName="rounded-full"
            >
              Discuss a strategic partnership
            </Button>
          </div>

          <p className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm">
            <span className="inline-flex items-center gap-2 font-semibold text-white">
              <span aria-hidden className="h-3 w-3 rounded-full border-2 border-brand-gold/60 bg-brand-gold" />
              Strategic intent
            </span>
            <Icon name="arrowLeftRight" className="h-3.5 w-3.5 text-brand-gold" />
            <span className="inline-flex items-center gap-2 font-semibold text-white">
              <span aria-hidden className="h-3 w-3 rounded-full border-2 border-[#3fb56f]/60 bg-[#3fb56f]" />
              Live operations
            </span>
            <span className="text-white/60">Only verified businesses are shown as live.</span>
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <Mosaic />
        </ScrollReveal>
      </Container>

      <Marquee />
    </section>
  );
}
