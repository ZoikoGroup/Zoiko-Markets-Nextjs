'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  EVIDENCE_DATA,
  INDEPENDENCE_DATA,
  LOCAL_MARKETS_DATA,
  PRACTICE_SCENARIOS,
} from './data';
import {
  EvidenceIcon,
  GreenCheckIcon,
  InfoCircleIcon,
  LocalMarketIcon,
  PlumShieldIcon,
} from './icons';

export function LocalMarketsSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-white px-6 py-16 md:px-12 lg:px-[100px] lg:py-[96px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {LOCAL_MARKETS_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {LOCAL_MARKETS_DATA.heading}
        </h2>

        <div className="flex flex-col gap-[56px] pt-[33px]">
          <div className="grid grid-cols-1 border border-[#DCDED9] bg-white lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)]">
            <div className="relative h-[260px] w-full overflow-hidden bg-[linear-gradient(159deg,#34243D_0%,#08111F_100%)] lg:h-[355.73px]">
              <Image
                src={LOCAL_MARKETS_DATA.skylineImage}
                alt={LOCAL_MARKETS_DATA.skylineAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 528px"
                className="object-cover grayscale contrast-[1.05] opacity-[0.80]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(159deg,rgba(52,36,61,0.42)_0%,rgba(8,17,31,0.30)_100%)]" />
            </div>

            <div className="flex flex-col gap-[18px] p-6 lg:p-[36px]">
              <h3 className="text-[26px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                {LOCAL_MARKETS_DATA.requirementsHeading}
              </h3>

              <div className="flex flex-col gap-[12px]">
                {LOCAL_MARKETS_DATA.requirements.map((item) => (
                  <div key={item.title} className="flex items-start gap-[26px]">
                    <span className="mt-[2px] inline-flex shrink-0">
                      <LocalMarketIcon name={item.icon} />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[14.5px] font-semibold leading-[23.93px] text-[#5F6863]">
                        {item.title}
                      </span>
                      <span className="text-[14.5px] font-normal leading-[23.93px] text-[#5F6863]">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-l-2 border-[#B4965A] bg-[#FBF6EC] px-[16px] py-[13.5px]">
                <p className="text-[14px] font-normal leading-[1.65em] text-[#1F2925]">
                  {LOCAL_MARKETS_DATA.priorityNote}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-[40px] lg:grid-cols-2">
            <div className="flex flex-col gap-[8px]">
              <h3 className="text-[26px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                {LOCAL_MARKETS_DATA.growthHeading}
              </h3>
              <p className="text-[16px] font-normal leading-[1.65em] text-[#5F6863]">
                {LOCAL_MARKETS_DATA.growthSubtitle}
              </p>

              <div className="pt-[14px]">
                <div className="relative h-[240px] w-full overflow-hidden bg-[linear-gradient(166deg,#34243D_0%,#08111F_100%)]">
                  <Image
                    src={LOCAL_MARKETS_DATA.collaborationImage}
                    alt={LOCAL_MARKETS_DATA.collaborationAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 568px"
                    className="object-cover grayscale contrast-[1.05] opacity-[0.80]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(166deg,rgba(52,36,61,0.42)_0%,rgba(8,17,31,0.30)_100%)]" />
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-[10px] pt-0 lg:pt-[20px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F5A3F]">
                Coordination benefits
              </p>
              <div className="flex flex-col gap-[8px]">
                {LOCAL_MARKETS_DATA.coordinationBenefits.map((text) => (
                  <div key={text} className="flex items-center gap-[10px]">
                    <span className="inline-flex shrink-0">
                      <GreenCheckIcon />
                    </span>
                    <span className="text-[15px] font-normal leading-[1.65em] text-[#1F2925]">
                      {text}
                    </span>
                  </div>
                ))}
              </div>

              <p className="pt-[10px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#34243D]">
                Anti-bottleneck safeguards
              </p>
              <div className="flex flex-col gap-[8px]">
                {LOCAL_MARKETS_DATA.antiBottleneckSafeguards.map((text) => (
                  <div key={text} className="flex items-center gap-[10px]">
                    <span className="inline-flex shrink-0">
                      <PlumShieldIcon />
                    </span>
                    <span className="text-[15px] font-normal leading-[1.65em] text-[#1F2925]">
                      {text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InPracticeSection() {
  const [activeId, setActiveId] = useState<string>(PRACTICE_SCENARIOS[0].id);
  const scenario =
    PRACTICE_SCENARIOS.find((item) => item.id === activeId) ??
    PRACTICE_SCENARIOS[0];

  return (
    <section
      id="in-practice"
      className="w-full border-b border-[#08111F] bg-[#08111F] px-6 py-12 md:px-12 lg:min-h-[680px] lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
          In practice
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-white lg:text-[46px]">
          Three illustrative scenarios
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#AEB7C2]">
          Specimen decisions showing how responsibilities connect — not real cases.
        </p>

        <div className="flex flex-col pt-[33px]">
          <div
            role="tablist"
            aria-label="Scenarios"
            className="flex flex-wrap gap-[6px] border-b border-white/20"
          >
            {PRACTICE_SCENARIOS.map((item) => {
              const isSelected = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  suppressHydrationWarning
                  onClick={() => setActiveId(item.id)}
                  className={`border-b-2 px-[18px] py-[14px] text-center text-[15px] font-medium transition ${
                    isSelected
                      ? 'border-[#B4965A] text-white'
                      : 'border-transparent text-[#AEB7C2] hover:text-white'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-1 gap-[32px] pt-[30px] lg:grid-cols-[minmax(0,0.80fr)_minmax(0,1.20fr)]"
          >
            <div className="relative h-[260px] w-full overflow-hidden bg-[linear-gradient(158deg,#34243D_0%,#08111F_100%)] lg:h-[326.03px]">
              <Image
                src={scenario.image}
                alt={scenario.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 458px"
                className="object-cover grayscale contrast-[1.05] opacity-[0.82]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(158deg,rgba(52,36,61,0.42)_0%,rgba(8,17,31,0.28)_100%)]" />
            </div>

            <div className="flex flex-col gap-[10px] pb-[26.69px] pt-[3px]">
              <span className="inline-flex w-fit rounded-[2px] border border-[rgba(232,217,181,0.5)] px-[10px] py-[5px] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E8D9B5]">
                {scenario.badge}
              </span>
              <h3 className="pt-[4px] text-[26px] font-medium leading-[1.12em] tracking-[-0.025em] text-white">
                {scenario.title}
              </h3>
              <p className="text-[16px] font-normal leading-[1.65em] text-[#C9D0D8]">
                {scenario.summary}
              </p>

              <div className="flex flex-col gap-[10px] pt-[8px]">
                {scenario.rows.map((row) => (
                  <div
                    key={row.role}
                    className="flex flex-col gap-2 border border-white/[0.14] px-[14px] py-[12px] sm:flex-row sm:items-start sm:gap-[14px]"
                  >
                    <span
                      className={`w-[120px] shrink-0 whitespace-pre-line text-[11px] font-semibold uppercase tracking-[0.12em] ${row.roleColorClass}`}
                    >
                      {row.role}
                    </span>
                    <span className="flex-1 text-[14.5px] font-normal leading-[23.93px] text-[#C9D0D8]">
                      {row.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IndependenceSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-[#F7F8F3] px-6 py-16 md:px-12 lg:px-[100px] lg:py-[96px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {INDEPENDENCE_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {INDEPENDENCE_DATA.heading}
        </h2>

        <div className="flex flex-col gap-[16px] pt-[33px]">
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            {INDEPENDENCE_DATA.cards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col border border-[#DCDED9] bg-white"
              >
                <div className="relative h-[150px] w-full overflow-hidden bg-[linear-gradient(163deg,#34243D_0%,#08111F_100%)]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 282px"
                    className="object-cover grayscale contrast-[1.05] opacity-[0.82]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(163deg,rgba(52,36,61,0.42)_0%,rgba(8,17,31,0.28)_100%)]" />
                </div>

                <div className="flex flex-col gap-[6px] p-[20px] pt-[19px]">
                  <h3 className="text-[18px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                    {card.title}
                  </h3>
                  <p className="whitespace-pre-line text-[14px] font-normal leading-[23.09px] text-[#5F6863]">
                    {card.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-center gap-[10px]">
            <InfoCircleIcon color="#8A6E35" />
            <p className="text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
              {INDEPENDENCE_DATA.footnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EvidenceSection() {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#34243D] bg-[#34243D] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={EVIDENCE_DATA.bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.16]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(52, 36, 61, 0.92) 25%, rgba(52, 36, 61, 0) 75%, rgba(52, 36, 61, 0.92) 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
          {EVIDENCE_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-white lg:text-[46px]">
          {EVIDENCE_DATA.heading}
        </h2>

        <div className="flex flex-col gap-[28px] pt-[33px]">
          <div className="grid grid-cols-1 border-t border-white/30 lg:grid-cols-3">
            {EVIDENCE_DATA.columns.map((col, idx) => (
              <div
                key={col.title}
                className={`flex flex-col pt-[26px] ${
                  idx > 0
                    ? 'border-t border-white/[0.14] lg:border-l lg:border-t-0 lg:px-[26px]'
                    : 'lg:pr-[26px]'
                } pb-[8px] lg:pb-[1px]`}
              >
                <div className="mb-[17.89px]">
                  <EvidenceIcon name={col.icon} />
                </div>
                <h3 className="text-[19px] font-medium leading-[1.65em] text-white">
                  {col.title}
                </h3>
                <p className="mt-[1.5px] text-[14.5px] font-normal leading-[23.93px] text-[#D9CFDC]">
                  {col.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="border border-[rgba(180,150,90,0.5)] px-[18px] py-[16px]">
            <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.93px] text-[#E8D9B5]">
              {EVIDENCE_DATA.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
