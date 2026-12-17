'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { LIFECYCLE_STAGES, SPECIMEN_TABS, SpecimenStateKey } from './data';
import {
  BanCircleIcon,
  ChainLinkIcon,
  DocumentLinesIcon,
  LayersStackIcon,
  TriangleAlertIcon,
} from './icons';
import { EyebrowLabel, SectionContainer, SectionNote, StatusPill } from './ui';

function renderStageIcon(icon: 'doc' | 'layers' | 'link') {
  const cls = 'h-[22px] w-[22px] text-[rgba(215,192,143,0.7)]';
  switch (icon) {
    case 'doc':
      return <DocumentLinesIcon className={cls} />;
    case 'layers':
      return <LayersStackIcon className={cls} />;
    case 'link':
      return <ChainLinkIcon className={cls} />;
  }
}

export function LifecycleAndSpecimenSection() {
  const [activeState, setActiveState] = useState<SpecimenStateKey>('reviewed');
  const activeTab =
    SPECIMEN_TABS.find((t) => t.key === activeState) ?? SPECIMEN_TABS[2];

  return (
    <>
      {/* FM-07 SOURCE-TO-DECISION LIFECYCLE */}
      <section
        id="source-to-decision"
        className="relative overflow-hidden bg-[#150C1B] py-[112px]"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/financial-markets/lifecycle-bg.webp"
            alt=""
            fill
            sizes="1440px"
            className="object-cover opacity-[0.32]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(21, 12, 27, 1) 0%, rgba(21, 12, 27, 0.7) 50%, rgba(21, 12, 27, 1) 100%)',
            }}
          />
        </div>

        <SectionContainer className="relative z-10 flex flex-col gap-[28px]">
          <div className="mx-auto flex flex-col items-center gap-[15px] pt-[6.1px] text-center">
            <EyebrowLabel text="Source to decision" tone="dark" centered />
            <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-white sm:text-[42px] lg:whitespace-nowrap">
              How market information should travel
            </h2>
            <p className="max-w-[720px] whitespace-pre-line text-[17px] font-normal leading-[1.6em] text-[rgba(255,255,255,0.72)] lg:text-[18px]">
              {
                'An illustrative lifecycle in six stages. Each stage keeps what came before it, so a\ndecision can always be traced back to its source.'
              }
            </p>
          </div>

          {/* 6 Stage Cards with Gradient Connecting Bar */}
          <div className="relative pt-[28px]">
            <div
              className="pointer-events-none absolute top-[50px] left-[72px] right-[72px] hidden h-[2px] lg:block"
              style={{
                background:
                  'linear-gradient(90deg, rgba(180, 150, 90, 1) 0%, rgba(94, 72, 112, 1) 50%, rgba(180, 150, 90, 1) 100%)',
              }}
            />

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-6">
              {LIFECYCLE_STAGES.map((stage) => (
                <article
                  key={stage.step}
                  className={`relative flex flex-col gap-[7.09px] rounded-[16px] border px-[18px] pt-[64px] pb-[24px] backdrop-blur-[6px] ${
                    stage.highlighted
                      ? 'border-[rgba(215,192,143,0.5)] bg-[rgba(180,150,90,0.1)]'
                      : 'border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)]'
                  }`}
                >
                  {/* Step circle */}
                  <div className="absolute top-[1px] left-[19px] flex h-[44px] w-[44px] items-center justify-center rounded-[22px] border-2 border-[#B4965A] bg-[#150C1B] text-[16px] font-bold leading-[1.6em] text-[#D7C08F]">
                    {stage.step}
                  </div>
                  {/* Top-right icon */}
                  <div className="absolute top-[13px] right-[18px]">
                    {renderStageIcon(stage.icon)}
                  </div>

                  <h3 className="text-[17px] font-semibold leading-[1.3em] tracking-[-0.02em] text-white">
                    {stage.title}
                  </h3>
                  <p className="whitespace-pre-line text-[14px] font-normal leading-[22.4px] text-[rgba(255,255,255,0.75)]">
                    {stage.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <SectionNote
            text="Illustrative stages, not a live pipeline. Collected data isn't the same as a verified fact, and nothing here is investment advice."
            tone="dark"
          />
        </SectionContainer>
      </section>

      {/* FM-08 SYNTHETIC PROVENANCE SPECIMEN */}
      <section
        id="provenance-specimen"
        className="relative overflow-hidden py-[112px]"
      >
        {/* Split White left 50% / Right-half Background Image */}
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/financial-markets/specimen-bg.webp"
            alt=""
            fill
            sizes="1440px"
            className="object-cover"
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                'linear-gradient(90deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0) 50%)',
            }}
          />
          <div className="absolute inset-0 bg-white lg:hidden" />
        </div>

        <SectionContainer className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[80px]">
            {/* Left Copy & Open Book Figure */}
            <div className="flex flex-col gap-[15.2px] pt-[6.1px]">
              <EyebrowLabel text="Provenance, in practice" tone="light" />
              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                {'What an evidence record\ncan look like'}
              </h2>
              <p className="whitespace-pre-line pt-[1.6px] pb-[0.6px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
                {
                  'A made-up record that shows the fields worth keeping with every\nitem. Select a state to see what each one means, and why\n"collected" never equals "correct".'
                }
              </p>

              <figure className="pt-[16.8px]">
                <div
                  className="relative h-[320px] w-full overflow-hidden rounded-[18px] sm:h-[350px]"
                  style={{
                    boxShadow: '0px 24px 60px -28px rgba(52, 36, 61, 0.35)',
                  }}
                >
                  <Image
                    src="/images/financial-markets/specimen-book.webp"
                    alt="An open book lit by a string of small warm lights"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-[16px] left-[16px] rounded-[10px] bg-[rgba(30,18,38,0.82)] px-[14px] py-[9px]">
                    <span className="text-[14px] font-medium leading-[1.6em] text-white">
                      Good evidence makes the source easy to see.
                    </span>
                  </figcaption>
                </div>
              </figure>
            </div>

            {/* Right Interactive Evidence Record Card */}
            <div className="flex flex-col gap-[14px]">
              {/* Top Warning Banner */}
              <div className="flex min-h-[41.59px] items-center justify-center gap-[8px] rounded-[10px] bg-[#B4965A] px-4 py-2 text-center">
                <TriangleAlertIcon className="h-4 w-4 shrink-0 text-[#150C1B]" />
                <span className="text-[13.5px] font-bold leading-[1.6em] tracking-[0.02em] text-[#150C1B]">
                  Illustrative example. Not live market data.
                </span>
              </div>

              {/* Main Record Card */}
              <div
                className="relative flex flex-col gap-[12px] overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white p-[20px] sm:p-[28px]"
                style={{
                  boxShadow: '0px 40px 80px -30px rgba(0, 0, 0, 0.65)',
                }}
              >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#E7E1E9] pb-[24px]">
                  <div className="flex flex-col gap-[1.5px]">
                    <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                      RECORD
                    </span>
                    <span className="text-[18px] font-bold leading-[1.6em] tracking-[-0.01em] text-[#1D1722]">
                      EX-0001 · synthetic
                    </span>
                  </div>
                  <StatusPill
                    label={activeTab.badgeText}
                    variant={activeState === 'collected' ? 'strategic' : 'verified'}
                  />
                </div>

                {/* State Tabs */}
                <div
                  role="tablist"
                  aria-label="Record states"
                  className="grid grid-cols-2 gap-[6px] rounded-[14px] bg-[#F7F3F8] p-[5px] sm:grid-cols-4"
                >
                  {SPECIMEN_TABS.map((tab) => {
                    const selected = tab.key === activeState;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveState(tab.key)}
                        className={`flex items-center justify-center gap-[6px] whitespace-nowrap rounded-[10px] px-[8px] py-[10.5px] text-[13px] font-semibold leading-[1.6em] transition-all cursor-pointer xl:text-[13.5px] ${
                          selected
                            ? 'bg-[#34243D] text-white'
                            : 'text-[#5E4870] hover:bg-white/60'
                        }`}
                        style={
                          selected
                            ? {
                                boxShadow: '0px 10px 30px -18px rgba(52, 36, 61, 0.35)',
                              }
                            : undefined
                        }
                      >
                        <span
                          className={`flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full text-[11px] font-semibold leading-[1.6em] ${
                            selected
                              ? 'bg-[#B4965A] text-[#150C1B]'
                              : 'bg-white text-[#34243D]'
                          }`}
                        >
                          {tab.step}
                        </span>
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tabpanel Summary Box */}
                <div
                  role="tabpanel"
                  className="rounded-[12px] border border-[#E7E1E9] bg-[#FBF9F5] px-[14px] py-[11.6px]"
                >
                  <p className="whitespace-pre-line text-[14.5px] leading-[23.19px] text-[#4B4452]">
                    <strong className="font-bold text-[#34243D]">
                      {activeTab.summaryPrefix}
                    </strong>
                    {activeTab.summaryBody}
                  </p>
                </div>

                {/* Metadata Key-Value Rows */}
                <div className="divide-y divide-[#E7E1E9] pt-[4px]">
                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Source title
                    </div>
                    <div className="flex flex-col gap-[1px]">
                      <span className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                        Annual report 2025, Example Holdings
                      </span>
                      <span className="text-[13px] leading-[1.6em] text-[#6B6372]">
                        (fictional)
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Publisher
                    </div>
                    <div className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      Example Holdings, a made-up issuer
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[12px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Source location
                    </div>
                    <div>
                      <code className="inline-block rounded-[6px] bg-[#F7F3F8] px-[6px] py-[2px] text-[13px] leading-[1.6em] text-[#34243D]">
                        example.org/filings/annual-report
                      </code>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Retrieved
                    </div>
                    <div className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      2026-03-02, 14:05 UTC{' '}
                      <span className="text-[13px] text-[#6B6372]">(sample)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Revision
                    </div>
                    <div className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      v2, amended document{' '}
                      <span className="text-[13px] text-[#6B6372]">(sample)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Extraction version
                    </div>
                    <div className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      Extractor 0.4{' '}
                      <span className="text-[13px] text-[#6B6372]">(sample)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Transformation
                    </div>
                    <div className="whitespace-pre-line text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      {'Section headings mapped to a common\noutline; original text kept'}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Exceptions
                    </div>
                    <div className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      {activeTab.exceptionText}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Reviewer
                    </div>
                    <div className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      {activeTab.reviewerNote}{' '}
                      <span className="text-[13px] text-[#6B6372]">
                        (a role, not a person)
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-1 py-[9.5px] sm:grid-cols-[191px_minmax(0,1fr)] sm:gap-[12px]">
                    <div className="text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      Last checked
                    </div>
                    <div className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      {activeTab.lastChecked}{' '}
                      <span className="text-[13px] text-[#6B6372]">(sample)</span>
                    </div>
                  </div>
                </div>

                {/* Footer disclaimer inside record */}
                <div className="flex items-center gap-[8px] pt-[4px]">
                  <BanCircleIcon className="h-4 w-4 shrink-0 text-[#7A6230]" />
                  <span className="text-[13.5px] leading-[1.6em] text-[#6B6372]">
                    No prices, yields or trading instructions appear in this example.
                  </span>
                </div>
              </div>

              {/* Bottom Warning Banner */}
              <div className="flex min-h-[41.59px] items-center justify-center gap-[8px] rounded-[10px] bg-[#B4965A] px-4 py-2 text-center">
                <TriangleAlertIcon className="h-4 w-4 shrink-0 text-[#150C1B]" />
                <span className="text-[13.5px] font-bold leading-[1.6em] tracking-[0.02em] text-[#150C1B]">
                  Illustrative example. Not live market data.
                </span>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
