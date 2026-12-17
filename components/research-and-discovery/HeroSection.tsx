import Image from "next/image";
import Link from "next/link";
import { ANCHORS, IMAGES, ROUTE_MAP_STEPS } from "./data";
import { RdIcon } from "./icons";
import { RdContainer, RdEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

const STEP_WIDTHS: Record<string, string> = {
  "1": "w-[75.36px]",
  "2": "w-[122.23px]",
  "3": "w-[152.91px]",
  "4": "w-[126.56px]",
  "5": "w-[64.06px]",
  "6": "w-[161.19px]",
  "7": "w-[168.38px]",
};

export function HeroSection() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#150C1B] px-5 pt-[56px] pb-[150px] sm:px-8 xl:px-[80px]">
        <Image
          src={`${IMAGES}/hero-bg.webp`}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "linear-gradient(98deg, rgba(21, 12, 27, 0.96) 0%, rgba(21, 12, 27, 0.86) 40%, rgba(30, 18, 38, 0.55) 71%, rgba(30, 18, 38, 0.4) 100%), linear-gradient(0deg, rgba(21, 12, 27, 0.8) 0%, rgba(21, 12, 27, 0) 40%)",
          }}
        />

        <RdContainer className="grid items-center gap-12 lg:min-h-[721.03px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[56px]">
          <div className="flex flex-col gap-[15.1px]">
            <div className="pt-[23px]">
              <RdEyebrow tone="dark">Focus Areas / Intelligence &amp; Data</RdEyebrow>
            </div>

            <h1 className="text-[52px] font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-[72px] lg:text-[92px] lg:leading-[90.16px]">
              Research <span className="font-medium text-[#D7C08F]">&amp;</span>
              <br />
              Discovery
            </h1>

            <p className="pt-[9.9px] text-[19px] font-medium leading-[1.45] text-white sm:text-[23px] sm:leading-[33.34px] lg:whitespace-pre-line">
              {
                "Research is more useful when its sources, methods\nand changes can be checked. Explore the specialist\nresearch and discovery capabilities within the Zoiko\nMarkets mandate."
              }
            </p>

            <p className="max-w-[561px] text-[16.5px] font-normal leading-[1.6] text-white/80 lg:whitespace-pre-line">
              {
                "The research, screening and discovery services Zoiko Markets seeks to\nbuild, own and scale, grounded in evidence, repeatability and\ngovernance."
              }
            </p>

            <div className="flex flex-col items-start gap-[12px] pt-[18.9px]">
              <Link
                href="/our-approach#market-intelligence"
                className="inline-flex min-h-[56px] items-center justify-center gap-[10px] rounded-full bg-white px-[22px] py-[14px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition-transform hover:scale-[1.01] sm:text-[16.5px]"
              >
                <span>Explore our approach to market intelligence</span>
                <RdIcon name="arrowRight" className="h-[18px] w-[18px] shrink-0 text-[#34243D]" />
              </Link>

              <Link
                href={`#${ANCHORS.lifecycle}`}
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-white/50 px-[22px] text-[15.5px] font-semibold leading-[1.2] text-white transition-colors hover:border-white hover:bg-white/10 sm:text-[16.5px]"
              >
                See the research route
              </Link>
            </div>
          </div>

          <figure className="relative mx-auto w-full max-w-[543.39px] rounded-[28px] border border-[#D7C08F]/30 bg-[#150C1B]/50 p-5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-[10px] sm:p-8 lg:h-[721.03px] lg:p-0">
            <div className="relative mx-auto aspect-[453.39/571.03] w-full max-w-[453.39px] lg:absolute lg:left-[45px] lg:top-[45px] lg:h-[571.03px] lg:w-[453.39px]">
              <Image
                src={`${IMAGES}/hero-route-map.svg`}
                alt=""
                width={454}
                height={572}
                priority
                className="h-full w-full select-none object-contain"
              />

              {ROUTE_MAP_STEPS.map((item) => (
                <div
                  key={item.step}
                  style={{ left: `${item.leftPct}%`, top: `${item.topPct}%` }}
                  className={cn(
                    "absolute flex flex-col items-center gap-[6px]",
                    STEP_WIDTHS[item.step]
                  )}
                >
                  <div
                    className={cn(
                      "relative shrink-0 overflow-hidden rounded-full shadow-[0_12px_24px_-10px_rgba(0,0,0,0.6),0_0_0_6px_rgba(180,150,90,0.18)]",
                      item.isFinal
                        ? "h-[64px] w-[64px] border-[3px] border-[#B4965A] sm:h-[78px] sm:w-[78px]"
                        : "h-[52px] w-[52px] border-[3px] border-[#E9DBB9] sm:h-[64px] sm:w-[64px]"
                    )}
                  >
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      sizes="78px"
                      className="object-cover"
                    />
                  </div>

                  <span
                    style={{ left: `${item.badgeLeftPx}px` }}
                    className="absolute -top-[4px] flex h-[24px] w-[24px] items-center justify-center rounded-full border-2 border-[#E9DBB9] bg-[#34243D] text-[11.5px] font-bold leading-[1.6] text-[#E9DBB9]"
                  >
                    {item.step}
                  </span>

                  <div className={cn("flex w-full justify-center", item.pillOffsetClass)}>
                    <span
                      className={cn(
                        "whitespace-nowrap rounded-full px-[10px] py-[4px] text-[11.5px] font-bold leading-[1.6] sm:text-[12.5px]",
                        item.isFinal
                          ? "bg-[#B4965A] text-[#150C1B]"
                          : "bg-white/95 text-[#34243D]"
                      )}
                    >
                      {item.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <figcaption className="mt-6 flex items-start gap-[8px] lg:absolute lg:left-[27px] lg:top-[656.44px] lg:mt-0 lg:w-[489.39px]">
              <RdIcon name="info" className="mt-[2px] h-[16px] w-[16px] shrink-0 text-[#D7C08F]" />
              <span className="text-[13px] font-normal leading-[1.6] text-white/72 lg:whitespace-pre-line">
                {
                  "The research route, from question to documented conclusion. A conceptual\nillustration, not a live research tool."
                }
              </span>
            </figcaption>
          </figure>
        </RdContainer>
      </section>

      {/* RD-03 Mandate Truth Panel */}
      <section className="relative z-10 -mt-[96px] px-5 sm:px-8 xl:px-0">
        <div className="mx-auto grid w-full max-w-[1200px] overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_30px_60px_-30px_rgba(30,18,38,0.45)] lg:min-h-[181.14px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="flex flex-col justify-center gap-[8.6px] px-6 py-7 sm:px-[32px] sm:py-[28px]">
            <StatusPill label="Strategic focus" variant="amber" />
            <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.01em] text-[#1D1722]">
              This page describes a strategic focus area.
            </h2>
            <p className="text-[15.5px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
              {
                "It does not establish that a screening platform, live market coverage or paid research\nservice is available."
              }
            </p>
          </div>

          <div className="flex items-center gap-[14px] bg-[#34243D] px-6 py-7 sm:px-[32px] sm:py-[28px]">
            <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#B4965A]/20">
              <RdIcon name="shieldCheck" className="h-[22px] w-[22px] text-[#D7C08F]" />
            </div>
            <p className="text-[15px] font-medium leading-[1.6] text-white/88 lg:whitespace-pre-line">
              {
                "This is not investment advice, a securities\nrecommendation, a trade signal or an execution\nfacility."
              }
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
