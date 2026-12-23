"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ACCESS_CHECKS,
  MESSAGE_FLOW_STEPS,
  SIX_WORDS,
} from "./data";
import {
  AccessStatusAllowedIcon,
  AccessStatusDeniedIcon,
  InfoIcon,
  SixWordIcon,
} from "./icons";

export function MessageFlowSection() {
  const [viewMode, setViewMode] = useState<"works" | "fails">("works");

  return (
    <section
      id="risks-and-controls"
      className="w-full scroll-mt-[84px] bg-[#08111F] px-[20px] py-[96px]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-[32px] px-[20px] lg:px-[40px]">
        {/* Header & Switcher */}
        <div className="flex flex-wrap items-end justify-between gap-[20px]">
          <div className="flex flex-col gap-[16.95px]">
            <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px]">
              How a message could move, step by step
            </h2>
            <p className="text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
              {
                "Five layers, each with one owner. Switch the view to see what should happen\nwhen something goes wrong."
              }
            </p>
          </div>

          <div
            role="group"
            aria-label="Choose a view"
            className="inline-flex rounded-[2px] border border-[#B4965A]"
          >
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setViewMode("works")}
              className={`cursor-pointer px-[22px] pt-[11.2px] pb-[12.8px] text-[16px] font-semibold leading-[1.6] transition-colors ${
                viewMode === "works"
                  ? "bg-[#B4965A] text-[#08111F]"
                  : "bg-transparent text-[#F7F8F3] hover:bg-white/10"
              }`}
            >
              When it works
            </button>
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => setViewMode("fails")}
              className={`cursor-pointer px-[22px] pt-[11.2px] pb-[12.8px] text-[16px] font-semibold leading-[1.6] transition-colors ${
                viewMode === "fails"
                  ? "bg-[#B4965A] text-[#08111F]"
                  : "bg-transparent text-[#F7F8F3] hover:bg-white/10"
              }`}
            >
              When it fails
            </button>
          </div>
        </div>

        {/* 5-Column Step Grid */}
        <ol className="grid grid-cols-1 gap-y-[32px] pt-[12px] sm:grid-cols-2 lg:grid-cols-5">
          {MESSAGE_FLOW_STEPS.map((step, idx) => (
            <li
              key={step.numTitle}
              className={`relative flex flex-col ${
                step.hasConnector ? "lg:pr-[18px]" : ""
              }`}
            >
              <div className="relative h-[200px] w-full overflow-hidden">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 250px"
                  className="object-cover"
                />
              </div>

              {/* Rotated corner connector arrow across column gutter on desktop */}
              {step.hasConnector && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[88.7px] right-[-2px] z-10 hidden h-[22.63px] w-[22.63px] rotate-45 border-t-[3px] border-r-[3px] border-[#D9BF86] lg:block"
                />
              )}

              <div className="flex flex-1 flex-col justify-between pt-[20px]">
                <div className="flex flex-col">
                  <h3 className="min-h-[60px] text-[21px] font-semibold leading-[27.3px] tracking-[-0.01em] text-white whitespace-pre-line">
                    {step.numTitle}
                  </h3>
                  <p className="mt-[10px] min-h-[96px] text-[16px] font-normal leading-[24px] text-[#D5DAE1] xl:whitespace-pre-line">
                    {step.description}
                  </p>
                </div>

                <div className="mt-[16px] flex min-h-[122px] flex-col gap-[3px] bg-[#152033] px-[16px] py-[14px]">
                  <span className="text-[15px] font-semibold leading-[22.5px] text-[#E3CB97]">
                    {viewMode === "works" ? "When it works" : "When it fails"}
                  </span>
                  <p className="text-[15px] font-normal leading-[22.5px] text-[#F7F8F3] xl:whitespace-pre-line">
                    {viewMode === "works" ? step.worksText : step.failsText}
                  </p>
                </div>
              </div>
              <span className="sr-only">Step {idx + 1}</span>
            </li>
          ))}
        </ol>

        <div className="flex items-start gap-[10px]">
          <span className="mt-[1px] shrink-0">
            <InfoIcon stroke="#D6D3DA" />
          </span>
          <p className="text-[15px] font-normal leading-[22.5px] text-[#D6D3DA]">
            Illustrative model — not a representation of a deployed Zoiko Markets service.
          </p>
        </div>
      </div>
    </section>
  );
}

function formatMissingList(items: string[]): string {
  const lower = items.map((s) => s.toLowerCase());
  if (lower.length === 1) return lower[0];
  if (lower.length === 2) return `${lower[0]} and ${lower[1]}`;
  return `${lower.slice(0, -1).join(", ")} and ${lower[lower.length - 1]}`;
}

export function AccessCheckSection() {
  const [checks, setChecks] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(ACCESS_CHECKS.map((c) => [c.id, c.defaultChecked]))
  );

  const toggleCheck = (id: string) => {
    setChecks((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const missingLabels = ACCESS_CHECKS.filter((c) => !checks[c.id]).map(
    (c) => c.label
  );
  const allMet = missingLabels.length === 0;

  return (
    <section className="flex w-full flex-col bg-white lg:flex-row">
      <div className="relative min-h-[380px] w-full shrink-0 lg:min-h-[973.5px] lg:w-[41.67%]">
        <Image
          src="/images/market-infrastructure/access-photo.webp"
          alt="A team seen through the glass wall of a dark meeting room"
          fill
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-center gap-[17.2px] px-[20px] py-[64px] sm:px-[44px] lg:px-[72px] lg:py-[88px] lg:pr-[60px]">
        <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
          {"Being connected is not\nthe same as being allowed"}
        </h2>

        <p className="text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
          {
            "Access should depend on five separate checks. Try switching them on and\noff."
          }
        </p>

        <div className="mt-[8px] border-t border-[#D5D9D0] pt-[12px]">
          {ACCESS_CHECKS.map((item) => {
            const enabled = checks[item.id];
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-[20px] border-b border-[#D5D9D0] py-[13px]"
              >
                <div className="flex flex-col">
                  <span className="text-[18px] font-semibold leading-[1.6] text-[#34243D]">
                    {item.label}
                  </span>
                  <span className="text-[15px] font-normal leading-[1.45] text-[#4E5854]">
                    {item.question}
                  </span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-label={item.label}
                  suppressHydrationWarning
                  onClick={() => toggleCheck(item.id)}
                  className={`relative inline-flex h-[30px] w-[54px] shrink-0 cursor-pointer items-center rounded-[15px] p-[4px] transition-colors duration-200 ${
                    enabled ? "bg-[#176447]" : "bg-[#767E7A]"
                  }`}
                >
                  <span
                    className={`block h-[22px] w-[22px] rounded-full bg-white transition-transform duration-200 ${
                      enabled ? "translate-x-[24px]" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        {/* Dynamic Status Box */}
        <div
          role="status"
          className="mt-[6px] flex items-start gap-[14px] bg-[#34243D] px-[24px] py-[25px]"
        >
          <span className="mt-[2px] shrink-0">
            {allMet ? <AccessStatusAllowedIcon /> : <AccessStatusDeniedIcon />}
          </span>
          <div className="flex flex-col gap-[2px]">
            <strong className="text-[19px] font-semibold leading-[1.6] text-white">
              {allMet ? "All five checks met (illustrative)" : "No access"}
            </strong>
            <p className="text-[16px] font-normal leading-[1.6] text-white">
              {allMet
                ? "All five conditions are satisfied in this teaching example."
                : `Still missing: ${formatMissingList(missingLabels)}.`}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-[10px] pt-[4px]">
          <span className="mt-[2px] shrink-0">
            <InfoIcon stroke="#4E5854" />
          </span>
          <p className="text-[15px] font-normal leading-[22.5px] text-[#4E5854] sm:whitespace-pre-line">
            {
              "A country or market never grants access by itself. This is a teaching example; any real\npermission would be enforced on the server."
            }
          </p>
        </div>
      </div>
    </section>
  );
}

export function SixWordsSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1400px] flex-col gap-[44px] px-[20px] py-[96px] lg:px-[40px]">
      <div className="grid grid-cols-1 items-end gap-[36px] lg:grid-cols-2 lg:gap-[64px]">
        <div className="flex flex-col gap-[17.2px]">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
            {"Six words that should\nnever be mixed up"}
          </h2>
          <p className="text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "A message can be received and still not be accepted, executed or\nsettled. Each status needs one clear meaning."
            }
          </p>
        </div>

        <figure className="relative h-[280px] w-full overflow-hidden">
          <Image
            src="/images/market-infrastructure/words-bridge.webp"
            alt="A covered bridge joining two stone buildings above a canal"
            fill
            sizes="(max-width: 1024px) 100vw, 628px"
            className="object-cover"
          />
        </figure>
      </div>

      {/* 3-Column Comparison Table */}
      <div className="w-full border-t-[2px] border-[#34243D]">
        {/* Header row */}
        <div className="hidden grid-cols-[230px_minmax(0,1fr)_minmax(0,1fr)] gap-[36px] border-b border-[#C9CEC4] py-[13px] md:grid">
          <div className="text-[17px] font-semibold leading-[1.6] text-[#34243D]">
            Status
          </div>
          <div className="text-[17px] font-semibold leading-[1.6] text-[#34243D]">
            What it tells you
          </div>
          <div className="text-[17px] font-semibold leading-[1.6] text-[#34243D]">
            What it does not tell you
          </div>
        </div>

        {SIX_WORDS.map((row) => (
          <div
            key={row.key}
            className="grid grid-cols-1 gap-[12px] border-b border-[#C9CEC4] py-[18px] md:grid-cols-[230px_minmax(0,1fr)_minmax(0,1fr)] md:items-start md:gap-[36px]"
          >
            <div className="flex items-center gap-[12px]">
              <SixWordIcon wordKey={row.key} />
              <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
                {row.word}
              </h3>
            </div>
            <div className="text-[17px] font-normal leading-[27.2px] text-[#1F2925]">
              <span className="mr-[6px] font-semibold text-[#34243D] md:hidden">
                What it tells you:
              </span>
              {row.tellsYou}
            </div>
            <div className="text-[17px] font-normal leading-[27.2px] text-[#1F2925] md:whitespace-pre-line">
              <span className="mr-[6px] font-semibold text-[#34243D] md:hidden">
                What it does not tell you:
              </span>
              {row.doesNotTellYou}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
