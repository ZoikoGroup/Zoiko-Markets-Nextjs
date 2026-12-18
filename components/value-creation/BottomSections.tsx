"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FAQS, IMG_BASE, PUBLICATION_RECORD, RELATED_DESTINATIONS } from "./data";
import { Eyebrow, SectionContainer, SvgIcon } from "./ui";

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
        <div className="flex flex-col gap-[32px]">
          <div className="flex flex-col gap-[13px]">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
              Five questions, answered plainly
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            {/* Left image */}
            <div className="relative h-[420px] w-full overflow-hidden rounded-[2px] bg-[#08111F] sm:h-[583.31px]">
              <Image
                src={`${IMG_BASE}/faq-business-leader.webp`}
                alt="Business leader in an office"
                fill
                sizes="(min-width: 1024px) 466px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(144deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
                }}
              />
              <div className="absolute bottom-[18px] left-[18px] right-[18px] bg-[#08111F]/78 px-[18px] py-[16px] backdrop-blur-[6px]">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                  Stewardship
                </p>
                <p className="mt-[3.5px] text-[14px] leading-[1.65] text-white">
                  Long-term ownership, accountable execution.
                </p>
              </div>
            </div>

            {/* Right accordion */}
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
    <section className="bg-[#F7F8F3] pb-12 pt-16 lg:pb-[50px] lg:pt-[104px]">
      <SectionContainer>
        <div className="flex flex-col gap-[28px]">
          <div className="flex flex-col gap-[13px]">
            <Eyebrow>Continue</Eyebrow>
            <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
              Related destinations
            </h2>
          </div>

          {/* 4 Related destination cards */}
          <div className="grid grid-cols-1 gap-[20px] pb-[16px] pt-[12px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_DESTINATIONS.map((dest) => {
              const cardContent = (
                <>
                  <div
                    className={`relative h-[173.13px] w-full overflow-hidden bg-[#08111F] ${
                      dest.unpublished ? "opacity-55" : ""
                    }`}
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
                          "linear-gradient(160deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
                      }}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-[6px] px-[20px] pb-[22px] pt-[17px]">
                    <span className="text-[12.5px] leading-[20.63px] tracking-[0.04em] text-[#5F6863]">
                      {dest.eyebrow}
                    </span>
                    <div className="flex items-end justify-between gap-2">
                      <strong className="whitespace-pre-line text-[17px] font-medium leading-[28px] text-[#1F2925]">
                        {dest.title}
                      </strong>
                      {!dest.unpublished && (
                        <div className="mb-1 shrink-0">
                          <SvgIcon src={`${IMG_BASE}/icon-dest-arrow.svg`} size={17} />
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
              <Eyebrow tone="lightGold">Build, partner or collaborate</Eyebrow>
              <h3 className="text-[24px] font-medium leading-[1.12] tracking-[-0.025em] text-white">
                Find the right opportunity
              </h3>
              <p className="max-w-[540px] pt-[5px] text-[16px] leading-[26.39px] text-[#D8CEDC]">
                Subject to current contact availability. A conversation route
                opens only once a staffed, privacy-reviewed intake is verified.
              </p>

              <div className="flex flex-wrap items-stretch gap-[12px] pt-[19px]">
                <Link
                  href="/contact#portfolio-opportunities"
                  className="inline-flex items-center justify-center gap-[10px] rounded-[2px] border border-white bg-white px-[22px] py-[13px] text-[14.5px] font-medium text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
                >
                  <span>Discuss a business</span>
                  <SvgIcon src={`${IMG_BASE}/icon-arrow-right-plum.svg`} size={16} />
                </Link>
                <Link
                  href="/our-approach-overview"
                  className="inline-flex items-center justify-center rounded-[2px] border border-white/40 px-[22px] py-[13px] text-[14.5px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Explore our approach
                </Link>
              </div>
            </div>

            <div className="relative h-[260px] w-full overflow-hidden bg-[#08111F] lg:h-[326.66px]">
              <Image
                src={`${IMG_BASE}/cta-find-opportunity.webp`}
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
                    "linear-gradient(159deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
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
