"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PARTNER_HAVE_READY,
  PARTNER_NEVER_SEND,
  READINESS_STEPS,
  RELATED_FOCUS_AREAS,
  TEI_FAQS,
  WHY_PORTFOLIO_POINTS,
} from "./data";
import {
  FaqToggleIcon,
  InfoCircleIcon,
  PartnerCheckIcon,
  PartnerCrossIcon,
  WhyPortfolioIcon,
} from "./icons";

export function InPlaceFirstSection() {
  return (
    <section
      id="getting-ready"
      className="mx-auto flex w-full max-w-[1440px] scroll-mt-[84px] flex-col gap-[17px] px-[20px] pt-[95px] pb-[96px] lg:px-[60px]"
    >
      <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
        What an institution should have in place first
      </h2>
      <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px]">
        Technology comes last. These five steps come before any project of this kind.
      </p>

      <ol className="grid grid-cols-1 gap-[18px] pt-[12px] sm:grid-cols-2 lg:grid-cols-5">
        {READINESS_STEPS.map((step) => (
          <li
            key={step.num}
            className={step.offsetDown ? "lg:pt-[64px]" : ""}
          >
            <div className="flex flex-col gap-[6px]">
              <figure className="relative h-[250px] w-full overflow-hidden">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
                  className="object-cover"
                />
                <span className="absolute bottom-0 left-0 z-10 flex h-[52px] w-[52px] items-center justify-center bg-[#34243D] text-[22px] font-semibold leading-[1.6] text-white">
                  {step.num}
                </span>
              </figure>

              <h3 className="pt-[12px] text-[18.5px] font-semibold leading-[25px] tracking-[-0.01em] text-[#34243D] lg:whitespace-pre-line xl:text-[21px] xl:leading-[27.3px]">
                {step.title}
              </h3>
              <p className="text-[14.5px] font-normal leading-[22px] text-[#4E5854] lg:whitespace-pre-line xl:text-[16px] xl:leading-[24px]">
                {step.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function WhyPortfolioSection() {
  return (
    <section
      id="why-portfolio"
      className="flex w-full scroll-mt-[84px] flex-col bg-white lg:flex-row"
    >
      <figure className="relative h-[380px] w-full shrink-0 overflow-hidden lg:min-h-[709.33px] lg:w-[58.33%]">
        <Image
          src="/images/transaction-enablement-infrastructure/why-portfolio.webp"
          alt="Sunlight breaking over a wide city and river in black and white"
          fill
          sizes="(max-width: 1024px) 100vw, 840px"
          className="object-cover"
        />
      </figure>

      <div className="flex flex-1 flex-col justify-center gap-[16px] px-[20px] py-[64px] sm:px-[48px] lg:py-[79px] lg:pr-[60px] lg:pl-[64px]">
        <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
          {"Why this belongs\nin our portfolio"}
        </h2>

        <p className="text-[16px] font-normal leading-[26px] text-[#4E5854] lg:whitespace-pre-line xl:text-[19px] xl:leading-[30.4px]">
          {
            "Zoiko Markets is a specialist holding company within\nZoiko Financial Group Inc. Control and orchestration\ntechnology fits its focus on market infrastructure."
          }
        </p>

        <ul className="pt-[10px]">
          {WHY_PORTFOLIO_POINTS.map((item) => (
            <li
              key={item.key}
              className="flex items-start gap-[18px] border-t border-[#C9CEC4] py-[15px]"
            >
              <span className="mt-[2px] shrink-0">
                <WhyPortfolioIcon iconKey={item.key} />
              </span>
              <p className="text-[14.5px] font-normal leading-[24px] text-[#1F2925] lg:whitespace-pre-line xl:text-[17px] xl:leading-[27.2px]">
                <strong className="font-bold text-[#1F2925]">{item.lead}</strong>
                {item.body}
              </p>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-[10px] pt-[2px]">
          <span className="mt-[2px] shrink-0">
            <InfoCircleIcon stroke="#4E5854" />
          </span>
          <p className="text-[13.5px] font-normal leading-[22.5px] text-[#4E5854] sm:whitespace-pre-line xl:text-[15px]">
            {
              "This describes our interest. It is not an acquisition offer or a\npromise of returns."
            }
          </p>
        </div>
      </div>
    </section>
  );
}

export function WorkingTogetherSection() {
  return (
    <section className="relative flex w-full items-center overflow-hidden bg-[#241729] px-[20px] py-[64px] lg:min-h-[794.5px] lg:px-[60px] lg:py-[104px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/transaction-enablement-infrastructure/partners-harbor.webp"
          alt="Boats moored in a calm harbor at sunset"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 w-full">
        <div className="flex max-w-[900px] flex-col items-start gap-[17.2px] bg-[#34243D] px-[28px] py-[36px] sm:px-[52px] sm:py-[48px]">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px]">
            Interested in working together?
          </h2>
          <p className="max-w-[790px] text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "We want to hear from institutions, technology teams, data partners and founders\nwho care about well-governed workflows."
            }
          </p>

          <div className="w-full border border-[#B4965A] px-[20px] pt-[21.6px] pb-[16.4px]">
            <p className="text-[14.5px] font-normal leading-[24px] text-[#F7F8F3] sm:whitespace-pre-line xl:text-[16px] xl:leading-[25.59px]">
              <strong className="font-bold text-[#F7F8F3]">
                Online inquiries are not open yet.
              </strong>
              {" A contact route will appear here once it is staffed and its privacy\nnotice is approved."}
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-[32px] py-[12.8px] md:grid-cols-2">
            <div className="flex flex-col gap-[8px]">
              <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
                Useful to have ready
              </h3>
              <ul className="flex flex-col">
                {PARTNER_HAVE_READY.map((item) => (
                  <li key={item} className="flex items-center gap-[10px] py-[5px]">
                    <PartnerCheckIcon />
                    <span className="text-[16px] font-normal leading-[1.6] text-[#E9E5EC]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-[8px]">
              <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
                Please never send
              </h3>
              <ul className="flex flex-col">
                {PARTNER_NEVER_SEND.map((item) => (
                  <li key={item} className="flex items-center gap-[10px] py-[5px]">
                    <PartnerCrossIcon />
                    <span className="text-[16px] font-normal leading-[1.6] text-[#E9E5EC]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <a
            href="#the-model"
            className="inline-flex items-center justify-center rounded-[2px] bg-[#F7F8F3] px-[28px] pt-[12.2px] pb-[13.8px] text-[16px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:bg-white"
          >
            Explore the transaction-enablement model
          </a>
        </div>
      </div>
    </section>
  );
}

export function QuestionsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="questions"
      className="w-full scroll-mt-[84px] bg-white py-[96px]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-start gap-[48px] px-[20px] lg:grid-cols-12 lg:gap-[72px] lg:px-[60px]">
        <div className="flex flex-col gap-[32px] lg:col-span-4">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
            {"Questions and\ndirect answers"}
          </h2>
          <figure className="relative h-[360px] w-full overflow-hidden sm:h-[460px]">
            <Image
              src="/images/transaction-enablement-infrastructure/faq-desk.webp"
              alt="A white chair at a dark wooden desk with a laptop"
              fill
              sizes="(max-width: 1024px) 100vw, 416px"
              className="object-cover"
            />
          </figure>
        </div>

        <div className="flex flex-col border-t border-[#C9CEC4] lg:col-span-8">
          {TEI_FAQS.map((faq, idx) => {
            const isOpen = idx === openIndex;
            return (
              <div key={faq.question} className="border-b border-[#C9CEC4]">
                <h3>
                  <button
                    type="button"
                    suppressHydrationWarning
                    aria-expanded={isOpen}
                    onClick={() => toggleIndex(idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-[16px] py-[20px] text-left focus:outline-none"
                  >
                    <span className="text-[19px] font-semibold leading-[1.35] text-[#34243D]">
                      {faq.question}
                    </span>
                    <FaqToggleIcon isOpen={isOpen} />
                  </button>
                </h3>
                {isOpen && (
                  <div className="pr-[24px] pb-[24px] sm:pr-[56px]">
                    <p className="text-[15.5px] font-normal leading-[25px] text-[#1F2925] lg:whitespace-pre-line xl:text-[17px] xl:leading-[27.2px]">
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

export function RelatedFocusAreasSection() {
  return (
    <section className="w-full bg-[#E8EEE7] pt-[95px] pb-[96px]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[17.2px] px-[20px] lg:px-[60px]">
        <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
          Related focus areas
        </h2>
        <p className="max-w-[790px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] lg:whitespace-pre-line">
          {
            "Market Infrastructure is ready to preview. The other pages are still in preparation,\nso those cards lead to the closest part of this page."
          }
        </p>

        <div className="grid grid-cols-1 gap-[20px] pt-[22.8px] sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_FOCUS_AREAS.map((card) => {
            const isInternalRoute = card.href.startsWith("/");
            const cardInner = (
              <>
                <figure className="relative h-[170px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 315px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </figure>
                <div className="flex flex-col gap-[4.8px] px-[22px] pt-[20px] pb-[24px]">
                  <h3 className="text-[18.5px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D] lg:whitespace-pre-line xl:text-[21px]">
                    {card.title}
                  </h3>
                  <p className="text-[14px] font-normal leading-[1.6] text-[#4E5854] lg:whitespace-pre-line xl:text-[16px]">
                    {card.description}
                  </p>
                </div>
              </>
            );

            return isInternalRoute ? (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col bg-white transition-shadow hover:shadow-[0_10px_26px_0_rgba(36,23,41,0.12)]"
              >
                {cardInner}
              </Link>
            ) : (
              <a
                key={card.title}
                href={card.href}
                className="group flex flex-col bg-white transition-shadow hover:shadow-[0_10px_26px_0_rgba(36,23,41,0.12)]"
              >
                {cardInner}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
