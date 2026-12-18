"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FAQS,
  IMG_BASE,
  LIMITATION_ITEMS,
  RELATED_PAGES,
  RISK_PATHWAY_CARDS,
} from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function RiskPathwaysSection() {
  return (
    <section className="bg-[#FBF9F5] py-16 lg:py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[64px]">
          <div
            className="relative h-[380px] w-full overflow-hidden rounded-[18px] sm:h-[549px]"
            style={{
              boxShadow: "0px 24px 60px -28px rgba(52, 36, 61, 0.35)",
            }}
          >
            <Image
              src={`${IMG_BASE}/risk-mist-mountains.webp`}
              alt="Mist settling over a forested mountain valley"
              fill
              sizes="(min-width: 1024px) 510px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Risk and exception pathways</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              When scaling doesn’t go to plan
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Four situations, and how a disciplined owner would respond.
            </p>

            <div className="grid grid-cols-1 gap-[12px] pt-[9px] sm:grid-cols-2">
              {RISK_PATHWAY_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col gap-[6px] rounded-[16px] border border-[#E7E1E9] border-t-[3px] border-t-[#B4965A] bg-white p-[20px]"
                >
                  <h3 className="text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                    {card.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function QualificationInquirySection() {
  return (
    <section
      id="strategic-fit-inquiry"
      className="relative overflow-hidden bg-[#1E1226] py-16 text-white lg:py-[104px]"
    >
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
            <EyebrowRow tone="straw">
              Partnership and founder qualification
            </EyebrowRow>
            <h2 className="pt-[3px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px]">
              Discuss a strategic fit
            </h2>
            <p className="max-w-[540px] pb-[15px] text-[17px] leading-[1.6] text-white/80 sm:text-[18px]">
              A short, professional inquiry will open only once a staffed,
              privacy-reviewed intake is in place. Until then, the admission
              criteria explain what we look for.
            </p>

            <Link
              href="/admission-criteria"
              className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-white px-[28px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
            >
              <span>Portfolio Admission Criteria</span>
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
              label="Strategic fit inquiry not yet available"
              tone="gray"
              hollowDot
            />
            <p className="text-[17px] leading-[1.6] text-[#4B4452] sm:text-[18px]">
              When it opens, it will ask only for minimal professional details,
              with a clear data notice. No confidential files.
            </p>

            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[13px]">
              <div className="pt-[1px]">
                <SvgIcon src={`${IMG_BASE}/icon-inquiry-shield.svg`} size={18} />
              </div>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                Please don’t send financials, decks or confidential business
                information.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function RelatedPagesSection() {
  return (
    <section className="bg-white pt-16 lg:pt-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[28px]">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Related pages
          </h2>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PAGES.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-colors hover:border-[#B4965A]"
              >
                <div className="pb-[14px]">
                  <div className="relative h-[150px] w-full overflow-hidden">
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
                  <strong className="whitespace-pre-line text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                    {item.title}
                  </strong>
                  <span className="mt-auto pt-1 text-[13.5px] leading-[1.6] text-[#6B6372]">
                    {item.subtitle}
                  </span>
                </div>
              </Link>
            ))}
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
    <section className="bg-white py-16 lg:py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>FAQs</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Scaling, answered
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Direct, educational answers. Nothing here is individual financial
              advice.
            </p>

            <div className="pt-[17px]">
              <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[376.5px]">
                <Image
                  src={`${IMG_BASE}/faq-desk.webp`}
                  alt="A laptop on a dark desk beside candles and flowers"
                  fill
                  sizes="(min-width: 1024px) 476px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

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

export function LimitationsStripSection() {
  return (
    <section className="bg-[#34243D] py-[30px] text-white">
      <PageContainer>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-[32px]">
          <h2 className="shrink-0 text-[18px] font-bold leading-[1.15] tracking-[-0.02em] text-[#E9DBB9]">
            Limitations
          </h2>

          <ul className="grid flex-1 grid-cols-1 gap-x-[24px] gap-y-[12px] md:grid-cols-2">
            {LIMITATION_ITEMS.map((item) => (
              <li key={item.text} className="flex items-center gap-[8px]">
                <SvgIcon src={item.icon} size={18} />
                <span className="text-[14.5px] leading-[23.2px] text-white">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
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
              alt="A cup of coffee beside an open book on a marble table"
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
                  Portfolio Strategy (to be confirmed)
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
              No performance figures, service levels or portfolio companies
              other than Talvrin are published.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
