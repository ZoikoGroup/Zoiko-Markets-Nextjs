import Image from "next/image";
import {
  IMG_BASE,
  PARTNER_BRINGS,
  PORTFOLIO_OFFERS,
  STRATEGIC_FIT_CRITERIA,
} from "./data";
import { EyebrowRow, PageContainer } from "./ui";

export function ValueExchangeSection() {
  return (
    <section className="relative overflow-hidden bg-[#150C1B] py-16 lg:py-[112px]">
      <Image
        src={`${IMG_BASE}/value-exchange-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-[0.32]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.85) 0%, rgba(30, 18, 38, 0.8) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow tone="straw" centered>
              Value exchange model
            </EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              What each side could bring
            </h2>
            <p className="max-w-[720px] text-[17px] leading-[1.6] text-white/75 sm:text-[18px]">
              Illustrative. Any real exchange would be agreed in writing, case by
              case.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_180px_minmax(0,1fr)] lg:gap-0">
            {/* Left card */}
            <div className="flex flex-col gap-[14px] rounded-[22px] bg-white/95 p-[28px]">
              <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#34243D]">
                A partner could bring
              </h3>
              <ul className="flex flex-col gap-[10px]">
                {PARTNER_BRINGS.map((item) => (
                  <li
                    key={item}
                    className="relative pl-[18px] text-[15.5px] leading-[1.6] text-[#1D1722]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[8.5px] h-[8px] w-[8px] rounded-[4px] bg-[#34243D]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Center Mutual Value medallion */}
            <div className="flex flex-col items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[120px] bg-gradient-to-r from-[#D7C08F] via-[#D7C08F] to-transparent"
              />
              <div className="flex h-[100px] w-[100px] items-center justify-center rounded-full border-2 border-[#D7C08F] bg-[#34243D] text-center">
                <span className="text-[14px] font-bold leading-[16.8px] text-white">
                  Mutual
                  <br />
                  value
                </span>
              </div>
              <span
                aria-hidden="true"
                className="h-[2px] w-[120px] bg-gradient-to-r from-[#D7C08F] via-[#D7C08F] to-transparent"
              />
            </div>

            {/* Right card */}
            <div className="flex flex-col gap-[14px] rounded-[22px] bg-[#E9DBB9] p-[28px]">
              <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#150C1B]">
                The portfolio could offer
              </h3>
              <ul className="flex flex-col gap-[10px]">
                {PORTFOLIO_OFFERS.map((item) => (
                  <li
                    key={item}
                    className="relative pl-[18px] text-[15.5px] leading-[1.6] text-[#1D1722]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[8.5px] h-[8px] w-[8px] rounded-[4px] bg-[#34243D]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function StrategicFitSection() {
  return (
    <section className="bg-white py-16 lg:py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[64px]">
          {/* Left rounded photo */}
          <div
            className="relative h-[420px] w-full overflow-hidden rounded-[18px] sm:h-[580px] lg:h-[707px]"
            style={{
              boxShadow: "0px 24px 60px -28px rgba(52, 36, 61, 0.35)",
            }}
          >
            <Image
              src={`${IMG_BASE}/strategic-fit-meeting.webp`}
              alt="People writing notes on paper at a meeting table"
              fill
              sizes="(min-width: 1024px) 454px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Right criteria stack */}
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Strategic fit criteria</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Why a partnership belongs in the portfolio thesis
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Qualitative questions, read together by people. There’s no score
              and no eligibility guarantee.
            </p>

            <ol className="flex flex-col gap-[10px] pt-[7px]">
              {STRATEGIC_FIT_CRITERIA.map((item) => (
                <li
                  key={item.number}
                  className="flex items-center gap-[16px] rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[16px]"
                >
                  <span className="w-[36px] shrink-0 text-[24px] font-extrabold leading-[1.6] tracking-[-0.03em] text-[#B4965A]">
                    {item.number}
                  </span>
                  <div className="flex flex-col gap-[0.5px]">
                    <strong className="text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
                      {item.title}
                    </strong>
                    <span className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                      {item.subtitle}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
