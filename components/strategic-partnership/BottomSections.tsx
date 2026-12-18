"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FAQS, IMG_BASE, RELATED_PATHWAYS } from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function InquirySection() {
  return (
    <section className="relative overflow-hidden bg-[#1E1226] py-16 text-white lg:py-[104px]">
      <Image
        src={`${IMG_BASE}/inquiry-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-[0.85]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
          <div className="flex flex-col items-start gap-[13px]">
            <EyebrowRow tone="straw">Partnership inquiry</EyebrowRow>
            <h2 className="pt-[3px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px]">
              Discuss a strategic
              <br />
              partnership
            </h2>
            <p className="max-w-[540px] pb-[15px] text-[17px] leading-[1.6] text-white/80 sm:text-[18px]">
              Intake is centralized with the Opportunities → Strategic
              Partnerships route, which opens only after it’s approved, staffed
              and privacy-reviewed. Until then, the pathways above are the best
              place to start.
            </p>

            <Link
              href="#partnership-categories"
              className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-white px-[28px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
            >
              <span>Explore partnership pathways</span>
              <SvgIcon
                src={`${IMG_BASE}/icon-arrow-right-plum.svg`}
                size={18}
              />
            </Link>
          </div>

          <div
            className="flex flex-col gap-[16px] rounded-[18px] bg-white p-[26px]"
            style={{
              boxShadow: "0px 24px 60px -28px rgba(52, 36, 61, 0.35)",
            }}
          >
            <StatusBadge
              label="Partnership inquiry not yet available"
              tone="gray"
              hollowDot
            />
            <p className="text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
              An inquiry is exploratory. It is not a commitment to partner,
              procure, invest, acquire or distribute.
            </p>

            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[13px]">
              <div className="pt-[1px]">
                <SvgIcon src={`${IMG_BASE}/icon-inquiry-shield.svg`} size={18} />
              </div>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                No customer data, licensed datasets, trade instructions,
                credentials or confidential documents should be submitted through
                a public inquiry.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<boolean[]>(() =>
    FAQS.map((f) => f.defaultOpen)
  );

  const toggle = (idx: number) => {
    setOpenIndices((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  return (
    <section className="bg-white pt-16 lg:pt-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
          {/* Left column */}
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>FAQs</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Partnerships, answered
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Short answers to common questions and objections. The first three
              are open by default.
            </p>

            <div className="pt-[17px]">
              <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[376.55px]">
                <Image
                  src={`${IMG_BASE}/faq-desk.webp`}
                  alt="A laptop on a white desk beside a vase of white flowers"
                  fill
                  sizes="(min-width: 1024px) 476px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right accordion cards */}
          <div className="flex flex-col gap-[12px]">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndices[idx];
              return (
                <div
                  key={faq.question}
                  className="rounded-[14px] border border-[#DDD3E3] bg-white transition-shadow"
                  style={
                    isOpen
                      ? {
                          boxShadow:
                            "0px 10px 30px -18px rgba(52, 36, 61, 0.35)",
                        }
                      : undefined
                  }
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(idx)}
                    className="flex w-full items-center justify-between gap-4 px-[24px] py-[18px] text-left"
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
                    <div className="px-[24px] pb-[22px]">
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
      </PageContainer>
    </section>
  );
}

export function RelatedPathwaysSection() {
  return (
    <section className="bg-white pb-16 pt-20 lg:pb-[72px] lg:pt-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[28px]">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Related pathways
          </h2>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PATHWAYS.map((item) => {
              const inner = (
                <>
                  <div className="pb-[14px]">
                    <div
                      className={`relative h-[150px] w-full overflow-hidden ${
                        item.inPrep ? "opacity-75" : ""
                      }`}
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 286px, (min-width: 640px) 45vw, 100vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col gap-[4px] px-[20px] pb-[20px]">
                    <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                      {item.eyebrow}
                    </span>
                    <strong
                      className={`whitespace-pre-line text-[17px] font-bold leading-[1.6] ${
                        item.inPrep ? "text-[#6B6372]" : "text-[#1D1722]"
                      }`}
                    >
                      {item.title}
                    </strong>
                    <span
                      className={`mt-auto pt-1 text-[13.5px] leading-[1.6] text-[#6B6372] ${
                        item.inPrep ? "italic" : ""
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </div>
                </>
              );

              return item.href ? (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-colors hover:border-[#B4965A]"
                >
                  {inner}
                </Link>
              ) : (
                <div
                  key={item.title}
                  className="flex flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function PublicationSection() {
  return (
    <section className="border-t border-[#E7E1E9] bg-[#FBF9F5] py-16 lg:py-[72px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-[48px]">
          <div className="relative mx-auto h-[260px] w-[260px] overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[280px]">
            <Image
              src={`${IMG_BASE}/publication-coffee.webp`}
              alt="A cup of coffee and a phone on a wooden café table"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[16px]">
            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[30px]">
              Publishing and governance
            </h2>

            <dl className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white p-[14px_16px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Status
                </dt>
                <dd className="pt-1">
                  <StatusBadge
                    label="Draft, not approved"
                    tone="gray"
                    hollowDot
                  />
                </dd>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white p-[14px_16px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Content owner
                </dt>
                <dd className="text-[15px] leading-[1.6] text-[#1D1722]">
                  Partnerships (to be confirmed)
                </dd>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white p-[14px_16px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Review date
                </dt>
                <dd className="text-[15px] leading-[1.6] text-[#1D1722]">
                  Not yet reviewed
                </dd>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white p-[14px_16px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Withdrawal
                </dt>
                <dd className="text-[15px] leading-[1.6] text-[#1D1722]">
                  Claims removed when evidence lapses
                </dd>
              </div>
            </dl>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
              <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
              Zoiko Markets About page and homepage, and the Our Approach menu.
              No partner names, agreements, customers, markets, terms or
              response times are published. Talvrin is a trading name of Zoiko
              Markets.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
