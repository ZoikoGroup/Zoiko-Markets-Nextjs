import Image from "next/image";
import Link from "next/link";
import {
  CATALOG_ITEMS,
  HOLDING_COMPANY_RIGHTS,
  IMG_BASE,
  LIFECYCLE_STAGES,
  OPERATING_BUSINESS_RIGHTS,
} from "./data";
import { Eyebrow, SectionContainer, SvgIcon } from "./ui";

export function DecisionRightsSection() {
  return (
    <section className="bg-[#E8EEE7] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[16px]">
          {/* Header row */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Decision rights</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Who decides what
              </h2>
            </div>
            <p className="text-[16.5px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              Capital, risk and standards sit with the holding company.
              Customers, product and day-to-day execution sit with the business.
            </p>
          </div>

          {/* 3-Column cards + center divider */}
          <div className="grid grid-cols-1 items-stretch gap-6 pt-[20px] lg:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)] lg:gap-0">
            {/* Holding company card */}
            <div className="flex flex-col border border-[#DCDED9] bg-white">
              <div className="relative h-[225.42px] w-full overflow-hidden bg-[#08111F]">
                <Image
                  src={`${IMG_BASE}/decision-holding-company.webp`}
                  alt="Corporate headquarters"
                  fill
                  sizes="(min-width: 1024px) 526px, 100vw"
                  className="object-cover opacity-90 grayscale"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(166deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
                  }}
                />
                <span className="absolute left-[20px] top-[16px] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                  Centralized
                </span>
                <p className="absolute bottom-[18px] left-[20px] text-[24px] font-medium text-white">
                  Holding company
                </p>
              </div>

              <ul className="flex flex-col px-[24px] pb-[18px] pt-[8px]">
                {HOLDING_COMPANY_RIGHTS.map((item, idx) => (
                  <li
                    key={item.label}
                    className={`flex items-center gap-[12px] py-[14px] ${
                      idx < HOLDING_COMPANY_RIGHTS.length - 1
                        ? "border-b border-[#DCDED9]"
                        : ""
                    }`}
                  >
                    <SvgIcon src={item.icon} size={20} />
                    <span className="text-[15px] leading-[1.65] text-[#1F2925]">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Center vertical divider */}
            <div className="relative flex flex-col items-center justify-center gap-[10px] py-4 lg:py-0">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/2 hidden w-[1px] -translate-x-1/2 border-l border-dashed border-[#B4965A] lg:block"
              />
              <div className="relative z-10 flex h-[30px] w-[30px] items-center justify-center bg-[#F7F8F3]">
                <SvgIcon src={`${IMG_BASE}/icon-balanced-authority.svg`} size={22} />
              </div>
              <span className="relative z-10 bg-[#F7F8F3] px-3 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6E35]">
                Balanced authority
              </span>
            </div>

            {/* Operating business card */}
            <div className="flex flex-col border border-[#DCDED9] bg-white">
              <div className="relative h-[225.42px] w-full overflow-hidden bg-[#08111F]">
                <Image
                  src={`${IMG_BASE}/decision-operating-business.webp`}
                  alt="Operating team collaborating"
                  fill
                  sizes="(min-width: 1024px) 526px, 100vw"
                  className="object-cover opacity-90 grayscale"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(166deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
                  }}
                />
                <span className="absolute left-[20px] top-[16px] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                  Decentralized
                </span>
                <p className="absolute bottom-[18px] left-[20px] text-[24px] font-medium text-white">
                  Operating business
                </p>
              </div>

              <ul className="flex flex-col px-[24px] pb-[18px] pt-[8px]">
                {OPERATING_BUSINESS_RIGHTS.map((item, idx) => (
                  <li
                    key={item.label}
                    className={`flex items-center gap-[12px] py-[14px] ${
                      idx < OPERATING_BUSINESS_RIGHTS.length - 1
                        ? "border-b border-[#DCDED9]"
                        : ""
                    }`}
                  >
                    <SvgIcon src={item.icon} size={20} />
                    <span className="text-[15px] leading-[1.65] text-[#1F2925]">
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Note strip */}
          <div className="flex items-center gap-[10px] border-l-[3px] border-[#B4965A] bg-[#FBF6EC] px-[14px] py-[12px]">
            <SvgIcon src={`${IMG_BASE}/icon-info-gold.svg`} size={17} />
            <p className="text-[13.5px] leading-[20.93px] text-[#5B4A2A]">
              Proposed decision-rights summary. Detailed rights are described on{" "}
              <Link
                href="/our-approach-overview#operating-autonomy"
                className="underline transition-colors hover:text-[#1F2925]"
              >
                Operating Autonomy
              </Link>
              .
            </p>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

const ARCH_POSITIONS = [
  { cx: 105.85, cy: 446.87, labelSide: "right" as const },
  { cx: 247.09, cy: 214.02, labelSide: "top" as const },
  { cx: 588.0, cy: 117.6, labelSide: "top" as const },
  { cx: 928.91, cy: 214.02, labelSide: "top" as const },
  { cx: 1070.15, cy: 446.87, labelSide: "left" as const },
];

export function PortfolioLifecycleSection() {
  return (
    <section className="bg-[#F7F8F3] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[35px]">
          {/* Header row */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Portfolio lifecycle</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Assess, prioritize,
                <br />
                support, review, decide
              </h2>
            </div>
            <p className="text-[16.5px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              An illustrative rhythm with approval boundaries at each step. No
              cadence or timeline is published.
            </p>
          </div>

          {/* Desktop Arch SVG */}
          <div className="hidden lg:block">
            <svg
              viewBox="0 0 1176 506"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Portfolio lifecycle arch: Assess, Prioritize, Support, Review, Decide"
            >
              {/* Dashed gold arch curve */}
              <path
                d="M 105.85 446.87 C 165 200 350 117.6 588 117.6 C 826 117.6 1011 200 1070.15 446.87"
                fill="none"
                stroke="#B4965A"
                strokeWidth={1.76}
                strokeDasharray="3.53 7.06"
              />

              {/* Bottom return rule */}
              <line
                x1={141.13}
                y1={472.74}
                x2={1034.88}
                y2={472.74}
                stroke="#DCDED9"
                strokeWidth={1.18}
              />
              <text
                x={588}
                y={496}
                textAnchor="middle"
                fill="#8A6E35"
                fontSize="12.94"
                fontWeight="400"
                fontFamily="var(--font-inter), sans-serif"
              >
                REVIEW MAY RETURN TO ANY EARLIER STAGE
              </text>

              {LIFECYCLE_STAGES.map((stage, idx) => {
                const pos = ARCH_POSITIONS[idx];
                const textX =
                  pos.labelSide === "right"
                    ? pos.cx + 58
                    : pos.labelSide === "left"
                      ? pos.cx - 58
                      : pos.cx;
                const textY = pos.labelSide === "top" ? pos.cy - 84 : pos.cy - 8;
                const anchor =
                  pos.labelSide === "right"
                    ? "start"
                    : pos.labelSide === "left"
                      ? "end"
                      : "middle";

                return (
                  <g key={stage.number}>
                    <circle
                      cx={pos.cx}
                      cy={pos.cy}
                      r={39.98}
                      fill="#FFFFFF"
                      stroke="#B4965A"
                      strokeWidth={1.76}
                    />
                    <circle cx={pos.cx} cy={pos.cy} r={30.57} fill="#34243D" />
                    <text
                      x={pos.cx}
                      y={pos.cy + 6.5}
                      textAnchor="middle"
                      fill="#D9C38F"
                      fontSize="18.82"
                      fontWeight="700"
                      fontFamily="var(--font-inter), sans-serif"
                    >
                      {stage.number}
                    </text>

                    <text
                      x={textX}
                      y={textY}
                      textAnchor={anchor}
                      fill="#1F2925"
                      fontSize="22.34"
                      fontWeight="400"
                      fontFamily="var(--font-inter), sans-serif"
                    >
                      {stage.title}
                    </text>
                    <text
                      x={textX}
                      y={textY + 26}
                      textAnchor={anchor}
                      fill="#5F6863"
                      fontSize="15.29"
                      fontWeight="400"
                      fontFamily="var(--font-inter), sans-serif"
                    >
                      {stage.subtitle}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile / Tablet Lifecycle list */}
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
            {LIFECYCLE_STAGES.map((stage) => (
              <li
                key={stage.number}
                className="flex items-center gap-4 border border-[#DCDED9] bg-white p-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#B4965A] bg-[#34243D] text-sm font-bold text-[#D9C38F]">
                  {stage.number}
                </span>
                <div>
                  <strong className="block text-base font-medium text-[#1F2925]">
                    {stage.title}
                  </strong>
                  <span className="text-sm text-[#5F6863]">{stage.subtitle}</span>
                </div>
              </li>
            ))}
          </ol>

          {/* 5 Circular photo medallions */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 sm:gap-[12px]">
            {LIFECYCLE_STAGES.map((stage) => (
              <div
                key={`photo-${stage.number}`}
                className="relative mx-auto aspect-square w-full max-w-[225px] overflow-hidden rounded-full border-4 border-white bg-[#08111F] shadow-[0px_10px_30px_-18px_rgba(8,17,31,0.5)]"
              >
                <Image
                  src={stage.photo}
                  alt={stage.title}
                  fill
                  sizes="225px"
                  className="object-cover opacity-90 grayscale"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function SharedLeverageCatalogSection() {
  return (
    <section className="bg-white py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
          {/* Left tall photo card */}
          <div className="relative h-[440px] w-full overflow-hidden bg-[#08111F] sm:h-[540px] lg:h-[656.92px]">
            <Image
              src={`${IMG_BASE}/leverage-circuit-board.webp`}
              alt="Circuit board close-up"
              fill
              sizes="(min-width: 1024px) 466px, 100vw"
              className="object-cover opacity-90 grayscale"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(144deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
              }}
            />
            <div className="absolute bottom-[20px] left-[20px] right-[20px] bg-[#F7F8F3]/95 px-[18px] py-[16px]">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]">
                Adoption status
              </p>
              <p className="mt-[3.5px] text-[14px] leading-[23.09px] text-[#1F2925]">
                Not stated — each capability needs its own approval before use.
              </p>
            </div>
          </div>

          {/* Right catalog grid */}
          <div className="flex flex-col gap-[29px]">
            <div>
              <Eyebrow>Shared leverage catalog</Eyebrow>
              <h2 className="mt-[13px] text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Capabilities a business may
                <br />
                draw on
              </h2>
              <p className="mt-[15px] text-[17.5px] leading-[28.88px] text-[#5F6863]">
                Governed, optional use — never universal deployment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
              {CATALOG_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-[14px] border border-[#DCDED9] bg-white px-[18px] py-[16px]"
                >
                  <SvgIcon src={item.icon} size={22} />
                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[16px] font-medium leading-[1.65] text-[#1F2925]">
                      {item.title}
                    </span>
                    <span className="text-[12px] leading-[1.65] text-[#5F6863]">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <Link
                href="/our-approach-overview#technology-leverage"
                className="inline-flex items-center gap-[8px] border-b border-[#1F2925] pb-[2px] text-[14.5px] font-medium text-[#1F2925] transition-colors hover:border-[#8A6E35] hover:text-[#8A6E35]"
              >
                <span>How technology leverage works</span>
                <SvgIcon src={`${IMG_BASE}/icon-link-arrow.svg`} size={15} />
              </Link>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
