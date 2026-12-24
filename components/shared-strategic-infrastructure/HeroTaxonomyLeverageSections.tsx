import Image from "next/image";
import {
  HERO_BUSINESSES,
  HERO_FOUNDATION_ITEMS,
  LEVERAGE_ROWS,
  SSI_ASSETS,
  TAXONOMY_ITEMS,
} from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function SsiHeroSection() {
  return (
    <section
      aria-labelledby="shx-h"
      className="relative overflow-hidden bg-white pt-[40px] pb-[72px]"
    >
      <Image
        src={SSI_ASSETS.heroBgGrid}
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover"
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-[48px] lg:min-h-[728px] lg:grid-cols-[1fr_1.05fr]">
          {/* Left Copy */}
          <div className="flex flex-col gap-[12px] pt-[12px] lg:pt-[26px]">
            <EyebrowRow>Our Approach / Value Creation</EyebrowRow>

            <h1
              id="shx-h"
              className="pt-[4px] text-[48px] font-extrabold leading-[1] tracking-[-0.045em] sm:text-[64px] lg:text-[72px]"
            >
              <span className="block text-[#150C1B]">Shared Strategic</span>
              <span
                className="block text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #7A6230 0%, #B4965A 55%, #CFAE6C 100%)",
                }}
              >
                Infrastructure
              </span>
            </h1>

            <p className="pt-[10px] text-[18px] font-medium leading-[1.5] text-[#1D1722] sm:text-[20px]">
              Reusable capabilities can help specialist market businesses focus
              on their customers and products, while keeping responsibilities
              and risks clear.
            </p>

            <p className="max-w-[511.5px] border-l-[3px] border-[#B4965A] pl-[17px] text-[15.5px] leading-[1.6] text-[#4B4452]">
              Zoiko Markets’ published approach is to provide access to shared
              technology, architecture, data, security, design, commercial and
              operating capabilities where reuse creates meaningful strategic
              leverage.
            </p>

            <div className="flex flex-wrap items-center gap-[12px] pt-[16px]">
              <a
                href="#capability-directory"
                className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[20px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition hover:bg-[#271B2E]"
              >
                <span>Explore the seven capability areas</span>
                <SvgIcon src={SSI_ASSETS.heroArrow} size={18} />
              </a>

              <a
                href="#who-decides"
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-[#34243D] px-[20px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#F7F3F8]"
              >
                See who decides what
              </a>
            </div>

            <div className="mt-[4px] flex max-w-[504px] items-start gap-[10px] rounded-[12px] bg-[#F7F3F8] px-[16px] py-[14px]">
              <span className="mt-[2px] shrink-0">
                <SvgIcon src={SSI_ASSETS.heroNote} size={18} />
              </span>
              <p className="text-[14px] leading-[22.4px] text-[#1D1722]">
                These categories describe the portfolio operating approach.
                Specific tools, services, integrations and availability need
                separate confirmation.
              </p>
            </div>
          </div>

          {/* Right Diagram */}
          <figure className="flex flex-col rounded-[28px] border border-[#E7E1E9] bg-gradient-to-b from-white to-[#FBF9F5] p-[18px] shadow-[0_40px_80px_-40px_rgba(52,36,61,0.35)]">
            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3 sm:gap-[14px]">
              {HERO_BUSINESSES.map((biz) => (
                <div
                  key={biz.badge}
                  className="relative flex h-[220px] items-end overflow-hidden rounded-[18px] sm:h-[250px]"
                >
                  <Image
                    src={biz.image}
                    alt={biz.title}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 175px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(21, 12, 27, 0) 30%, rgba(21, 12, 27, 0.88) 100%)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col gap-[2px] p-[14px]">
                    <b className="text-[11px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                      {biz.badge}
                    </b>
                    <span className="text-[17px] font-bold leading-[1.4] text-white">
                      {biz.title}
                    </span>
                    <small className="text-[12px] leading-[1.35] text-white/75">
                      {biz.subtitle}
                    </small>
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden w-full sm:block">
              <Image
                src={SSI_ASSETS.fdnConnectors}
                alt=""
                width={553}
                height={110}
                aria-hidden="true"
                className="h-[110px] w-full object-fill"
              />
            </div>

            <div className="mt-[12px] flex flex-col gap-[10px] rounded-[18px] bg-[#150C1B] p-[14px] shadow-[0_18px_30px_-18px_rgba(21,12,27,0.7)] sm:mt-0">
              <div className="flex items-center justify-between gap-[10px]">
                <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#E9DBB9]">
                  Shared foundation
                </p>
                <StatusPill label="Illustrative" tone="lavender" />
              </div>

              <ul className="grid grid-cols-2 gap-[6px] sm:grid-cols-4 lg:grid-cols-7">
                {HERO_FOUNDATION_ITEMS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="flex flex-col items-center gap-[5.5px] rounded-[12px] border border-white/12 bg-white/7 px-[2px] py-[10px] text-center transition hover:bg-white/14"
                    >
                      <SvgIcon src={item.icon} size={20} />
                      <span className="text-[11.5px] font-semibold leading-[1.6] text-white">
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <figcaption className="pt-[11.4px] text-center text-[13px] leading-[1.6] text-[#6B6372]">
              Illustrative only. Each business opts into what fits, and keeps
              its own customers, products and data.
            </figcaption>
          </figure>
        </div>
      </PageContainer>
    </section>
  );
}

export function AvailabilityTaxonomySection() {
  return (
    <section
      aria-labelledby="tx-h"
      className="border-y border-[#E7E1E9] bg-[#FBF9F5] py-[34px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[16px]">
          <h2
            id="tx-h"
            className="text-[13px] font-bold uppercase leading-[1.15] tracking-[0.12em] text-[#7A6230]"
          >
            How to read the labels on this page
          </h2>

          <ul className="grid grid-cols-1 gap-[14px] md:grid-cols-3">
            {TAXONOMY_ITEMS.map((item) => (
              <li
                key={item.label}
                className="flex flex-col gap-[10px] rounded-[16px] border border-[#E7E1E9] bg-white px-[20px] py-[18px]"
              >
                <StatusPill label={item.label} tone={item.tone} />
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  {item.text}
                  {item.emphasis && (
                    <strong className="font-bold text-[#1D1722]">
                      {item.emphasis}
                    </strong>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}

export function WhySharingCreatesLeverageSection() {
  return (
    <section aria-labelledby="lv-h" className="bg-white py-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Why sharing creates leverage</EyebrowRow>
              <h2
                id="lv-h"
                className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
              >
                Build it once, where it makes sense
              </h2>
            </div>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Three common problems, how a shared response could help, and who
              stays accountable. No savings or speed figures are claimed.
            </p>
          </div>

          <ol className="flex flex-col gap-[16px]">
            {LEVERAGE_ROWS.map((row) => (
              <li
                key={row.problem}
                className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white lg:grid-cols-[260px_1fr_1fr_1fr]"
              >
                <div className="relative min-h-[200px] w-full lg:min-h-full">
                  <Image
                    src={row.image}
                    alt={row.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 260px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center gap-[5px] px-[26px] py-[28px] lg:py-[48px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Problem
                  </span>
                  <p className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                    {row.problem}
                  </p>
                </div>

                <div className="relative flex flex-col justify-center gap-[5px] border-t border-[#E7E1E9] px-[26px] py-[28px] lg:border-l lg:border-t-0 lg:py-[48px]">
                  <span
                    aria-hidden="true"
                    className="hidden h-[20px] w-[20px] items-center justify-center rounded-full border border-[#E7E1E9] bg-white lg:absolute lg:-left-[10px] lg:top-1/2 lg:flex lg:-translate-y-1/2"
                  >
                    <SvgIcon src={SSI_ASSETS.leverageArrow} size={14} />
                  </span>
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Shared response
                  </span>
                  <p className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                    {row.sharedResponse}
                  </p>
                </div>

                <div className="relative flex flex-col justify-center gap-[5px] border-t border-[#E7E1E9] bg-[#F7F3F8] px-[26px] py-[28px] lg:border-l lg:border-t-0 lg:py-[48px]">
                  <span
                    aria-hidden="true"
                    className="hidden h-[20px] w-[20px] items-center justify-center rounded-full border border-[#E7E1E9] bg-white lg:absolute lg:-left-[10px] lg:top-1/2 lg:flex lg:-translate-y-1/2"
                  >
                    <SvgIcon src={SSI_ASSETS.leverageArrow} size={14} />
                  </span>
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#34243D]">
                    Accountable outcome
                  </span>
                  <p className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                    {row.outcome}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
}
