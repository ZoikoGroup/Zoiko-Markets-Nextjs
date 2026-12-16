import Image from "next/image";
import Link from "next/link";
import { Button } from "./Button";
import { ScrollReveal } from "./ScrollReveal";

/**
 * Hero visual is a stack of transparent layers exported on a shared 528×533
 * canvas (globe, market-intelligence card, infrastructure card). The dashboard
 * layer is exported on a larger 688×663 canvas, so it is offset to line up.
 * Card labels are live text placed over the placeholder slots in the artwork.
 */
const SHARED_LAYERS = [
  { src: "/images/home/hero-globe.webp", alt: "" },
  {
    src: "/images/home/hero-market-intelligence.webp",
    alt: "Analysts reviewing market intelligence dashboards on a trading floor",
  },
  {
    src: "/images/home/hero-market-infrastructure.webp",
    alt: "Abstract market infrastructure with streaming price charts",
  },
] as const;

const CARD_LABELS = [
  { text: "Market Intelligence", className: "left-[14.8%] top-[11.6%]" },
  { text: "Market Infrastructure", className: "left-[6.2%] top-[67.8%]" },
] as const;

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-navy px-4 pb-24 pt-16 sm:px-6 lg:px-8 lg:pb-28 lg:pt-20">
      {/* Background glows (top-right and bottom-left) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_30%_45%_at_85%_25%,rgba(30,64,112,0.45),transparent_70%),radial-gradient(ellipse_30%_40%_at_10%_80%,rgba(24,60,104,0.45),transparent_70%),linear-gradient(180deg,#0a1424_0%,#0b1626_100%)]"
      />

      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-10">
        <ScrollReveal>
          <p className="inline-flex flex-wrap items-center gap-x-3 sm:flex-nowrap sm:whitespace-nowrap gap-y-1 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white sm:text-sm">
            <span>Zoiko Markets Inc.</span>
            <span aria-hidden className="h-1 w-1 rounded-full bg-white/70" />
            <span>A Zoiko Financial Group company</span>
          </p>

          <h1 className="mt-8 font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] xl:text-[4.25rem]">
            <span className="sm:whitespace-nowrap">Building the businesses</span>{" "}
            <br className="hidden sm:block" />
            <span className="sm:whitespace-nowrap">behind better markets.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Zoiko Markets Inc. is the specialist markets holding company within Zoiko Financial
            Group Inc. We build, own, govern and scale businesses across market intelligence,
            financial data and market infrastructure.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              href="/portfolio"
              tone="plum"
              variant="solid"
              size="lg"
              roundedClassName="rounded-md"
              className="shadow-[0_12px_30px_-8px_rgba(122,72,140,0.55)] sm:text-lg"
            >
              Explore our portfolio
            </Button>
            <Button
              href="/contact"
              tone="white"
              variant="outline"
              size="lg"
              roundedClassName="rounded-md"
              className="sm:text-lg"
            >
              Partner with us
            </Button>
          </div>

          <Link
            href="/portfolio/talvrin"
            className="group mt-10 inline-flex items-center gap-3 border-b-2 border-brand-gold pb-3 text-base font-medium text-white sm:text-lg"
          >
            Discover Talvrin, our flagship brand
            <span aria-hidden className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="relative mx-auto aspect-[528/533] w-full max-w-[528px]">
            {SHARED_LAYERS.map((layer, i) => (
              <Image
                key={layer.src}
                src={layer.src}
                alt={layer.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 528px, 90vw"
                className="object-contain"
              />
            ))}

            {CARD_LABELS.map((label) => (
              <span
                key={label.text}
                className={`absolute ${label.className} rounded-sm border border-white/50 bg-brand-navy px-1.5 py-0.5 text-[8px] font-medium uppercase tracking-wider text-white sm:px-2 sm:text-[11px]`}
              >
                {label.text}
              </span>
            ))}

            <div className="absolute left-[-15.15%] top-[-9.2%] h-[124.4%] w-[130.3%]">
              <Image
                src="/images/home/hero-dashboard.webp"
                alt="Talvrin dashboard tracking UK gilts and US treasuries"
                fill
                priority
                sizes="(min-width: 1024px) 688px, 117vw"
                className="object-contain"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
