"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FAQ_ITEMS,
  KEEP_READING_CARDS,
  OWNERSHIP_REASONS,
  OWNERSHIP_TIERS,
  PARTNER_HAVE_READY,
  PARTNER_NEVER_SEND,
  PORTFOLIO_FIT_CARDS,
  PRINCIPLES_BENTO,
} from "./data";
import {
  FaqToggleIcon,
  FocusCheckIcon,
  PartnerCheckIcon,
  PartnerCrossIcon,
} from "./icons";

export function FourPrinciplesSection() {
  return (
    <section
      id="principles"
      className="mx-auto flex w-full max-w-[1400px] scroll-mt-[84px] flex-col gap-[48px] px-[20px] py-[96px] lg:px-[40px]"
    >
      <div className="flex flex-col gap-[17.2px]">
        <h2 className="max-w-[782px] text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
          Four principles behind our approach
        </h2>
        <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
          {
            "These are proposed principles. They guide what we look for and how we would\nwant infrastructure to be run."
          }
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-12">
        {PRINCIPLES_BENTO.map((card) => {
          const isWide = card.span === "7";
          return (
            <article
              key={card.title}
              className={`flex flex-col overflow-hidden bg-white sm:flex-row sm:items-stretch lg:h-[290px] ${
                isWide ? "lg:col-span-7" : "lg:col-span-5"
              }`}
            >
              <figure
                className={`relative h-[220px] w-full shrink-0 overflow-hidden sm:h-[290px] ${
                  isWide ? "sm:w-[46.32%] lg:max-w-[352px]" : "sm:w-[44.78%] lg:max-w-[240px]"
                }`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 1024px) 100vw, 352px"
                      : "(max-width: 1024px) 100vw, 240px"
                  }
                  className="object-cover"
                />
              </figure>
              <div className="flex flex-1 flex-col justify-center gap-[7.2px] px-[28px] py-[30px]">
                <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D] xl:whitespace-pre-line">
                  {card.title}
                </h3>
                <p className="text-[17px] font-normal leading-[27.2px] text-[#4E5854] xl:whitespace-pre-line">
                  {card.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function OwnershipSection() {
  return (
    <section
      id="ownership"
      className="relative w-full scroll-mt-[84px] overflow-hidden bg-[#34243D] px-[20px]"
    >
      {/* Left skyline backdrop image matching Figma #384:3749 (w: 662.39px) */}
      <div className="pointer-events-none absolute top-0 left-0 h-[340px] w-full lg:h-full lg:w-[46%]">
        <Image
          src="/images/market-infrastructure/ownership-skyline.webp"
          alt="A wide view over city towers in soft morning light"
          fill
          sizes="(max-width: 1024px) 100vw, 662px"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col items-end gap-[48px] px-[20px] py-[64px] lg:min-h-[750.5px] lg:flex-row lg:gap-[88px] lg:px-[40px] lg:py-[88px]">
        {/* Left stepped ownership hierarchy */}
        <ol
          aria-label="Ownership structure"
          className="flex w-full shrink-0 flex-col gap-[10px] pt-[140px] lg:w-[46.3%] lg:pt-0"
        >
          {OWNERSHIP_TIERS.map((tier) => (
            <li key={tier.name} className={tier.indentClass}>
              <div
                className={`rounded-[2px] px-[20px] pt-[15px] pb-[17.69px] ${
                  tier.highlighted
                    ? "bg-[#B4965A] text-[#241729]"
                    : "bg-[#F7F8F3] text-[#1F2925]"
                }`}
              >
                <div className="text-[18px] font-semibold leading-[1.6]">
                  {tier.name}
                </div>
                <div className="text-[15px] font-normal leading-[24px]">
                  {tier.role}
                </div>
              </div>
            </li>
          ))}
        </ol>

        {/* Right ownership rationale */}
        <div className="flex w-full flex-1 flex-col gap-[17.2px]">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px]">
            Why own infrastructure at all?
          </h2>
          <p className="text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "Infrastructure takes patience. It earns trust slowly and becomes more\nuseful as more people rely on it, which suits a long-term owner."
            }
          </p>

          <dl className="pt-[12.8px]">
            {OWNERSHIP_REASONS.map((reason) => (
              <div
                key={reason.title}
                className="flex flex-col gap-[3.1px] border-t border-[#6B577A] py-[20px]"
              >
                <dt className="text-[21px] font-semibold leading-[1.6] text-white">
                  {reason.title}
                </dt>
                <dd className="text-[17px] font-normal leading-[27.2px] text-[#E0DAE5] xl:whitespace-pre-line">
                  {reason.description}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex items-start gap-[10px] pt-[2.8px]">
            <span className="mt-[2.5px] shrink-0">
              <FocusCheckIcon stroke="#D9BF86" />
            </span>
            <span className="text-[15px] font-normal leading-[22.5px] text-[#D6D3DA]">
              Nothing here implies an acquisition agreement or a guaranteed return.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PortfolioFitSection() {
  return (
    <section
      id="portfolio-fit"
      className="mx-auto flex w-full max-w-[1400px] scroll-mt-[84px] flex-col gap-[24px] px-[20px] pt-[94.76px] pb-[96px] lg:px-[40px]"
    >
      <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
        {"How this fits with the\nrest of the portfolio"}
      </h2>

      {/* Talvrin banner card */}
      <div className="flex flex-col items-stretch bg-[#08111F] lg:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-[13.1px] px-[28px] py-[40px] sm:px-[56px] sm:pt-[52px] sm:pb-[64.96px]">
          <h3 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[34px]">
            Talvrin, our flagship brand
          </h3>
          <p className="text-[17px] font-normal leading-[27.2px] text-[#D5DAE1] sm:whitespace-pre-line">
            {
              "Talvrin is a public markets intelligence brand built around source-\nlinked, traceable information. It shows the value we place on\nevidence."
            }
          </p>
          <p className="text-[17px] font-normal leading-[27.2px] text-[#D5DAE1] sm:whitespace-pre-line">
            {
              "Its status does not mean that market infrastructure interfaces have\nbeen deployed, and no integration is claimed."
            }
          </p>
        </div>

        <figure className="relative h-[260px] w-full shrink-0 overflow-hidden lg:h-[320px] lg:w-[45.76%]">
          <Image
            src="/images/market-infrastructure/talvrin-books.webp"
            alt="Rows of books lit by hanging bulbs"
            fill
            sizes="(max-width: 1024px) 100vw, 604px"
            className="object-cover"
          />
        </figure>
      </div>

      {/* 3 Related focus area cards */}
      <div className="grid grid-cols-1 gap-[24px] pt-[20px] md:grid-cols-3">
        {PORTFOLIO_FIT_CARDS.map((card) => (
          <article key={card.title} className="flex flex-col bg-white">
            <figure className="relative h-[210px] w-full overflow-hidden">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 768px) 100vw, 424px"
                className="object-cover"
              />
            </figure>
            <div className="flex flex-col gap-[7px] px-[26px] pt-[24px] pb-[28px]">
              <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
                {card.title}
              </h3>
              <p className="text-[16px] font-normal leading-[1.6] text-[#4E5854] xl:whitespace-pre-line">
                {card.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function StrategicPartnershipsSection() {
  return (
    <section className="relative flex w-full items-center overflow-hidden bg-[#241729] px-[20px] py-[64px] lg:min-h-[794.5px] lg:px-[60px] lg:py-[104px] 2xl:aspect-[1440/794.5]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/market-infrastructure/partnerships-harbor.webp"
          alt="Harbor lights reflected in dark water at night"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 w-full">
        <div className="max-w-[900px] bg-[#34243D] px-[28px] py-[36px] sm:px-[52px] sm:py-[48px]">
        <div className="flex flex-col items-start gap-[17.2px]">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px]">
            Explore strategic partnerships
          </h2>
          <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "We are interested in infrastructure businesses, venues, data providers and\ntechnology teams that share these principles."
            }
          </p>

          <div className="w-full border border-[#B4965A] px-[20px] pt-[21.6px] pb-[16.4px]">
            <p className="text-[16px] font-normal leading-[25.59px] text-[#F7F8F3] sm:whitespace-pre-line">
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
            href="#portfolio-fit"
            className="inline-flex items-center justify-center rounded-[2px] bg-[#F7F8F3] px-[28px] pt-[12.2px] pb-[13.8px] text-[16px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:bg-white"
          >
            Learn how infrastructure fits the Zoiko Markets portfolio
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}

export function StraightAnswersSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="questions"
      className="w-full scroll-mt-[84px] bg-white px-[20px] py-[96px]"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-[48px] px-[20px] lg:grid-cols-12 lg:gap-[72px] lg:px-[40px]">
        <div className="flex flex-col gap-[32px] lg:col-span-4">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
            Straight answers
          </h2>
          <figure className="relative h-[360px] w-full overflow-hidden sm:h-[460px]">
            <Image
              src="/images/market-infrastructure/faq-sofa.webp"
              alt="Two people talking on a sofa in a bright office"
              fill
              sizes="(max-width: 1024px) 100vw, 416px"
              className="object-cover"
            />
          </figure>
        </div>

        <div className="flex flex-col border-t border-[#C9CEC4] lg:col-span-8">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = idx === openIndex;
            return (
              <div key={faq.question} className="border-b border-[#C9CEC4]">
                <h3>
                  <button
                    type="button"
                    suppressHydrationWarning
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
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
                    <p className="text-[17px] font-normal leading-[27.2px] text-[#1F2925] xl:whitespace-pre-line">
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

export function KeepReadingSection() {
  return (
    <section className="w-full bg-[#E8EEE7] px-[20px] pt-[95px] pb-[96px]">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-[17.2px] px-[20px] lg:px-[40px]">
        <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
          Keep reading
        </h2>
        <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
          {
            "The full pages are still being approved. Until then, these links take you to the\nmatching part of this page."
          }
        </p>

        <div className="grid grid-cols-1 gap-[20px] pt-[22.8px] sm:grid-cols-2 lg:grid-cols-4">
          {KEEP_READING_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group flex flex-col bg-white pb-[25.6px] transition-shadow hover:shadow-[0_10px_26px_0_rgba(36,23,41,0.12)]"
            >
              <figure className="relative h-[170px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 315px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </figure>
              <div className="flex flex-col gap-[5px] px-[22px] pt-[20px] pb-[4px]">
                <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
                  {card.title}
                </h3>
                <p className="text-[16px] font-normal leading-[1.6] text-[#4E5854] xl:whitespace-pre-line">
                  {card.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
