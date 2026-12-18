import React from 'react';
import { AdmissionStepIcon, BoundaryItemIcon, BoundaryScaleIcon } from './icons';
import {
  ADMISSION_STEPS,
  BOUNDARY_LIST_ITEMS,
  RESPONSIBILITY_COLUMNS,
} from './data';
import { ResponsiveLines, SectionHeader } from './ui';

export function AdmissionJourneySection() {
  return (
    <section
      id="admission"
      className="scroll-mt-24 border-b border-[#08111F] bg-[#08111F] px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
      style={{
        backgroundImage:
          "url('/images/focus-areas-infrastructure-adjacent-market-services/dark-topo-bg.webp')",
        backgroundRepeat: 'repeat',
        backgroundSize: '360px auto',
      }}
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="07 · Admission journey"
          titleLines={['From idea to decision']}
          subtitleLines={[
            'Not an open, self-service application. Each step needs evidence and an',
            'accountable owner.',
          ]}
          isDark
        />

        <div className="relative">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[27px] hidden h-[1px] lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(180, 150, 90, 1) 0%, rgba(180, 150, 90, 0.2) 100%)',
            }}
            aria-hidden="true"
          />

          <ol className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-[22px]">
            {ADMISSION_STEPS.map((step, index) => (
              <li key={step.titleLines.join(' ')} className="flex flex-col gap-[18px]">
                <div
                  className={`flex h-[54px] w-[54px] items-center justify-center rounded-full border border-[#B4965A] ${
                    step.highlighted ? 'bg-[#B4965A]' : 'bg-[#111C2E]'
                  }`}
                >
                  <AdmissionStepIcon index={index} />
                </div>

                <div className="flex flex-col gap-[3px]">
                  <h3 className="text-[18px] font-medium leading-[1.65] text-white">
                    <ResponsiveLines lines={step.titleLines} />
                  </h3>
                  <p className="text-[14px] leading-[1.65] text-[#AEB7C2]">
                    <ResponsiveLines lines={step.descriptionLines} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function ResponsibilityModelSection() {
  return (
    <section
      id="responsibilities"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-[#F7F8F3] px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="08 · Responsibility model"
          titleLines={['Who is accountable for what']}
          subtitleLines={['Strategy, execution and third-party authority stay clearly separated.']}
        />

        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-3">
          {RESPONSIBILITY_COLUMNS.map((col) => (
            <article
              key={col.title}
              className={`flex flex-col gap-[10px] border border-[#DCDED9] bg-white p-[28px] ${col.topBorderClass}`}
            >
              <p
                className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${col.eyebrowClass}`}
              >
                {col.eyebrow}
              </p>
              <h3 className="text-[22px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                {col.title}
              </h3>

              <ul className="mt-[6px] flex flex-col gap-[8px]">
                {col.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-[8px] text-[14.5px] leading-[23.93px] text-[#3C4641]"
                  >
                    <span className="mt-[10px] h-[3.5px] w-[3.5px] shrink-0 rounded-full bg-[#3C4641]" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TrustBoundariesSection() {
  return (
    <section
      id="boundaries"
      className="scroll-mt-24 border-b border-[#34243D] bg-[#08111F] px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
      style={{
        backgroundImage:
          "url('/images/focus-areas-infrastructure-adjacent-market-services/dark-topo-bg.webp')",
        backgroundRepeat: 'repeat',
        backgroundSize: '360px auto',
      }}
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[11px]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
              09 · Trust and regulatory boundaries
            </p>
            <h2 className="text-[32px] font-medium leading-[1.12] tracking-[-0.035em] text-white sm:text-[44px] sm:leading-[49.27px]">
              What this page doesn’t
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              mean
            </h2>
          </div>

          <p className="text-[16px] leading-[26px] text-[#CFC3D3] sm:text-[16.5px] sm:leading-[27.23px]">
            Clear limits, shown up front rather than hidden in small print.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[21.75px] border border-[#B4965A]/50 p-[26px] xl:p-[30px]">
            <BoundaryScaleIcon />
            <p className="text-[16px] leading-[1.5] tracking-[-0.01em] text-white sm:text-[17px] xl:text-[18.5px]">
              <span className="lg:whitespace-nowrap">Zoiko Markets is a specialist holding company — not a</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              <span className="lg:whitespace-nowrap">broker-dealer, adviser, trading venue, bank or custodian.</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              <span className="lg:whitespace-nowrap">Nothing on this page is an offer of trading, brokerage,</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              clearing, custody, banking or investment advice.
            </p>
          </div>

          <ul className="border-t border-white/20">
            {BOUNDARY_LIST_ITEMS.map((item, index) => (
              <li
                key={item.title}
                className="flex items-start gap-[22px] border-b border-white/12 py-[16px]"
              >
                <span className="pt-[3px]">
                  <BoundaryItemIcon index={index} />
                </span>
                <div className="flex flex-col">
                  <h3 className="text-[15px] font-medium leading-[1.65] text-white">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#D9CFDC]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
