"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FAQS,
  IMG_BASE,
  PUBLICATION_RECORD,
  RELATED_DESTINATIONS,
  TALVRIN_POINTS,
} from "./data";
import { Eyebrow, SectionContainer, SvgIcon } from "./ui";

export function TalvrinSection() {
  return (
    <section className="bg-[#F7F8F3] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[24px]">
          <div className="grid grid-cols-1 border border-[#DCDED9] bg-white lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
            {/* Left image */}
            <div
              className="relative h-[280px] w-full overflow-hidden lg:h-[425.19px]"
              style={{
                background:
                  "linear-gradient(143deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={`${IMG_BASE}/talvrin-market-data.webp`}
                alt="Market data on a screen"
                fill
                sizes="(min-width: 1024px) 535px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(157deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
                }}
              />
            </div>

            {/* Right copy */}
            <div className="flex flex-col justify-center gap-[13px] p-7 sm:px-[52px] sm:py-[52px]">
              <span className="inline-flex w-fit items-center gap-[7px] rounded-full border border-[#8A6E35] bg-[#FBF6EC] px-[12px] py-[5.5px] text-[10.5px] font-semibold uppercase leading-none tracking-[0.14em] text-[#8A6E35]">
                <span
                  aria-hidden="true"
                  className="h-[6px] w-[6px] rounded-[3px] bg-[#8A6E35]"
                />
                Flagship example
              </span>

              <h2 className="text-[34px] font-medium leading-[38px] tracking-[-0.025em] text-[#1F2925]">
                Talvrin
              </h2>

              <p className="text-[16px] leading-[26.39px] text-[#1F2925]">
                Talvrin is Zoiko Markets’ confirmed flagship business. It’s a
                useful lens for thinking about how a focused market business
                might weigh shared foundations against building its own.
              </p>

              <ul className="flex flex-col gap-[10px] pt-[9px]">
                {TALVRIN_POINTS.map((point) => (
                  <li key={point.text} className="flex items-start gap-[10px]">
                    <div className="pt-[3px]">
                      <SvgIcon src={point.icon} size={17} />
                    </div>
                    <span className="text-[14.5px] leading-[23.93px] text-[#1F2925]">
                      {point.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Navy Holding Company Disclaimer Bar */}
          <div className="flex items-center gap-[14px] bg-[#111C2E] px-[22px] py-[17.5px]">
            <SvgIcon src={`${IMG_BASE}/icon-holding-disclaimer.svg`} size={22} />
            <p className="text-[14px] leading-[1.65] text-[#C9CFD8]">
              Zoiko Markets is a specialist strategic holding company — not a
              broker-dealer, investment adviser, exchange, custodian or
              securities execution service.
            </p>
          </div>
        </div>
      </SectionContainer>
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
    <section className="bg-white py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[52px]">
          <div className="flex flex-col gap-[13px]">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
              Frequently asked
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            {/* Left image with overlay caption */}
            <div
              className="relative h-[420px] w-full overflow-hidden rounded-[2px] sm:h-[583.31px]"
              style={{
                background:
                  "linear-gradient(144deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={`${IMG_BASE}/faq-engineer-laptop.webp`}
                alt="Engineer working at a laptop"
                fill
                sizes="(min-width: 1024px) 466px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(144deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                }}
              />
              <div className="absolute bottom-[18px] left-[18px] right-[18px] bg-[#08111F]/[0.78] px-[18px] py-[16px] backdrop-blur-[6px]">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                  Autonomy
                </p>
                <p className="mt-[3.5px] text-[14px] leading-[1.65] text-white">
                  Teams keep control of what they build.
                </p>
              </div>
            </div>

            {/* Right FAQ accordion */}
            <div className="flex flex-col">
              {FAQS.map((faq, idx) => {
                const isOpen = openIndices[idx];
                const isLast = idx === FAQS.length - 1;
                return (
                  <div
                    key={faq.question}
                    className={`border-t border-[#DCDED9] ${
                      isLast ? "border-b" : ""
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggle(idx)}
                      className="flex w-full items-center justify-between gap-4 py-[22px] text-left"
                    >
                      <span className="text-[18px] font-medium leading-[1.35] text-[#1F2925]">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-[26px] font-light leading-none text-[#8A6E35]"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pb-[24px] pr-8">
                        <p className="text-[16px] leading-[26.39px] text-[#5F6863]">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function ContinueAndPublicationSection() {
  return (
    <section className="bg-[#F7F8F3] pb-16 pt-12 lg:pb-[104px] lg:pt-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[28px]">
          <div className="flex flex-col gap-[13px]">
            <Eyebrow>Continue</Eyebrow>
            <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
              Related destinations
            </h2>
          </div>

          {/* 4 Related destination cards */}
          <div className="grid grid-cols-1 gap-[20px] pt-[12px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_DESTINATIONS.map((dest) => {
              const cardContent = (
                <>
                  <div
                    className={`relative h-[173.13px] w-full overflow-hidden ${
                      dest.unpublished ? "opacity-55" : ""
                    }`}
                    style={{
                      background:
                        "linear-gradient(160deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
                    }}
                  >
                    <Image
                      src={dest.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 277px, (min-width: 640px) 45vw, 100vw"
                      className="object-cover opacity-90 grayscale transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(160deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                      }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-[6px] px-[20px] pb-[22px] pt-[17px]">
                    <span className="whitespace-pre-line text-[12.5px] leading-[20.63px] tracking-[0.04em] text-[#5F6863]">
                      {dest.eyebrow}
                    </span>
                    <div className="flex items-end justify-between gap-2">
                      <strong className="whitespace-pre-line text-[17px] font-medium leading-[28px] text-[#1F2925]">
                        {dest.title}
                      </strong>
                      {!dest.unpublished && (
                        <div className="mb-1 shrink-0">
                          <SvgIcon
                            src={`${IMG_BASE}/icon-dest-arrow.svg`}
                            size={17}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </>
              );

              return dest.href ? (
                <Link
                  key={dest.title}
                  href={dest.href}
                  className="group flex flex-col border border-[#DCDED9] bg-white transition-colors hover:border-[#B4965A]"
                >
                  {cardContent}
                </Link>
              ) : (
                <div
                  key={dest.title}
                  className="flex flex-col border border-dashed border-[#DCDED9] bg-white"
                >
                  {cardContent}
                </div>
              );
            })}
          </div>

          {/* Dark Plum CTA Banner */}
          <div className="grid grid-cols-1 overflow-hidden bg-[#34243D] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div className="flex flex-col items-start justify-center gap-[9px] px-7 py-10 sm:px-[56px] sm:py-[56px]">
              <Eyebrow tone="lightGold">Strategic fit</Eyebrow>
              <h3 className="text-[24px] font-medium leading-[1.12] tracking-[-0.025em] text-white">
                Discuss strategic fit
              </h3>
              <p className="max-w-[540px] pt-[5px] text-[16px] leading-[26.39px] text-[#D8CEDC]">
                A conversation route opens only after a staffed inquiry service
                and privacy notice are verified. Until then, the pages above
                explain the approach.
              </p>

              <div className="flex flex-wrap items-stretch gap-[12px] pt-[19px]">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-[10px] rounded-[2px] border border-white bg-white px-[22px] py-[13px] text-[14.5px] font-medium text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
                >
                  <span>Discuss strategic fit</span>
                  <SvgIcon
                    src={`${IMG_BASE}/icon-arrow-right-plum.svg`}
                    size={16}
                  />
                </Link>
                <Link
                  href="/our-approach-overview"
                  className="inline-flex items-center justify-center rounded-[2px] border border-white/40 px-[22px] py-[13px] text-[14.5px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Our approach overview
                </Link>
              </div>
            </div>

            <div
              className="relative h-[260px] w-full overflow-hidden lg:h-[326.66px]"
              style={{
                background:
                  "linear-gradient(159deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={`${IMG_BASE}/cta-discuss-fit.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 490px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(159deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                }}
              />
            </div>
          </div>

          {/* Publication record strip */}
          <dl className="grid grid-cols-1 gap-[1px] border border-[#DCDED9] bg-[#DCDED9] sm:grid-cols-2 lg:grid-cols-4">
            {PUBLICATION_RECORD.map((item) => (
              <div
                key={item.term}
                className="flex flex-col gap-[4px] bg-[#F7F8F3] px-[18px] py-[14px]"
              >
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F6863]">
                  {item.term}
                </dt>
                <dd className="text-[14px] leading-[1.65] text-[#1F2925]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </SectionContainer>
    </section>
  );
}
