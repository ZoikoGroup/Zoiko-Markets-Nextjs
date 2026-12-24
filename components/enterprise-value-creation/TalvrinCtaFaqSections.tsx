"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { EV_FAQ_ITEMS, TALVRIN_QUALIFIERS } from "./data";
import { EvContainer, EvEyebrow, EvStatusPill, EvSvgIcon } from "./ui";

export function TalvrinExampleSection() {
  return (
    <section className="relative overflow-hidden py-[96px]">
      <Image
        src="/images/enterprise-value-creation/talvrin-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.92) 35%, rgba(52, 36, 61, 0.55) 100%)",
        }}
      />

      <EvContainer className="relative z-10 flex flex-col items-center gap-[40px] lg:flex-row lg:gap-[56px]">
        <div className="flex w-full flex-col gap-[13px] pt-[6px] lg:w-1/2">
          <EvEyebrow tone="straw">Talvrin, with tight qualifiers</EvEyebrow>
          <h2 className="pt-[3px] text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[40px]">
            Our flagship, as a conceptual example
          </h2>
          <p className="text-[16.5px] leading-[1.6] text-white/80">
            Talvrin is the confirmed flagship trading name of Zoiko Markets. It
            illustrates the aim of evidence-led market research.
          </p>
          <Link
            href="/talvrin"
            className="inline-flex w-fit items-center gap-[8px] pt-[8px] text-[15.5px] font-semibold text-[#E9DBB9] underline underline-offset-4 transition hover:text-white"
          >
            <span>Visit the Talvrin page</span>
            <EvSvgIcon
              src="/images/enterprise-value-creation/icon-talvrin-arrow.svg"
              size={18}
            />
          </Link>
        </div>

        <dl className="flex w-full flex-col gap-[12px] py-[16px] lg:w-1/2">
          {TALVRIN_QUALIFIERS.map((q) => (
            <div
              key={q.term}
              className="flex flex-col gap-[4px] rounded-[16px] border border-white/20 bg-white/8 px-[20px] py-[16px]"
            >
              <dt className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#D7C08F]">
                {q.term}
              </dt>
              <dd className="text-[16px] font-semibold leading-[1.45] text-white">
                {q.details}
              </dd>
            </div>
          ))}
        </dl>
      </EvContainer>
    </section>
  );
}

export function OpportunityCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#1E1226] py-[104px]">
      <Image
        src="/images/enterprise-value-creation/cta-bg.webp"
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
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
        }}
      />

      <EvContainer className="relative z-10 grid grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
        <div className="flex flex-col items-start gap-[13px] pt-[6px]">
          <EvEyebrow tone="straw">Build, partner or collaborate</EvEyebrow>
          <h2 className="pt-[3px] text-[34px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[42px]">
            Find the right opportunity
          </h2>
          <p className="max-w-[540px] pb-[15px] text-[16.5px] leading-[1.6] text-white/80">
            Find the right opportunity to build, partner or collaborate—subject
            to current contact availability.
          </p>
          <Link
            href="/our-approach-overview"
            className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] shadow-[0_14px_32px_-16px_rgba(21,12,27,0.5)] transition hover:bg-[#FBF9F5]"
          >
            <span>See related pages</span>
            <EvSvgIcon
              src="/images/enterprise-value-creation/icon-cta-arrow.svg"
              size={18}
            />
          </Link>
        </div>

        <div className="flex flex-col gap-[14px] rounded-[18px] bg-white p-[26px] shadow-[0_20px_50px_-24px_rgba(21,12,27,0.35)]">
          <EvStatusPill
            tone="gray"
            label="Strategic opportunity route not yet available"
          />
          <p className="text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
            No form is offered until a staffed, privacy-reviewed route is
            confirmed.
          </p>
          <div className="flex items-start gap-[10px] rounded-[12px] border border-[#ECCD9B] bg-[#FDF6E9] px-[14px] py-[12px]">
            <span className="pt-[2px]">
              <EvSvgIcon
                src="/images/enterprise-value-creation/icon-cta-warning.svg"
                size={18}
              />
            </span>
            <p className="text-[14px] leading-[21.5px] text-[#5C431B]">
              Please don’t send confidential business plans, financials or
              personal data through this website.
            </p>
          </div>
        </div>
      </EvContainer>
    </section>
  );
}

export function EvFaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    EV_FAQ_ITEMS.reduce<number[]>((acc, item, index) => {
      if (item.defaultOpen) acc.push(index);
      return acc;
    }, [])
  );

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="bg-white py-[96px] lg:py-[112px]">
      <EvContainer className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-[15px] pt-[6px]">
          <EvEyebrow>FAQs</EvEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[38px]">
            Five questions, answered
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#6B6570]">
            General information about our approach, not investment advice.
          </p>
          <div className="relative mt-[12px] h-[340px] w-full overflow-hidden rounded-[18px] sm:h-[360px]">
            <Image
              src="/images/enterprise-value-creation/faq-cafe.webp"
              alt="A cup of coffee and a phone on a café table"
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[12px]">
          {EV_FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[14px] border border-[#E7E1E9] bg-white shadow-[0_14px_34px_-22px_rgba(21,12,27,0.2)]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-[16px] px-[24px] py-[20px] text-left transition hover:bg-[#FBF9F5]/60"
                >
                  <span className="text-[17px] font-bold leading-[1.45] text-[#1D1722]">
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] transition ${
                      isOpen ? "bg-[#34243D]" : "bg-[#ECE8F6]"
                    }`}
                  >
                    <EvSvgIcon
                      src={
                        isOpen
                          ? "/images/enterprise-value-creation/icon-faq-open.svg"
                          : "/images/enterprise-value-creation/icon-faq-closed.svg"
                      }
                      size={isOpen ? 22 : 18}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-[24px] pt-0 pb-[22px]">
                    <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </EvContainer>
    </section>
  );
}
