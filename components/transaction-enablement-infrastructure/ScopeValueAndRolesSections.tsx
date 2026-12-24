"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AVAILABLE_TODAY_POINTS, FIVE_ROLES, SEVEN_STEPS } from "./data";
import { AvailableNoneIcon, InfoCircleIcon, RoleOwnerIcon } from "./icons";

export function CanalBridgeSplitSection() {
  return (
    <section
      id="the-focus"
      className="w-full scroll-mt-[84px] bg-[#F7F8F3] pb-[96px]"
    >
      <figure className="relative h-[340px] w-full overflow-hidden sm:h-[590.39px]">
        <Image
          src="/images/transaction-enablement-infrastructure/canal-bridge.webp"
          alt="A small boat passing beneath a bridge between tall warehouses"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </figure>

      <div className="relative z-10 mx-auto -mt-[70px] max-w-[1440px] px-[20px] lg:px-[60px]">
        <div className="grid grid-cols-1 shadow-[0_24px_50px_0_rgba(36,23,41,0.16)] lg:grid-cols-12">
          {/* Left White Column (7fr) */}
          <div className="flex flex-col gap-[16.9px] bg-white px-[28px] py-[36px] sm:px-[48px] sm:pt-[42.76px] sm:pb-[44px] lg:col-span-7">
            <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
              {"We focus on what\nsurrounds a transaction"}
            </h2>
            <p className="text-[16.5px] font-normal leading-[28px] text-[#4E5854] lg:whitespace-pre-line xl:text-[19px] xl:leading-[30.4px]">
              {
                "Think of a boat moving through a guarded canal. The banks, gates and\nlogbooks keep the journey orderly. They do not own the cargo or steer the\nboat."
              }
            </p>
            <div className="flex items-start gap-[10px] pt-[4px]">
              <span className="mt-[2.5px] shrink-0">
                <InfoCircleIcon stroke="#7A602C" />
              </span>
              <p className="text-[13.5px] font-normal leading-[22.5px] text-[#4E5854] lg:whitespace-pre-line xl:text-[15px]">
                {
                  "Illustrative flows explain possible controls; they do not describe a live Zoiko Markets\nnetwork."
                }
              </p>
            </div>
          </div>

          {/* Right Dark Column (5fr) */}
          <div className="flex flex-col gap-[7.1px] bg-[#34243D] px-[28px] py-[36px] sm:px-[44px] sm:pt-[44px] sm:pb-[92px] lg:col-span-5">
            <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
              Available today
            </h3>
            <p className="text-[17px] font-normal leading-[27.2px] text-[#F7F8F3] sm:whitespace-pre-line">
              <strong className="font-bold text-[#F7F8F3]">
                No live service is listed.
              </strong>
              {" Everything on this page is a\nproposed idea."}
            </p>
            <ul className="flex flex-col pt-[5px]">
              {AVAILABLE_TODAY_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-[12px] py-[7px]"
                >
                  <AvailableNoneIcon />
                  <span className="text-[17px] font-normal leading-[27.2px] text-[#F7F8F3]">
                    {point}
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

export function SevenStepsSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="the-model"
      className="w-full scroll-mt-[84px] bg-[#241729] pt-[95px] pb-[96px]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[17.2px] px-[20px] lg:px-[60px]">
        <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px]">
          Seven steps, from request to reconciliation
        </h2>
        <p className="max-w-[780px] text-[17px] font-normal leading-[28px] text-[#D6D3DA] lg:whitespace-pre-line xl:text-[19px] xl:leading-[30.4px]">
          {
            "Select a step to see who is responsible, what should happen, and what happens\nwhen it does not. Step 5 always belongs to an outside, authorized institution."
          }
        </p>

        {/* Horizontal 7-Panel Accordion */}
        <ol className="flex flex-col gap-[6px] pt-[10px] lg:h-[586.8px] lg:flex-row lg:pt-[26.8px]">
          {SEVEN_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isCreamTab = !isActive && step.collapsedTheme === "cream";

            if (isActive) {
              return (
                <li
                  key={step.num}
                  className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#34243D] lg:h-[560px] lg:flex-[6.4_1_0%]"
                >
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 663px"
                    className="object-cover"
                  />

                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={true}
                    className="relative z-10 inline-flex w-fit cursor-pointer items-center gap-[14px] bg-[#B4965A] py-[16px] pr-[26px] pl-[20px] text-[#241729]"
                  >
                    <em className="w-[26px] text-center text-[23px] font-semibold not-italic leading-[1.6]">
                      {step.num}
                    </em>
                    <span className="text-[23px] font-semibold leading-[1.6]">
                      {step.title}
                    </span>
                  </button>

                  <div className="relative z-10 mt-auto max-w-[615px] bg-[#F7F8F3] px-[24px] py-[24px] sm:px-[28px] sm:pb-[26px]">
                    <dl className="grid grid-cols-1 gap-[18px] sm:grid-cols-3 sm:gap-[24px]">
                      <div className="flex flex-col gap-[3px]">
                        <dt className="text-[15px] font-semibold leading-[1.6] text-[#7A602C]">
                          Who is responsible
                        </dt>
                        <dd className="text-[16px] font-normal leading-[24px] text-[#1F2925] sm:whitespace-pre-line">
                          {step.owner}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-[3px]">
                        <dt className="text-[15px] font-semibold leading-[1.6] text-[#7A602C]">
                          What should happen
                        </dt>
                        <dd className="text-[16px] font-normal leading-[24px] text-[#1F2925] lg:whitespace-pre-line">
                          {step.shouldHappen}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-[3px]">
                        <dt className="text-[15px] font-semibold leading-[1.6] text-[#7A602C]">
                          If something is wrong
                        </dt>
                        <dd className="text-[16px] font-normal leading-[24px] text-[#1F2925] lg:whitespace-pre-line">
                          {step.ifWrong}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </li>
              );
            }

            return (
              <li
                key={step.num}
                className="relative flex overflow-hidden bg-[#34243D] lg:h-[560px] lg:flex-[1_1_0%]"
              >
                <div className="pointer-events-none absolute inset-0 opacity-[0.55]">
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 120px"
                    className="object-cover"
                  />
                </div>

                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={false}
                  className="relative z-10 flex w-full cursor-pointer items-end focus:outline-none"
                >
                  <div
                    className={`flex w-full items-center gap-[12px] px-[20px] py-[16px] transition-colors lg:h-[290px] lg:flex-col lg:justify-end lg:px-0 lg:py-[20px] ${
                      isCreamTab
                        ? "bg-[#F7F8F3] hover:bg-white"
                        : "bg-[#34243D] hover:bg-[#412E4C]"
                    }`}
                  >
                    <span className="hidden h-[190px] w-[29px] items-center justify-center lg:flex">
                      <span
                        className={`-rotate-90 text-[18px] font-semibold leading-[1.6] whitespace-nowrap ${
                          isCreamTab ? "text-[#34243D]" : "text-white"
                        }`}
                      >
                        {step.title}
                      </span>
                    </span>
                    <em
                      className={`text-[18px] font-semibold not-italic leading-[1.6] ${
                        isCreamTab ? "text-[#7A602C]" : "text-[#E3CB97]"
                      }`}
                    >
                      {step.num}
                    </em>
                    <span
                      className={`text-[18px] font-semibold leading-[1.6] lg:hidden ${
                        isCreamTab ? "text-[#34243D]" : "text-white"
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="flex items-start gap-[10px] pt-[8.8px]">
          <span className="mt-[1.5px] shrink-0">
            <InfoCircleIcon stroke="#D6D3DA" />
          </span>
          <p className="text-[15px] font-normal leading-[22.5px] text-[#D6D3DA]">
            Illustrative model — not a representation of a deployed Zoiko Markets service. The steps show a general idea, not the rules of any country or market.
          </p>
        </div>
      </div>
    </section>
  );
}

export function FiveRolesSection() {
  return (
    <section className="w-full bg-[#E8EEE7] pt-[95px] pb-[96px]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-[17.2px] px-[20px] lg:px-[60px]">
        <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
          Five roles, each with a clear job
        </h2>
        <p className="max-w-[780px] text-[17px] font-normal leading-[28px] text-[#4E5854] lg:whitespace-pre-line xl:text-[19px] xl:leading-[30.4px]">
          {
            "Execution, custody, clearing and settlement remain with appropriately authorized\nresponsible institutions."
          }
        </p>

        <ul className="grid grid-cols-1 gap-[18px] pt-[12px] sm:grid-cols-2 lg:grid-cols-5">
          {FIVE_ROLES.map((role) => (
            <li
              key={role.title}
              className={`flex flex-col bg-white ${
                role.highlighted ? "border-[4px] border-[#B4965A]" : ""
              }`}
            >
              <figure className="relative h-[260px] w-full shrink-0 overflow-hidden">
                <Image
                  src={role.image}
                  alt={role.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
                  className="object-cover"
                />
              </figure>
              <div className="flex flex-1 flex-col justify-between px-[20px] pt-[20px] pb-[22px]">
                <div className="flex flex-col">
                  <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
                    {role.title}
                  </h3>
                  <p className="pt-[6px] text-[14.5px] font-normal leading-[22px] text-[#1F2925] lg:whitespace-pre-line xl:text-[16px] xl:leading-[24px]">
                    {role.description}
                  </p>
                </div>

                <div className="mt-[24px] flex items-start gap-[10px] border-t border-[#D5D9D0] pt-[14px]">
                  <span className="mt-[2px] shrink-0">
                    <RoleOwnerIcon />
                  </span>
                  <span className="text-[13.5px] font-semibold leading-[1.4] text-[#34243D] lg:whitespace-pre-line xl:text-[15px]">
                    {role.ownershipLabel}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-[10px] pt-[6.8px]">
          <span className="mt-[1.5px] shrink-0">
            <InfoCircleIcon stroke="#4E5854" />
          </span>
          <p className="text-[15px] font-normal leading-[22.5px] text-[#4E5854]">
            Conceptual roles only. The people pictured are stock photography, not staff, partners or clients.
          </p>
        </div>
      </div>
    </section>
  );
}
