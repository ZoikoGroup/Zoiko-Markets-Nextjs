import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, Eyebrow, ExternalLink, PILL_GHOST, PILL_PRIMARY } from "./ui";
import { IMAGES, TALVRIN_LINKS } from "./data";

const CARD = "rounded-2xl bg-white p-5 shadow-[0_24px_50px_-20px_rgba(20,12,26,0.65)]";
const CARD_LABEL = "flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold-deep";

function SyntheticExample() {
  return (
    <div className="relative mx-auto w-full max-w-[545px] lg:h-[560px]">
      {/* Photo */}
      <div className="relative ml-auto aspect-[424/437] w-full overflow-hidden rounded-3xl shadow-[0_30px_60px_-24px_rgba(0,0,0,0.8)] sm:w-[78%]">
        <Image
          src={`${IMAGES}/hero-traders.webp`}
          alt="Two analysts reviewing market charts on several monitors"
          fill
          priority
          sizes="(min-width: 1024px) 424px, (min-width: 640px) 78vw, 100vw"
          className="object-cover"
        />
        <span className="absolute right-4 top-4 rounded-md bg-[#c9a965] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#2a1d33] shadow">
          Illustrative · Synthetic example
        </span>
      </div>

      {/* Floating evidence cards: stacked on small screens, layered over the photo on desktop. */}
      <div className="relative -mt-16 space-y-4 px-3 sm:px-6 lg:static lg:mt-0 lg:space-y-0 lg:px-0">
        <span
          aria-hidden
          className="absolute left-8 top-[203px] hidden h-[200px] border-l-2 border-dashed border-brand-gold/60 lg:block"
        />

        <div className={`${CARD} lg:absolute lg:left-0 lg:top-[100px] lg:w-[336px]`}>
          <p className={CARD_LABEL}>
            <Icon name="helpCircle" className="h-3.5 w-3.5" />
            Research question
          </p>
          <p className="mt-2 text-[15px] leading-snug text-brand-ink/80">
            What changed in this public notice since the last review?
          </p>
        </div>

        <div className={`${CARD} lg:absolute lg:left-[54px] lg:top-[236px] lg:w-[336px]`}>
          <p className={CARD_LABEL}>
            <Icon name="fileText" className="h-3.5 w-3.5" />
            Linked source
          </p>
          <p className="mt-2 text-[15px] text-brand-ink">
            <span className="font-semibold">Example issuer notice</span> (synthetic)
          </p>
          <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
            {[
              ["Published", "Mar 2"],
              ["Effective", "Mar 9"],
              ["Version", "v2"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-md bg-surface-lavender px-2.5 py-2">
                <dt className="text-brand-ink/55">{k}</dt>
                <dd className="mt-0.5 text-sm font-medium text-brand-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={`${CARD} lg:absolute lg:left-[11px] lg:top-[404px] lg:w-[336px]`}>
          <p className={CARD_LABEL}>
            <Icon name="refresh" className="h-3.5 w-3.5" />
            Change record
          </p>
          <span className="mt-2 inline-block rounded-full bg-[#f6ead3] px-2.5 py-1 text-xs font-semibold text-[#7a5a1d]">
            Updated
          </span>
          <p className="mt-2 text-[15px] text-brand-ink/80">Saved view flagged for reassessment</p>
        </div>

        <div className="flex justify-end pt-2 lg:absolute lg:bottom-0 lg:right-0 lg:pt-0">
          <ExternalLink
            href={TALVRIN_LINKS.signIn}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#1d1422]/80 px-4 py-2.5 text-sm text-white backdrop-blur transition-colors hover:border-white/60"
            iconClassName="h-3.5 w-3.5"
          >
            <Icon name="logIn" className="h-3.5 w-3.5" />
            Already use Talvrin? Sign in on talvrin.com
          </ExternalLink>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#221726]">
      <Image src={`${IMAGES}/hero-bg-city.webp`} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_80%_35%,rgba(110,88,120,0.35),transparent_70%),linear-gradient(90deg,rgba(34,23,38,0.85)_0%,rgba(34,23,38,0.55)_60%,rgba(34,23,38,0.35)_100%)]"
      />

      <Container className="grid items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:pb-24 lg:pt-24">
        <ScrollReveal>
          <Eyebrow tone="dark">
            <nav aria-label="Breadcrumb">
              <Link href="/" className="hover:underline">
                Zoiko Markets
              </Link>
              <span aria-hidden> / </span>
              <Link href="/portfolio" className="hover:underline">
                Portfolio
              </Link>
              <span aria-hidden> / </span>
              <span aria-current="page">Flagship</span>
            </nav>
          </Eyebrow>

          <h1 className="mt-6 text-7xl font-extrabold leading-[0.95] tracking-tight text-white sm:text-8xl lg:text-[8.5rem]">
            Talvrin
          </h1>
          <span
            aria-hidden
            className="mt-4 block h-1 w-44 rounded-full bg-gradient-to-r from-[#e2c98f] via-[#c9a965] to-transparent"
          />

          <p className="mt-8 max-w-[36rem] text-xl font-medium leading-snug text-white sm:text-2xl">
            Talvrin is the evidence-first public-markets research and monitoring brand of Zoiko Markets, connecting
            research questions to inspectable sources and changes over time.
          </p>
          <p className="mt-5 max-w-[37rem] text-base leading-relaxed text-white/65">
            Discover the research model behind Talvrin: find the source, understand the context, preserve the view, and
            revisit it as evidence changes.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <ExternalLink href={TALVRIN_LINKS.home} className={PILL_PRIMARY}>
              Explore Talvrin
            </ExternalLink>
            <ExternalLink href={TALVRIN_LINKS.howItWorks} className={PILL_GHOST}>
              How Talvrin works
            </ExternalLink>
          </div>
          <p className="mt-3 text-sm text-white/55">
            Both links open the official site, <span className="font-semibold text-brand-gold">talvrin.com</span>.
          </p>

          <p className="mt-8 flex max-w-[33rem] items-start gap-3 rounded-xl border border-white/10 border-l-brand-gold bg-white/5 px-5 py-4 text-[15px] leading-relaxed text-white/70 [border-left-width:3px]">
            <Icon name="shieldCheck" className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
            <span>
              <strong className="font-semibold text-white">Research and market intelligence only.</strong> No trade
              execution, portfolio management, stock tips or investment recommendations.
            </span>
          </p>

          <p className="mt-6 text-sm text-white/50">
            Talvrin is a trading name of Zoiko Markets, a Zoiko Financial Group company.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <SyntheticExample />
        </ScrollReveal>
      </Container>
    </section>
  );
}
