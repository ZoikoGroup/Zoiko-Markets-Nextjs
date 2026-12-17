import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { AUDIENCE_CASES } from './data';
import { ArrowRightIcon, CheckLargeIcon, CompassIcon, PencilEditIcon } from './icons';
import { EyebrowLabel, SectionContainer, StatusPill } from './ui';

export function AudienceAndTruthSection() {
  return (
    <>
      {/* FM-11 AUDIENCE USE CASES */}
      <section className="bg-white py-[112px]">
        <SectionContainer className="flex flex-col gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15.15px] pt-[6.1px]">
              <EyebrowLabel text="Who this is for" tone="light" />
              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                {'Find the part that fits your\nrole'}
              </h2>
            </div>
            <div>
              <p className="whitespace-pre-line text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
                {
                  "Six common perspectives, each with a place to start on this page.\nChoosing one doesn't change what's available or ask anything\nabout you."
                }
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
            {AUDIENCE_CASES.map((item) => (
              <Link
                key={item.eyebrow}
                href={item.href}
                className="group relative flex h-[340px] flex-col justify-end overflow-hidden rounded-[18px] p-[26px]"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 386px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(30, 18, 38, 0.05) 20%, rgba(30, 18, 38, 0.92) 78%)',
                  }}
                />

                <div className="relative z-10 flex flex-col gap-[8px]">
                  <span className="text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.14em] text-[#D7C08F]">
                    {item.eyebrow}
                  </span>
                  <h3 className="whitespace-pre-line pb-[6px] text-[21px] font-semibold leading-[1.3em] tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <div className="inline-flex w-fit items-center gap-[8px] rounded-full border border-[rgba(255,255,255,0.3)] bg-[rgba(255,255,255,0.14)] px-[14px] py-[8.6px] text-[14.5px] font-semibold leading-[1.6em] text-white backdrop-blur-[6px] transition-colors group-hover:bg-[rgba(255,255,255,0.22)]">
                    <span>{item.cta}</span>
                    <ArrowRightIcon className="h-[16px] w-[16px] text-white transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </SectionContainer>
      </section>

      {/* FM-12 CAPABILITY TRUTH MODEL */}
      <section className="bg-[#FBF9F5] py-[112px]">
        <SectionContainer className="flex flex-col gap-[56px]">
          <div className="mx-auto flex flex-col items-center gap-[15px] pt-[6.1px] text-center">
            <EyebrowLabel
              text="Capabilities versus availability"
              tone="light"
              centered
            />
            <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-nowrap">
              Three labels, kept strictly apart
            </h2>
            <p className="max-w-[720px] whitespace-pre-line text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
              {
                'Every capability on our site carries one of these labels. A label only moves up when\nthe evidence for it exists.'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-3">
            {/* Column 1: Strategic focus */}
            <article className="flex flex-col gap-[16px] rounded-[18px] border border-[#E7E1E9] border-t-[4px] border-t-[#B4965A] bg-white p-[28px]">
              <div className="flex items-center justify-between">
                <StatusPill label="Strategic focus" variant="strategic" />
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#F7F3F8] text-[#34243D]">
                  <CompassIcon className="h-[22px] w-[22px]" />
                </div>
              </div>

              <h3 className="text-[20px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                Where we intend to build
              </h3>

              <ul className="flex flex-1 flex-col gap-[10px]">
                {[
                  'Market intelligence',
                  'Financial data',
                  'Research workflows',
                  'Decision and market infrastructure',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-[10px]">
                    <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#B4965A]" />
                    <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-dashed border-[#E7E1E9] pt-[14px]">
                <p className="text-[13.5px] leading-[1.6em] text-[#6B6372]">
                  <strong className="font-bold text-[#1D1722]">Criteria:</strong>{' '}
                  published strategic intent. Not a product.
                </p>
              </div>
            </article>

            {/* Column 2: Designed for */}
            <article className="flex flex-col gap-[16px] rounded-[18px] border border-[#E7E1E9] border-t-[4px] border-t-[#8F80BF] bg-white p-[28px]">
              <div className="flex items-center justify-between">
                <StatusPill label="Designed for" variant="designed" />
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#F7F3F8] text-[#34243D]">
                  <PencilEditIcon className="h-[22px] w-[22px]" />
                </div>
              </div>

              <h3 className="text-[20px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                The direction our designs take
              </h3>

              <ul className="flex flex-1 flex-col gap-[10px]">
                {[
                  'Source-linked evidence',
                  'Calculation traceability',
                  'Change monitoring',
                  'Human review, with AI as an assistant',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-[10px]">
                    <span className="h-[6px] w-[6px] shrink-0 rounded-full bg-[#8F80BF]" />
                    <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-dashed border-[#E7E1E9] pt-[14px]">
                <p className="whitespace-pre-line text-[13.5px] leading-[1.6em] text-[#6B6372]">
                  <strong className="font-bold text-[#1D1722]">Criteria:</strong>{' '}
                  {
                    'documented design direction. Not proof\nthat anything is available.'
                  }
                </p>
              </div>
            </article>

            {/* Column 3: Verified available (empty state card) */}
            <article
              className="flex flex-col gap-[16px] rounded-[18px] border-2 border-dashed border-[#DDD3E3] p-[28px]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(131deg, #F7F3F8 0px, #F7F3F8 10px, #FFFFFF 10px, #FFFFFF 22px)',
              }}
            >
              <div className="flex items-center justify-between">
                <StatusPill label="Verified available" variant="verified" />
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#E3F3EA] text-[#34243D]">
                  <CheckLargeIcon className="h-[22px] w-[22px]" />
                </div>
              </div>

              <div className="overflow-hidden rounded-[12px] border border-[#E7E1E9] bg-white">
                <div className="relative h-[150px] w-full">
                  <Image
                    src="/images/financial-markets/truth-verified.webp"
                    alt="An open blank notebook with a pencil and phone on a white desk"
                    fill
                    sizes="(max-width: 1024px) 100vw, 330px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-[2px] px-[16px] py-[14px]">
                  <div className="text-[14.5px] font-bold leading-[1.6em] text-[#1D1722]">
                    Nothing is listed here yet.
                  </div>
                  <p className="whitespace-pre-line text-[13px] font-normal leading-[1.6em] text-[#4B4452]">
                    {'No Financial Markets service is verified as\navailable.'}
                  </p>
                </div>
              </div>

              <div className="mt-auto border-t border-dashed border-[#E7E1E9] pt-[14px]">
                <p className="whitespace-pre-line text-[13.5px] leading-[1.6em] text-[#6B6372]">
                  <strong className="font-bold text-[#1D1722]">Criteria:</strong>{' '}
                  {
                    'a named owner, proof, date, region,\napproved entity and expiry for each item.'
                  }
                </p>
              </div>
            </article>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
