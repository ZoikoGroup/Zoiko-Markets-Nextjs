import React from 'react';
import Image from 'next/image';
import { ValuePillarIcon } from './icons';
import { AUDIENCE_CARDS, ILLUSTRATIVE_EXAMPLES, VALUE_PILLARS } from './data';
import { ResponsiveLines, SectionHeader } from './ui';

export function IllustrativeExamplesSection() {
  return (
    <section
      id="examples"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-[#F7F8F3] px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="05 · Illustrative examples"
          titleLines={['What an adjacent service', 'could look like']}
          subtitleLines={[
            'Two hypothetical handoffs. No partners, deployments or live services',
            'are implied.',
          ]}
        />

        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-2">
          {ILLUSTRATIVE_EXAMPLES.map((card) => (
            <article
              key={card.title}
              className="flex flex-col border border-dashed border-[#B4965A] bg-[#FFFDF8]"
            >
              <div
                className="relative h-[200px] w-full overflow-hidden"
                style={{
                  background:
                    'linear-gradient(169deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)',
                }}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 574px, 100vw"
                  className="object-cover opacity-90 contrast-[1.06]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(169deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.25) 100%)',
                  }}
                />
                <div className="absolute left-[18px] top-[18px] inline-flex items-center rounded-[2px] border border-[#8A6E35] bg-white px-[10px] py-[5px]">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8A6E35]">
                    Example · hypothetical
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-[15px] p-[28px]">
                <h3 className="text-[22px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                  {card.title}
                </h3>

                <ol className="flex flex-col gap-[10px]">
                  {card.steps.map((step) => (
                    <li key={step} className="flex items-start gap-[12px]">
                      <span
                        className="mt-[2px] h-[26px] w-[26px] shrink-0 rounded-full border border-[#B4965A]"
                        aria-hidden="true"
                      />
                      <span className="text-[14.5px] leading-[23.93px] text-[#3C4641]">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>

                <p className="mt-auto pt-[2px] text-[13px] leading-[1.65] text-[#8A6E35]">
                  Design illustration only — not a Zoiko Markets capability disclosure.
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ValueAndAudiencesSection() {
  return (
    <section
      id="value-audiences"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-white px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="06 · Value and audiences"
          titleLines={['Why it could matter — and', 'to whom']}
          subtitleLines={['Benefits described as opportunity, not measured results.']}
        />

        <div className="grid grid-cols-1 border-t border-[#1F2925] lg:grid-cols-3">
          {VALUE_PILLARS.map((pillar, index) => (
            <div
              key={pillar.title}
              className={`flex flex-col pt-[28px] lg:px-[28px] lg:pb-1 lg:pt-[30px] ${
                index === 0
                  ? 'pb-6 lg:pl-0'
                  : 'border-t border-[#DCDED9] pb-6 lg:border-l lg:border-t-0'
              }`}
            >
              <ValuePillarIcon index={index} />
              <h3 className="mt-[20px] text-[21px] font-medium leading-[1.65] tracking-[-0.015em] text-[#1F2925]">
                {pillar.title}
              </h3>
              <p className="mt-[8px] text-[15px] leading-[1.65] text-[#5F6863]">
                <ResponsiveLines lines={pillar.lines} />
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-[16px] pt-[12px] sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_CARDS.map((card) => (
            <article key={card.title} className="flex flex-col border border-[#DCDED9] bg-white">
              <div className="relative h-[170px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[6px] p-[22px]">
                <h3 className="text-[18px] font-semibold leading-[1.12] tracking-[-0.01em] text-[#1F2925]">
                  {card.title}
                </h3>
                <p className="pb-[6px] text-[14px] leading-[23.09px] text-[#5F6863]">
                  <ResponsiveLines lines={card.descriptionLines} />
                </p>
                <div className="mt-auto border-l-2 border-[#B4965A] pl-[10px]">
                  <p className="text-[13.5px] italic leading-[22.27px] text-[#1F2925]">
                    <ResponsiveLines lines={card.quoteLines} />
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
