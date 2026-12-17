import Image from "next/image";
import Link from "next/link";
import { FOUNDATIONS, HERO_TRACE_STEPS } from "./data";
import { ButtonArrowIcon, FoundationIcon } from "./icons";

const PERFORATION_COUNT = 20;

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#08111F] text-white">
      {/* Background image + Figma horizontal dark gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="relative w-full h-full opacity-[0.18]">
          <Image
            src="/images/transaction-enablement-infrastructure/hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(8, 17, 31, 1) 40%, rgba(8, 17, 31, 0.5) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1294px] mx-auto px-6 lg:px-[32px] pt-[28px] pb-[64px] lg:pb-[80px]">
        <div className="grid grid-cols-1 lg:grid-cols-[653.33px_1fr] gap-[40px] lg:gap-[56px] items-center">
          {/* Left column */}
          <div className="pt-[12px] lg:pt-[22px]">
            <p className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#B4965A]">
              Focus areas / Infrastructure · 02
            </p>

            <h1 className="pt-[16px] text-[40px] sm:text-[52px] lg:text-[64px] font-medium leading-[1.02] tracking-[-0.04em] text-white">
              Transaction-Enablement Infrastructure
            </h1>

            <p className="pt-[18px] text-[18px] sm:text-[20px] leading-[30px] text-[#E4E8EE] max-w-[600px]">
              Explore how governed controls, orchestration, integration and
              evidence can support complex financial workflows.
            </p>

            <div className="mt-[22px] max-w-[600px] bg-white/[0.04] border-l-[1.6px] border-[#B4965A] px-[18px] py-[16px]">
              <p className="text-[15px] leading-[24.75px] text-[#E8D9B5]">
                This is a Zoiko Markets strategic portfolio focus — not a public
                execution or settlement service.
              </p>
            </div>

            <div className="pt-[26px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="#value-chain"
                className="inline-flex items-center gap-[10px] bg-white border-[0.8px] border-white rounded-[2px] px-[22px] py-[13px] text-[14.5px] font-medium text-[#34243D] hover:bg-[#F7F8F3] transition-colors"
              >
                <span>Explore the transaction-enablement model</span>
                <ButtonArrowIcon />
              </Link>

              <Link
                href="#status-semantics"
                className="inline-flex items-center gap-[10px] border-[0.8px] border-white/40 rounded-[2px] px-[22px] py-[13px] text-[14.5px] font-medium text-white hover:border-white/75 transition-colors"
              >
                <span>What each status means</span>
              </Link>
            </div>
          </div>

          {/* Right column: Specimen Transaction Trace Perforated Ticket */}
          <div className="flex justify-center">
            <div
              className="relative w-full max-w-[420px] h-[574.72px] shadow-[0_30px_100px_0_rgba(0,0,0,0.45)] select-none"
              aria-label="Specimen transaction trace showing separate states: received, validated, authorized, orchestrated, external processing, acknowledged and reconciled. Illustrative only."
            >
              {/* Inner paper body */}
              <div className="absolute inset-x-[11.06px] inset-y-[11.05px] bg-[#F7F8F3] text-[#1F2925] px-[22.1px] pt-[28px] pb-[18px] flex flex-col justify-between">
                {/* Top & bottom circular perforations */}
                <div
                  className="pointer-events-none absolute -top-[5.52px] inset-x-[7.7px] flex justify-between"
                  aria-hidden="true"
                >
                  {Array.from({ length: PERFORATION_COUNT }).map((_, i) => (
                    <span
                      key={i}
                      className="w-[11.05px] h-[11.05px] rounded-full bg-[#08111F] block"
                    />
                  ))}
                </div>
                <div
                  className="pointer-events-none absolute -bottom-[5.52px] inset-x-[7.7px] flex justify-between"
                  aria-hidden="true"
                >
                  {Array.from({ length: PERFORATION_COUNT }).map((_, i) => (
                    <span
                      key={i}
                      className="w-[11.05px] h-[11.05px] rounded-full bg-[#08111F] block"
                    />
                  ))}
                </div>

                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11.05px] font-normal text-[#8A6E35] tracking-[0.04em]">
                      TRANSACTION TRACE
                    </p>
                    <p className="pt-[4px] text-[19.89px] font-bold text-[#1F2925] leading-[24px]">
                      Specimen workflow
                    </p>
                  </div>
                  <p className="text-[11.05px] text-[#5F6863] text-right">
                    REF SPEC-0001
                  </p>
                </div>

                {/* Dashed rule */}
                <div className="mt-[13px] border-t-[1.1px] border-dashed border-[#1F2925]/80" />

                {/* Trace steps */}
                <div className="pt-[12px]">
                  {HERO_TRACE_STEPS.map((step, idx) => {
                    const isLast = idx === HERO_TRACE_STEPS.length - 1;
                    return (
                      <div key={step.status} className="relative flex items-start justify-between pb-[14px] last:pb-0">
                        <div className="flex items-start gap-[14px]">
                          {/* Node circle + vertical dashed connector */}
                          <div className="relative flex flex-col items-center w-[20px] pt-[3px]">
                            {step.completed ? (
                              <span className="w-[19.89px] h-[19.89px] rounded-full bg-[#34243D] flex items-center justify-center shrink-0">
                                <svg
                                  viewBox="0 0 12 10"
                                  fill="none"
                                  className="w-[10px] h-[8px]"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M1.2 5.2L4.2 8.2L10.8 1.6"
                                    stroke="#FFFFFF"
                                    strokeWidth="1.9"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            ) : (
                              <span
                                className={`w-[19.89px] h-[19.89px] rounded-full border-[1.77px] border-dashed shrink-0 ${
                                  step.accentDash
                                    ? "border-[#B4965A]"
                                    : "border-[#A9AEA9]"
                                }`}
                              />
                            )}
                            {!isLast && (
                              <span
                                className="mt-[2px] h-[24px] border-l-[1.1px] border-dashed border-[#A9AEA9]"
                                aria-hidden="true"
                              />
                            )}
                          </div>

                          {/* Step text */}
                          <div>
                            <p className="text-[12.16px] font-bold leading-[15px] text-[#1F2925]">
                              {step.status}
                            </p>
                            <p className="pt-[2px] text-[12.16px] leading-[15px] text-[#5F6863]">
                              {step.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="pt-[6px] text-[11.05px] text-[#8A6E35] text-right">
                          {step.time}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom dashed divider & footer */}
                <div className="mt-[12px]">
                  <div className="border-t-[1.1px] border-dashed border-[#1F2925]/80" />
                  <p className="pt-[12px] text-[10.5px] font-normal text-[#8A6E35] tracking-[0.02em]">
                    SPECIMEN · ILLUSTRATIVE · NOT A LIVE NETWORK
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FourFoundationsBar() {
  return (
    <section className="border-b-[0.8px] border-[#DCDED9]" aria-label="Four foundations">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {FOUNDATIONS.map((item) => (
          <div
            key={item.id}
            className="px-[28px] py-[30px] flex flex-col gap-[8px]"
            style={{ backgroundColor: item.bg, color: item.textHex }}
          >
            <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase opacity-75">
              {item.index}
            </p>
            <div>
              <FoundationIcon id={item.id} />
            </div>
            <h2 className="text-[24px] font-medium tracking-[-0.02em]">
              {item.title}
            </h2>
            <p className="text-[14px] leading-[23.1px] opacity-85">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
