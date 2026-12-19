'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import {
  ALIGNMENT_BANNER,
  DISCIPLINE_MATTERS_DATA,
  FAQ_ITEMS,
  PHOTO_STRIP_ITEMS,
  PUBLICATION_RECORD,
  RELATED_DESTINATIONS,
} from './data';
import { ArrowIcon } from './icons';

export function DisciplineMattersSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-[#F7F8F3] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {DISCIPLINE_MATTERS_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {DISCIPLINE_MATTERS_DATA.heading}
        </h2>

        <div className="pt-[33px]">
          <div className="grid grid-cols-1 border border-[#DCDED9] bg-white lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)]">
            <div className="flex flex-col gap-[11.4px] px-6 py-8 sm:px-[40px] sm:pb-[48px] sm:pt-[39px]">
              <h3 className="pb-[0.59px] text-[26px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925] sm:text-[30px]">
                {DISCIPLINE_MATTERS_DATA.title}
              </h3>
              <p className="whitespace-pre-line pb-[6.6px] text-[16px] font-normal leading-[26.39px] text-[#5F6863]">
                {DISCIPLINE_MATTERS_DATA.body}
              </p>

              <div className="border-l-2 border-[#B4965A] pl-[16px]">
                <p className="text-[18px] font-normal leading-[1.65em] text-[#34243D]">
                  {DISCIPLINE_MATTERS_DATA.callout}
                </p>
              </div>

              <p className="pt-[0.6px] text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
                {DISCIPLINE_MATTERS_DATA.note}
              </p>
            </div>

            <div className="relative h-[260px] w-full overflow-hidden bg-[linear-gradient(159deg,#34243D_0%,#08111F_100%)] lg:h-[352.2px]">
              <Image
                src={DISCIPLINE_MATTERS_DATA.image}
                alt={DISCIPLINE_MATTERS_DATA.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 528px"
                className="object-cover grayscale contrast-[1.06] opacity-[0.84]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(159deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.25)_100%)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PhotoStripSection() {
  return (
    <section className="grid w-full grid-cols-1 sm:grid-cols-2 lg:h-[260px] lg:grid-cols-4">
      {PHOTO_STRIP_ITEMS.map((item) => (
        <figure
          key={item.eyebrow}
          className="relative h-[220px] w-full overflow-hidden bg-[linear-gradient(157deg,#34243D_0%,#08111F_100%)] lg:h-[260px]"
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="(max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(8,17,31,0.85)_0%,rgba(8,17,31,0)_100%)]" />
          <figcaption className="absolute bottom-[16px] left-[18px] flex flex-col gap-[3.5px]">
            <span className="text-[10px] font-semibold tracking-[0.18em] text-[#B4965A]">
              {item.eyebrow}
            </span>
            <span className="text-[14px] font-normal leading-[1.65em] text-white">
              {item.caption}
            </span>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

export function QuestionsSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1]);

  function toggleIndex(idx: number) {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  }

  return (
    <section className="w-full border-b border-[#DCDED9] bg-white px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          Questions
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          Questions and answers
        </h2>

        <div className="grid grid-cols-1 items-start gap-[40px] pt-[33px] lg:grid-cols-[minmax(0,0.80fr)_minmax(0,1.20fr)]">
          <div className="relative h-[380px] w-full overflow-hidden bg-[linear-gradient(150deg,#34243D_0%,#08111F_100%)] lg:h-[528.53px]">
            <Image
              src="/images/our-approach-value-creation-capital-allocation/faq-leader.webp"
              alt="Business leader in an office"
              fill
              sizes="(max-width: 1024px) 100vw, 454px"
              className="object-cover grayscale contrast-[1.05] opacity-[0.84]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(150deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.2)_100%)]" />
          </div>

          <div className="flex flex-col">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndices.includes(idx);
              return (
                <div key={item.question} className="border-t border-[#DCDED9]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    suppressHydrationWarning
                    onClick={() => toggleIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 py-[19.5px] text-left"
                  >
                    <span className="text-[17px] font-medium leading-[28px] text-[#1F2925]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 text-[22px] font-light leading-[22px] text-[#8A6E35]"
                    >
                      {isOpen ? '–' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-[20.75px]">
                      <p className="whitespace-pre-line text-[15px] font-normal leading-[1.65em] text-[#5F6863]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContinueSection() {
  return (
    <section className="w-full bg-[#F7F8F3] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          Continue
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          Related destinations
        </h2>

        <div className="flex flex-col gap-[22px] pt-[33px]">
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_DESTINATIONS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col border border-[#DCDED9] bg-white transition hover:border-[#B4965A]"
              >
                <div className="relative h-[150px] w-full overflow-hidden bg-[linear-gradient(163deg,#34243D_0%,#08111F_100%)]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 282px"
                    className="object-cover grayscale contrast-[1.05] opacity-[0.84] transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(163deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.2)_100%)]" />
                </div>

                <div className="flex flex-1 flex-col gap-[3px] px-[18px] pb-[22px] pt-[17.5px]">
                  <div className="flex items-start justify-between gap-2">
                    <span className="whitespace-pre-line text-[17px] font-medium leading-[28.05px] text-[#1F2925]">
                      {card.title}
                    </span>
                    <ArrowIcon
                      color="#1F2925"
                      size={20}
                      className="mt-1 shrink-0"
                    />
                  </div>
                  <span className="text-[13px] font-normal leading-[1.65em] text-[#5F6863]">
                    {card.subtitle}
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 bg-[#34243D] lg:grid-cols-[minmax(0,1.20fr)_minmax(0,0.80fr)]">
            <div className="flex flex-col gap-[9px] px-6 py-10 sm:px-[44px] sm:pb-[66.97px] sm:pt-[54px]">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                {ALIGNMENT_BANNER.eyebrow}
              </p>
              <h2 className="text-[28px] font-medium leading-[1.12em] tracking-[-0.035em] text-white sm:text-[34px] sm:leading-[38px]">
                {ALIGNMENT_BANNER.heading}
              </h2>
              <p className="whitespace-pre-line pt-[1px] text-[16px] font-normal leading-[26.39px] text-[#D9CFDC]">
                {ALIGNMENT_BANNER.body}
              </p>

              <div className="flex flex-wrap items-stretch gap-[12px] pt-[13px]">
                <Link
                  href={ALIGNMENT_BANNER.primaryCta.href}
                  className="inline-flex h-[46px] items-center gap-[10px] rounded-[2px] border border-white bg-white px-[22px] text-[14.5px] font-medium text-[#34243D] transition hover:bg-[#F7F8F3]"
                >
                  <span>{ALIGNMENT_BANNER.primaryCta.label}</span>
                  <ArrowIcon color="#34243D" />
                </Link>
                <Link
                  href={ALIGNMENT_BANNER.secondaryCta.href}
                  className="inline-flex h-[46px] items-center rounded-[2px] border border-white/40 px-[22px] text-[14.5px] font-medium text-white transition hover:border-white/75"
                >
                  {ALIGNMENT_BANNER.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="relative h-[240px] w-full overflow-hidden bg-[linear-gradient(159deg,#34243D_0%,#08111F_100%)] lg:h-[313.83px]">
              <Image
                src={ALIGNMENT_BANNER.image}
                alt={ALIGNMENT_BANNER.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 471px"
                className="object-cover grayscale contrast-[1.05] opacity-[0.84]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(159deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.2)_100%)]" />
            </div>
          </div>

          <div className="flex flex-wrap items-stretch border border-[#1F2925] bg-white">
            {PUBLICATION_RECORD.map((entry, idx) => (
              <div
                key={entry.term}
                className={`flex flex-col gap-[1.64px] px-[18px] py-[12px] ${
                  idx < PUBLICATION_RECORD.length - 1
                    ? 'border-b border-[#DCDED9] sm:border-b-0 sm:border-r'
                    : ''
                }`}
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5F6863]">
                  {entry.term}
                </span>
                <span className="text-[13.5px] font-medium leading-[22.28px] text-[#1F2925]">
                  {entry.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
