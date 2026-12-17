'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import {
  EDITORIAL_CLAIMS_TABLE,
  FAQ_ITEMS,
  RELATED_READING_ITEMS,
} from './data';
import {
  ArrowDownIcon,
  PlusIcon,
  ShieldCheckGoldIcon,
} from './icons';
import { EyebrowLabel, SectionContainer, StatusPill } from './ui';

export function ActionFaqAndTrailSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* FM-17 ACTION PANEL */}
      <section className="relative overflow-hidden bg-[#1E1226] py-[104px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/financial-markets/action-bg.webp"
            alt=""
            fill
            sizes="1440px"
            className="object-cover opacity-[0.9]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(21, 12, 27, 0.94) 25%, rgba(21, 12, 27, 0.55) 60%, rgba(52, 36, 61, 0.25) 100%)',
            }}
          />
        </div>

        <SectionContainer className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[12.9px] pt-[6.1px]">
              <EyebrowLabel text="Keep exploring" tone="dark" />
              <h2 className="pt-[3.1px] text-[36px] font-bold leading-[1.15em] tracking-[-0.02em] text-white sm:text-[48px]">
                Follow the information further
              </h2>
              <p className="max-w-[576px] whitespace-pre-line text-[17px] font-normal leading-[1.6em] text-[rgba(255,255,255,0.8)] lg:text-[18px]">
                {
                  'Start with the five Intelligence & Data areas, then the technology\nand infrastructure topics around them.'
                }
              </p>
            </div>

            <div className="flex flex-col items-start gap-[18px]">
              <Link
                href="#intelligence-data-pathways"
                className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] py-[18px] text-[16.5px] font-semibold leading-[1.2em] text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
              >
                <span>Explore the focus areas</span>
                <ArrowDownIcon className="h-[18px] w-[18px] text-[#34243D]" />
              </Link>

              <div className="flex items-start gap-[10px]">
                <ShieldCheckGoldIcon className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#D7C08F]" />
                <p className="whitespace-pre-line text-[17px] font-normal leading-[1.6em] text-[rgba(255,255,255,0.72)] lg:text-[18px]">
                  {
                    'Educational content from a holding company. No\ntrading, brokerage or investment advice.'
                  }
                </p>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* FM-18 FAQ */}
      <section className="bg-white pt-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.1px]">
              <EyebrowLabel text="Direct answers" tone="light" />
              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                {'Financial Markets,\nanswered'}
              </h2>
              <p className="whitespace-pre-line pt-[1.8px] pb-[0.7px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
                {
                  'Short, plain answers to the questions institutions ask\nmost.'
                }
              </p>
            </div>

            <div className="flex flex-col gap-[12px]">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-[14px] border bg-white transition-shadow ${
                      isOpen
                        ? 'border-[#DDD3E3]'
                        : 'border-[#E7E1E9] hover:border-[#DDD3E3]'
                    }`}
                    style={
                      isOpen
                        ? {
                            boxShadow: '0px 10px 30px -18px rgba(52, 36, 61, 0.35)',
                          }
                        : undefined
                    }
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex min-h-[78px] w-full cursor-pointer items-center justify-between gap-4 px-[24px] py-[16px] text-left"
                    >
                      <span className="text-[17px] font-semibold leading-[1.6em] text-[#1D1722]">
                        {faq.question}
                      </span>

                      <span
                        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? 'bg-[#34243D] text-white'
                            : 'bg-[#F7F3F8] text-[#34243D]'
                        }`}
                      >
                        <PlusIcon
                          className={`h-[18px] w-[18px] transition-transform duration-200 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-[24px] pb-[22.9px]">
                        <p className="whitespace-pre-line text-[15.5px] font-normal leading-[1.6em] text-[#4B4452]">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* FM-18 RELATED PATHWAYS */}
      <section className="bg-white pt-[112px] lg:pt-[208px]">
        <SectionContainer className="flex flex-col gap-[28px]">
          <h2 className="text-[28px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722]">
            Related reading
          </h2>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_READING_ITEMS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white pb-[20px] transition-colors hover:border-[#B4965A]"
              >
                <div className="relative mb-[18px] h-[150px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 286px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-[4px] px-[20px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#7A6230]">
                    {item.eyebrow}
                  </span>
                  <h3 className="whitespace-pre-line pt-[2px] text-[17px] font-bold leading-[1.45] text-[#1D1722]">
                    {item.title}
                  </h3>
                  <p className="pt-[2px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* FM-19 SOURCES & EDITORIAL TRAIL */}
      <section className="mt-[96px] border-t border-[#E7E1E9] bg-[#FBF9F5] pt-[112px] pb-[96px] lg:pt-[168px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-[64px]">
            {/* Left Vertical Editorial Photo */}
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px]"
              style={{
                boxShadow: '0px 10px 30px -18px rgba(52, 36, 61, 0.35)',
              }}
            >
              <Image
                src="/images/financial-markets/editorial-trail.webp"
                alt="A person writing in a notebook at a desk beside a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
            </div>

            {/* Right Metadata + Claim Source Table */}
            <div className="flex flex-col gap-[16px] pt-[6.1px]">
              <EyebrowLabel text="Sources and editorial trail" tone="light" />
              <h2 className="text-[30px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[34px]">
                Where this page&apos;s claims come from
              </h2>

              {/* 2x2 Status Cards */}
              <div className="grid grid-cols-1 gap-[12px] pt-[8px] sm:grid-cols-2">
                <div className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                    STATUS
                  </span>
                  <div>
                    <StatusPill
                      label="Draft, not approved for publication"
                      variant="draft"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                    LAST REVIEWED
                  </span>
                  <span className="text-[15px] font-medium leading-[1.6em] text-[#1D1722]">
                    Not yet reviewed
                  </span>
                </div>

                <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                    EDITORIAL OWNER
                  </span>
                  <span className="text-[15px] font-medium leading-[1.6em] text-[#1D1722]">
                    To be named before release
                  </span>
                </div>

                <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                    CORRECTIONS
                  </span>
                  <span className="whitespace-pre-line text-[15px] font-medium leading-[1.6em] text-[#1D1722]">
                    {"A correction channel will be listed once it's\nstaffed"}
                  </span>
                </div>
              </div>

              {/* Claim / Source / State Table */}
              <div className="mt-[12px] overflow-x-auto rounded-[14px] border border-[#E7E1E9] bg-white">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#34243D] text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-[#E9DBB9]">
                      <th className="w-[47.5%] px-[16px] py-[11.6px]">Claim</th>
                      <th className="w-[29.7%] px-[16px] py-[11.6px]">Source</th>
                      <th className="w-[22.8%] px-[16px] py-[11.6px]">State</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E7E1E9]">
                    {EDITORIAL_CLAIMS_TABLE.map((row) => (
                      <tr key={row.claim} className="align-top">
                        <td className="whitespace-pre-line px-[16px] py-[13px] text-[14.5px] leading-[23.2px] text-[#1D1722]">
                          {row.claim}
                        </td>
                        <td className="whitespace-pre-line px-[16px] py-[13px] text-[14.5px] leading-[23.2px] text-[#6B6372]">
                          {row.source}
                        </td>
                        <td className="px-[16px] py-[13px]">
                          <StatusPill label={row.stateLabel} variant={row.state} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
