import Image from "next/image";
import { MANDATE_CARDS } from "./data";

export function MandateSection() {
  const tallCard = MANDATE_CARDS[0];
  const gridCards = MANDATE_CARDS.slice(1);

  return (
    <section
      aria-labelledby="md-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col gap-[18px] px-[20px] pt-[40px] lg:px-[40px]"
    >
      {/* Centered Section Header */}
      <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
        <p className="inline-flex items-center gap-[10px]">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
          />
          <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
            Mandate versus permissions
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
          />
        </p>

        <h2
          id="md-h"
          className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
        >
          Where we focus isn’t what we’re licensed to do
        </h2>

        <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
          <span className="lg:block lg:whitespace-nowrap">
            Descriptions of financial data, workflow and market infrastructure are strategic
          </span>{" "}
          <span className="lg:block lg:whitespace-nowrap">
            focus areas unless separately described as verified operating capabilities.
          </span>
        </p>
      </div>

      {/* Status Key */}
      <ul
        aria-label="Status key"
        className="flex flex-wrap items-center justify-center gap-x-[24px] gap-y-[10px] pt-[6px]"
      >
        <li className="flex items-center gap-[10px]">
          <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#D9D1EF] bg-[#ECE8F6] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4A3A78]">
            <span
              aria-hidden="true"
              className="inline-block h-[7px] w-[7px] rounded-full bg-[#4A3A78]"
            />
            Focus area
          </span>
          <span className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
            A strategic area of interest
          </span>
        </li>

        <li className="flex items-center gap-[10px]">
          <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#C5E5D2] bg-[#E3F3EA] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#1F6A43]">
            <span
              aria-hidden="true"
              className="inline-block h-[7px] w-[7px] rounded-full bg-[#1F6A43]"
            />
            Verified operating service
          </span>
          <span className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
            Live, evidenced and approved
          </span>
        </li>

        <li className="flex items-center gap-[10px]">
          <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
            <span
              aria-hidden="true"
              className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
            />
            Unavailable
          </span>
          <span className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
            Not offered
          </span>
        </li>
      </ul>

      {/* Asymmetric Photo Cards Grid */}
      <div className="flex flex-col gap-[14px] pt-[14px] lg:h-[528px] lg:flex-row">
        {/* Left Tall Card */}
        <div className="relative flex h-[340px] w-full items-end overflow-hidden rounded-[22px] lg:h-full lg:w-[440px] lg:shrink-0">
          <Image
            src={tallCard.image}
            alt={tallCard.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 440px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(21, 12, 27, 0) 35%, rgba(21, 12, 27, 0.86) 100%)",
            }}
          />
          <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-[10px] p-[20px]">
            <h3 className="text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
              {tallCard.title}
            </h3>
            <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#D9D1EF] bg-white px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4A3A78]">
              <span
                aria-hidden="true"
                className="inline-block h-[7px] w-[7px] rounded-full bg-[#4A3A78]"
              />
              Focus area
            </span>
          </div>
        </div>

        {/* Right 2x2 Grid */}
        <ul className="grid min-w-0 flex-1 grid-cols-1 gap-[14px] sm:grid-cols-2">
          {gridCards.map((card) => (
            <li
              key={card.title}
              className="relative flex h-[250px] items-end overflow-hidden rounded-[22px]"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 370px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0) 35%, rgba(21, 12, 27, 0.86) 100%)",
                }}
              />
              <div className="relative z-10 flex w-full flex-wrap items-center justify-between gap-[10px] p-[20px]">
                <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                  {card.title}
                </h3>
                <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#D9D1EF] bg-white px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4A3A78]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[7px] w-[7px] rounded-full bg-[#4A3A78]"
                  />
                  Focus area
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-center text-[14.5px] italic leading-[1.6] text-[#4B4452]">
        No area above is currently listed as a verified operating service.
      </p>
    </section>
  );
}
