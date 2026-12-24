'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CONCERNS_DATA,
  FAQ_DATA,
  LEDGER_DATA,
  PROCUREMENT_DATA,
  RELATED_TRUST_CARDS,
} from './data';
import {
  ConcernsAlertIcon,
  ConcernsBadIcon,
  ConcernsGoodIcon,
  DownArrowIcon,
  FaqToggleIcon,
  ProcurementWarnIcon,
  StatusPill,
} from './icons';

export function ConcernsSection() {
  return (
    <section
      id="concerns"
      className="bg-[#FBF9F5] px-6 py-16 md:px-12 lg:px-[80px] lg:py-[112px]"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[56px] lg:px-[40px]">
        <div className="relative h-[420px] w-full overflow-hidden rounded-[28px_28px_140px_28px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[520px] lg:h-[607.73px]">
          <Image
            src={CONCERNS_DATA.image}
            alt={CONCERNS_DATA.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 490px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[16px] pt-[6.11px]">
          <div className="flex flex-col gap-[15px]">
            <div className="flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
              />
              <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
                {CONCERNS_DATA.eyebrow}
              </p>
            </div>
            <h2 className="whitespace-pre-line text-[32px] font-bold leading-[1.15em] tracking-[-0.03em] text-[#1D1722] md:text-[40px]">
              {CONCERNS_DATA.heading}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-[7.5px] rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[16px]">
            <StatusPill label={CONCERNS_DATA.channelPill} tone="neutral" />
            <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#1D1722]">
              {CONCERNS_DATA.channelNote}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[12px] md:grid-cols-2">
            <div className="rounded-[18px] border border-[#E7E1E9] bg-white p-[20px]">
              <div className="flex items-center gap-[10px]">
                <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[8px] bg-[#E3F3EA]">
                  <ConcernsGoodIcon />
                </span>
                <h3 className="text-[16.5px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                  {CONCERNS_DATA.goodCard.title}
                </h3>
              </div>
              <ul className="mt-[10px] flex flex-col gap-[6px]">
                {CONCERNS_DATA.goodCard.items.map((item) => (
                  <li
                    key={item}
                    className="relative pl-[16px] text-[15px] font-normal leading-[24px] text-[#1D1722]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[10px] h-[6px] w-[6px] rounded-[3px] bg-[#DDD3E3]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[18px] border border-[#ECD3CF] bg-white p-[20px]">
              <div className="flex items-center gap-[10px]">
                <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[8px] bg-[#F8E4E1]">
                  <ConcernsBadIcon />
                </span>
                <h3 className="text-[16.5px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                  {CONCERNS_DATA.badCard.title}
                </h3>
              </div>
              <ul className="mt-[10px] flex flex-col gap-[6px]">
                {CONCERNS_DATA.badCard.items.map((item) => (
                  <li
                    key={item}
                    className="relative pl-[16px] text-[15px] font-normal leading-[24px] text-[#1D1722]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[10px] h-[6px] w-[6px] rounded-[3px] bg-[#DDD3E3]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-start gap-[12px] rounded-[16px] bg-[#150C1B] px-[18px] py-[16px] text-[15px] leading-[1.6em] text-white/80">
            <span className="mt-[1px] shrink-0">
              <ConcernsAlertIcon />
            </span>
            <p>
              <strong className="font-bold text-white">{CONCERNS_DATA.alertBold}</strong>
              <span className="whitespace-pre-line">{CONCERNS_DATA.alertBody}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcurementSection() {
  return (
    <section
      id="procurement"
      className="relative overflow-hidden bg-[#1E1226] px-6 py-16 md:px-12 lg:px-[80px] lg:py-[104px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={PROCUREMENT_DATA.bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(21,12,27,0.94) 30%, rgba(21,12,27,0.5) 70%, rgba(52,36,61,0.3) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-[40px] lg:min-h-[333.58px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px] lg:px-[40px]">
        <div className="flex flex-col items-start gap-[12.8px] pt-[6.11px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#D7C08F]">
              {PROCUREMENT_DATA.eyebrow}
            </p>
          </div>
          <h2 className="whitespace-pre-line pt-[2.65px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white md:text-[46px] md:leading-[52.89px]">
            {PROCUREMENT_DATA.heading}
          </h2>
          <p className="max-w-[540px] whitespace-pre-line pb-[15.8px] text-[17px] font-normal leading-[1.6em] text-white/80 lg:text-[18px]">
            {PROCUREMENT_DATA.body}
          </p>

          <Link
            href={PROCUREMENT_DATA.ctaHref}
            className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] pb-[18.91px] pt-[17.09px] text-[16.5px] font-semibold leading-[1.2em] text-[#34243D] transition hover:bg-[#F7F3F8]"
          >
            <span>{PROCUREMENT_DATA.ctaLabel}</span>
            <DownArrowIcon color="#34243D" size={18} />
          </Link>
        </div>

        <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
          <div>
            <StatusPill label={PROCUREMENT_DATA.cardPill} tone="neutral" />
          </div>
          <p className="whitespace-pre-line text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
            {PROCUREMENT_DATA.cardStatement}
          </p>
          <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[12px] text-[13.5px] leading-[1.6em] text-[#5B4720]">
            <span className="mt-[2px] shrink-0">
              <ProcurementWarnIcon />
            </span>
            <p className="whitespace-pre-line">{PROCUREMENT_DATA.cardWarning}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1, 2]);

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  return (
    <section
      id="faq"
      className="bg-white px-6 pt-16 md:px-12 lg:px-[40px] lg:pt-[112px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-[48px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {FAQ_DATA.eyebrow}
            </p>
          </div>
          <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] md:text-[42px]">
            {FAQ_DATA.heading}
          </h2>
          <p className="whitespace-pre-line pt-[1.8px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {FAQ_DATA.subtitle}
          </p>
          <div className="relative mt-[16.9px] h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[359.54px]">
            <Image
              src={FAQ_DATA.image}
              alt={FAQ_DATA.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[12px]">
          {FAQ_DATA.items.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={item.question}
                className={`rounded-[14px] border bg-white transition-shadow ${
                  isOpen
                    ? 'border-[#DDD3E3] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]'
                    : 'border-[#E7E1E9]'
                }`}
              >
                <button
                  type="button"
                  suppressHydrationWarning
                  aria-expanded={isOpen}
                  onClick={() => toggleIndex(idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-[24px] py-[22px] text-left"
                >
                  <span className="text-[17px] font-semibold leading-[1.6em] text-[#1D1722]">
                    {item.question}
                  </span>
                  <FaqToggleIcon isOpen={isOpen} />
                </button>
                {isOpen && (
                  <div className="whitespace-pre-line px-[24px] pb-[22.6px] pt-0 text-[15.5px] font-normal leading-[1.6em] text-[#4B4452]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RelatedResourcesSection() {
  return (
    <section
      id="related"
      className="bg-white px-6 pb-[72px] pt-20 md:px-12 lg:px-[40px] lg:pt-[208px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-[28px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722]">
          Related trust resources
        </h2>

        <div className="mt-[28px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {RELATED_TRUST_CARDS.map((card) => {
            const cardInner = (
              <>
                <div className="relative h-[150px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 228px"
                    className={`object-cover ${card.inPreparation ? 'opacity-75' : ''}`}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-[6px] px-[20px] pb-[20px] pt-[14px]">
                  <p className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#7A6230]">
                    {card.eyebrow}
                  </p>
                  <h3
                    className={`whitespace-pre-line text-[17px] font-bold leading-[1.6em] ${
                      card.inPreparation ? 'text-[#6B6372]' : 'text-[#1D1722]'
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`whitespace-pre-line leading-[1.6em] text-[#6B6372] ${
                      card.inPreparation
                        ? 'text-[13.5px] italic'
                        : 'text-[14px] font-normal leading-[22.4px]'
                    }`}
                  >
                    {card.subtitle}
                  </p>
                </div>
              </>
            );

            if (card.href) {
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="flex min-h-[312.55px] flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-shadow hover:shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
                >
                  {cardInner}
                </Link>
              );
            }

            return (
              <div
                key={card.title}
                className="flex min-h-[312.55px] flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
              >
                {cardInner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LedgerSection() {
  return (
    <section
      id="ledger"
      className="border-t border-[#E7E1E9] bg-[#FBF9F5] px-6 py-[72px] md:px-12 lg:px-[80px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-start gap-[32px] lg:flex-row lg:items-center lg:gap-[48px] lg:px-[40px]">
        <div className="relative h-[220px] w-[220px] shrink-0 overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[280px]">
          <Image
            src={LEDGER_DATA.image}
            alt={LEDGER_DATA.imageAlt}
            fill
            sizes="280px"
            className="object-cover"
          />
        </div>

        <div className="flex w-full flex-1 flex-col gap-[16px]">
          <h2 className="text-[26px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[30px]">
            {LEDGER_DATA.heading}
          </h2>

          <div className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-start gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
              <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                Status
              </span>
              <StatusPill label={LEDGER_DATA.statusPill} tone="neutral" />
            </div>

            {LEDGER_DATA.cards.map((card) => (
              <div
                key={card.term}
                className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
              >
                <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                  {card.term}
                </span>
                <span className="whitespace-pre-line text-[15px] font-medium leading-[1.6em] text-[#1D1722]">
                  {card.detail}
                </span>
              </div>
            ))}
          </div>

          <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.19px] text-[#6B6372]">
            <strong className="font-bold leading-[1.6em] text-[#1D1722]">
              {LEDGER_DATA.sourcesPrefix}
            </strong>
            {LEDGER_DATA.sourcesBody}
          </p>
        </div>
      </div>
    </section>
  );
}
