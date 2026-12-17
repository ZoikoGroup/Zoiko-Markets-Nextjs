import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { ECOSYSTEM_COLUMNS, FRICTION_ITEMS } from './data';
import {
  ArrowRightIcon,
  BalanceScalesIcon,
  BuildingIcon,
  CpuChipIcon,
  DocumentLinesIcon,
  GavelIcon,
  LayersStackIcon,
  MagnifierIcon,
  NetworkNodesIcon,
  TargetBullseyeIcon,
} from './icons';
import { EyebrowLabel, SectionContainer, SectionNote } from './ui';

function renderEcosystemIcon(
  id: 'issuers' | 'public' | 'providers' | 'institutions' | 'venues' | 'tech' | 'researchers' | 'decisions'
) {
  switch (id) {
    case 'issuers':
      return <BuildingIcon className="h-[22px] w-[22px] text-[#34243D]" />;
    case 'public':
      return <DocumentLinesIcon className="h-[22px] w-[22px] text-[#34243D]" />;
    case 'providers':
      return <LayersStackIcon className="h-[22px] w-[22px] text-[#34243D]" />;
    case 'institutions':
      return <BalanceScalesIcon className="h-[22px] w-[22px] text-[#34243D]" />;
    case 'venues':
      return <NetworkNodesIcon className="h-[22px] w-[22px] text-[#34243D]" />;
    case 'tech':
      return <CpuChipIcon className="h-[22px] w-[22px] text-[#34243D]" />;
    case 'researchers':
      return <MagnifierIcon className="h-[22px] w-[22px] text-[#34243D]" />;
    case 'decisions':
      return <TargetBullseyeIcon className="h-[22px] w-[22px] text-[#34243D]" />;
  }
}

export function EcosystemAndFrictionSection() {
  return (
    <>
      {/* FM-05 MARKET ECOSYSTEM */}
      <section id="market-ecosystem" className="bg-white pt-[112px]">
        <SectionContainer className="flex flex-col gap-[28px]">
          {/* Top 2-column intro */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[64px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.1px]">
              <EyebrowLabel text="The market ecosystem" tone="light" />
              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                {'Who creates, connects and\nuses market information'}
              </h2>
              <p className="whitespace-pre-line pt-[1.7px] pb-[0.6px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
                {
                  'Markets run on information that passes between many kinds of\norganization. These are generic roles, shown to explain dependencies,\nnot a list of clients, partners or connected venues.'
                }
              </p>
            </div>

            <figure
              className="relative h-[300px] w-full overflow-hidden rounded-[18px] bg-white lg:h-[319.48px]"
              style={{
                boxShadow: '0px 24px 60px -28px rgba(52, 36, 61, 0.35)',
              }}
            >
              <Image
                src="/images/financial-markets/ecosystem-map.webp"
                alt="A paper map spread on a table with field notes, a pencil and a camera lens"
                fill
                sizes="(max-width: 1024px) 100vw, 510px"
                className="object-cover"
              />
              <figcaption className="absolute bottom-[16px] left-[16px] right-[16px] rounded-[12px] bg-[rgba(30,18,38,0.82)] px-[16px] py-[11px] backdrop-blur-[6px] sm:right-auto">
                <span className="text-[14px] font-medium leading-[1.6em] text-white">
                  Mapping who depends on whom comes before building anything.
                </span>
              </figcaption>
            </figure>
          </div>

          {/* 3-Column Flow Diagram Card */}
          <div
            className="relative overflow-hidden rounded-[24px] border border-[#E7E1E9] px-5 pt-10 pb-8 sm:px-[36px] sm:pt-[64px] sm:pb-[36px]"
            style={{
              background:
                'linear-gradient(180deg, rgba(247, 243, 248, 1) 0%, rgba(255, 255, 255, 1) 100%)',
            }}
          >
            {/* Subtle desktop connector lines SVG */}
            <div className="pointer-events-none absolute top-[65px] left-[37px] right-[37px] hidden h-[321px] lg:block">
              <Image
                src="/images/financial-markets/ecosystem-lines.svg"
                alt=""
                fill
                className="object-contain"
              />
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-[60px]">
              {ECOSYSTEM_COLUMNS.map((col) => (
                <div key={col.step} className="flex flex-col gap-[12px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#34243D] text-[13px] font-bold leading-[1.3em] tracking-[-0.0231em] text-[#D7C08F]">
                      {col.step}
                    </span>
                    <h3 className="text-[15px] font-bold leading-[1.3em] tracking-[-0.02em] text-[#34243D]">
                      {col.heading}
                    </h3>
                  </div>

                  <ul className="flex flex-col gap-[12px] pt-[4px]">
                    {col.items.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-center gap-[14px] rounded-[14px] border border-[#E7E1E9] bg-white p-[16px]"
                        style={{
                          boxShadow: '0px 10px 30px -18px rgba(52, 36, 61, 0.35)',
                        }}
                      >
                        <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#F7F3F8]">
                          {renderEcosystemIcon(item.id)}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[15.5px] font-bold leading-[1.6em] text-[#1D1722]">
                            {item.title}
                          </div>
                          <div className="text-[13.5px] font-normal leading-[1.6em] text-[#6B6372]">
                            {item.subtitle}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {col.hasRegulatorCallout && (
                    <div className="flex items-center gap-[10px] rounded-[14px] border border-dashed border-[#DDD3E3] px-[16px] py-[14px]">
                      <GavelIcon className="h-[18px] w-[18px] shrink-0 text-[#7A6230]" />
                      <span className="text-[14px] font-medium leading-[1.5] text-[#34243D]">
                        Regulators set rules across every stage.
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <SectionNote
            text="Connecting lines show conceptual flow only. No provider logos, live connections or market coverage are implied."
            tone="light"
            align="start"
          />
        </SectionContainer>
      </section>

      {/* FM-06 STRUCTURAL FRICTION */}
      <section className="bg-[#FBF9F5] pt-[112px] pb-[112px] lg:pt-[224px]">
        <SectionContainer className="flex flex-col gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15.15px] pt-[6.1px]">
              <EyebrowLabel text="Structural friction" tone="light" />
              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                {'Five problems that slow\ngood market work'}
              </h2>
            </div>
            <div>
              <p className="whitespace-pre-line text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
                {
                  'Each one is described in plain terms: the problem, what it costs the\npeople involved, and the design response we focus on. These are\nqualitative observations, not measured industry results.'
                }
              </p>
            </div>
          </div>

          {/* 3x2 Grid: 5 Cards + 6th Summary Dark Card */}
          <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
            {FRICTION_ITEMS.map((item) => (
              <article
                key={item.num}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[200px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 384px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(30, 18, 38, 0) 50%, rgba(30, 18, 38, 0.55) 100%)',
                    }}
                  />
                  <span className="absolute bottom-[13px] left-[18px] text-[34px] font-extrabold leading-[1.6em] tracking-[-0.03em] text-white">
                    {item.num}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-[14px] px-[26px] pt-[24px] pb-[26px]">
                  <h3 className="text-[21px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                    {item.title}
                  </h3>

                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                      PROBLEM
                    </span>
                    <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#4B4452]">
                      {item.problem}
                    </p>
                  </div>

                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                      WHAT IT COSTS
                    </span>
                    <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#4B4452]">
                      {item.cost}
                    </p>
                  </div>

                  <div className="mt-auto rounded-[12px] border-l-[3px] border-l-[#B4965A] bg-[#F7F3F8] px-[14px] py-[12px]">
                    <div className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#7A6230]">
                      DESIGN RESPONSE
                    </div>
                    <p className="whitespace-pre-line pt-[2px] text-[15px] font-medium leading-[1.6em] text-[#1D1722]">
                      {item.response}
                    </p>
                  </div>
                </div>
              </article>
            ))}

            {/* 6th Card: Dark Thesis Summary Card */}
            <article
              className="flex flex-col justify-end gap-[24px] rounded-[18px] p-[32px]"
              style={{
                background:
                  'linear-gradient(141deg, rgba(52, 36, 61, 1) 0%, rgba(30, 18, 38, 1) 100%)',
              }}
            >
              <p className="whitespace-pre-line text-[22px] font-semibold leading-[29.69px] tracking-[-0.01em] text-white">
                {
                  'Each design response\ndepends on one idea:\ninformation should keep its\nhistory from source to\ndecision.'
                }
              </p>
              <div>
                <Link
                  href="#source-to-decision"
                  className="inline-flex items-center gap-[8px] border-b-2 border-[#D7C08F] pb-[5px] text-[16px] font-semibold leading-[1.6em] text-white transition-opacity hover:opacity-85"
                >
                  <span>See the information lifecycle</span>
                  <ArrowRightIcon className="h-[18px] w-[18px] text-white" />
                </Link>
              </div>
            </article>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
