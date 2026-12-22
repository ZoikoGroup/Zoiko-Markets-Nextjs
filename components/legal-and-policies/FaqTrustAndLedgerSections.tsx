'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FAQ_DATA, GOVERNANCE_TRUST_DATA, LEDGER_DATA } from './data';
import { FaqToggleIcon, NeutralStatusPill } from './icons';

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
          <div className="relative mt-[16.9px] h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[359.44px]">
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
                  <div className="whitespace-pre-line px-[24px] pb-[22.69px] pt-0 text-[15.5px] font-normal leading-[1.6em] text-[#4B4452]">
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

export function GovernanceTrustSection() {
  return (
    <section
      id="governance-trust"
      className="bg-white px-6 pb-[72px] pt-20 md:px-12 lg:px-[40px] lg:pt-[208px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-[28px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722]">
          {GOVERNANCE_TRUST_DATA.heading}
        </h2>

        <div className="mt-[28px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {GOVERNANCE_TRUST_DATA.cards.map((card) => {
            const inner = (
              <>
                <div className="relative h-[150px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 286px"
                    className={`object-cover ${card.inPreparation ? 'opacity-75' : ''}`}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-[6px] px-[20px] pb-[20px] pt-[14px]">
                  <p className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#7A6230]">
                    {card.eyebrow}
                  </p>
                  <h3
                    className={`text-[17px] font-bold leading-[1.6em] ${
                      card.inPreparation ? 'text-[#6B6372]' : 'text-[#1D1722]'
                    }`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`leading-[1.6em] text-[#6B6372] ${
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
                  className="flex min-h-[262.97px] flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-shadow hover:shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
                >
                  {inner}
                </Link>
              );
            }

            return (
              <div
                key={card.title}
                className="flex min-h-[262.97px] flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
              >
                {inner}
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
              <NeutralStatusPill label={LEDGER_DATA.statusPill} />
            </div>

            {LEDGER_DATA.cards.map((card) => (
              <div
                key={card.term}
                className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
              >
                <span className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#6B6372]">
                  {card.term}
                </span>
                <span className="text-[15px] font-medium leading-[1.6em] text-[#1D1722]">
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
