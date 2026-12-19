import Image from "next/image";
import {
  ENGINEERING_PILLARS,
  RETENTION_STEPS,
  SECTION_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function RetentionSection() {
  return (
    <section
      aria-labelledby="retention-heading"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[64px]">
          <div className="relative h-[380px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[460px]">
            <Image
              src={SECTION_ASSETS.retentionClock}
              alt="A notebook and phone on a café table, with a clock showing on a laptop screen"
              fill
              sizes="(max-width: 1024px) 100vw, 510px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Retention and deletion</EyebrowRow>
            <h2
              id="retention-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Kept only as long as needed
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              How long each kind of information is kept must come from an
              owner-approved schedule. No periods are published yet.
            </p>

            <div className="relative pt-[11px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[33px] right-[75px] left-[75px] hidden h-[2px] bg-[#E9DBB9] sm:block"
              />
              <ol className="relative z-10 grid grid-cols-2 gap-[10px] sm:grid-cols-4">
                {RETENTION_STEPS.map((step) => (
                  <li
                    key={step.title}
                    className="flex flex-col items-center gap-[3px] text-center"
                  >
                    <div className="flex h-[52px] items-center justify-center">
                      <span
                        className={
                          step.filled
                            ? "h-[44px] w-[44px] rounded-full border-2 border-[#34243D] bg-[#34243D] ring-[5px] ring-[#FBF9F5]"
                            : "h-[44px] w-[44px] rounded-full border-2 border-[#B4965A] bg-white ring-[5px] ring-[#FBF9F5]"
                        }
                      />
                    </div>
                    <span className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                      {step.title}
                    </span>
                    <span className="text-[13.5px] leading-[1.6] text-[#4B4452]">
                      {step.subtitle}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <p className="text-[13.5px] italic leading-[1.6] text-[#6B6372]">
              Bracketed values are placeholders, not commitments.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function SharingAndTransfersSection() {
  return (
    <section
      aria-labelledby="transfers-heading"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={SECTION_ASSETS.transfersBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.82) 0%, rgba(30, 18, 38, 0.85) 100%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow tone="straw" centered>
            Sharing and international transfers
          </EyebrowRow>
          <h2
            id="transfers-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            Who it goes to, and where
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/75">
            Only documented recipients and methods would ever be listed. Both
            registers are pending.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[1fr_0.9fr_1fr]">
          <article className="flex flex-col gap-[9.7px] rounded-[22px] bg-white/[0.95] p-[26px]">
            <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#34243D]">
              <SvgIcon src={SECTION_ASSETS.transfersProcessorsIcon} size={26} />
            </div>
            <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
              Processors and partners
            </h3>
            <p className="flex-1 text-[15px] leading-[24px] text-[#4B4452]">
              Each recipient would be named with its purpose, the data involved
              and the contract that covers it.
            </p>
            <div className="pt-[6px]">
              <StatusBadge label="Vendor register pending" tone="gray" hollowDot />
            </div>
          </article>

          <div className="relative h-[280px] overflow-hidden rounded-[22px] bg-white/[0.95]">
            <Image
              src={SECTION_ASSETS.transfersMap}
              alt="Hands pointing at a city map"
              fill
              sizes="(max-width: 1024px) 100vw, 362px"
              className="object-cover"
            />
          </div>

          <article className="flex flex-col gap-[9.7px] rounded-[22px] bg-white/[0.95] p-[26px]">
            <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#34243D]">
              <SvgIcon
                src={SECTION_ASSETS.transfersInternationalIcon}
                size={26}
              />
            </div>
            <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
              International transfers
            </h3>
            <p className="flex-1 text-[15px] leading-[24px] text-[#4B4452]">
              Each transfer would show the country, the recipient and the
              safeguard used. No general safeguards are claimed.
            </p>
            <div className="pt-[6px]">
              <StatusBadge
                label="Transfer register pending"
                tone="gray"
                hollowDot
              />
            </div>
          </article>
        </div>
      </PageContainer>
    </section>
  );
}

export function PrivacyEngineeringSection() {
  return (
    <section
      aria-labelledby="engineering-heading"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={SECTION_ASSETS.engineeringBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.75) 0%, rgba(52, 36, 61, 0.7) 100%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow tone="straw" centered>
            Security and privacy engineering
          </EyebrowRow>
          <h2
            id="engineering-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            Privacy built into how systems work
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/[0.78]">
            Proposed practices, not certifications. The Security page, in
            preparation, will cover approved controls.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-5">
          {ENGINEERING_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col items-center gap-[3px] rounded-[20px] border border-white/[0.16] bg-white/[0.08] px-[16px] py-[26px] text-center backdrop-blur-[6px]"
            >
              <div className="mb-[8px] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#B4965A]">
                <SvgIcon src={pillar.icon} size={26} />
              </div>
              <h3 className="text-[16.5px] font-bold leading-[1.6] text-white">
                {pillar.title}
              </h3>
              <p className="text-[14px] leading-[22.4px] text-white/80">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
