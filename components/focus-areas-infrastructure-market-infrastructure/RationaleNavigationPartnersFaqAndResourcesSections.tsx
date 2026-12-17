"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FAQS,
  PUBLICATION_STATUS,
  RATIONALE_CARDS,
  RELATED_FOCUS_CARDS,
  RELATED_RESOURCES,
} from "./data";
import { RelatedFocusIcon } from "./icons";
import { SectionBandHeader } from "./ui";

export function RationaleSection() {
  return (
    <section className="bg-[#F7F8F3] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="13"
          title="Ownership and investment rationale"
          subtitle="Why a holding company focuses on infrastructure."
          tag="Rationale"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
          {RATIONALE_CARDS.map((card) => (
            <article key={card.title} className="bg-white border border-[#DCDED9] flex flex-col">
              <div className="relative h-[190px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
              <div className="p-[22px] flex flex-col gap-[6px]">
                <h3 className="text-[19px] font-medium text-[#1F2925]">
                  {card.title}
                </h3>
                <p className="text-[14.5px] leading-[23.5px] text-[#5F6863] whitespace-pre-line">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedFocusAreasNavSection() {
  return (
    <section className="bg-[#F7F8F3] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="14"
          title="Talvrin and related focus areas"
          subtitle="How Market Infrastructure sits alongside other parts of the mandate."
          tag="Navigation"
        />

        <div className="border-t border-[#1F2925] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_FOCUS_CARDS.map((card, idx) => (
            <Link
              key={card.title}
              href={card.href}
              className={`group py-[22px] flex flex-col gap-[8px] ${
                idx === 0
                  ? "pr-[22px]"
                  : "px-[22px] border-t sm:border-t-0 sm:border-l border-[#DCDED9]"
              }`}
            >
              <RelatedFocusIcon title={card.title} />
              <h3 className="text-[18px] font-medium text-[#1F2925] group-hover:text-[#34243D] transition-colors">
                {card.title}
              </h3>
              <p className="text-[14px] leading-[22px] text-[#5F6863] whitespace-pre-line">
                {card.description}
              </p>
              {"note" in card && card.note && (
                <p className="text-[12px] text-[#8A6E35]">{card.note}</p>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StrategicPartnershipsBanner() {
  return (
    <section className="bg-[#F7F8F3] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <div className="bg-white border border-[#1F2925] grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-[32px] lg:p-[44px] flex flex-col justify-center gap-[10px]">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5F6863]">
              Strategic partnerships
            </p>
            <h2 className="text-[30px] sm:text-[36px] font-medium leading-[40.31px] tracking-[-0.03em] text-[#1F2925]">
              Learn how infrastructure fits the
              <br className="hidden lg:inline" /> Zoiko Markets portfolio
            </h2>
            <p className="text-[15.5px] leading-[25.5px] text-[#5F6863]">
              Exploring a strategic infrastructure opportunity? Start with the
              principles
              <br className="hidden lg:inline" /> above. A qualified inquiry
              route will open once it is staffed and privacy-
              <br className="hidden lg:inline" />
              reviewed.
            </p>

            <div className="pt-[10px] flex flex-col items-start gap-[12px]">
              <Link
                href="/contact"
                className="inline-flex items-center gap-[10px] bg-[#34243D] border border-[#34243D] rounded-[2px] px-[22px] py-[13px] text-[14.5px] font-medium text-white hover:bg-[#2a1d31] transition-colors"
              >
                <span>Discuss a strategic infrastructure opportunity</span>
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                  <path
                    d="M3.33301 8H12.6663M8.66634 4L12.6663 8L8.66634 12"
                    stroke="currentColor"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="/our-approach-overview"
                className="inline-flex items-center border border-[#1F2925]/35 rounded-[2px] px-[22px] py-[13px] text-[14.5px] font-medium text-[#1F2925] hover:border-[#1F2925] transition-colors"
              >
                Read our approach
              </Link>
            </div>
          </div>

          <div className="relative min-h-[260px] lg:min-h-[412px]">
            <Image
              src="/images/focus-areas-infrastructure-market-infrastructure/partner-meeting.webp"
              alt="Modern office meeting space"
              fill
              sizes="(max-width: 1024px) 100vw, 528px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function DirectAnswersSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="16"
          title="Direct answers"
          subtitle="Short, factual answers — including what is not operating."
          tag="FAQ"
        />

        <div className="border-t border-[#1F2925]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.code} className="border-b border-[#DCDED9]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  suppressHydrationWarning
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-[22px] flex items-center justify-between gap-[16px] text-left cursor-pointer"
                >
                  <div className="flex items-center gap-[24px]">
                    <span className="text-[12px] font-semibold tracking-[0.12em] text-[#8A6E35] w-[44px] shrink-0">
                      {item.code}
                    </span>
                    <span className="text-[17px] font-medium text-[#1F2925]">
                      {item.question}
                    </span>
                  </div>
                  <span className="text-[24px] font-light text-[#8A6E35] shrink-0">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-[22px] pl-[68px] text-[15.5px] leading-[25.5px] text-[#5F6863] max-w-[820px] whitespace-pre-line">
                    {item.answer}
                  </p>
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
    <section className="bg-white py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="17"
          title="Related resources"
          subtitle="Continue through the mandate."
          tag="Ledger"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-[32px] lg:gap-[40px] items-start">
          <ul className="border-t border-[#1F2925]">
            {RELATED_RESOURCES.map((item) => (
              <li key={item.title} className="border-b border-[#DCDED9]">
                <Link
                  href={item.href}
                  className="py-[16px] flex items-center justify-between gap-[16px] group"
                >
                  <div>
                    <p className="text-[16px] font-medium text-[#1F2925] group-hover:text-[#34243D] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-[13.5px] text-[#5F6863]">{item.subtitle}</p>
                  </div>
                  <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
                    <path
                      d="M4.16602 10H15.8327M10.8327 15L15.8327 10L10.8327 5"
                      stroke="#1F2925"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>

          {/* Publication status card */}
          <div className="bg-white border border-[#1F2925]">
            <div className="px-[18px] py-[14px] border-b border-[#1F2925] flex items-center justify-between">
              <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1F2925]">
                Publication record
              </span>
              <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8A6E35]">
                Draft
              </span>
            </div>
            <dl>
              {PUBLICATION_STATUS.map((row, idx) => (
                <div
                  key={row.term}
                  className={`px-[18px] py-[12px] flex items-center justify-between gap-[16px] ${
                    idx < PUBLICATION_STATUS.length - 1
                      ? "border-b border-[#DCDED9]"
                      : ""
                  }`}
                >
                  <dt className="text-[13.5px] text-[#5F6863]">{row.term}</dt>
                  <dd className="text-[13.5px] font-medium text-[#1F2925] text-right">
                    {row.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
