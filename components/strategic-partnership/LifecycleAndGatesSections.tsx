import Image from "next/image";
import { DILIGENCE_GATES, IMG_BASE, LIFECYCLE_STAGES } from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function LifecycleSection() {
  return (
    <section className="relative overflow-hidden bg-[#150C1B] py-16 text-white lg:py-[112px]">
      <Image
        src={`${IMG_BASE}/lifecycle-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-[0.42]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.86) 0%, rgba(30, 18, 38, 0.8) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow tone="straw" centered>
              Illustrative collaboration lifecycle
            </EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              From first conversation to review
            </h2>
            <p className="max-w-[720px] text-[17px] leading-[1.6] text-white/75 sm:text-[18px]">
              A proposed sequence, with no response times or service levels.
              Either side can stop at any stage.
            </p>
          </div>

          <div className="relative">
            {/* Dashed horizontal connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[8%] right-[8%] top-[27px] hidden border-t-2 border-dashed border-[#D7C08F]/70 lg:block"
            />

            <ol className="relative z-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-[12px]">
              {LIFECYCLE_STAGES.map((stage) => (
                <li
                  key={stage.number}
                  className="flex flex-col items-center text-center"
                >
                  <div
                    className={`mb-[10px] flex h-[54px] w-[54px] items-center justify-center rounded-full border-2 border-[#D7C08F] text-[18px] font-extrabold ${
                      stage.highlighted
                        ? "bg-[#B4965A] text-[#150C1B]"
                        : "bg-[#150C1B] text-[#E9DBB9]"
                    }`}
                    style={{
                      boxShadow: "0px 0px 0px 6px rgba(21, 12, 27, 0.6)",
                    }}
                  >
                    {stage.number}
                  </div>
                  <strong className="text-[16.5px] font-bold leading-[1.6] text-white">
                    {stage.title}
                  </strong>
                  <span className="text-[13.5px] leading-[1.6] text-white/70">
                    {stage.subtitle}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function DiligenceGatesSection() {
  return (
    <section
      id="diligence-gates"
      className="scroll-mt-20 bg-white py-16 lg:py-[112px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[18px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Diligence gates</EyebrowRow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Three gates every partnership passes
              </h2>
            </div>

            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Rights, safeguards and regulation are checked before anything is
              agreed. Nothing on this page implies permission.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] pt-[38px] md:grid-cols-3">
            {DILIGENCE_GATES.map((gate) => (
              <article
                key={gate.gate}
                className="relative flex min-h-[420px] items-end overflow-hidden rounded-[24px] bg-[#150C1B]"
              >
                <Image
                  src={gate.image}
                  alt={gate.alt}
                  fill
                  sizes="(min-width: 768px) 389px, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0.05) 15%, rgba(21, 12, 27, 0.94) 70%)",
                  }}
                />

                <div className="relative z-10 flex w-full flex-col gap-[8px] p-[24px]">
                  <span className="w-fit rounded-full bg-[#B4965A] px-[10px] py-[3.5px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#150C1B]">
                    {gate.gate}
                  </span>
                  <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                    {gate.title}
                  </h3>
                  <ul className="mt-1 flex flex-col gap-[6px]">
                    {gate.items.map((item) => (
                      <li
                        key={item}
                        className="relative pl-[18px] text-[14.5px] leading-[23.2px] text-white/85"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[0.5px] font-extrabold text-[#D7C08F]"
                        >
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-center gap-[10px] rounded-[14px] bg-[#F7F3F8] px-[18px] py-[14px]">
            <SvgIcon src={`${IMG_BASE}/icon-holding-notice.svg`} size={20} />
            <p className="text-center text-[15px] font-semibold leading-[1.6] text-[#34243D]">
              Zoiko Markets is a strategic holding company, not a broker,
              exchange, custodian or investment advisor.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
