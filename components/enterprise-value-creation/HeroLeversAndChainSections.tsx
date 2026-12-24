import Image from "next/image";
import Link from "next/link";
import {
  FIVE_LEVERS_SUMMARY,
  HERO_BENTO_CARDS,
  OUTCOME_CHAIN_STEPS,
} from "./data";
import { EvContainer, EvEyebrow, EvStatusPill, EvSvgIcon } from "./ui";

export function EvHeroSection() {
  return (
    <section
      className="relative overflow-hidden pt-[36px] pb-[72px]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 88% 25%, rgba(180, 150, 90, 0.16) 0%, rgba(180, 150, 90, 0) 70%), linear-gradient(180deg, #FBF9F5 0%, #FFFFFF 100%)",
      }}
    >
      <EvContainer className="flex flex-col gap-[32px]">
        <div className="flex flex-col items-center gap-[40px] lg:flex-row lg:gap-[56px]">
          {/* Left Copy Column */}
          <div className="flex w-full flex-col gap-[12px] pt-[6px] lg:w-1/2">
            <EvEyebrow>Our Approach / Value Creation · 04</EvEyebrow>

            <h1 className="pt-[4px] tracking-[-0.05em]">
              <span className="block text-[46px] font-extrabold leading-[0.96] text-[#150C1B] sm:text-[64px] xl:text-[80.6px]">
                Enterprise
              </span>
              <span
                className="block bg-clip-text text-[46px] font-extrabold leading-[0.96] text-transparent sm:text-[64px] xl:text-[80.6px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #34243D 0%, #6B4F7A 50%, #7A6230 100%)",
                }}
              >
                Value Creation
              </span>
            </h1>

            <p className="pt-[10px] text-[19px] font-semibold leading-[1.5] text-[#1D1722] sm:text-[21px]">
              We aim to build stronger markets-focused operating businesses by
              improving product quality, distribution, economics, defensibility
              and long-term strategic options.
            </p>

            <div className="border-l-[3px] border-[#B4965A] pl-[14px]">
              <p className="text-[16.5px] leading-[1.6] text-[#4B4452]">
                Zoiko Markets combines capital discipline, strategic governance
                and shared capabilities with category-specific operating teams.
                Value creation is pursued through accountable execution and
                evidence—not promised returns.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[14px] pt-[14px]">
              <Link
                href="/our-approach-overview"
                className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[28px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition hover:bg-[#27192E]"
              >
                <span>Explore our approach</span>
                <EvSvgIcon
                  src="/images/enterprise-value-creation/icon-hero-arrow.svg"
                  size={18}
                />
              </Link>
              <a
                href="#five-levers"
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-[#34243D] px-[28px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#34243D]/5"
              >
                See the five levers
              </a>
            </div>

            <div className="flex max-w-[532px] items-start gap-[10px] pt-[6px]">
              <span className="pt-[2px]">
                <EvSvgIcon
                  src="/images/enterprise-value-creation/icon-hero-disclaimer.svg"
                  size={18}
                />
              </span>
              <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                Business performance varies; this page does not promise
                investment returns, acquisitions, growth or specific results.
              </p>
            </div>
          </div>

          {/* Right Bento Photo Grid */}
          <div className="w-full lg:w-1/2">
            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-6 sm:grid-rows-[44px_200px_200px]">
              <div className="flex items-center sm:col-span-6">
                <EvStatusPill
                  tone="lavender"
                  label="How we seek to create value"
                />
              </div>

              {HERO_BENTO_CARDS.map((card) => (
                <a
                  key={card.num}
                  href={card.href}
                  className={`group relative h-[200px] overflow-hidden shadow-[0_14px_34px_-18px_rgba(21,12,27,0.35)] ${card.colSpanClass} ${card.roundedClass}`}
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 1024px) 280px, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(21,12,27,0.06) 35%, rgba(21,12,27,0.78) 100%)",
                    }}
                  />
                  <div
                    className={`relative z-10 flex h-full items-end gap-[8px] ${card.contentPaddingClass}`}
                  >
                    <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#E9DBB9] px-[8px] py-[2px] text-[12px] font-extrabold leading-none tracking-[0.04em] text-[#150C1B]">
                      {card.num}
                    </span>
                    <span className="whitespace-pre-line text-[16px] font-bold leading-[1.2] text-white">
                      {card.title}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </EvContainer>
    </section>
  );
}

export function FiveLeversSection() {
  return (
    <section
      id="five-levers"
      className="border-t border-[#E7E1E9] bg-white pt-[64px] pb-[72px]"
    >
      <EvContainer className="flex flex-col gap-[16px]">
        <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end lg:gap-[40px]">
          <div className="flex flex-col gap-[16px] pt-[4px] lg:max-w-[520px]">
            <EvEyebrow>Five value-creation levers</EvEyebrow>
            <h2 className="text-[30px] font-bold leading-[1.2] tracking-[-0.025em] text-[#1D1722] sm:text-[34px]">
              Where active ownership aims to help
            </h2>
          </div>
          <p className="max-w-[540px] text-[16px] leading-[1.6] text-[#4B4452]">
            Intended methods, not verified outcomes or guarantees. Partnerships
            run across all five.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-[12px] pt-[10px] sm:grid-cols-2 lg:grid-cols-5">
          {FIVE_LEVERS_SUMMARY.map((item) => (
            <li key={item.num}>
              <a
                href={item.href}
                className="group relative flex h-full flex-col rounded-[20px] border border-[#E7E1E9] bg-[#FBF9F5] px-[20px] py-[22px] transition hover:border-[#B4965A]"
              >
                <span className="absolute top-[21px] right-[20px] text-[13px] font-bold tracking-[0.06em] text-[#7A6230]">
                  {item.num}
                </span>

                <div className="mb-[14px] flex h-[44px] w-[44px] items-center justify-center rounded-[13px] bg-[#34243D]">
                  <EvSvgIcon src={item.icon} size={24} />
                </div>

                <strong className="text-[16.5px] font-bold leading-[1.3] text-[#1D1722]">
                  {item.title}
                </strong>
                <p className="mt-[4px] text-[14.5px] leading-[1.5] text-[#4B4452]">
                  {item.subtitle}
                </p>
              </a>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center justify-center gap-[10px] rounded-[14px] bg-[#F7F3F8] px-[16px] py-[12px] text-center">
          <EvSvgIcon
            src="/images/enterprise-value-creation/icon-levers-partnerships.svg"
            size={20}
          />
          <p className="text-[15px] font-semibold leading-[1.6] text-[#1D1722]">
            Partnerships: a cross-cutting lever that can support any of the
            five.
          </p>
        </div>
      </EvContainer>
    </section>
  );
}

export function OutcomeChainSection() {
  return (
    <section className="relative overflow-hidden py-[100px]">
      <Image
        src="/images/enterprise-value-creation/outcome-chain-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 0%, rgba(52, 36, 61, 0.86) 100%)",
        }}
      />

      <EvContainer className="relative z-10 flex flex-col gap-[44px]">
        <div className="flex max-w-[660px] flex-col gap-[12px] pt-[6px]">
          <EvEyebrow tone="straw">How value is meant to build</EvEyebrow>
          <h2 className="pt-[3px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[44px]">
            From effort to evidence to decisions
          </h2>
          <div className="flex flex-wrap items-center gap-[10px] pt-[2px]">
            <EvStatusPill tone="lavender-white" label="Illustrative" />
            <span className="text-[15.5px] leading-[1.5] text-white/80">
              A way of thinking, never a live KPI dashboard.
            </span>
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-4">
          {OUTCOME_CHAIN_STEPS.map((step, idx) => (
            <li
              key={step.num}
              className={`relative flex flex-col gap-[8px] rounded-[22px] border px-[22px] pt-[26px] pb-[44px] backdrop-blur-[6px] ${
                step.highlighted
                  ? "border-white/20 bg-white/95 shadow-[0_18px_42px_-16px_rgba(21,12,27,0.45)]"
                  : "border-white/20 bg-white/8"
              }`}
            >
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden h-[22px] w-[22px] items-center justify-center rounded-full bg-[#B4965A] lg:absolute lg:top-1/2 lg:-left-[18px] lg:z-10 lg:flex lg:-translate-y-1/2"
                >
                  <EvSvgIcon
                    src="/images/enterprise-value-creation/icon-chain-arrow.svg"
                    size={12}
                  />
                </span>
              )}

              <div
                className={`flex h-[44px] w-[44px] items-center justify-center rounded-full text-[16px] font-bold ${
                  step.highlighted
                    ? "bg-[#34243D] text-[#E9DBB9]"
                    : "bg-[#B4965A] text-[#150C1B]"
                }`}
              >
                {step.num}
              </div>

              <h3
                className={`mt-[8px] text-[20px] font-bold leading-[1.3] tracking-[-0.015em] ${
                  step.highlighted ? "text-[#1D1722]" : "text-white"
                }`}
              >
                {step.title}
              </h3>

              <p
                className={`text-[14.5px] leading-[1.55] ${
                  step.highlighted ? "text-[#4B4452]" : "text-white/80"
                }`}
              >
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </EvContainer>
    </section>
  );
}
