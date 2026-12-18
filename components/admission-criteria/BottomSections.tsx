"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FAQS, IMG_BASE, PUBLICATION_ITEMS, RELATED_PATHS } from "./data";
import { Eyebrow, SectionContainer, StatusPill, SvgIcon } from "./ui";

export function ProspectivePartnersSection() {
  return (
    <section className="relative overflow-hidden bg-[#1E1226] py-20 lg:py-[104px]">
      <Image
        src={`${IMG_BASE}/partner-path-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-[0.85]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.50) 70%, rgba(52, 36, 61, 0.30) 100%)",
        }}
      />

      <SectionContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
          {/* Left column */}
          <div className="flex flex-col items-start gap-[13px]">
            <Eyebrow tone="dark">Prospective partners</Eyebrow>
            <h2 className="pt-[3px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] sm:leading-[52.89px]">
              Discuss strategic fit
            </h2>
            <p className="max-w-[540px] pb-[14px] text-[17px] leading-[1.6] text-white/80 sm:text-[18px]">
              A conversation about fit opens only once a secure, staffed intake
              exists. There is no application, and nothing you read here commits
              either side.
            </p>
            <Link
              href="/portfolio-mandate"
              className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] py-[17.5px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
            >
              <span>Explore portfolio mandate</span>
              <SvgIcon src={`${IMG_BASE}/icon-arrow-right.svg`} size={18} />
            </Link>
          </div>

          {/* Right column: Status card */}
          <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <StatusPill
              label="Strategic fit inquiry not yet available"
              tone="gray"
            />
            <p className="text-[17px] leading-[1.6] text-[#4B4452] sm:text-[18px]">
              When it opens, it will ask only for high-level interest.
              Confidential details would follow only through a verified, secure
              process.
            </p>
            <div className="mt-[4px] flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[14px] py-[12px]">
              <div className="mt-[2px] shrink-0">
                <SvgIcon src={`${IMG_BASE}/icon-warning-amber.svg`} size={18} />
              </div>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                Please don&apos;t send pitch decks, financials, securities
                holdings or confidential transaction material.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function RelatedPathsSection() {
  return (
    <section className="bg-white pt-20 lg:pt-[96px]">
      <SectionContainer>
        <div className="flex flex-col gap-[28px]">
          <h2 className="text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[28px]">
            Related paths
          </h2>

          <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PATHS.map((card) => {
              const cardInner = (
                <>
                  <div className="relative h-[150px] w-full overflow-hidden">
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw"
                      className={
                        card.inPrep
                          ? "object-cover opacity-75"
                          : "object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      }
                    />
                    {card.inPrep && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-white/40"
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-[4px] px-[20px] pb-[20px] pt-[14px]">
                    <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                      {card.eyebrow}
                    </span>
                    <strong
                      className={`whitespace-pre-line text-[17px] font-bold leading-[1.35] ${
                        card.inPrep ? "text-[#6B6372]" : "text-[#1D1722]"
                      }`}
                    >
                      {card.title}
                    </strong>
                    <p
                      className={`mt-1 text-[14px] leading-[22.4px] text-[#6B6372] ${
                        card.inPrep ? "italic text-[13.5px]" : ""
                      }`}
                    >
                      {card.description}
                    </p>
                  </div>
                </>
              );

              return (
                <li key={card.title} className="flex">
                  {card.href ? (
                    <Link
                      href={card.href}
                      className="group flex w-full flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-all hover:-translate-y-0.5 hover:border-[#B4965A]"
                    >
                      {cardInner}
                    </Link>
                  ) : (
                    <div className="flex w-full flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]">
                      {cardInner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </SectionContainer>
    </section>
  );
}

export function FaqSection() {
  const [openItems, setOpenItems] = useState<boolean[]>(() =>
    FAQS.map((f) => f.defaultOpen)
  );

  const toggleItem = (index: number) => {
    setOpenItems((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <section
      id="faqs"
      className="scroll-mt-32 bg-white pb-20 pt-24 lg:pb-[112px] lg:pt-[184px]"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
          {/* Left column */}
          <div className="flex flex-col gap-[15px]">
            <Eyebrow>FAQs</Eyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Admission criteria,
              <br />
              answered
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Educational principles only, with no predictions of outcomes. The
              first three answers are open by default.
            </p>
            <div className="relative mt-[10px] h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[360px]">
              <Image
                src={`${IMG_BASE}/faq-workspace.webp`}
                alt="A laptop on a white desk beside plants and a glass of juice"
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right column: Accordion */}
          <div className="flex flex-col gap-[12px]">
            {FAQS.map((faq, idx) => {
              const isOpen = openItems[idx];
              return (
                <div
                  key={faq.question}
                  className={`rounded-[14px] border border-[#E7E1E9] bg-white transition-shadow ${
                    isOpen
                      ? "shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
                      : ""
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
                    className="flex min-h-[78px] w-full items-center justify-between gap-4 px-[24px] py-[16px] text-left"
                  >
                    <span className="text-[17px] font-semibold leading-[1.6] text-[#1D1722]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex shrink-0 items-center justify-center rounded-[17px] transition-colors ${
                        isOpen
                          ? "h-[48px] w-[48px] bg-[#34243D]"
                          : "h-[34px] w-[34px] bg-[#F7F3F8]"
                      }`}
                    >
                      <SvgIcon
                        src={
                          isOpen
                            ? `${IMG_BASE}/icon-faq-open.svg`
                            : `${IMG_BASE}/icon-faq-closed.svg`
                        }
                        size={isOpen ? 26 : 18}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-[24px] pb-[22px] pr-[64px]">
                      <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function PublicationSection() {
  return (
    <section className="border-t border-[#E7E1E9] bg-[#FBF9F5] py-16 lg:py-[72px]">
      <SectionContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[280px_1fr] lg:gap-[48px]">
          <div className="relative h-[240px] w-full max-w-[280px] overflow-hidden rounded-[18px] sm:h-[280px]">
            <Image
              src={`${IMG_BASE}/publication-coffee-phone.webp`}
              alt="A cup of coffee and a phone on a wooden café table"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[16px]">
            <h2 className="text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[30px]">
              Publishing and governance
            </h2>

            <dl className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
              {PUBLICATION_ITEMS.map((item) => (
                <div
                  key={item.term}
                  className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
                >
                  <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                    {item.term}
                  </dt>
                  <dd className="mt-0.5">
                    {item.isPill ? (
                      <StatusPill label={item.detail} tone="gray" />
                    ) : (
                      <span className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                        {item.detail}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
              <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
              Zoiko Markets About page (eight admission criteria) and the Our
              Approach menu. No thresholds, deal values, committees, partners or
              certifications are published. Talvrin is a trading name of Zoiko
              Markets.
            </p>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
