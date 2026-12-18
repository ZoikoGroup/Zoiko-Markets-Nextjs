import Image from "next/image";
import { EMPTY_WALL_CHECKS, IMG_BASE, POSSIBLE_ANSWERS } from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

const STRIPE_BG = {
  backgroundImage:
    "repeating-linear-gradient(119deg, #F7F3F8 0px, #F7F3F8 10px, #FFFFFF 10px, #FFFFFF 20px)",
};

export function EmptyWallSection() {
  return (
    <section className="bg-[#FBF9F5] py-16 lg:py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[64px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Evidence and testimonial governance</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              An honest empty wall
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Partner logos, references or outcomes appear only with current
              permission and a claims-register record. Today there are none to
              show.
            </p>

            <ul className="flex flex-col gap-[8px] pt-[7px]">
              {EMPTY_WALL_CHECKS.map((item) => (
                <li key={item} className="flex items-center gap-[10px]">
                  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#34243D]">
                    <SvgIcon
                      src={`${IMG_BASE}/icon-empty-wall-check.svg`}
                      size={14}
                    />
                  </span>
                  <span className="text-[15.5px] font-medium leading-[1.6] text-[#1D1722]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right logo wall placeholder */}
          <div
            className="relative grid grid-cols-3 gap-[12px] rounded-[24px] border border-[#E7E1E9] bg-white p-[24px]"
            style={{
              boxShadow: "0px 10px 30px -18px rgba(52, 36, 61, 0.35)",
            }}
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                aria-hidden="true"
                className="h-[92px] rounded-[14px] border-2 border-dashed border-[#DDD3E3]"
                style={STRIPE_BG}
              />
            ))}

            {/* Centered overlay badge card */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
              <div
                className="flex flex-col items-center gap-[7px] rounded-[16px] bg-white px-[22px] py-[18px] text-center"
                style={{
                  boxShadow: "0px 24px 60px -28px rgba(52, 36, 61, 0.35)",
                }}
              >
                <StatusBadge label="No partners shown" tone="gray" hollowDot />
                <span className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                  Logos appear here only with permission
                </span>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function DecisionSection() {
  return (
    <section className="relative overflow-hidden bg-[#150C1B] py-16 text-white lg:py-[112px]">
      <Image
        src={`${IMG_BASE}/decision-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-[0.45]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.82) 0%, rgba(21, 12, 27, 0.72) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow tone="straw" centered>
              Decision and review criteria
            </EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              Three possible answers
            </h2>
            <p className="max-w-[720px] text-[17px] leading-[1.6] text-white/75 sm:text-[18px]">
              Every proposal is reviewed by people. No eligibility is
              guaranteed, and a no is a normal answer.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
            {POSSIBLE_ANSWERS.map((ans) => (
              <article
                key={ans.title}
                className="flex flex-col gap-[6px] rounded-[18px] bg-white/95 p-[24px]"
              >
                <StatusBadge
                  label="Possible outcome"
                  tone={ans.tone}
                  hollowDot={ans.hollowDot}
                />
                <h3 className="pt-[4px] text-[19px] font-bold leading-[1.6] text-[#1D1722]">
                  {ans.title}
                </h3>
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  {ans.subtitle}
                </p>
              </article>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
