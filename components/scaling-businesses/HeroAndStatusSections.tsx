import Image from "next/image";
import Link from "next/link";
import { HERO_STEPS, IMG_BASE, PAGE_LEGEND_ITEMS } from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden pb-16 pt-11 lg:pb-[80px] lg:pt-[44px]"
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #FBF9F5 100%)",
      }}
    >
      {/* Right-hand subtle Whisper arch behind staircase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-[695px] w-[48%] rounded-bl-[48px] bg-[#F7F3F8] lg:block"
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.06fr)] lg:gap-[48px]">
          {/* Left column */}
          <div className="flex flex-col items-start gap-[10px]">
            <EyebrowRow className="pt-[12px]">
              Our Approach / Admission &amp; Growth
            </EyebrowRow>

            <h1 className="pt-[5px] text-[48px] font-extrabold leading-none tracking-[-0.045em] text-[#1D1722] sm:text-[64px] lg:text-[77.8px]">
              Scaling
              <br />
              Businesses
            </h1>

            <p className="pt-[8px] text-[22px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#34243D] sm:text-[27px]">
              Build stronger specialist businesses without losing their
              operating focus.
            </p>

            <p className="max-w-[561px] pt-[6px] text-[16px] leading-[1.6] text-[#4B4452] sm:text-[16.5px]">
              Zoiko Markets aims to help markets-focused operating businesses
              improve product quality, distribution, economics and defensibility
              using active ownership, common governance and reusable strategic
              capabilities.
            </p>

            <blockquote className="mt-1 max-w-[493px] border-l-[3px] border-[#B4965A] pl-[14px]">
              <p className="text-[14.5px] leading-[23.2px] text-[#6B6372]">
                The right support depends on each business’s market, stage, risk
                profile and formally approved portfolio strategy.
              </p>
            </blockquote>

            <div className="flex flex-wrap items-center gap-[12px] pt-[18px]">
              <Link
                href="#explore-five-levers"
                className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[22px] text-[16.5px] font-semibold leading-[1.2] text-white transition-colors hover:bg-[#241729]"
                style={{
                  boxShadow: "0px 12px 28px -14px rgba(52, 36, 61, 0.75)",
                }}
              >
                <span>Explore the five levers</span>
                <SvgIcon
                  src={`${IMG_BASE}/icon-arrow-right-white.svg`}
                  size={18}
                />
              </Link>

              <Link
                href="#strategic-fit-inquiry"
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-[#34243D] px-[22px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F7F3F8]"
              >
                Strategic fit status
              </Link>
            </div>
          </div>

          {/* Right: Five-Lever Staircase visual */}
          <div className="flex flex-col gap-[10px]">
            <div className="relative">
              {/* Ascending subtle gold guide line above the stairs */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[10%] right-[6%] top-[4px] hidden h-[167px] lg:block"
              >
                <svg
                  viewBox="0 0 466 168"
                  fill="none"
                  className="h-full w-full overflow-visible"
                >
                  <line
                    x1="0"
                    y1="164"
                    x2="458"
                    y2="0"
                    stroke="rgba(180, 150, 90, 0.75)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <circle cx="458" cy="0" r="6" fill="#B4965A" />
                </svg>
              </div>

              <ol className="grid grid-cols-2 items-end gap-[12px] pb-[8px] sm:grid-cols-5 lg:h-[448px]">
                {HERO_STEPS.map((step) => (
                  <li key={step.number} className="w-full">
                    <Link
                      href={step.targetId}
                      className={`group relative block h-[220px] w-full overflow-hidden rounded-[18px] transition-transform duration-300 hover:-translate-y-1 ${step.heightClass}`}
                      style={{
                        boxShadow: "0px 24px 40px -24px rgba(30, 18, 38, 0.6)",
                      }}
                    >
                      <Image
                        src={step.image}
                        alt={step.label.replace("\n", " ")}
                        fill
                        sizes="(min-width: 1024px) 110px, 45vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(21, 12, 27, 0) 40%, rgba(21, 12, 27, 0.85) 100%)",
                        }}
                      />
                      <div className="absolute bottom-[14px] left-[10px] right-[10px] flex flex-col gap-[4px]">
                        <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-black text-[#150C1B]">
                          {step.number}
                        </span>
                        <span className="whitespace-pre-line text-[12.5px] font-bold leading-[1.2] text-white">
                          {step.label}
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>

            {/* Dark plum pill principle bar */}
            <div className="flex items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[18px] py-[11.5px] text-center">
              <SvgIcon src={`${IMG_BASE}/icon-pill-balance.svg`} size={18} />
              <span className="text-[13.5px] font-semibold leading-[1.6] text-white sm:text-[14.5px]">
                Centralize what creates leverage. Decentralize what creates
                speed.
              </span>
            </div>

            <p className="text-center text-[12.5px] leading-[1.6] text-[#6B6372]">
              Five enterprise-value levers. The steps show a framework, not
              measured growth.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function StatusStripSection() {
  return (
    <section className="border-y border-[#E7E1E9] bg-white py-[22px]">
      <PageContainer>
        <div className="flex flex-col gap-[20px]">
          <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
            How to read this page
          </p>

          <div className="flex flex-wrap items-center gap-x-[28px] gap-y-[12px]">
            {PAGE_LEGEND_ITEMS.map((item) => (
              <div key={item.label} className="flex items-center gap-[10px]">
                <StatusBadge
                  label={item.label}
                  tone={item.tone}
                  hollowDot={item.hollowDot}
                />
                <span className="text-[14px] leading-[22.4px] text-[#6B6372]">
                  {item.caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
