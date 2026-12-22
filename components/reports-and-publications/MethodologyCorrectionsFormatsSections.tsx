import Image from "next/image";
import {
  CLEAR_STATES,
  CORRECTION_STATUSES,
  FORMAT_FEATURES,
  METHODOLOGY_CARDS,
  SECTION_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function MethodologySection() {
  return (
    <section
      aria-labelledby="methodology-heading"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={SECTION_ASSETS.methodologyBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.86) 0%, rgba(30, 18, 38, 0.8) 100%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[36px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow tone="straw" centered>
            Methodology and evidence
          </EyebrowRow>
          <h2
            id="methodology-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            Know what kind of statement you’re reading
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/75">
            Every publication will label its content, show its sources and give
            an as-of date.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[14px] pt-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {METHODOLOGY_CARDS.map((card) => (
            <div
              key={card.badge}
              className="flex flex-col gap-[7.6px] rounded-[20px] border border-white/[0.15] bg-white/[0.07] px-[20px] py-[24px] backdrop-blur-[6px]"
            >
              {card.badgeTone === "panache" && (
                <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#E6F4EA] px-[12px] py-[5px] text-[12.5px] font-bold leading-[1.6] text-[#1E5B34]">
                  <span
                    aria-hidden="true"
                    className="h-[8px] w-[8px] rounded-full bg-[#2F7A4A]"
                  />
                  {card.badge}
                </span>
              )}
              {card.badgeTone === "whisper" && (
                <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#EFE9F2] px-[12px] py-[5px] text-[12.5px] font-bold leading-[1.6] text-[#34243D]">
                  <span
                    aria-hidden="true"
                    className="h-[8px] w-[8px] rounded-[2px] bg-[#34243D]"
                  />
                  {card.badge}
                </span>
              )}
              {card.badgeTone === "raffia" && (
                <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#E9DBB9] px-[12px] py-[5px] text-[12.5px] font-bold leading-[1.6] text-[#150C1B]">
                  <span
                    aria-hidden="true"
                    className="h-[8px] w-[8px] rotate-45 bg-[#7A6230]"
                  />
                  {card.badge}
                </span>
              )}
              {card.badgeTone === "white" && (
                <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-white px-[12px] py-[5px] text-[12.5px] font-bold leading-[1.6] text-[#1D1722]">
                  <span
                    aria-hidden="true"
                    className="h-[6px] w-[6px] rounded-full border-2 border-[#1D1722]"
                  />
                  {card.badge}
                </span>
              )}

              <h3 className="text-[17px] font-bold leading-[1.6] text-white">
                {card.title}
              </h3>
              <p className="text-[14.5px] leading-[23.2px] text-white/80">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-[10px]">
          <SvgIcon src={SECTION_ASSETS.methodologyInfo} size={20} />
          <p className="text-[15px] leading-[24px] text-white">
            Any market figure will carry its source and an as-of date, so it
            can’t quietly go out of date.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}

export function CorrectionsSection() {
  return (
    <section
      id="corrections"
      aria-labelledby="corrections-heading"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[56px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Corrections and revisions</EyebrowRow>
            <h2
              id="corrections-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Every change stays visible
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              If a publication changes, you’ll see what changed, when and why,
              near the title and next to any download.
            </p>

            <ol className="flex flex-col gap-[10px] pt-[7px]">
              {CORRECTION_STATUSES.map((status) => (
                <li
                  key={status.label}
                  className="flex flex-wrap items-center gap-[16px] rounded-[16px] border border-[#E7E1E9] bg-white px-[16px] py-[14px] sm:flex-nowrap"
                >
                  <span
                    className={
                      status.variant === "solid-purple"
                        ? "inline-flex min-w-[132px] items-center gap-[6px] rounded-full bg-[#34243D] px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-white"
                        : status.variant === "solid-raffia"
                        ? "inline-flex min-w-[132px] items-center gap-[6px] rounded-full bg-[#E9DBB9] px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#150C1B]"
                        : status.variant === "soft-whisper"
                        ? "inline-flex min-w-[132px] items-center gap-[6px] rounded-full border border-[#DDD3E3] bg-[#F7F3F8] px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#34243D]"
                        : "inline-flex min-w-[132px] items-center gap-[6px] rounded-full border border-dashed border-[#6B6372] bg-white px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#6B6372]"
                    }
                  >
                    <SvgIcon src={status.icon} size={15} />
                    {status.label}
                  </span>

                  <p className="text-[15px] leading-[24px] text-[#1D1722]">
                    {status.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Stacked Image + Version History Card */}
          <div className="flex flex-col items-center">
            <div className="relative h-[380px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[463px]">
              <Image
                src={SECTION_ASSETS.correctionsNotebook}
                alt="Hands writing in a notebook beside a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>

            <div className="relative z-10 -mt-[70px] w-[92%] max-w-[467px] rounded-[18px] border border-[#E7E1E9] bg-white px-[20px] py-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-[10px] pb-[10px]">
                <h3 className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                  Version history
                </h3>
                <span className="inline-flex items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[5px] text-[14px] font-bold leading-[1.6] tracking-[0.02em] text-[#150C1B]">
                  <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold text-[#E9DBB9]">
                    !
                  </span>
                  Synthetic example
                </span>
              </div>

              <ol className="flex flex-col">
                <li className="flex items-start gap-[14px] border-t border-[#E7E1E9] py-[10px]">
                  <span className="rounded-[8px] bg-[#F7F3F8] px-[11px] py-[3px] text-[13px] font-bold leading-[1.6] text-[#34243D]">
                    v1.1
                  </span>
                  <div className="flex flex-col gap-[1px]">
                    <span className="text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                      Corrected
                    </span>
                    <span className="text-[14px] leading-[22.4px] text-[#4B4452]">
                      A source reference was updated. Conclusions unchanged.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-[14px] border-t border-[#E7E1E9] py-[10px]">
                  <span className="rounded-[8px] bg-[#F7F3F8] px-[9px] py-[3px] text-[13px] font-bold leading-[1.6] text-[#34243D]">
                    v1.0
                  </span>
                  <div className="flex flex-col gap-[1px]">
                    <span className="text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                      Published
                    </span>
                    <span className="text-[14px] leading-[22.4px] text-[#4B4452]">
                      First approved version.
                    </span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function FormatsSection() {
  return (
    <section
      id="formats"
      aria-labelledby="formats-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[64px]">
          <div className="relative h-[400px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[534px]">
            <Image
              src={SECTION_ASSETS.formatsSofa}
              alt="A woman in a yellow sweater working on a laptop on a sofa"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Formats and accessibility</EyebrowRow>
            <h2
              id="formats-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Read it in the format that works for you
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Downloads appear only when a real file has passed security, rights
              and accessibility checks.
            </p>

            <ul className="flex flex-col gap-[12px] pt-[7px]">
              {FORMAT_FEATURES.map((feature) => (
                <li
                  key={feature.title}
                  className="flex items-start gap-[16px] rounded-[18px] border border-[#E7E1E9] bg-white p-[18px]"
                >
                  <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[14px] bg-[#34243D]">
                    <SvgIcon src={feature.icon} size={24} />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                      {feature.title}
                    </h3>
                    <p className="text-[15px] leading-[24px] text-[#4B4452]">
                      {feature.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function ClearStatesSection() {
  return (
    <section
      aria-labelledby="clear-states-heading"
      className="bg-[#F7F3F8] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow centered>If something isn’t where you expect</EyebrowRow>
          <h2
            id="clear-states-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
          >
            You’ll always get a clear next step
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {CLEAR_STATES.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-[7px] rounded-[20px] border border-[#E7E1E9] bg-white px-[20px] py-[24px]"
            >
              <div className="mb-[4px] flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#F7F3F8]">
                <SvgIcon src={item.icon} size={24} />
              </div>
              <h3 className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
