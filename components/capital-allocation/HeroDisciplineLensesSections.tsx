import Image from "next/image";
import Link from "next/link";
import {
  CAPITAL_ALLOCATION_ASSETS,
  DECISION_LENSES,
  DISCIPLINE_CARDS,
  SEVEN_PATHS_STRIP,
  VERIFICATION_STRIP_ITEMS,
} from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function CapitalAllocationHeroSection() {
  return (
    <section
      aria-labelledby="cax-h"
      className="relative overflow-hidden bg-[#FBF9F5] pt-[40px] pb-[56px]"
    >
      {/* Layered subtle grid and radial glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 78% 46%, rgba(180, 150, 90, 0.20) 0%, rgba(180, 150, 90, 0) 70%)",
            "radial-gradient(circle at 8% 0%, rgba(107, 74, 125, 0.10) 0%, rgba(107, 74, 125, 0) 70%)",
            "linear-gradient(180deg, rgba(52, 36, 61, 0.04) 1px, transparent 1px)",
            "linear-gradient(90deg, rgba(52, 36, 61, 0.04) 1px, transparent 1px)",
          ].join(", "),
          backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[36px]">
        <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-2">
          {/* Left Copy */}
          <div className="flex flex-col gap-[10.8px] pt-[12px] lg:pt-[27px]">
            <EyebrowRow>Our Approach / Value Creation</EyebrowRow>

            <h1
              id="cax-h"
              className="pt-[4px] text-[52px] font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-[72px] lg:text-[86.4px]"
            >
              <span className="block text-[#150C1B]">Capital</span>
              <span
                className="block pb-[5.2px] text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #7A6230 0%, #B4965A 55%, #CFAE6C 100%)",
                }}
              >
                Allocation
              </span>
            </h1>

            <p className="pt-[11px] text-[18px] font-medium leading-[1.5] text-[#1D1722] sm:text-[20px]">
              Zoiko Markets directs capital and strategic resources toward
              businesses and capabilities with strong strategic fit,
              risk-adjusted economics and evidence of customer value.
            </p>

            <p className="max-w-[496px] text-[15.5px] leading-[1.6] text-[#4B4452]">
              Allocation is a holding-company discipline. It supports the
              portfolio mandate while leaving market-specific execution with
              operating teams.
            </p>

            <div className="flex flex-wrap items-center gap-[12px] pt-[17px]">
              <a
                href="#three-lenses"
                className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[20px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition hover:bg-[#271B2E]"
              >
                <span>See the three decision lenses</span>
                <SvgIcon src={CAPITAL_ALLOCATION_ASSETS.heroArrow} size={18} />
              </a>

              <Link
                href="/our-approach-overview"
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-[#34243D] px-[20px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-white"
              >
                Explore our portfolio approach
              </Link>
            </div>

            <div className="mt-[6px] flex max-w-[504px] items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] border-l-[3px] border-l-[#B4965A] bg-white px-[16px] py-[14px]">
              <span className="mt-[2px] shrink-0">
                <SvgIcon src={CAPITAL_ALLOCATION_ASSETS.heroGuard} size={18} />
              </span>
              <p className="text-[14px] leading-[22.4px] text-[#1D1722]">
                This page explains a strategic ownership approach. It is not an
                offer of investment, financing, securities, advice or a
                commitment to provide capital.
              </p>
            </div>
          </div>

          {/* Right Venn Diagram */}
          <figure className="relative mx-auto h-[440px] w-full max-w-[580px] sm:h-[568px]">
            {/* Orbit Ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[390px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#B4965A]/55 sm:h-[557px] sm:w-[568px]"
            >
              <span className="absolute left-1/2 top-[-7px] h-[14px] w-[14px] -translate-x-1/2 rounded-full bg-[#B4965A] shadow-[0_0_0_6px_rgba(180,150,90,0.18)]" />
              <span className="absolute bottom-[-7px] left-1/2 h-[14px] w-[14px] -translate-x-1/2 rounded-full bg-[#34243D] shadow-[0_0_0_6px_rgba(52,36,61,0.12)]" />
            </div>

            {/* 01 Top Circle: Strategic Fit */}
            <a
              href="#lens-fit"
              className="group absolute left-1/2 top-[22px] h-[220px] w-[220px] -translate-x-1/2 overflow-hidden rounded-full border-[3px] border-white shadow-[0_30px_60px_-30px_rgba(52,36,61,0.6)] sm:top-[28px] sm:h-[313px] sm:w-[313px]"
            >
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.vennFit}
                alt="Strategic fit lens"
                fill
                priority
                sizes="(max-width: 640px) 220px, 313px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(52, 36, 61, 0.10) 0%, rgba(52, 36, 61, 0.60) 100%)",
                }}
              />
              <span className="relative z-10 flex flex-col items-center gap-[3px] pt-[30px] text-center sm:pt-[47px]">
                <b className="inline-flex h-[18.6px] items-center rounded-full bg-[#B4965A] px-[9px] text-[11px] font-black leading-[1.15] tracking-[0.1em] text-[#150C1B]">
                  01
                </b>
                <span className="text-[15px] font-bold leading-[1.15] text-white drop-shadow-[0_2px_12px_rgba(21,12,27,0.6)] sm:text-[18px]">
                  Strategic fit
                </span>
              </span>
            </a>

            {/* 02 Bottom-Left Circle: Risk-adjusted economics */}
            <a
              href="#lens-econ"
              className="group absolute bottom-[24px] left-[8px] h-[220px] w-[220px] overflow-hidden rounded-full border-[3px] border-white shadow-[0_30px_60px_-30px_rgba(52,36,61,0.6)] sm:bottom-[44px] sm:left-[35px] sm:h-[313px] sm:w-[313px]"
            >
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.vennEcon}
                alt="Risk-adjusted economics lens"
                fill
                sizes="(max-width: 640px) 220px, 313px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(52, 36, 61, 0.15) 0%, rgba(52, 36, 61, 0.55) 100%)",
                }}
              />
              <span className="relative z-10 flex h-full flex-col items-center justify-end gap-[3px] pb-[34px] pr-[36px] text-center sm:pb-[62px] sm:pr-[80px]">
                <b className="inline-flex h-[18.6px] items-center rounded-full bg-[#B4965A] px-[9px] text-[11px] font-black leading-[1.15] tracking-[0.1em] text-[#150C1B]">
                  02
                </b>
                <span className="text-[14px] font-bold leading-[1.15] text-white drop-shadow-[0_2px_12px_rgba(21,12,27,0.6)] sm:text-[18px]">
                  Risk-adjusted
                  <br />
                  economics
                </span>
              </span>
            </a>

            {/* 03 Bottom-Right Circle: Customer-value evidence */}
            <a
              href="#lens-cust"
              className="group absolute bottom-[24px] right-[8px] h-[220px] w-[220px] overflow-hidden rounded-full border-[3px] border-white shadow-[0_30px_60px_-30px_rgba(52,36,61,0.6)] sm:bottom-[44px] sm:right-[35px] sm:h-[313px] sm:w-[313px]"
            >
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.vennCust}
                alt="Customer-value evidence lens"
                fill
                sizes="(max-width: 640px) 220px, 313px"
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(52, 36, 61, 0.15) 0%, rgba(52, 36, 61, 0.55) 100%)",
                }}
              />
              <span className="relative z-10 flex h-full flex-col items-center justify-end gap-[3px] pb-[34px] pl-[36px] text-center sm:pb-[62px] sm:pl-[80px]">
                <b className="inline-flex h-[18.6px] items-center rounded-full bg-[#B4965A] px-[9px] text-[11px] font-black leading-[1.15] tracking-[0.1em] text-[#150C1B]">
                  03
                </b>
                <span className="text-[14px] font-bold leading-[1.15] text-white drop-shadow-[0_2px_12px_rgba(21,12,27,0.6)] sm:text-[18px]">
                  Customer-value
                  <br />
                  evidence
                </span>
              </span>
            </a>

            {/* Center Zoiko Markets Hub */}
            <div className="absolute left-1/2 top-[53%] z-20 flex h-[108px] w-[108px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-[5px] rounded-full border-[3px] border-[#E9DBB9] bg-[#34243D] text-center shadow-[0_24px_40px_-16px_rgba(21,12,27,0.7),0_0_0_8px_rgba(251,249,245,0.45)] sm:h-[133px] sm:w-[133px]">
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.vennCoreLogo}
                alt="Zoiko Markets"
                width={89}
                height={31}
                className="h-auto w-[72px] sm:w-[89px]"
              />
              <span className="text-[10.5px] font-semibold leading-[1.2] text-[#E9DBB9] sm:text-[11.6px]">
                Allocation
                <br />
                considered here
              </span>
            </div>

            {/* Top-right Illustrative Badge */}
            <div className="absolute right-[4px] top-[6px] z-30 flex items-center gap-[8px] rounded-full bg-white py-[6px] pl-[6px] pr-[12px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] sm:right-0 sm:top-[11px]">
              <StatusPill label="Illustrative" tone="lavender" />
              <span className="text-[12.5px] font-semibold leading-[1.6] text-[#34243D]">
                Equal weight · no scores
              </span>
            </div>
          </figure>
        </div>

        {/* Seven possible paths strip */}
        <div className="flex flex-col items-start justify-between gap-[20px] rounded-[20px] bg-[#150C1B] px-[22px] py-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:flex-row lg:items-center lg:gap-[28px]">
          <div className="flex flex-col gap-[2px] lg:w-[240px]">
            <strong className="text-[16px] font-bold leading-[1.6] text-white">
              Seven possible paths
            </strong>
            <span className="text-[13px] leading-[1.6] text-white/65">
              Strategic choices, not funding statuses
            </span>
          </div>

          <ol className="flex flex-1 flex-wrap items-center gap-[8px] lg:justify-end">
            {SEVEN_PATHS_STRIP.map((item) => (
              <li key={item.num}>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-[8px] rounded-full border border-white/16 bg-white/8 py-[8px] pl-[8px] pr-[16px] text-[14.5px] font-semibold leading-[1.6] text-white transition hover:bg-white/16"
                >
                  <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
}

export function VerificationStripSection() {
  return (
    <section
      aria-label="What is verified, proposed and unavailable"
      className="border-y border-[#E7E1E9] bg-white py-[26px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {VERIFICATION_STRIP_ITEMS.map((item) => (
            <div key={item.label} className="flex flex-col gap-[8px]">
              <StatusPill label={item.label} tone={item.tone} />
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export function CapitalDisciplineSection() {
  return (
    <section aria-labelledby="def-h" className="bg-white py-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[22px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Capital discipline</EyebrowRow>
              <h2
                id="def-h"
                className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
              >
                What actually gets allocated
              </h2>
            </div>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Two kinds of resource, one discipline. Funds matter, but shared
              capabilities often matter just as much.
            </p>
          </div>

          <div className="relative grid grid-cols-1 items-stretch gap-[20px] pt-[34px] md:grid-cols-[1fr_auto_1fr]">
            <article className="relative flex min-h-[380px] items-end overflow-hidden rounded-[24px]">
              <Image
                src={DISCIPLINE_CARDS[0].image}
                alt={DISCIPLINE_CARDS[0].imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 568px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0) 25%, rgba(21, 12, 27, 0.90) 78%)",
                }}
              />
              <div className="relative z-10 flex flex-col gap-[7px] p-[28px]">
                <span className="inline-flex w-fit items-center gap-[8px] rounded-full bg-[#B4965A] py-[5px] pl-[6px] pr-[12px] text-[12.5px] font-bold tracking-[0.04em] text-[#150C1B]">
                  <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#150C1B]">
                    <SvgIcon src={DISCIPLINE_CARDS[0].icon} size={14} />
                  </span>
                  <span>{DISCIPLINE_CARDS[0].pill}</span>
                </span>
                <h3 className="text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                  {DISCIPLINE_CARDS[0].title}
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-white/85">
                  {DISCIPLINE_CARDS[0].description}
                </p>
              </div>
            </article>

            <div className="flex items-center justify-center">
              <span
                aria-hidden="true"
                className="relative z-20 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#34243D] text-[28px] font-bold text-[#E9DBB9] shadow-[0_0_0_8px_#FFFFFF] md:-mx-[16px]"
              >
                +
              </span>
            </div>

            <article className="relative flex min-h-[380px] items-end overflow-hidden rounded-[24px]">
              <Image
                src={DISCIPLINE_CARDS[1].image}
                alt={DISCIPLINE_CARDS[1].imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 568px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0) 25%, rgba(21, 12, 27, 0.90) 78%)",
                }}
              />
              <div className="relative z-10 flex flex-col gap-[7px] p-[28px]">
                <span className="inline-flex w-fit items-center gap-[8px] rounded-full bg-[#B4965A] py-[5px] pl-[6px] pr-[12px] text-[12.5px] font-bold tracking-[0.04em] text-[#150C1B]">
                  <span className="flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#150C1B]">
                    <SvgIcon src={DISCIPLINE_CARDS[1].icon} size={14} />
                  </span>
                  <span>{DISCIPLINE_CARDS[1].pill}</span>
                </span>
                <h3 className="text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                  {DISCIPLINE_CARDS[1].title}
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-white/85">
                  {DISCIPLINE_CARDS[1].description}
                </p>
              </div>
            </article>
          </div>

          <div className="flex flex-col items-start justify-between gap-[16px] rounded-[18px] bg-[#F7F3F8] px-[26px] py-[18px] md:flex-row md:items-center md:gap-[20px]">
            <div className="flex flex-col gap-[2px]">
              <strong className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                Holding company
              </strong>
              <span className="text-[15px] leading-[24px] text-[#1D1722]">
                Capital discipline and governance
              </span>
            </div>

            <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-white">
              <SvgIcon
                src={CAPITAL_ALLOCATION_ASSETS.disciplineBoundaryIcon}
                size={24}
              />
            </span>

            <div className="flex flex-col gap-[2px] md:items-end md:text-right">
              <strong className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                Operating teams
              </strong>
              <span className="text-[15px] leading-[24px] text-[#1D1722]">
                Customers, products and execution
              </span>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function DecisionLensesSection() {
  return (
    <section
      id="three-lenses"
      aria-labelledby="ln-h"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[56px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow centered>Three decision lenses</EyebrowRow>
            <h2
              id="ln-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Three questions, equal weight
            </h2>
            <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
              Qualitative lenses read together by people. There are no scores,
              thresholds or rankings.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-3">
            {DECISION_LENSES.map((lens) => (
              <article
                key={lens.id}
                id={lens.id}
                className="flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[230px] w-full overflow-hidden">
                  <Image
                    src={lens.image}
                    alt={lens.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 386px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(52, 36, 61, 0.05) 0%, rgba(52, 36, 61, 0.45) 100%)",
                    }}
                  />
                  <span
                    className="absolute bottom-[14px] left-[18px] text-[56px] font-extrabold leading-none tracking-[-0.05em] text-transparent sm:text-[64px]"
                    style={{ WebkitTextStroke: "2px #FFFFFF" }}
                  >
                    {lens.num}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-[16px] p-[24px]">
                  <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    {lens.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                    {lens.question}
                  </p>
                  <ul className="flex flex-col gap-[6px]">
                    {lens.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-[18px] text-[14.5px] leading-[23.2px] text-[#4B4452]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[7px] h-[9px] w-[9px] rotate-45 rounded-[2px] bg-[#B4965A]"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-[12px]">
                    {lens.isRoute ? (
                      <Link
                        href={lens.href}
                        className="inline-flex items-center gap-[8px] text-[15px] font-semibold leading-[1.6] text-[#34243D] transition hover:text-[#7A6230]"
                      >
                        <span>{lens.linkLabel}</span>
                        <SvgIcon src={lens.arrowIcon} size={18} />
                      </Link>
                    ) : (
                      <a
                        href={lens.href}
                        className="inline-flex items-center gap-[8px] text-[15px] font-semibold leading-[1.6] text-[#34243D] transition hover:text-[#7A6230]"
                      >
                        <span>{lens.linkLabel}</span>
                        <SvgIcon src={lens.arrowIcon} size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
