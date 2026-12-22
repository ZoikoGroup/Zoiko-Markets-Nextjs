"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CONTACT_ASSETS,
  FAQ_ITEMS,
  LEDGER_CARDS,
  RELATED_PAGES,
} from "./data";
import {
  EyebrowRow,
  HollowStatePill,
  PageContainer,
  SvgIcon,
} from "./ui";

export function ContactFaqSection() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>(
    () => {
      const initial: Record<number, boolean> = {};
      FAQ_ITEMS.forEach((item, index) => {
        if (item.defaultOpen) initial[index] = true;
      });
      return initial;
    }
  );

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section
      aria-labelledby="faq-h"
      className="bg-white pt-[112px] lg:pt-[180px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[72px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>FAQs</EyebrowRow>
            <h2
              id="faq-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Before you get in touch
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Who to contact, what not to send and what happens next. The first
              three are open by default.
            </p>
            <div className="relative mt-[17px] h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[376px]">
              <Image
                src={CONTACT_ASSETS.faqDesk}
                alt="A laptop and a plant on a bright white desk"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = Boolean(openIndices[index]);
              return (
                <div
                  key={item.question}
                  className={
                    isOpen
                      ? "rounded-[14px] border border-[#DDD3E3] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                      : "rounded-[14px] border border-[#E7E1E9] bg-white"
                  }
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-center justify-between gap-[16px] px-[24px] py-[15px] text-left"
                  >
                    <span className="text-[17px] font-semibold leading-[1.6] text-[#1D1722]">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[17px] bg-[#34243D]">
                        <SvgIcon src={CONTACT_ASSETS.faqOpen} size={26} />
                      </span>
                    ) : (
                      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#F7F3F8]">
                        <SvgIcon src={CONTACT_ASSETS.faqClosed} size={18} />
                      </span>
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-[24px] pb-[22px]">
                      <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function RelatedPagesSection() {
  return (
    <section
      aria-labelledby="rel-h"
      className="bg-white pt-[112px] pb-[72px] lg:pt-[180px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[28px]">
          <h2
            id="rel-h"
            className="text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[28px]"
          >
            Read more first
          </h2>

          <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PAGES.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="group flex h-[263px] flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition hover:border-[#C9BDD1] hover:shadow-[0_12px_30px_-20px_rgba(52,36,61,0.35)]"
                >
                  <div className="relative h-[150px] w-full shrink-0 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 286px"
                      className="object-cover transition duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-[20px] pt-[17px]">
                    <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                      {item.eyebrow}
                    </span>
                    <strong className="mt-[2px] text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                      {item.title}
                    </strong>
                    <span className="mt-[2px] text-[14px] leading-[22.4px] text-[#6B6372]">
                      {item.description}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}

export function PublishingLedgerSection() {
  return (
    <section
      aria-labelledby="trust-h"
      className="border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]"
    >
      <PageContainer>
        <div className="flex flex-col items-start gap-[32px] lg:flex-row lg:items-center lg:gap-[48px]">
          <div className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[280px]">
            <Image
              src={CONTACT_ASSETS.ledgerCoffee}
              alt="A cup of coffee on a white table seen from above"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col gap-[16px]">
            <h2
              id="trust-h"
              className="text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[30px]"
            >
              Publishing and governance
            </h2>

            <dl className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px] pb-[24px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Status
                </dt>
                <dd className="pt-[2px]">
                  <HollowStatePill label="Draft, not approved" />
                </dd>
              </div>

              {LEDGER_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px] pb-[24px]"
                >
                  <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                    {card.label}
                  </dt>
                  <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                    {card.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-[14.5px] leading-[1.6] text-[#6B6372]">
              <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
              the Zoiko Markets homepage and its footer contact links, and the
              site navigation. No email addresses, phone numbers, offices,
              response times or form endpoints are published. Talvrin is a
              trading name of Zoiko Markets.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
