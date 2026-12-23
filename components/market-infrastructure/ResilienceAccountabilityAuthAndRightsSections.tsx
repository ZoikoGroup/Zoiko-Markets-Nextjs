import React from "react";
import Image from "next/image";
import {
  ACCOUNTABILITY_ITEMS,
  AUTH_DESCRIBES,
  AUTH_DOES_NOT_OFFER,
  DATA_RIGHTS_ROWS,
  RESILIENCE_CELLS,
} from "./data";
import {
  AccountabilityIcon,
  AuthCrossIcon,
  DataRightIcon,
  FocusCheckIcon,
  InfoIcon,
  ResilienceIcon,
} from "./icons";

export function ResilienceGridSection() {
  return (
    <section className="w-full bg-[#241729] pb-[88px]">
      <figure className="relative h-[300px] w-full overflow-hidden sm:h-[380px] 2xl:h-auto 2xl:aspect-[1440/380]">
        <Image
          src="/images/market-infrastructure/resilience-storm.webp"
          alt="Storm clouds over a city square seen between two church towers"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </figure>

      <div className="relative z-10 mx-auto -mt-[100px] flex max-w-[1400px] flex-col px-[20px] sm:-mt-[150px] lg:px-[40px]">
        <div className="flex max-w-[820px] flex-col gap-[17px] bg-[#34243D] px-[28px] pt-[32px] pb-[30px] sm:px-[44px] sm:pt-[39px] sm:pb-[34px]">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px]">
            Plan for the day something breaks
          </h2>
          <p className="text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px]">
            A sound design says what happens next, and who decides, before it is needed.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-[#5B4967] bg-[#5B4967] sm:grid-cols-2 lg:grid-cols-4">
          {RESILIENCE_CELLS.map((cell, idx) => {
            const isSecondRowStandard = idx >= 4 && !cell.isDarkHighlight;
            return (
              <div
                key={cell.key}
                className={`flex flex-col px-[26px] pt-[26px] ${
                  isSecondRowStandard ? "pb-[52px]" : "pb-[28px]"
                } ${cell.isDarkHighlight ? "bg-[#34243D]" : "bg-[#241729]"}`}
              >
                <ResilienceIcon cellKey={cell.key} />
                <h3 className="pt-[14px] text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
                  {cell.title}
                </h3>
                <p className="pt-[6px] text-[16px] font-normal leading-[24px] text-[#DDD8E2] xl:whitespace-pre-line">
                  {cell.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AccountabilitySection() {
  return (
    <section
      id="accountability"
      className="w-full scroll-mt-[84px] bg-[#E8EEE7] px-[20px] pt-[95px] pb-[96px]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-[44px] px-[20px] lg:px-[40px]">
        <div className="flex flex-col gap-[17px]">
          <h2 className="max-w-[782px] text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
            Someone is always accountable
          </h2>
          <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px]">
            Governance turns a network of systems into something people can rely on.
          </p>
        </div>

        <div className="flex flex-col items-stretch lg:flex-row">
          <figure className="relative min-h-[320px] w-full shrink-0 overflow-hidden lg:h-[561.69px] lg:w-[46.36%]">
            <Image
              src="/images/market-infrastructure/accountability-room.webp"
              alt="A sunlit boardroom with a long table and open windows"
              fill
              sizes="(max-width: 1024px) 100vw, 612px"
              className="object-cover"
            />
          </figure>

          <ul className="flex flex-1 flex-col justify-center bg-white px-[28px] py-[20px] sm:px-[48px]">
            {ACCOUNTABILITY_ITEMS.map((item, idx) => (
              <li
                key={item.key}
                className={`flex items-start gap-[20px] py-[22px] ${
                  idx > 0 ? "border-t border-[#D5D9D0]" : ""
                }`}
              >
                <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center bg-[#34243D]">
                  <AccountabilityIcon itemKey={item.key} />
                </span>
                <div className="flex flex-col gap-[3.1px]">
                  <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
                    {item.title}
                  </h3>
                  <p className="text-[17px] font-normal leading-[27.2px] text-[#4E5854] xl:whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AuthorizationSection() {
  return (
    <section
      id="boundaries-and-rights"
      className="relative flex w-full scroll-mt-[84px] items-center overflow-hidden bg-[#241729] px-[20px] py-[64px] lg:min-h-[656.34px] lg:px-[60px] lg:py-[88px] 2xl:aspect-[1440/656.34]"
    >
      {/* Background image matching Figma #384:3610 */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/market-infrastructure/authorization-palace.webp"
          alt="A historic riverside palace of justice under a red evening sky"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 w-full">
        <div className="ml-auto grid max-w-[1010px] grid-cols-1 bg-white md:grid-cols-2">
        <div className="flex flex-col gap-[17.2px] bg-[#34243D] px-[28px] py-[32px] sm:px-[44px] sm:py-[36px] md:col-span-2">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px]">
            An ambition is not an authorization
          </h2>
          <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "Market infrastructure is not automatically a regulated exchange or broker service.\nHere is the line this page draws."
            }
          </p>
        </div>

        <div className="flex flex-col px-[28px] py-[32px] sm:px-[44px] sm:pt-[32px] sm:pb-[83px]">
          <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
            This page describes
          </h3>
          <ul className="mt-[10px] flex flex-col">
            {AUTH_DESCRIBES.map((line) => (
              <li
                key={line}
                className="flex items-start gap-[12px] py-[8.5px]"
              >
                <span className="mt-[3px] shrink-0">
                  <FocusCheckIcon stroke="#176447" />
                </span>
                <span className="text-[17px] font-normal leading-[27.2px] text-[#1F2925]">
                  {line}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col bg-[#F7F8F3] px-[28px] py-[32px] sm:px-[44px] sm:pt-[32px] sm:pb-[38px]">
          <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
            This page does not offer
          </h3>
          <ul className="mt-[10px] flex flex-col">
            {AUTH_DOES_NOT_OFFER.map((line) => (
              <li
                key={line}
                className="flex items-start gap-[12px] py-[8.5px]"
              >
                <span className="mt-[3px] shrink-0">
                  <AuthCrossIcon />
                </span>
                <span className="text-[17px] font-normal leading-[27.2px] text-[#1F2925]">
                  {line}
                </span>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </div>
    </section>
  );
}

export function DataRightsSection() {
  return (
    <section className="w-full bg-white px-[20px] py-[96px]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-start gap-[48px] px-[20px] lg:grid-cols-12 lg:gap-[72px] lg:px-[40px]">
        <div className="flex flex-col gap-[17.2px] lg:col-span-5">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
            {"Data keeps its rights\nwherever it goes"}
          </h2>
          <p className="text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "A connection carries data. It does not carry permission to\nreuse it. Licensing is a separate agreement."
            }
          </p>
          <figure className="relative mt-[14.8px] h-[260px] w-full overflow-hidden">
            <Image
              src="/images/market-infrastructure/rights-agreement.webp"
              alt="A person signing a paper agreement at a wooden table"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
          </figure>
        </div>

        <div className="flex flex-col gap-[22px] lg:col-span-7">
          <dl className="border-t-[2px] border-[#34243D]">
            {DATA_RIGHTS_ROWS.map((row) => (
              <div
                key={row.key}
                className="flex flex-col gap-[8px] border-b border-[#D5D9D0] py-[19.5px] sm:flex-row sm:items-baseline sm:gap-[28px]"
              >
                <dt className="flex w-full shrink-0 items-center gap-[12px] sm:w-[200px]">
                  <DataRightIcon rightKey={row.key} />
                  <span className="text-[19px] font-semibold leading-[1.6] text-[#34243D]">
                    {row.term}
                  </span>
                </dt>
                <dd className="text-[17px] font-normal leading-[27.2px] text-[#1F2925] xl:whitespace-pre-line">
                  {row.description}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex items-start gap-[10px] pt-[2px]">
            <span className="mt-[2px] shrink-0">
              <InfoIcon stroke="#4E5854" />
            </span>
            <p className="text-[15px] font-normal leading-[22.5px] text-[#4E5854] sm:whitespace-pre-line">
              {
                "Rights stay subject to the relevant sources, agreements and permissions. No data license is\noffered or implied here."
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
