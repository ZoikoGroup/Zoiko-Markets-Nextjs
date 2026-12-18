import Image from "next/image";
import { ANCHORS, IMAGES } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow, SpecimenBadge, StatusPill } from "./ui";

export function DerivedAnalyticsSection() {
  return (
    <section id={ANCHORS.derivedAnalytics} className="bg-[#F7F3F8] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[64px]">
        <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
          <FdEyebrow>Analytics and derived data</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"A derived value is only as\ngood as its recipe"}
          </h2>
          <p className="pt-[1.7px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Derived calculations need input references, a method version,\nstated assumptions, human review and an uncertainty label.\nHere's a deliberately simple, non-financial example."
            }
          </p>

          <div className="relative mt-[12.9px] h-[290px] w-full overflow-hidden rounded-[18px] sm:h-[335.57px]">
            <Image
              src={`${IMAGES}/analytics-desk.webp`}
              alt="Hands on a laptop beside glasses and a cup on a white desk"
              fill
              sizes="(min-width: 1024px) 568px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[16px] rounded-[24px] bg-[#1E1226] p-[30px] shadow-[0_40px_80px_-36px_rgba(30,18,38,0.7)]">
          <SpecimenBadge label="Calculation illustration · synthetic" />

          <div
            className="flex flex-col gap-[1px] rounded-[16px] border border-[#D7C08F]/45 px-[22px] pt-[26px] pb-[22px]"
            style={{
              backgroundImage:
                "linear-gradient(164deg, rgba(180, 150, 90, 0.22) 0%, rgba(255, 255, 255, 0.04) 100%)",
            }}
          >
            <span className="text-[12.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
              Filing lag
            </span>
            <strong className="text-[40px] font-extrabold leading-[1.1] tracking-[-0.03em] text-white sm:text-[48px]">
              49 days
            </strong>
            <span className="text-[14px] font-normal leading-[22.4px] text-white/78">
              Observed time − effective time
            </span>
          </div>

          <dl className="flex flex-col gap-[10px] pt-[2px]">
            <div className="flex flex-col gap-1 border-b border-white/10 pb-[10px] sm:flex-row sm:items-end sm:gap-[12px]">
              <dt className="w-[110px] shrink-0 text-[14px] font-semibold leading-[22.4px] text-white/55">
                Inputs
              </dt>
              <dd className="text-[14px] font-normal leading-[22.4px] text-white">
                <span className="text-[13px] text-[#E9DBB9]">period_end</span> 2026-03-12 ·{" "}
                <span className="text-[13px] text-[#E9DBB9]">observed_at</span> 2026-04-30
              </dd>
            </div>

            <div className="flex flex-col gap-1 border-b border-white/10 pb-[10px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[110px] shrink-0 text-[14px] font-semibold leading-[22.4px] text-white/55">
                Method
              </dt>
              <dd className="text-[14px] font-normal leading-[22.4px] text-white">
                Calendar-day difference, v1.0
              </dd>
            </div>

            <div className="flex flex-col gap-1 border-b border-white/10 pb-[10px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[110px] shrink-0 text-[14px] font-semibold leading-[22.4px] text-white/55">
                Assumptions
              </dt>
              <dd className="text-[14px] font-normal leading-[22.4px] text-white">
                Both dates in UTC; no business-day adjustment
              </dd>
            </div>

            <div className="flex flex-col gap-1 border-b border-white/10 pb-[10px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[110px] shrink-0 text-[14px] font-semibold leading-[22.4px] text-white/55">
                Review
              </dt>
              <dd className="flex flex-wrap items-center gap-[8px] text-[14px] font-normal leading-[22.4px] text-white">
                <StatusPill label="Reviewed" variant="green" />
                <span>by data reviewer role</span>
              </dd>
            </div>

            <div className="flex flex-col gap-1 border-b border-white/10 pb-[10px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[110px] shrink-0 text-[14px] font-semibold leading-[22.4px] text-white/55">
                Uncertainty
              </dt>
              <dd className="text-[14px] font-normal leading-[22.4px] text-white">
                Low: both inputs matched across two sources
              </dd>
            </div>
          </dl>

          <p className="flex items-center gap-[8px] text-[13.5px] font-normal leading-[1.6] text-white/65">
            <FdIcon name="info" className="h-[16px] w-[16px] shrink-0 text-[#D7C08F]" />
            <span>No prices, returns, forecasts or recommendations.</span>
          </p>
        </div>
      </FdContainer>
    </section>
  );
}
