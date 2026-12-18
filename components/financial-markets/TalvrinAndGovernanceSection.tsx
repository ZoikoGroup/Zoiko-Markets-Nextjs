import Image from 'next/image';
import React from 'react';
import {
  GOVERNANCE_IDENTITY_STACK,
  GOVERNANCE_IS_LIST,
  GOVERNANCE_IS_NOT_LIST,
  TALVRIN_FEATURES,
} from './data';
import {
  BanCircleIcon,
  ChainLinkIcon,
  CheckMediumIcon,
  GavelIcon,
} from './icons';
import { EyebrowLabel, SectionContainer, StatusPill } from './ui';

export function TalvrinAndGovernanceSection() {
  return (
    <>
      {/* FM-13 TALVRIN EXEMPLAR */}
      <section
        className="pb-[112px]"
        style={{
          background:
            'linear-gradient(180deg, rgba(251, 249, 245, 1) 0%, rgba(251, 249, 245, 1) 16%, rgba(255, 255, 255, 1) 16%)',
        }}
      >
        <SectionContainer>
          <div
            className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-[#1E1226] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
            style={{
              boxShadow: '0px 40px 80px -40px rgba(30, 18, 38, 0.7)',
            }}
          >
            {/* Left Artwork / Visual Panel */}
            <figure className="relative min-h-[440px] w-full overflow-hidden lg:min-h-[738.06px]">
              <Image
                src="/images/financial-markets/talvrin-bg.webp"
                alt="City lights reflected across dark water at night"
                fill
                sizes="(max-width: 1024px) 100vw, 615px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, rgba(30, 18, 38, 0) 60%, rgba(30, 18, 38, 1) 100%), linear-gradient(180deg, rgba(21, 12, 27, 0) 55%, rgba(21, 12, 27, 0.85) 100%)',
                }}
              />

              {/* Centered Tablet Specimen Graphic */}
              <div className="relative z-10 flex h-full flex-col justify-between p-[28px]">
                <div className="my-auto flex justify-center py-8">
                  <div className="relative aspect-[559/373] w-full max-w-[559px] overflow-hidden rounded-[12px]">
                    <Image
                      src="/images/financial-markets/talvrin-device.webp"
                      alt="Talvrin evidence-linked intelligence interface preview"
                      fill
                      sizes="(max-width: 1024px) 92vw, 559px"
                      className="object-cover"
                    />
                  </div>
                </div>

                <figcaption className="flex flex-wrap items-center gap-[10px]">
                  <StatusPill label="Being developed" variant="being-developed" />
                  <span className="text-[14px] font-normal leading-[22.4px] text-[rgba(255,255,255,0.86)]">
                    Talvrin is a concept in development, not a launched product.
                  </span>
                </figcaption>
              </div>
            </figure>

            {/* Right Text Column */}
            <div className="flex flex-col justify-center gap-[15.1px] px-7 py-12 sm:px-[56px] sm:pt-[63.4px] sm:pb-[60px]">
              <div className="flex items-center gap-[10px]">
                <span className="inline-block h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
                <span className="text-[15px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#D7C08F] sm:text-[17px]">
                  A flagship example
                </span>
              </div>

              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-white sm:text-[42px]">
                {'Talvrin, built around\nevidence'}
              </h2>

              <p className="whitespace-pre-line pt-[2.2px] text-[16px] font-normal leading-[26px] text-[rgba(255,255,255,0.78)] sm:text-[17px] sm:leading-[27.2px]">
                {
                  'Talvrin, a trading name of Zoiko Markets, is a flagship\npublic-markets intelligence concept being built around\nevidence-linked information. It does not offer investment\nadvice.'
                }
              </p>

              <ul className="flex flex-col gap-[16px] py-[14.9px]">
                {TALVRIN_FEATURES.map((feat) => (
                  <li key={feat.title} className="flex items-start gap-[14px]">
                    <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] border border-[rgba(215,192,143,0.3)] bg-[rgba(180,150,90,0.14)] text-[#D7C08F]">
                      <ChainLinkIcon className="h-[20px] w-[20px]" />
                    </div>
                    <div>
                      <div className="text-[16px] font-bold leading-[1.6em] text-white">
                        {feat.title}
                      </div>
                      <div className="text-[14.5px] font-normal leading-[23.2px] text-[rgba(255,255,255,0.78)]">
                        {feat.description}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-[rgba(255,255,255,0.12)] pt-[20px]">
                <p className="whitespace-pre-line text-[14px] font-normal leading-[22.4px] text-[rgba(255,255,255,0.62)]">
                  {
                    'Talvrin is a trading name, not a separately incorporated\nsubsidiary. No market coverage, customers or launched\nfeatures are implied.'
                  }
                </p>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* FM-14 GOVERNANCE & MARKET BOUNDARIES */}
      <section id="governance-boundaries" className="bg-white py-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[72px]">
            {/* Left Photo + Corporate Identity Ladder */}
            <div
              className="relative h-[500px] w-full overflow-hidden rounded-[18px] sm:h-[560px]"
              style={{
                boxShadow: '0px 24px 60px -28px rgba(52, 36, 61, 0.35)',
              }}
            >
              <Image
                src="/images/financial-markets/governance-hall.webp"
                alt="A grand hall with tall columns and an ornate ceiling"
                fill
                sizes="(max-width: 1024px) 100vw, 508px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(30, 18, 38, 0.15) 0%, rgba(30, 18, 38, 0.85) 100%)',
                }}
              />

              <div className="absolute right-[22px] bottom-[22px] left-[22px] flex flex-col gap-[8px]">
                {GOVERNANCE_IDENTITY_STACK.map((row) => (
                  <div key={row.label} className={row.indentClass}>
                    <div
                      className={`flex items-center justify-between gap-3 rounded-[12px] px-[16px] py-[12px] ${
                        row.variant === 'gold'
                          ? 'bg-[#E9DBB9]'
                          : row.variant === 'dashed'
                            ? 'border border-dashed border-[rgba(255,255,255,0.5)] bg-[rgba(255,255,255,0.12)] backdrop-blur-[4px]'
                            : 'bg-white'
                      }`}
                    >
                      <span
                        className={`text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.1em] ${
                          row.variant === 'dashed'
                            ? 'text-[#E9DBB9]'
                            : 'text-[#7A6230]'
                        }`}
                      >
                        {row.label}
                      </span>
                      <span
                        className={`text-right text-[14.5px] leading-[1.6em] ${
                          row.variant === 'dashed'
                            ? 'font-medium text-white'
                            : 'font-bold text-[#1D1722]'
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Governance Cards */}
            <div className="flex flex-col gap-[15.1px] pt-[6.1px]">
              <EyebrowLabel
                text="Governance and market boundaries"
                tone="light"
              />
              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                {"What the holding company is,\nand isn't"}
              </h2>

              <div className="grid grid-cols-1 gap-[16px] pt-[12.9px] sm:grid-cols-2">
                {/* Card: It is */}
                <div className="flex flex-col gap-[12px] rounded-[16px] border border-[#E7E1E9] bg-[#F7F3F8] p-[22px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#34243D] text-[#D7C08F]">
                      <CheckMediumIcon className="h-4 w-4" />
                    </span>
                    <h3 className="text-[18px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                      It is
                    </h3>
                  </div>

                  <ul className="flex flex-col gap-[12px]">
                    {GOVERNANCE_IS_LIST.map((item, idx) => (
                      <li key={idx} className="relative pl-[16px]">
                        <span className="absolute top-[9.75px] left-0 h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]" />
                        <span className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#1D1722]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card: It isn't */}
                <div className="flex flex-col gap-[12px] rounded-[16px] border border-[#E7E1E9] bg-white p-[22px] sm:pb-[46px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#FBE9E4] text-[#9A3A22]">
                      <BanCircleIcon className="h-4 w-4" />
                    </span>
                    <h3 className="text-[18px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                      It isn&apos;t
                    </h3>
                  </div>

                  <ul className="flex flex-col gap-[12px]">
                    {GOVERNANCE_IS_NOT_LIST.map((item, idx) => (
                      <li key={idx} className="relative pl-[16px]">
                        <span className="absolute top-[9.75px] left-0 h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]" />
                        <span className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#1D1722]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Dark Governance Note */}
              <div className="flex items-start gap-[14px] rounded-[14px] bg-[#34243D] px-[20px] pt-[22.9px] pb-[18px]">
                <GavelIcon className="mt-[2px] h-[22px] w-[22px] shrink-0 text-[#D7C08F]" />
                <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[rgba(255,255,255,0.88)]">
                  {
                    "Any regulated activity would be carried out only by an appropriately\nauthorized entity. Product, Legal, Compliance, Information Security,\nAccessibility, Content and QA sign off every public claim before it's\npublished."
                  }
                </p>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
