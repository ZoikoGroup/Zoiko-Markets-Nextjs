"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  GOVERNANCE_FAQS,
  PUBLISHING_STATUS_CARDS,
  RELATED_GOVERNANCE_CARDS,
  TRUST_DOCUMENT_CARDS,
} from "./data";
import {
  DocumentCardIcon,
  FaqToggleBadge,
  HeroArrowIcon,
  InquiryWarnIcon,
} from "./icons";

export function DocumentsSection() {
  return (
    <section
      id="documents"
      className="w-full scroll-mt-[84px] bg-[#FBF9F5] py-[84px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[48px] px-[20px] lg:gap-[56px] lg:px-[40px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <div className="flex items-center justify-center gap-[10px]">
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
              Governance documents and disclosures
            </p>
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
          </div>
          <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            Trust and policy pages
          </h2>
          <p className="max-w-[720px] pt-[2px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "No verification badges are shown, because none is evidenced yet. Pages that aren’t\nready aren’t linked."
            }
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_DOCUMENT_CARDS.map((card) => (
            <li key={card.key} className="flex">
              <Link
                href={card.href}
                className="flex w-full flex-col gap-[7px] rounded-[20px] border border-[#E7E1E9] bg-white p-[24px] transition-shadow hover:shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
              >
                <span className="mb-[6px] flex h-[44px] w-[44px] items-center justify-center rounded-[13px] bg-[#34243D]">
                  <DocumentCardIcon itemKey={card.key} />
                </span>
                <strong className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                  {card.title}
                </strong>
                <span className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
                  {card.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function InquirySection() {
  return (
    <section
      id="inquiry"
      className="relative w-full scroll-mt-[84px] overflow-hidden bg-[#1E1226] py-[84px] lg:py-[104px]"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/governance-overview/inquiry-bg.webp"
          alt="Institutional inquiry twilight glass hall"
          fill
          sizes="100vw"
          className="object-cover opacity-[0.85]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] lg:flex-row lg:items-center lg:gap-[56px] lg:px-[40px]">
        {/* Left Copy & CTA (1.15fr ≈ 56%) */}
        <div className="flex w-full flex-col gap-[13px] pt-[6px] lg:w-[56%] lg:shrink-0">
          <div className="flex items-center gap-[10px]">
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#D7C08F] uppercase">
              Institutional questions
            </p>
          </div>

          <h2 className="pt-[3px] text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] sm:leading-[52.89px]">
            Have a governance question?
          </h2>

          <p className="max-w-[540px] pb-[16px] text-[17px] font-normal leading-[1.6] text-white/80 sm:text-[18px] lg:whitespace-pre-line">
            {
              "Start with the pages above. An institutional inquiry route will\nopen only once it’s staffed, privacy-reviewed and tested."
            }
          </p>

          <a
            href="#documents"
            className="inline-flex w-fit items-center justify-center gap-[10px] rounded-full bg-white px-[28px] pt-[17px] pb-[19px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F7F3F8]"
          >
            <span>Find your starting point</span>
            <HeroArrowIcon className="shrink-0" />
          </a>
        </div>

        {/* Right White Status Card (0.85fr) */}
        <div className="flex flex-1 flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
          <span className="inline-flex w-fit items-center gap-[8px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[14px] py-[5px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
            <span className="h-[8px] w-[8px] rounded-full border-2 border-[#4F4C55]" />
            Institutional inquiries not yet available
          </span>

          <p className="pb-[8px] text-[18px] font-semibold leading-[28.8px] text-[#1D1722] lg:whitespace-pre-line">
            {"No form is offered, and no response times are\npromised."}
          </p>

          <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[13px]">
            <span className="mt-[2px]">
              <InquiryWarnIcon />
            </span>
            <p className="text-[13.5px] font-normal leading-[21.5px] text-[#5B4720] lg:whitespace-pre-line">
              {
                "Please don’t send confidential, personal or case\ninformation through this website."
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openSet, setOpenSet] = useState<Record<number, boolean>>({
    0: true,
    1: true,
  });

  const toggleIndex = (idx: number) => {
    setOpenSet((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section
      id="faq"
      className="w-full scroll-mt-[84px] bg-white pt-[84px] lg:pt-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-[40px] px-[20px] lg:flex-row lg:gap-[72px] lg:px-[40px]">
        {/* Left Sticky Info + Cafe Image (0.85fr ≈ 40%) */}
        <div className="flex w-full flex-col gap-[15px] pt-[6px] lg:w-[40%] lg:shrink-0">
          <div className="flex items-center gap-[10px]">
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
              FAQs
            </p>
          </div>

          <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] sm:whitespace-pre-line">
            {"Governance, in plain\nEnglish"}
          </h2>

          <p className="pt-[2px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px]">
            General information, not legal advice.
          </p>

          <figure className="relative mt-[16px] h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[360px]">
            <Image
              src="/images/governance-overview/faq-cafe.webp"
              alt="A cup of coffee and a phone on a wooden café table"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </figure>
        </div>

        {/* Right 6-Item Accordion (1.15fr) */}
        <div className="flex flex-1 flex-col gap-[12px]">
          {GOVERNANCE_FAQS.map((faq, idx) => {
            const isOpen = Boolean(openSet[idx]);
            return (
              <div
                key={faq.question}
                className={`rounded-[14px] border border-[#DDD3E3] bg-white transition-shadow ${
                  isOpen
                    ? "shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                    : ""
                }`}
              >
                <h3>
                  <button
                    type="button"
                    suppressHydrationWarning
                    aria-expanded={isOpen}
                    onClick={() => toggleIndex(idx)}
                    className="flex h-[78px] w-full cursor-pointer items-center justify-between gap-[16px] px-[24px] text-left focus:outline-none"
                  >
                    <span className="text-[17px] font-semibold leading-[1.6] text-[#1D1722]">
                      {faq.question}
                    </span>
                    <FaqToggleBadge isOpen={isOpen} />
                  </button>
                </h3>
                {isOpen && (
                  <div className="px-[24px] pb-[22px]">
                    <p className="text-[15.5px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
                      {faq.answer}
                    </p>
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

export function RelatedGovernanceSection() {
  return (
    <section className="w-full bg-white pt-[112px] pb-[72px] lg:pt-[208px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[28px] px-[20px] lg:px-[40px]">
        <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
          Continue through Governance
        </h2>

        <ul className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
          {RELATED_GOVERNANCE_CARDS.map((card) => {
            if (card.inPreparation) {
              return (
                <li
                  key={card.title}
                  className="flex flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5] pb-[20px] opacity-75"
                >
                  <figure className="relative mb-[14px] h-[150px] w-full overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 387px"
                      className="object-cover"
                    />
                  </figure>
                  <span className="px-[20px] text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] text-[#7A6230] uppercase">
                    {card.eyebrow}
                  </span>
                  <strong className="px-[20px] pt-[3px] text-[17px] font-bold leading-[1.6] text-[#6B6372]">
                    {card.title}
                  </strong>
                  <span className="px-[20px] pt-[2px] text-[13.5px] font-normal italic leading-[1.6] text-[#6B6372]">
                    {card.description}
                  </span>
                </li>
              );
            }

            return (
              <li key={card.title} className="flex">
                <a
                  href={card.href ?? "#"}
                  className="group flex w-full flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white pb-[20px] transition-shadow hover:shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                >
                  <figure className="relative mb-[14px] h-[150px] w-full overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 387px"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </figure>
                  <span className="px-[20px] text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] text-[#7A6230] uppercase">
                    {card.eyebrow}
                  </span>
                  <strong className="px-[20px] pt-[3px] text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                    {card.title}
                  </strong>
                  <span className="px-[20px] pt-[2px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
                    {card.description}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function PublishingStatusSection() {
  return (
    <section
      id="status"
      className="w-full scroll-mt-[84px] border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[40px] px-[20px] lg:flex-row lg:gap-[48px] lg:px-[40px]">
        <figure className="relative h-[280px] w-[280px] shrink-0 overflow-hidden rounded-[18px]">
          <Image
            src="/images/governance-overview/status-book.webp"
            alt="An open book beside a cup of coffee on a marble table"
            fill
            sizes="280px"
            className="object-cover"
          />
        </figure>

        <div className="flex flex-1 flex-col gap-[16px]">
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Publishing and review
          </h2>

          <dl className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 xl:grid-cols-4">
            {PUBLISHING_STATUS_CARDS.map((card) => (
              <div
                key={card.term}
                className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
              >
                <dt className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] text-[#6B6372] uppercase">
                  {card.term}
                </dt>
                <dd>
                  {card.isBadge ? (
                    <span className="inline-flex items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[12px] py-[4px] text-[12px] font-semibold leading-[1.3] tracking-[0.01em] whitespace-nowrap text-[#4F4C55]">
                      <span className="h-[8px] w-[8px] rounded-full border-2 border-[#4F4C55]" />
                      {card.value}
                    </span>
                  ) : (
                    <span className="text-[15px] font-medium leading-[1.5] text-[#1D1722] whitespace-pre-line">
                      {card.value}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <p className="text-[14.5px] font-normal leading-[23.19px] text-[#6B6372] lg:whitespace-pre-line">
            <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
            {
              "the Zoiko Markets homepage (holding-company role and five active-ownership functions) and About Us page\n(governance before scale, common standards, eight admission criteria and company hierarchy). No board roster, committee\ncharter, authorization, audit, certification or risk score is claimed."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
