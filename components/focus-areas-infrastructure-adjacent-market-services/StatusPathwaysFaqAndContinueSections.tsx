'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRightPlumIcon,
  ConfidentialityLockIcon,
  InfoCircleGoldIcon,
  RelatedArrowIcon,
} from './icons';
import {
  EVIDENCE_RECORD_ROWS,
  FAQ_GRID_ITEMS,
  MATURITY_STAGES,
  PARTNERSHIP_TAGS,
  RELATED_FOCUS_AREA_CARDS,
} from './data';
import { ResponsiveLines, SectionHeader } from './ui';

export function StatusAndEvidenceSection() {
  return (
    <section
      id="status"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-white px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[24px] lg:px-[32px]">
        <SectionHeader
          eyebrow="10 · Status and evidence"
          titleLines={['How maturity is shown']}
          subtitleLines={[
            'Every candidate carries a status. If it’s unknown, it’s treated as not',
            'verified.',
          ]}
        />

        <div className="flex items-start gap-[10px] bg-[#E8EEE7] px-[16px] py-[14px]">
          <span className="pt-[2px]">
            <InfoCircleGoldIcon />
          </span>
          <p className="text-[14px] leading-[1.65] text-[#3C4641]">
            <strong className="font-bold text-[#1F2925]">Published status today:</strong> adjacent market services are named among Zoiko Markets’ portfolio interests. No adjacent service is verified live.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 pt-[4px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-[48px]">
          <ol className="flex flex-col gap-[10px]">
            {MATURITY_STAGES.map((stage) => (
              <li
                key={stage.number}
                className="flex items-center gap-[16px] border border-[#DCDED9] bg-white px-[20px] py-[18px]"
              >
                <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center border border-[#B4965A] text-[14px] font-medium text-[#8A6E35]">
                  {stage.number}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="text-[17px] font-medium leading-[28px] text-[#5F6863]">
                    {stage.title}
                  </div>
                  <div className="text-[13.5px] leading-[22.28px] text-[#5F6863]">
                    {stage.description}
                  </div>
                </div>

                {stage.hasBadge && (
                  <span className="shrink-0 rounded-[2px] border border-[#2F5A3F] bg-[#EAF3EC] px-[10px] py-[5px] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F5A3F]">
                    Evidence required
                  </span>
                )}
              </li>
            ))}
          </ol>

          <div className="border border-[#DCDED9] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCDED9] px-[22px] py-[18px]">
              <h3 className="text-[16px] font-semibold leading-[1.65] text-[#1F2925]">
                Evidence record
              </h3>
              <span className="rounded-[2px] border border-[#7A4B12] bg-[#FCF2E2] px-[10px] py-[5px] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7A4B12]">
                No approved records
              </span>
            </div>

            <dl className="px-[22px] pb-[14px] pt-[6px]">
              {EVIDENCE_RECORD_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center gap-[12px] border-b border-dashed border-[#DCDED9] py-[10px]"
                >
                  <dt className="w-[120px] shrink-0 text-[14px] leading-[1.65] text-[#5F6863]">
                    {row.label}
                  </dt>
                  <dd className="text-[14px] italic leading-[1.65] text-[#A9AEA9]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex items-start gap-[10px] bg-[#F7F8F3] px-[22px] py-[16px]">
              <span className="pt-[2px]">
                <InfoCircleGoldIcon />
              </span>
              <p className="text-[14px] leading-[23.09px] text-[#5F6863]">
                When an adjacent service is evidenced, its record will appear
                <span className="lg:hidden"> </span>
                <br className="hidden lg:inline" />
                here. Until then, nothing is shown as live.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PathwaysSection() {
  return (
    <section
      id="pathways"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-[#F7F8F3] px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="11 · Pathways"
          titleLines={['Partners and founders']}
          subtitleLines={['How to get involved — once the right routes are open.']}
        />

        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-[minmax(0,1.20fr)_minmax(0,1fr)]">
          <article className="flex flex-col border border-[#DCDED9] bg-white">
            <div className="relative h-[200px] w-full overflow-hidden">
              <Image
                src="/images/focus-areas-infrastructure-adjacent-market-services/pathway-partnerships.webp"
                alt="Potential strategic partners collaboration"
                fill
                sizes="(min-width: 1024px) 626px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[7px] p-[28px]">
              <h3 className="text-[24px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                Potential partnerships
              </h3>
              <p className="text-[13.5px] leading-[22px] text-[#5F6863] xl:text-[15px] xl:leading-[1.65]">
                <span className="lg:whitespace-nowrap">Partnerships may be considered in five areas, subject to the same admission</span>
                <span className="lg:hidden"> </span>
                <br className="hidden lg:inline" />
                tests.
              </p>

              <div className="flex flex-wrap gap-[8px] pt-[9px]">
                {PARTNERSHIP_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="border border-[#DCDED9] bg-[#F7F8F3] px-[12px] py-[5.5px] text-[13px] leading-[1.65] text-[#1F2925]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-[10px] pt-[20px]">
                <Link
                  href="/contact"
                  className="inline-flex h-[46px] items-center gap-[10px] rounded-[2px] border border-[#34243D] bg-[#34243D] px-[22px] text-[14.5px] font-medium text-white transition-colors hover:bg-[#26192d]"
                >
                  <span>Discuss a strategic fit</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.33398 8H12.6673M8.66732 12L12.6673 8L8.66732 4"
                      stroke="white"
                      strokeWidth="1.06667"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <a
                  href="#inclusion-test"
                  className="inline-flex h-[46px] items-center rounded-[2px] border border-[#B9BDB8] px-[22px] text-[14.5px] font-medium text-[#1F2925] transition-colors hover:bg-[#F7F8F3]"
                >
                  Review the criteria
                </a>
              </div>
            </div>
          </article>

          <article className="flex flex-col border border-[#DCDED9] bg-white">
            <div className="relative h-[200px] w-full overflow-hidden">
              <Image
                src="/images/focus-areas-infrastructure-adjacent-market-services/pathway-founders.webp"
                alt="Founders and operators in business discussions"
                fill
                sizes="(min-width: 1024px) 522px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[7px] p-[28px]">
              <h3 className="text-[24px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                Founders and operators
              </h3>
              <p className="text-[13.5px] leading-[22px] text-[#5F6863] xl:text-[15px] xl:leading-[1.65]">
                <span className="lg:whitespace-nowrap">If you’re building a markets-focused business, start by checking</span>
                <span className="lg:hidden"> </span>
                <br className="hidden lg:inline" />
                it against the eight criteria and the responsibility model.
              </p>

              <div className="mt-[4px] flex items-start gap-[10px] bg-[#E8EEE7] px-[16px] py-[14px]">
                <span className="pt-[2px]">
                  <ConfidentialityLockIcon />
                </span>
                <p className="text-[13px] leading-[21px] text-[#5F6863] xl:text-[15px] xl:leading-[1.65]">
                  <span className="lg:whitespace-nowrap">
                    <strong className="font-bold text-[#1F2925]">Confidentiality:</strong> please don’t share confidential
                  </span>
                  <span className="lg:hidden"> </span>
                  <br className="hidden lg:inline" />
                  <span className="lg:whitespace-nowrap">information through general channels. Sharing an idea</span>
                  <span className="lg:hidden"> </span>
                  <br className="hidden lg:inline" />
                  doesn’t create any investment commitment or terms.
                </p>
              </div>

              <div className="mt-auto pt-[16px]">
                <Link
                  href="/our-approach-overview"
                  className="inline-flex h-[46px] items-center rounded-[2px] border border-[#B9BDB8] px-[22px] text-[14.5px] font-medium text-[#1F2925] transition-colors hover:bg-[#F7F8F3]"
                >
                  Read our approach
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section
      id="faqs"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-white px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="12 · Questions"
          titleLines={['Straight answers']}
          subtitleLines={['Clear, informational answers about availability, fit and regulation.']}
        />

        <div className="grid grid-cols-1 gap-x-[48px] md:grid-cols-2">
          {FAQ_GRID_ITEMS.map((item) => (
            <div key={item.question} className="border-t border-[#DCDED9] py-[23px]">
              <h3 className="text-[18px] font-semibold leading-[1.12] tracking-[-0.01em] text-[#1F2925]">
                {item.question}
              </h3>
              <p className="mt-[7px] text-[15px] leading-[1.65] text-[#5F6863]">
                <ResponsiveLines lines={item.answerLines} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedAndUpdatesSection() {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !agreed) return;
    setSubmitted(true);
  };

  return (
    <section
      id="related"
      className="scroll-mt-24 bg-[#F7F8F3] px-5 pb-[96px] pt-12 sm:px-8 lg:px-[100px] lg:pt-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="13 · Related focus areas"
          titleLines={['Explore the rest of', 'Infrastructure']}
          subtitleLines={['Sibling focus areas within the markets mandate.']}
        />

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_FOCUS_AREA_CARDS.map((card) => (
            <Link
              key={card.titleLines.join(' ')}
              href={card.href}
              className="group flex flex-col border-t-2 border-t-[#1F2925] pt-[16px]"
            >
              <div className="relative h-[150px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 282px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-[12px] flex items-start justify-between gap-2">
                <h3 className="text-[18px] font-medium leading-[29.69px] text-[#1F2925] transition-colors group-hover:text-[#34243D]">
                  <ResponsiveLines lines={card.titleLines} />
                </h3>
                <span className="pt-[4px]">
                  <RelatedArrowIcon />
                </span>
              </div>

              <p className="mt-[4px] text-[13.5px] leading-[22.28px] text-[#5F6863]">
                {card.subtitle}
              </p>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 items-center gap-8 bg-[#34243D] px-6 py-10 sm:px-[36px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.20fr)] lg:gap-[40px] lg:pb-[36px] lg:pt-[48px]">
          <div className="flex flex-col gap-[6px]">
            <h3 className="text-[26px] font-medium leading-[1.12] tracking-[-0.025em] text-white">
              Corporate updates
            </h3>
            <p className="text-[14.5px] leading-[23.93px] text-[#D9CFDC]">
              Optional. We’ll only email you if you agree. Unsubscribe any time.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-[12px]">
            <div className="flex flex-col gap-[12px] sm:flex-row sm:items-end">
              <div className="flex flex-1 flex-col gap-[6px]">
                <label
                  htmlFor="adjacent-updates-email"
                  className="text-[13px] leading-[1.65] text-[#CFC3D3]"
                >
                  Email
                </label>
                <input
                  id="adjacent-updates-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  className="h-[46px] w-full rounded-[2px] border border-white/30 bg-white/[0.06] px-3 text-[14.5px] text-white outline-none focus:border-white/70"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-[46px] shrink-0 items-center justify-center gap-[10px] rounded-[2px] border border-white bg-white px-[22px] text-[14.5px] font-medium text-[#34243D] transition-colors hover:bg-[#F7F8F3]"
              >
                <span>Subscribe</span>
                <ArrowRightPlumIcon />
              </button>
            </div>

            <label className="flex cursor-pointer items-center gap-[10px]">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                required
                className="h-[18px] w-[18px] shrink-0 rounded-[2.5px] border border-[#767676] bg-white accent-[#34243D]"
              />
              <span className="text-[13.5px] leading-[22.28px] text-[#CFC3D3]">
                I agree to receive updates and have read the{' '}
                <span className="text-white underline">privacy notice</span>.
              </span>
            </label>

            {submitted && (
              <p className="text-[13px] text-[#E8D9B5]">
                Thank you. Your preference has been noted.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
