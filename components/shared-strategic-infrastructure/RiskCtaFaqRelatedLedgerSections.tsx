"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BOUNDARY_PILLS,
  FAQ_ITEMS,
  LEDGER_CARDS,
  RELATED_PATHWAYS,
  RISK_FAILURE_MODES,
  SSI_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function RiskRollbackSection() {
  return (
    <section aria-labelledby="rk-h" className="bg-white py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[64px]">
          <div className="relative min-h-[340px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:min-h-[568px]">
            <Image
              src={SSI_ASSETS.riskMountain}
              alt="A snow-capped mountain under heavy storm clouds"
              fill
              sizes="(max-width: 1024px) 100vw, 488px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Risk, exception and rollback</EyebrowRow>
            <h2
              id="rk-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              When something goes wrong
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Proposed responses to five common failure modes.
            </p>

            <ul className="flex flex-col gap-[10px] pt-[7px]">
              {RISK_FAILURE_MODES.map((item) => (
                <li
                  key={item.mode}
                  className="flex flex-col gap-[6px] rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[15px] sm:flex-row sm:items-center sm:gap-[14px]"
                >
                  <strong className="w-[200px] shrink-0 text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                    {item.mode}
                  </strong>
                  <span className="hidden shrink-0 sm:inline-flex">
                    <SvgIcon src={SSI_ASSETS.riskArrow} size={22} />
                  </span>
                  <span className="text-[15px] leading-[24px] text-[#1D1722]">
                    {item.response}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-[12px] rounded-[14px] bg-[#34243D] px-[18px] py-[14px] text-white">
              <SvgIcon src={SSI_ASSETS.riskRule} size={22} />
              <p className="text-[16px] font-semibold leading-[1.6]">
                No silent continuation after a high-risk exception.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function RegulatoryBoundariesBandSection() {
  return (
    <section aria-labelledby="ds-h" className="bg-[#34243D] py-[26px]">
      <PageContainer>
        <div className="flex flex-col items-start justify-between gap-[20px] lg:flex-row lg:items-center lg:gap-[28px]">
          <h2
            id="ds-h"
            className="flex shrink-0 items-center gap-[10px] text-[18px] font-bold leading-[1.15] text-white"
          >
            <SvgIcon src={SSI_ASSETS.boundariesBan} size={24} />
            <span>Boundaries</span>
          </h2>

          <ul className="flex flex-1 flex-wrap items-center gap-[8px] lg:justify-end">
            {BOUNDARY_PILLS.map((label) => (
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

export function ConditionalCtaSection() {
  return (
    <section
      aria-labelledby="iq-h"
      className="relative overflow-hidden bg-[#1E1226] py-[104px]"
    >
      <Image
        src={SSI_ASSETS.ctaBg}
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
            <EyebrowRow tone="straw">Strategic partnership</EyebrowRow>
            <h2
              id="iq-h"
              className="text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px]"
            >
              Discuss a strategic partnership
            </h2>
            <p className="max-w-[540px] pb-[15px] text-[18px] leading-[1.6] text-white/80">
              This route opens only once its destination, staffing and privacy
              review are approved. Until then, the capability areas and related
              pages are the best place to start.
            </p>
            <div>
              <a
                href="#capability-directory"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#F7F3F8]"
              >
                <span>Explore the seven capability areas</span>
                <SvgIcon src={SSI_ASSETS.ctaArrow} size={18} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-[16px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <StatusPill label="Not yet available" tone="gray" />
            <p className="text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
              Nothing on this page is a service offer, contract or commitment to
              provide shared capabilities.
            </p>
            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[13px]">
              <span className="mt-[2px] shrink-0">
                <SvgIcon src={SSI_ASSETS.ctaWarning} size={18} />
              </span>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                No customer data, credentials, licensed datasets or confidential
                documents should be sent through this website.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function SsiFaqSection() {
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
              Shared infrastructure, answered
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Short answers to the questions operators ask first. The first
              three are open by default.
            </p>
            <div className="relative mt-[17px] h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[376px]">
              <Image
                src={SSI_ASSETS.faqDesk}
                alt="A laptop on a dark wooden desk beside a white chair"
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
                        <SvgIcon src={SSI_ASSETS.faqOpen} size={26} />
                      </span>
                    ) : (
                      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#F7F3F8]">
                        <SvgIcon src={SSI_ASSETS.faqClosed} size={18} />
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
                  <div className="flex h-[285px] flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]">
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
                    className="group flex h-[285px] flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition hover:border-[#C9BDD1] hover:shadow-[0_12px_30px_-20px_rgba(52,36,61,0.35)]"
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
              src={SSI_ASSETS.ledgerLights}
              alt="Blurred city lights reflected in dark water at night"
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
              Zoiko Markets About page and Our Approach, the homepage, and the
              Our Approach menu. No tools, vendors, APIs, certifications,
              service levels or savings are published. Talvrin is a trading name
              of Zoiko Markets.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
