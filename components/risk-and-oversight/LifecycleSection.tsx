import Image from "next/image";
import { LIFECYCLE_STEPS } from "./data";

export function LifecycleSection() {
  return (
    <section
      aria-labelledby="cy-h"
      className="relative overflow-hidden bg-[#150C1B] px-[20px] py-[80px] lg:px-[80px] lg:py-[104px]"
    >
      <Image
        src="/images/risk-and-oversight/lifecycle-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.92) 0%, rgba(52, 36, 61, 0.86) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[56px] px-0 lg:flex-row lg:gap-[64px] lg:px-[40px]">
        {/* Left Orbital Cycle Wheel */}
        <div className="flex w-full shrink-0 justify-center sm:w-[460px] lg:w-[540px]">
          <div className="relative hidden h-[460px] w-[460px] sm:block">
            {/* Outer dashed ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#D7C08F]/45"
            />
            {/* Inner ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[74.95px] left-[74.95px] h-[310.09px] w-[310.09px] rounded-full border border-white/[0.14]"
            />

            {/* Center Radial Hub */}
            <div
              className="absolute top-[143.36px] left-[143.36px] flex h-[173.28px] w-[173.28px] flex-col items-center justify-center rounded-full border border-[#D7C08F]/50 px-[24px] text-center"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(180, 150, 90, 0.35) 0%, rgba(180, 150, 90, 0.08) 100%)",
              }}
            >
              <b className="text-[52px] font-bold leading-none text-[#E9DBB9]">
                7
              </b>
              <span className="mt-[2px] text-[13px] font-semibold leading-[1.6] text-white">
                steps, repeated
              </span>
            </div>

            {/* 7 Cycle Pills */}
            {LIFECYCLE_STEPS.map((step) => (
              <span
                key={step.num}
                style={{ left: `${step.wheelLeft}px`, top: `${step.wheelTop}px` }}
                className="absolute flex h-[38px] items-center gap-[8px] rounded-full bg-white pr-[14px] pl-[6px] shadow-[0px_10px_24px_0px_rgba(0,0,0,0.3)]"
              >
                <b className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[13px] font-black leading-[1.6] text-[#150C1B]">
                  {step.num}
                </b>
                <span className="text-[14px] font-bold leading-[1.6] text-[#1D1722]">
                  {step.title}
                </span>
              </span>
            ))}
          </div>

          {/* Mobile Compact Hub */}
          <div className="flex flex-col items-center gap-[16px] sm:hidden">
            <div
              className="flex h-[150px] w-[150px] flex-col items-center justify-center rounded-full border border-[#D7C08F]/50 text-center"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(180, 150, 90, 0.35) 0%, rgba(180, 150, 90, 0.08) 100%)",
              }}
            >
              <b className="text-[46px] font-bold leading-none text-[#E9DBB9]">
                7
              </b>
              <span className="text-[12.5px] font-semibold text-white">
                steps, repeated
              </span>
            </div>
          </div>
        </div>

        {/* Right Sequence Details */}
        <div className="flex min-w-0 flex-1 flex-col gap-[13px] pt-[6px]">
          <p className="inline-flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#D7C08F]">
              Oversight operating principle
            </span>
          </p>

          <h2
            id="cy-h"
            className="pt-[2px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-white lg:text-[44px] lg:leading-[50.59px]"
          >
            A proposed sequence for
            <br />
            every risk
          </h2>

          <p className="flex flex-wrap items-center gap-[10px] pt-[1px]">
            <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#D9D1EF] bg-white px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4A3A78]">
              <span
                aria-hidden="true"
                className="inline-block h-[7px] w-[7px] rounded-full bg-[#4A3A78]"
              />
              Proposed · illustrative
            </span>
            <span className="text-[15px] leading-[24px] text-white/82">
              No proprietary thresholds or tolerances are disclosed.
            </span>
          </p>

          {/* 7 Cards Grid */}
          <ol className="grid grid-cols-1 gap-x-[18px] gap-y-[10px] pt-[9px] sm:grid-cols-2">
            {LIFECYCLE_STEPS.map((step) => (
              <li
                key={step.num}
                className={`flex items-start gap-[12px] rounded-[14px] border border-white/[0.14] bg-white/[0.07] px-[14px] py-[12px] ${
                  step.num === "7" ? "sm:col-span-2" : ""
                }`}
              >
                <b className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[13px] font-bold leading-[1.6] text-[#150C1B]">
                  {step.num}
                </b>
                <div className="flex flex-col gap-[1px]">
                  <strong className="text-[15.5px] font-bold leading-[1.6] text-white">
                    {step.title}
                  </strong>
                  <span className="text-[14px] leading-[22.4px] text-white/82">
                    {step.lines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br className="hidden xl:inline" />}
                        {i > 0 ? ` ${line}` : line}
                      </span>
                    ))}
                  </span>
                </div>
              </li>
            ))}
          </ol>

          <p className="text-[13.5px] italic leading-[1.6] text-white/70">
            “Monitor” means periodic review. It doesn’t describe continuous or real-time monitoring.
          </p>
        </div>
      </div>
    </section>
  );
}
