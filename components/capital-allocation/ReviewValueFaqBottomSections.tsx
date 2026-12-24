"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  CAPITAL_ALLOCATION_ASSETS,
  DISCLOSURE_PILLS,
  FAQ_ITEMS,
  LEDGER_CARDS,
  PORTFOLIO_VALUE_CARDS,
  RELATED_PATHWAYS,
  REVIEW_LOOP_STEPS,
} from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function ReviewAndExitSection() {
  return (
    <section aria-labelledby="rv-h" className="bg-white py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[0.8fr_1.2fr] lg:gap-[64px]">
          <div className="relative min-h-[340px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:min-h-[568px]">
            <Image
              src={CAPITAL_ALLOCATION_ASSETS.reviewDesk}
              alt="A laptop on a desk with golden accessories and a plant"
              fill
              sizes="(max-width: 1024px) 100vw, 456px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Review, change and exit</EyebrowRow>
            <h2
              id="rv-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Every choice can be revisited
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              A hypothetical follow-up loop. No fixed review cadence is
              promised.
            </p>

            <ol className="grid grid-cols-1 gap-[12px] pt-[7px] pb-[9px] sm:grid-cols-2">
              {REVIEW_LOOP_STEPS.map((item) => (
                <li
                  key={item.step}
                  className={cn(
                    "flex items-start gap-[14px] rounded-[18px] border p-[18px]",
                    item.highlighted
                      ? "border-[#34243D] bg-[#34243D]"
                      : "border-[#E7E1E9] bg-white"
                  )}
                >
                  <b className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[16px] font-extrabold text-[#150C1B]">
                    {item.step}
                  </b>
                  <div className="flex flex-col gap-[2px]">
                    <strong
                      className={cn(
                        "text-[16.5px] font-bold leading-[1.6]",
                        item.highlighted ? "text-white" : "text-[#1D1722]"
                      )}
                    >
                      {item.title}
                    </strong>
                    <span
                      className={cn(
                        "text-[14.5px] leading-[23.2px]",
                        item.highlighted ? "text-white/78" : "text-[#4B4452]"
                      )}
                    >
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ol>

            <div>
              <Link
                href="/portfolio-mandate"
                className="inline-flex items-center gap-[10px] rounded-full border border-[#34243D] px-[24px] py-[13px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#F7F3F8]"
              >
                <span>How portfolio stewardship works</span>
                <SvgIcon src={CAPITAL_ALLOCATION_ASSETS.reviewArrow} size={18} />
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function PortfolioValueSection() {
  return (
    <section
      aria-labelledby="pv-h"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={CAPITAL_ALLOCATION_ASSETS.portfolioValueBg}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.78) 0%, rgba(52, 36, 61, 0.55) 100%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow tone="straw" centered>
            Portfolio value
          </EyebrowRow>
          <h2
            id="pv-h"
            className="text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[54px]"
          >
            Built for durable enterprise value
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/80">
            The aim is long-term defensibility, not short-term returns. No
            valuations, returns or performance are published.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
          {PORTFOLIO_VALUE_CARDS.map((card, index) => (
            <li
              key={card.title}
              className="flex flex-col items-center gap-[5px] rounded-[22px] border border-white/18 bg-white/8 px-[22px] py-[28px] text-center backdrop-blur-[6px]"
            >
              <span className="mb-[6px] flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#B4965A]">
                <SvgIcon
                  src={CAPITAL_ALLOCATION_ASSETS.pvIcons[index]}
                  size={28}
                />
              </span>
              <strong className="text-[19px] font-bold leading-[1.6] text-white">
                {card.title}
              </strong>
              <span className="text-[14.5px] leading-[23.2px] text-white/80">
                {card.description}
              </span>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}

export function DisclosuresStripSection() {
  return (
    <section aria-labelledby="ds-h" className="bg-[#34243D] py-[26px]">
      <PageContainer>
        <div className="flex flex-col items-start justify-between gap-[20px] lg:flex-row lg:items-center lg:gap-[28px]">
          <h2
            id="ds-h"
            className="flex shrink-0 items-center gap-[10px] text-[18px] font-bold leading-[1.15] text-white"
          >
            <SvgIcon
              src={CAPITAL_ALLOCATION_ASSETS.disclosuresBanIcon}
              size={24}
            />
            <span>What this page is not</span>
          </h2>

          <ul className="flex flex-1 flex-wrap items-center gap-[8px] lg:justify-end">
            {DISCLOSURE_PILLS.map((label) => (
              <li
                key={label}
                className="rounded-full border border-white/25 px-[14px] py-[7px] text-[14px] font-medium leading-[1.6] text-white"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}

export function QualifiedConversionSection() {
  return (
    <section
      aria-labelledby="iq-h"
      className="relative overflow-hidden bg-[#1E1226] py-[104px]"
    >
      <Image
        src={CAPITAL_ALLOCATION_ASSETS.conversionBg}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.50) 70%, rgba(52, 36, 61, 0.30) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[56px]">
          <div className="flex flex-col gap-[13px]">
            <EyebrowRow tone="straw">Strategic alignment</EyebrowRow>
            <h2
              id="iq-h"
              className="text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px]"
            >
              Discuss strategic alignment
            </h2>
            <p className="max-w-[540px] pb-[15px] text-[18px] leading-[1.6] text-white/80">
              Conversations will open only once a staffed, privacy-reviewed
              route is approved. Until then, the portfolio approach pages are
              the best place to start.
            </p>
            <div>
              <Link
                href="/our-approach-overview"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#F7F3F8]"
              >
                <span>Explore our portfolio approach</span>
                <SvgIcon
                  src={CAPITAL_ALLOCATION_ASSETS.conversionArrow}
                  size={18}
                />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-[16px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <StatusPill label="Not yet available" tone="gray" />
            <p className="text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
              This page explains a strategic ownership approach. It is not an
              offer of investment, financing, securities, advice or a commitment
              to provide capital.
            </p>
            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[13px]">
              <span className="mt-[2px] shrink-0">
                <SvgIcon
                  src={CAPITAL_ALLOCATION_ASSETS.conversionWarningIcon}
                  size={18}
                />
              </span>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                No business plans, financial projections, investor data or
                confidential documents should be sent through this website.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function CapitalAllocationFaqSection() {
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
    <section aria-labelledby="faq-h" className="bg-white pt-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[72px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>FAQs</EyebrowRow>
            <h2
              id="faq-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Capital allocation, answered
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Direct answers about eligibility, applications, financing,
              timelines, ownership and advice. The first three are open by
              default.
            </p>
            <div className="relative mt-[17px] h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[376px]">
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.faqDesk}
                alt="Hands typing on a laptop on a white desk beside a plant"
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
                        <SvgIcon
                          src={CAPITAL_ALLOCATION_ASSETS.faqOpenIcon}
                          size={26}
                        />
                      </span>
                    ) : (
                      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#F7F3F8]">
                        <SvgIcon
                          src={CAPITAL_ALLOCATION_ASSETS.faqClosedIcon}
                          size={18}
                        />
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

export function RelatedPathwaysSection() {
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
            Related pathways
          </h2>

          <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PATHWAYS.map((item) => (
              <li key={item.title}>
                {item.inPrep || !item.href ? (
                  <div className="flex h-[263px] flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]">
                    <div className="relative h-[150px] w-full shrink-0 overflow-hidden bg-white/70">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 286px"
                        className="object-cover opacity-75"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-[20px] pt-[17px]">
                      <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                        {item.eyebrow}
                      </span>
                      <strong className="mt-[2px] text-[17px] font-bold leading-[1.6] text-[#6B6372]">
                        {item.title}
                      </strong>
                      <span className="mt-[2px] text-[13.5px] italic leading-[1.6] text-[#6B6372]">
                        {item.description}
                      </span>
                    </div>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="group flex h-[263px] flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition hover:border-[#C9BDD1] hover:shadow-[0_12px_30px_-20px_rgba(52,36,61,0.35)]"
                  >
                    <div className="relative h-[150px] w-full shrink-0 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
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
                )}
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
              src={CAPITAL_ALLOCATION_ASSETS.ledgerCoffee}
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
                  <StatusPill label="Draft, not approved" tone="gray" />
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
              Zoiko Markets About page and homepage, and the Our Approach menu.
              No allocation amounts, committees, scoring weights, review
              cadence, forecasts or financing commitments are published. Talvrin
              is a trading name of Zoiko Markets.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
