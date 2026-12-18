import Image from "next/image";
import Link from "next/link";
import {
  FIVE_LEVERS_BENTO,
  IMG_BASE,
  SCALING_DOES_NOT_MEAN,
  SCALING_HERE_MEANS,
} from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function WhatScalingMeansSection() {
  return (
    <section className="bg-white py-16 lg:py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[64px]">
          {/* Left column */}
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>What scaling means here</EyebrowRow>

            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Durable enterprise value, not a growth promise
            </h2>

            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Scaling is about building a business that lasts and strengthens
              the portfolio, not about chasing a number.
            </p>

            {/* Two-card contrast */}
            <div className="grid grid-cols-1 gap-[12px] pt-[9px] sm:grid-cols-2">
              {/* Scaling here means */}
              <div className="flex flex-col gap-[12px] rounded-[18px] bg-[#F7F3F8] p-[22px]">
                <div className="flex items-center gap-[8px]">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#34243D]">
                    <SvgIcon
                      src={`${IMG_BASE}/icon-scaling-check.svg`}
                      size={16}
                    />
                  </span>
                  <h3 className="text-[16px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    Scaling here means
                  </h3>
                </div>

                <ul className="flex flex-col gap-[8px]">
                  {SCALING_HERE_MEANS.map((item) => (
                    <li
                      key={item}
                      className="relative pl-[14px] text-[14.5px] leading-[23.2px] text-[#1D1722]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[9px] h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* It doesn't mean */}
              <div className="flex flex-col gap-[12px] rounded-[18px] bg-[#FDF3F0] p-[22px]">
                <div className="flex items-center gap-[8px]">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#A1402A]">
                    <SvgIcon
                      src={`${IMG_BASE}/icon-scaling-cross.svg`}
                      size={16}
                    />
                  </span>
                  <h3 className="text-[16px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    It doesn’t mean
                  </h3>
                </div>

                <ul className="flex flex-col gap-[8px]">
                  {SCALING_DOES_NOT_MEAN.map((item) => (
                    <li
                      key={item}
                      className="relative pl-[14px] text-[14.5px] leading-[23.2px] text-[#1D1722]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[9px] h-[6px] w-[6px] rounded-[3px] bg-[#A1402A]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right mountain photo */}
          <div
            className="relative h-[400px] w-full overflow-hidden rounded-[18px] sm:h-[562px]"
            style={{
              boxShadow: "0px 24px 60px -28px rgba(52, 36, 61, 0.35)",
            }}
          >
            <Image
              src={`${IMG_BASE}/what-scaling-mountains.webp`}
              alt="Snow-capped mountains above a still green lake"
              fill
              sizes="(min-width: 1024px) 510px, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-[18px] left-[18px] rounded-full bg-white px-[16px] py-[9.5px] shadow-md">
              <span className="text-[14px] font-bold leading-[1.6] text-[#34243D]">
                Built to last, not just to grow
              </span>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function FiveLeversBentoSection() {
  return (
    <section
      id="explore-five-levers"
      className="scroll-mt-20 bg-[#FBF9F5] py-16 lg:py-[112px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[16px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Five enterprise-value levers</EyebrowRow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Five ways a business can grow stronger
              </h2>
            </div>

            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Each lever is a strategic intent. Which ones matter, and how much,
              depends on the business.
            </p>
          </div>

          {/* 3-col Bento Grid (Card 01 spans 2 rows) */}
          <ol className="grid grid-cols-1 gap-[16px] pt-[36px] md:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[300px_300px]">
            {FIVE_LEVERS_BENTO.map((lever) => (
              <li
                key={lever.id}
                id={lever.id}
                className={`relative flex scroll-mt-24 items-end overflow-hidden rounded-[22px] bg-[#150C1B] ${
                  lever.featured
                    ? "min-h-[380px] lg:row-span-2 lg:min-h-[616px]"
                    : "min-h-[300px]"
                }`}
              >
                <Image
                  src={lever.image}
                  alt={lever.alt}
                  fill
                  sizes={
                    lever.featured
                      ? "(min-width: 1024px) 460px, 100vw"
                      : "(min-width: 1024px) 354px, 50vw"
                  }
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0) 30%, rgba(21, 12, 27, 0.9) 100%)",
                  }}
                />

                <div className="relative z-10 flex w-full flex-col items-start gap-[6px] p-[24px]">
                  <span className="inline-flex rounded-full bg-[#E9DBB9] px-[10px] py-[3px] text-[13px] font-bold tracking-[0.1em] text-[#150C1B]">
                    {lever.number}
                  </span>

                  <h3
                    className={`font-semibold leading-[1.3] tracking-[-0.02em] text-white ${
                      lever.featured ? "text-[30px]" : "text-[23px]"
                    }`}
                  >
                    {lever.title}
                  </h3>

                  <p className="text-[15px] leading-[24px] text-white/85">
                    {lever.description}
                  </p>

                  <Link
                    href={lever.targetHref}
                    className="mt-1 inline-block border-b-2 border-[#B4965A] pb-[2px] text-[14px] font-semibold leading-[22.4px] text-white transition-colors hover:text-[#E9DBB9]"
                  >
                    Read more
                  </Link>
                </div>
              </li>
            ))}
          </ol>

          <p className="pt-[4px] text-[14px] leading-[22.4px] text-[#6B6372]">
            Examples describe a strategy and design framework, not measured
            outcomes or services available to every business.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
