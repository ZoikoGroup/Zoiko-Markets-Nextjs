import Image from 'next/image';
import React from 'react';
import { DEPENDENCY_GROUPS, PATHWAY_CARDS } from './data';
import { CheckSmallIcon, CpuChipIcon, NetworkNodesIcon } from './icons';
import { EyebrowLabel, SectionContainer, SectionNote } from './ui';

export function PathwaysAndDependenciesSection() {
  return (
    <>
      {/* FM-09 INTELLIGENCE & DATA PATHWAYS */}
      <section id="intelligence-data-pathways" className="bg-white py-[112px]">
        <SectionContainer className="flex flex-col gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px] pt-[6.1px]">
              <EyebrowLabel text="Intelligence & Data" tone="light" />
              <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Five focus areas in this group
              </h2>
            </div>
            <div>
              <p className="whitespace-pre-line text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
                {
                  "Financial Markets comes first. The other four will each have their\nown page; until those are published, they're shown here as\ndescriptions rather than links."
                }
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
            {PATHWAY_CARDS.map((card) =>
              card.featured ? (
                <article
                  key={card.num}
                  className="flex flex-col overflow-hidden rounded-[18px] border border-[#34243D] bg-[#34243D]"
                  style={{
                    boxShadow: '0px 24px 60px -28px rgba(52, 36, 61, 0.35)',
                  }}
                >
                  <div className="relative h-[220px] w-full shrink-0 overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 310px"
                      className="object-cover"
                    />
                    <span className="absolute top-[12px] left-[12px] rounded-full bg-[rgba(255,255,255,0.92)] px-[10px] py-[4px] text-[12.5px] font-bold leading-[1.6em] text-[#34243D]">
                      {card.num}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-[7.6px] p-[20px]">
                    <div>
                      <span className="inline-flex items-center gap-[6px] rounded-full bg-[#B4965A] px-[10px] py-[3.5px] text-[12px] font-semibold leading-[1.6em] text-[#150C1B]">
                        <CheckSmallIcon className="h-[14px] w-[14px] text-[#150C1B]" />
                        <span>You&apos;re here</span>
                      </span>
                    </div>
                    <h3 className="text-[24px] font-semibold leading-[1.3em] tracking-[-0.02em] text-white">
                      {card.title}
                    </h3>
                    <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-[rgba(255,255,255,0.8)]">
                      {card.description}
                    </p>
                  </div>
                </article>
              ) : (
                <article
                  key={card.num}
                  className="flex flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white pb-[24px]"
                >
                  <div className="relative h-[170px] w-full shrink-0 overflow-hidden bg-white">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 220px"
                      className="object-cover opacity-[0.85]"
                    />
                    <span className="absolute top-[12px] left-[12px] rounded-full bg-[rgba(255,255,255,0.92)] px-[10px] py-[4px] text-[12.5px] font-bold leading-[1.6em] text-[#34243D]">
                      {card.num}
                    </span>
                  </div>
                  <div className="flex flex-col gap-[8px] p-[20px]">
                    <div>
                      <span className="inline-block rounded-full border border-[#DDD3E3] px-[10px] py-[2px] text-[12px] font-semibold italic leading-[1.6em] text-[#6B6372]">
                        Page in preparation
                      </span>
                    </div>
                    <h3 className="whitespace-pre-line text-[18px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                      {card.title}
                    </h3>
                    <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                      {card.description}
                    </p>
                  </div>
                </article>
              )
            )}
          </div>
        </SectionContainer>
      </section>

      {/* FM-10 CROSS-DOMAIN DEPENDENCIES */}
      <section id="cross-domain-dependencies" className="bg-[#F7F3F8] py-[112px]">
        <SectionContainer className="flex flex-col gap-[28px]">
          <div className="mx-auto flex flex-col items-center gap-[15px] pt-[6.1px] text-center">
            <EyebrowLabel text="Beyond intelligence and data" tone="light" centered />
            <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-nowrap">
              Where technology and infrastructure come in
            </h2>
            <p className="max-w-[720px] whitespace-pre-line text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
              {
                'Market information depends on the software and shared systems around it. These\nare short topic summaries; each has its own page in preparation.'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[24px] pt-[28px] lg:grid-cols-2">
            {DEPENDENCY_GROUPS.map((group) => (
              <article
                key={group.id}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[230px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={group.image}
                    alt={group.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 588px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(30, 18, 38, 0.1) 0%, rgba(30, 18, 38, 0.85) 100%)',
                    }}
                  />
                  <div className="absolute bottom-[28px] left-[28px] flex items-center gap-[12px]">
                    <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#B4965A] text-[#150C1B]">
                      {group.icon === 'cpu' ? (
                        <CpuChipIcon className="h-[22px] w-[22px]" />
                      ) : (
                        <NetworkNodesIcon className="h-[22px] w-[22px]" />
                      )}
                    </div>
                    <h3 className="text-[26px] font-bold leading-[1.3em] tracking-[-0.02em] text-white">
                      {group.title}
                    </h3>
                  </div>
                </div>

                <div className="divide-y divide-[#E7E1E9] px-[28px] pt-[8px] pb-[20px]">
                  {group.items.map((item) => (
                    <div key={item.title} className="flex flex-col gap-[3px] py-[16px]">
                      <h4 className="text-[16.5px] font-bold leading-[1.6em] text-[#1D1722]">
                        {item.title}
                      </h4>
                      <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-[#6B6372]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <SectionNote
            text="Summaries describe topics. They don't claim platform integrations or live exchange, counterparty or venue connections."
            tone="light"
          />
        </SectionContainer>
      </section>
    </>
  );
}
