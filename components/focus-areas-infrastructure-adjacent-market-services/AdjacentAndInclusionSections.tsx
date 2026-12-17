import React from 'react';
import { AdjacentMiddleRingSvg, InclusionShieldIcon } from './icons';
import { ADJACENT_SWATCH_LEGEND, INCLUSION_CRITERIA } from './data';
import { ResponsiveLines, SectionHeader } from './ui';

function AdjacentZonesDiagram() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[560px] select-none"
      role="img"
      aria-label="Three rings: core markets mandate at the center, adjacent services in the middle ring, unrelated services outside and not pursued."
    >
      {/* Outer dashed boundary */}
      <div className="absolute inset-[3.26%] rounded-full border-[1.22px] border-dashed border-[#A9AEA9]" />

      {/* Outer text */}
      <p className="absolute left-1/2 top-[5.43%] w-full -translate-x-1/2 text-center text-[11px] text-[#5F6863] sm:text-[13.39px]">
        Unrelated services — not pursued
      </p>

      {/* Middle diagonally striped ring */}
      <div className="absolute inset-[17.39%]">
        <AdjacentMiddleRingSvg className="h-full w-full" />
      </div>

      {/* Middle pill label */}
      <div className="absolute left-1/2 top-[22.61%] flex h-[31.65px] -translate-x-1/2 items-center justify-center rounded-full border-[1.22px] border-[#B4965A] bg-white px-[14px] text-[12px] font-bold text-[#8A6E35] whitespace-nowrap sm:text-[14px]">
        Adjacent services
      </div>

      {/* Core dark plum circle */}
      <div className="absolute inset-[31.30%] flex flex-col items-center justify-center rounded-full bg-[#34243D] text-center">
        <span className="text-[15px] font-bold text-white sm:text-[17.04px]">Core</span>
        <span className="mt-[2px] text-[11.5px] text-[#E8D9B5] sm:text-[13.39px]">
          markets mandate
        </span>
      </div>
    </div>
  );
}

export function WhatAdjacentMeansSection() {
  return (
    <section
      id="what-adjacent-means"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-white px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="01 · What “adjacent” means"
          titleLines={['Close to the core — by', 'design']}
          subtitleLines={[
            'Adjacent services sit next to the markets mandate. They are developed',
            'selectively, only where they make the estate stronger.',
          ]}
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[56px]">
          <AdjacentZonesDiagram />

          <div className="flex flex-col gap-[16px]">
            <p className="text-[16.5px] leading-[1.6] tracking-[-0.01em] text-[#1F2925] xl:text-[20px] xl:leading-[1.65]">
              <span className="lg:whitespace-nowrap">Zoiko Markets builds, owns, governs and scales businesses</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              <span className="lg:whitespace-nowrap">across market intelligence, financial data and market</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              <span className="lg:whitespace-nowrap">infrastructure. Adjacent market services are listed among its</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              portfolio interests.
            </p>
            <p className="text-[14.5px] leading-[24px] text-[#3C4641] xl:text-[17px] xl:leading-[28.05px]">
              <span className="lg:whitespace-nowrap">“Adjacent” means related to that core and useful to it — not a reason</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              <span className="lg:whitespace-nowrap">to build unrelated services. Anything new has to earn its place</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              through the same admission criteria as every other portfolio decision.
            </p>

            <ul className="flex flex-col gap-[10px] pt-[6px]">
              {ADJACENT_SWATCH_LEGEND.map((item) => (
                <li key={item.title} className="flex items-start gap-[12px]">
                  <span className="pt-[6px]">
                    {item.kind === 'solid' && (
                      <span className="block h-[12px] w-[12px] border border-[#34243D] bg-[#34243D]" />
                    )}
                    {item.kind === 'striped' && (
                      <span
                        className="block h-[12px] w-[12px] border border-[#B4965A]"
                        style={{
                          background:
                            'linear-gradient(45deg, rgba(180,150,90,1) 0%, rgba(180,150,90,1) 14%, rgba(180,150,90,0) 14%, rgba(180,150,90,0) 35%, rgba(180,150,90,1) 35%, rgba(180,150,90,1) 49%, rgba(180,150,90,0) 49%, rgba(180,150,90,0) 71%, rgba(180,150,90,1) 71%, rgba(180,150,90,1) 85%, rgba(180,150,90,0) 85%, rgba(180,150,90,0) 100%)',
                        }}
                      />
                    )}
                    {item.kind === 'dashed' && (
                      <span className="block h-[12px] w-[12px] border border-dashed border-[#A9AEA9]" />
                    )}
                  </span>
                  <p className="text-[13.5px] leading-[1.6] text-[#1F2925] xl:text-[15px] xl:leading-[1.65]">
                    <strong className="font-bold">{item.title}</strong>
                    <ResponsiveLines lines={item.lines} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InclusionTestSection() {
  return (
    <section
      id="inclusion-test"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-[#F7F8F3] px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto max-w-[1240px] lg:px-[32px]">
        <SectionHeader
          eyebrow="02 · Inclusion test"
          titleLines={['Eight tests before anything', 'is public']}
          subtitleLines={[
            'Every candidate is assessed against the same eight portfolio admission',
            'criteria — then needs formal corporate approval.',
          ]}
        />

        <div className="mt-[44px] grid grid-cols-1 border-l border-t border-l-[#DCDED9] border-t-[#1F2925] sm:grid-cols-2 lg:grid-cols-4">
          {INCLUSION_CRITERIA.map((item) => (
            <div
              key={item.number}
              className="relative flex min-h-[195.5px] flex-col border-b border-r border-[#DCDED9] bg-white px-[24px] pb-[30.9px] pt-[32px]"
            >
              <span
                className="absolute right-[22px] top-[22px] h-[20px] w-[20px] rounded-full border border-[#B4965A]"
                aria-hidden="true"
              />
              <span className="text-[13px] font-medium tracking-[0.08em] text-[#8A6E35]">
                {item.number}
              </span>
              <h3 className="mt-[24px] text-[19px] font-medium leading-[1.65] tracking-[-0.015em] text-[#1F2925]">
                {item.title}
              </h3>
              <p className="mt-[5px] text-[14px] leading-[1.65] text-[#5F6863]">
                <ResponsiveLines lines={item.lines} />
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 bg-[#34243D] px-[24px] py-[20px]">
          <div className="flex items-center gap-[10px]">
            <InclusionShieldIcon />
            <span className="text-[15px] font-medium leading-[1.65] text-white">
              All eight criteria, plus formal corporate approval.
            </span>
          </div>
          <span className="text-[15px] leading-[1.65] text-[#CFC3D3]">
            Passing some isn’t enough.
          </span>
        </div>
      </div>
    </section>
  );
}
