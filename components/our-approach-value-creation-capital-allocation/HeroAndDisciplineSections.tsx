import Image from 'next/image';
import Link from 'next/link';
import {
  ALLOCATION_COVERS,
  HERO_DATA,
  HERO_OUTCOME_PATHS,
  TOP_NOTE,
} from './data';
import { ArrowIcon, InfoCircleIcon, ScalesIcon } from './icons';

export function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden px-6 py-12 md:px-12 lg:px-[100px] lg:py-0"
      style={{
        backgroundImage:
          'radial-gradient(circle at 75% 40%, rgba(74, 53, 87, 1) 0%, rgba(52, 36, 61, 1) 35%, rgba(26, 20, 36, 1) 70%, rgba(8, 17, 31, 1) 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(180deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'linear-gradient(90deg, transparent 0%, black 60%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-86px] top-[-90px] hidden h-[861.53px] w-[892.8px] overflow-hidden rounded-[446.4px] opacity-[0.28] lg:block"
      >
        <Image
          src={HERO_DATA.bgImage}
          alt=""
          fill
          priority
          sizes="893px"
          className="object-cover grayscale contrast-[1.05]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 50%, rgba(52, 36, 61, 0) 30%, rgba(52, 36, 61, 1) 72%)',
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 pb-8 pt-6 lg:min-h-[682px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[32px] lg:px-[32px] lg:pb-[70px] lg:pt-[28px]">
        <div className="flex flex-col gap-[12px]">
          <div className="pt-2 lg:pt-[36px]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
              {HERO_DATA.eyebrow}
            </p>
          </div>

          <h1 className="pb-[0.66px] pt-[3.22px] text-[48px] font-bold leading-[1.02] tracking-[-0.045em] text-white sm:text-[62px] lg:text-[78px] lg:leading-[76.44px]">
            {HERO_DATA.titleLines[0]}
            <br />
            {HERO_DATA.titleLines[1]}
          </h1>

          <p className="pt-[7.99px] whitespace-pre-line text-[17px] font-normal leading-[1.55] text-[#EDE6F0] lg:text-[19px] lg:leading-[29.44px]">
            {HERO_DATA.subtitle}
          </p>

          <p className="whitespace-pre-line text-[15px] font-normal leading-[1.65] text-[#C9BCCF] lg:text-[15.5px] lg:leading-[25.56px]">
            {HERO_DATA.secondaryCopy}
          </p>

          <div className="flex flex-wrap items-center gap-[10px] pt-[14px] sm:flex-nowrap min-[1400px]:gap-[12px]">
            <Link
              href={HERO_DATA.primaryCta.href}
              className="inline-flex h-[46px] shrink-0 items-center gap-[8px] whitespace-nowrap rounded-[2px] border border-white bg-white px-[15px] text-[13.5px] font-medium text-[#34243D] transition hover:bg-[#F7F8F3] min-[1400px]:gap-[10px] min-[1400px]:px-[22px] min-[1400px]:text-[14.5px]"
            >
              <span>{HERO_DATA.primaryCta.label}</span>
              <ArrowIcon color="#34243D" />
            </Link>
            <Link
              href={HERO_DATA.secondaryCta.href}
              className="inline-flex h-[46px] shrink-0 items-center whitespace-nowrap rounded-[2px] border border-white/40 px-[15px] text-[13.5px] font-medium text-white transition hover:border-white/75 min-[1400px]:px-[22px] min-[1400px]:text-[14.5px]"
            >
              {HERO_DATA.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[668px]">
          <div className="relative mx-auto aspect-[668/520] w-full">
            <div className="hidden sm:flex absolute left-[33.96%] top-[3.99%] z-[3] h-[42.63px] items-center gap-[10px] border border-[rgba(180,150,90,0.5)] bg-[rgba(8,17,31,0.7)] px-[14px] backdrop-blur-[6px]">
              <ScalesIcon color="#B4965A" size={16} />
              <span className="whitespace-nowrap text-[12.5px] font-normal leading-[20.63px] text-[#E8D9B5]">
                Three equal lenses · no scoring
              </span>
            </div>

            <div className="hidden sm:block absolute left-[2.7%] top-[29.3%] z-[2] h-[39.81%] w-[24.85%] border-[5px] border-[#F7F8F3] bg-[linear-gradient(144deg,#34243D_0%,#08111F_100%)] shadow-[0px_26px_50px_0px_rgba(0,0,0,0.45)]">
              <Image
                src={HERO_DATA.evidenceCardImage}
                alt="Analyst reviewing figures at a desk"
                fill
                sizes="166px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
              <span className="absolute bottom-[10px] left-[12px] text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white [text-shadow:0px_1px_6px_rgba(0,0,0,0.6)]">
                Evidence first
              </span>
            </div>

            <svg
              viewBox="0 0 668 520"
              className="h-auto w-full"
              role="img"
              aria-label="Illustration: capital and strategic resources pass through three equal lenses — strategic fit, risk-adjusted economics and customer-value evidence — and branch into possible paths: build, grow, partner, acquire, hold, defer or exit."
            >
              <defs>
                <linearGradient
                  id="vcBeamBlur"
                  x1="179.066"
                  y1="259.773"
                  x2="317.204"
                  y2="259.773"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#B4965A" stopOpacity="0" />
                  <stop offset="50%" stopColor="#E8D9B5" stopOpacity="1" />
                  <stop offset="100%" stopColor="#B4965A" stopOpacity="1" />
                </linearGradient>
                <linearGradient
                  id="vcPrismFill"
                  x1="317.204"
                  y1="92.6063"
                  x2="540.644"
                  y2="178.236"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#F7F8F3" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#B4965A" stopOpacity="0.08" />
                </linearGradient>
                <filter
                  id="vcGlow"
                  x="167.933"
                  y="244.001"
                  width="160.404"
                  height="31.5451"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feGaussianBlur stdDeviation="5.56101" />
                </filter>
              </defs>

              <g opacity="0.7" filter="url(#vcGlow)">
                <path
                  d="M179.066 259.773C245.372 259.773 273 259.773 317.204 259.773"
                  stroke="url(#vcBeamBlur)"
                  strokeWidth="9.27763"
                />
              </g>
              <path
                d="M193.236 259.631C253.138 259.699 278.098 259.728 318.032 259.773"
                stroke="#E8D9B5"
                strokeWidth="2.31941"
              />

              <circle cx="37.12" cy="259.77" r="1.86" fill="#E8D9B5" opacity="0.4" />
              <circle cx="229.77" cy="259.13" r="2.5" fill="#E8D9B5" opacity="0.6" />
              <circle cx="257.8" cy="259.13" r="2.5" fill="#E8D9B5" opacity="0.7" />
              <circle cx="284.83" cy="259.13" r="2.5" fill="#E8D9B5" opacity="0.85" />
              <circle cx="309.85" cy="259.13" r="2.5" fill="#E8D9B5" />

              <text
                x="199.5"
                y="250.5"
                fill="#E8D9B5"
                fontFamily="Inter, sans-serif"
                fontSize="9.4"
                fontWeight="400"
              >
                CAPITAL &amp; RESOURCES
              </text>

              <path
                d="M317.204 92.6063L445.332 259.773L317.204 426.941V92.6063Z"
                fill="url(#vcPrismFill)"
                stroke="#E8D9B5"
                strokeWidth="1.48442"
              />
              <path
                d="M317.36 92.4636L445.488 259.631L317.36 426.798"
                fill="none"
                stroke="#B4965A"
                strokeWidth="2.78329"
                opacity="0.5"
              />

              <circle cx="330.37" cy="203.57" r="4" fill="#E8D9B5" />
              <text
                x="337.5"
                y="205.5"
                fill="#F7F8F3"
                fontFamily="Inter, sans-serif"
                fontSize="8"
                fontWeight="400"
              >
                Strategic
              </text>
              <text
                x="337.5"
                y="215.5"
                fill="#F7F8F3"
                fontFamily="Inter, sans-serif"
                fontSize="8"
                fontWeight="400"
              >
                fit
              </text>

              <circle cx="330.37" cy="259.63" r="4" fill="#C9A8D8" />
              <text
                x="337.5"
                y="258.5"
                fill="#F7F8F3"
                fontFamily="Inter, sans-serif"
                fontSize="8"
                fontWeight="400"
              >
                Risk-adjusted
              </text>
              <text
                x="337.5"
                y="268.5"
                fill="#F7F8F3"
                fontFamily="Inter, sans-serif"
                fontSize="8"
                fontWeight="400"
              >
                economics
              </text>

              <circle cx="330.37" cy="314.63" r="4" fill="#B4965A" />
              <text
                x="337.5"
                y="314"
                fill="#F7F8F3"
                fontFamily="Inter, sans-serif"
                fontSize="8"
                fontWeight="400"
              >
                Customer
              </text>
              <text
                x="337.5"
                y="324"
                fill="#F7F8F3"
                fontFamily="Inter, sans-serif"
                fontSize="8"
                fontWeight="400"
              >
                value
              </text>

              {HERO_OUTCOME_PATHS.map((item) => {
                const cy = item.y + 14.844;
                return (
                  <g key={item.label}>
                    <path
                      d={`M445.332 259.773C519.553 259.773 510.275 ${cy} 565.941 ${cy}`}
                      fill="none"
                      stroke={item.stroke}
                      strokeWidth="1.67"
                      strokeDasharray={item.dashed ? '4.639 4.639' : undefined}
                    />
                    <rect
                      x="565.94"
                      y={item.y}
                      width="92.78"
                      height="29.69"
                      fill="rgba(8, 17, 31, 0.75)"
                      stroke={item.boxStroke}
                      strokeWidth="0.928"
                    />
                    <text
                      x="612.33"
                      y={item.y + 19.2}
                      textAnchor="middle"
                      fill="#F7F8F3"
                      fontFamily="Inter, sans-serif"
                      fontSize="11.59"
                      fontWeight="700"
                    >
                      {item.label}
                    </text>
                  </g>
                );
              })}

              <text
                x="388.5"
                y="508"
                textAnchor="middle"
                fill="#B3A6B8"
                fontFamily="Inter, sans-serif"
                fontSize="9.28"
                fontWeight="400"
              >
                ILLUSTRATIVE — POTENTIAL PATHS, NOT FUNDING STATUSES
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TopNoteBanner() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-[#F2EEE3] px-6 md:px-12 lg:px-[100px]">
      <div className="mx-auto flex max-w-[1240px] items-start gap-[14px] py-[16px] lg:px-[32px]">
        <span className="inline-flex h-[22px] w-[20px] shrink-0 items-center pt-[2px]">
          <InfoCircleIcon color="#8A6E35" />
        </span>
        <p className="text-[14.5px] font-normal leading-[23.93px] text-[#4A3F2A]">
          {TOP_NOTE}
        </p>
      </div>
    </section>
  );
}

export function AllocationCoversSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-white px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {ALLOCATION_COVERS.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {ALLOCATION_COVERS.heading}
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          {ALLOCATION_COVERS.subtitle}
        </p>

        <div className="pt-[33px]">
          <div className="grid grid-cols-1 border border-[#DCDED9] lg:grid-cols-2">
            <div className="flex flex-col gap-[9px] bg-white px-6 py-9 sm:px-[36px] sm:pb-[36px] sm:pt-[46px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]">
                {ALLOCATION_COVERS.capital.eyebrow}
              </p>
              <h3 className="text-[28px] font-medium leading-[1.12em] tracking-[-0.02em] text-[#1F2925]">
                {ALLOCATION_COVERS.capital.heading}
              </h3>
              <p className="pt-[1px] text-[16px] font-normal leading-[1.65em] text-[#5F6863]">
                {ALLOCATION_COVERS.capital.body}
              </p>

              <ul className="flex flex-col gap-[5px] pb-[7px] pt-[4px]">
                {ALLOCATION_COVERS.capital.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[10px] text-[15px] font-normal leading-[1.65em] text-[#1F2925]"
                  >
                    <span aria-hidden="true" className="text-[#1F2925]">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-dashed border-[#DCDED9] pt-[14px]">
                <p className="text-[13.5px] font-normal leading-[22.28px] text-[#34243D]">
                  {ALLOCATION_COVERS.capital.owner}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[9px] border-t border-[#DCDED9] bg-[#FBF8F1] px-6 py-9 sm:px-[36px] sm:pb-[36px] sm:pt-[46px] lg:border-l lg:border-t-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]">
                {ALLOCATION_COVERS.resources.eyebrow}
              </p>
              <h3 className="text-[28px] font-medium leading-[1.12em] tracking-[-0.02em] text-[#1F2925]">
                {ALLOCATION_COVERS.resources.heading}
              </h3>
              <p className="whitespace-pre-line pt-[1px] text-[16px] font-normal leading-[26.39px] text-[#5F6863]">
                {ALLOCATION_COVERS.resources.body}
              </p>

              <ul className="flex flex-col gap-[5px] pb-[7px] pt-[4px]">
                {ALLOCATION_COVERS.resources.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-[10px] text-[15px] font-normal leading-[1.65em] text-[#1F2925]"
                  >
                    <span aria-hidden="true" className="text-[#1F2925]">
                      –
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-dashed border-[#DCDED9] pt-[14px]">
                <p className="whitespace-pre-line text-[13.5px] font-normal leading-[22.27px] text-[#34243D]">
                  {ALLOCATION_COVERS.resources.owner}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
