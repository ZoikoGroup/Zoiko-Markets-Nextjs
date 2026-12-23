import Image from "next/image";
import { ESCALATION_STEPS } from "./data";

export function EscalationSection() {
  return (
    <section
      aria-labelledby="es-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[40px] px-[20px] py-[80px] lg:flex-row lg:gap-[56px] lg:px-[40px] lg:py-[112px]"
    >
      {/* Left Tall Photo */}
      <div className="relative h-[400px] w-full overflow-hidden rounded-[28px] rounded-tl-[140px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[572px] lg:w-[458px] lg:shrink-0">
        <Image
          src="/images/risk-and-oversight/escalation-photo.webp"
          alt="A person with a backpack standing at the water’s edge, looking out to sea"
          fill
          sizes="(max-width: 1024px) 100vw, 458px"
          className="object-cover"
        />
      </div>

      {/* Right Flow */}
      <div className="flex min-w-0 flex-1 flex-col gap-[16px] pt-[6px]">
        <p className="inline-flex items-center gap-[10px]">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
          />
          <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
            Escalation and exceptions
          </span>
        </p>

        <h2
          id="es-h"
          className="text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-[#1D1722] lg:text-[40px]"
        >
          When a claim stops being true
        </h2>

        {/* Synthetic Example Box */}
        <div className="flex flex-col items-start gap-[7px] rounded-[16px] border border-[#E7E1E9] bg-[#FBF9F5] px-[18px] py-[16px]">
          <span className="inline-flex items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px]">
            <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold leading-none text-[#E9DBB9]">
              !
            </span>
            <span className="text-[12.5px] font-bold leading-[1.6] tracking-[0.02em] text-[#150C1B]">
              Synthetic example
            </span>
          </span>

          <p className="text-[15.5px] leading-[1.6] text-[#1D1722]">
            A product page describes a data feature as available, but the evidence behind it has
            <br className="hidden xl:inline" /> expired.
          </p>
        </div>

        {/* 5 Horizontal Escalation Steps */}
        <ol className="relative grid grid-cols-2 gap-[12px] pt-[6px] sm:grid-cols-5 sm:gap-[10px]">
          {/* Horizontal dashed connector line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[26px] right-[10%] left-[10%] hidden h-[2px] border-t-[2px] border-dashed border-[#B4965A] sm:block"
          />

          {ESCALATION_STEPS.map((step) => (
            <li
              key={step.num}
              className="relative z-10 flex flex-col items-center gap-[3px] text-center"
            >
              <b
                className={`flex h-[40px] w-[40px] items-center justify-center rounded-full text-[16px] font-bold leading-[1.6] shadow-[0px_0px_0px_5px_#FFFFFF] ${
                  step.gold
                    ? "bg-[#B4965A] text-[#150C1B]"
                    : "bg-[#34243D] text-[#E9DBB9]"
                }`}
              >
                {step.num}
              </b>
              <strong className="pt-[10px] pb-[2px] text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                {step.title}
              </strong>
              <span className="text-[13.5px] leading-[1.6] text-[#4B4452]">
                {step.lines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ol>

        {/* Bottom Metadata Note */}
        <div className="flex flex-col gap-[9.5px] pt-[6px]">
          <span className="inline-flex h-[28.25px] w-fit items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
            <span
              aria-hidden="true"
              className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
            />
            Public correction route not yet available
          </span>
          <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
            No real incident is described here, and no handling times are promised.
          </p>
        </div>
      </div>
    </section>
  );
}
