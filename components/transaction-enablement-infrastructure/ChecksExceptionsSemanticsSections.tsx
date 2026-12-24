"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ENTITLEMENT_CHECK_FIELDS,
  ENTITLEMENT_SCENARIOS,
  FAILURE_PROBLEMS,
  MOMENT_STAGES,
} from "./data";
import {
  EntitlementStatusIcon,
  FailureProblemIcon,
  InfoCircleIcon,
  MomentsAlertIcon,
} from "./icons";

export function SevenChecksSection() {
  const [scenarioId, setScenarioId] = useState<string>("all-match");
  const activeScenario =
    ENTITLEMENT_SCENARIOS.find((s) => s.id === scenarioId) ??
    ENTITLEMENT_SCENARIOS[0];

  return (
    <section className="relative flex w-full items-center overflow-hidden bg-[#08111F] px-[20px] py-[64px] lg:min-h-[1028px] lg:px-[60px] lg:py-[88px]">
      <div className="pointer-events-none absolute top-0 left-0 h-[360px] w-full lg:h-full lg:w-[58%]">
        <Image
          src="/images/transaction-enablement-infrastructure/checks-bg.webp"
          alt="A person standing before tall bars of blue and red light"
          fill
          sizes="(max-width: 1024px) 100vw, 835px"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 w-full">
        <div className="ml-auto flex max-w-[760px] flex-col gap-[17.2px] bg-[#F7F8F3] px-[28px] py-[36px] sm:px-[48px] sm:py-[44px]">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
            {"Seven checks, and\nevery one counts"}
          </h2>

          <p className="text-[17px] font-normal leading-[28px] text-[#4E5854] sm:whitespace-pre-line xl:text-[19px] xl:leading-[30.4px]">
            {
              "Passing six is not enough. Choose an example to see which check stops\nit."
            }
          </p>

          <div
            role="group"
            aria-label="Choose an example"
            className="flex flex-wrap gap-[12px] pt-[5px]"
          >
            {ENTITLEMENT_SCENARIOS.map((sc) => {
              const isSelected = sc.id === scenarioId;
              return (
                <button
                  key={sc.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setScenarioId(sc.id)}
                  className={`cursor-pointer rounded-[2px] border border-[#34243D] px-[16px] pt-[8.2px] pb-[9.8px] text-[16px] font-semibold leading-[1.6] transition-colors ${
                    isSelected
                      ? "bg-[#34243D] text-white"
                      : "bg-white text-[#34243D] hover:bg-[#34243D]/5"
                  }`}
                >
                  {sc.label}
                </button>
              );
            })}
          </div>

          {/* 2-Column 7 Checks Grid */}
          <ul className="grid grid-cols-1 gap-x-[32px] pt-[4.8px] sm:grid-cols-2">
            {ENTITLEMENT_CHECK_FIELDS.map((field) => {
              const result = activeScenario.results[field.id];
              const passes = result === "Passes";
              return (
                <li
                  key={field.id}
                  className="flex items-center gap-[10px] border-b border-[#C9CEC4] py-[12px]"
                >
                  <EntitlementStatusIcon passes={passes} />
                  <div className="flex flex-1 flex-col pl-[4px]">
                    <span className="text-[17px] font-semibold leading-[1.3] text-[#1F2925]">
                      {field.label}
                    </span>
                    <span className="text-[15px] font-normal leading-[1.35] text-[#4E5854]">
                      {field.hint}
                    </span>
                  </div>
                  <span
                    className={`w-[52px] text-right text-[15px] font-semibold leading-[1.6] ${
                      passes ? "text-[#176447]" : "text-[#8A2F2F]"
                    }`}
                  >
                    {result}
                  </span>
                </li>
              );
            })}
          </ul>

          <div
            role="status"
            className="bg-[#34243D] px-[20px] pt-[19.8px] pb-[16.1px]"
          >
            <p className="text-[15.5px] font-normal leading-[24px] text-white lg:whitespace-pre-line xl:text-[18px] xl:leading-[26.09px]">
              {activeScenario.statusSummary}
            </p>
          </div>

          <div className="flex items-start gap-[10px] pt-[3px]">
            <span className="mt-[2.5px] shrink-0">
              <InfoCircleIcon stroke="#4E5854" />
            </span>
            <p className="text-[13.5px] font-normal leading-[22.5px] text-[#4E5854] sm:whitespace-pre-line xl:text-[15px]">
              {
                "This is a teaching example. Real access would be decided on the server by the\nresponsible institution. A location never grants rights by itself."
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WorkflowFailsSection() {
  const [selectedId, setSelectedId] = useState<string>("reject");
  const activeProblem =
    FAILURE_PROBLEMS.find((p) => p.id === selectedId) ?? FAILURE_PROBLEMS[0];

  return (
    <section
      id="when-things-go-wrong"
      className="w-full scroll-mt-[84px] bg-[#F7F8F3] pb-[96px]"
    >
      <figure className="relative h-[260px] w-full overflow-hidden sm:h-[340px]">
        <Image
          src="/images/transaction-enablement-infrastructure/exceptions-bg.webp"
          alt="Heavy clouds over dark mountains and still water"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </figure>

      <div className="relative z-10 mx-auto -mt-[88px] flex max-w-[1440px] flex-col px-[20px] sm:-mt-[118px] lg:px-[60px]">
        <div className="flex max-w-[840px] flex-col gap-[17.2px] bg-[#F7F8F3] pt-[32px] pr-[28px] pb-[20px] sm:pt-[38.8px] sm:pr-[48px] lg:-ml-[40px] lg:pl-[40px]">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
            {"What happens when\na workflow fails"}
          </h2>
          <p className="text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] lg:whitespace-pre-line">
            {
              "Eight problems worth planning for. None of these responses guarantees the final\noutcome, which stays with the responsible institution."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 pt-[24px] lg:grid-cols-12">
          {/* Left 8 Problem Buttons (4 cols) */}
          <div
            role="group"
            aria-label="Choose a problem"
            className="flex flex-col lg:col-span-4"
          >
            {FAILURE_PROBLEMS.map((problem) => {
              const isSelected = problem.id === selectedId;
              return (
                <button
                  key={problem.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedId(problem.id)}
                  className={`flex h-[62px] w-full cursor-pointer items-center gap-[14px] border-b border-[#C9CEC4] px-[18px] text-left text-[18px] font-semibold leading-[1.6] transition-colors ${
                    isSelected
                      ? "bg-[#34243D] text-white"
                      : "bg-transparent text-[#34243D] hover:bg-white/60"
                  }`}
                >
                  <FailureProblemIcon id={problem.id} active={isSelected} />
                  <span>{problem.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel (8 cols) */}
          <div className="flex flex-col justify-center bg-[#34243D] px-[28px] py-[40px] sm:px-[52px] sm:py-[74px] lg:col-span-8">
            <h3 className="text-[28px] font-semibold leading-[1.3] tracking-[-0.02em] text-white sm:text-[34px]">
              {activeProblem.label}
            </h3>

            <dl className="pt-[22px]">
              <div className="flex flex-col gap-[2px] border-t border-[#6B577A] py-[17px]">
                <dt className="text-[16px] font-semibold leading-[1.6] text-[#E3CB97]">
                  What it means
                </dt>
                <dd className="text-[18px] font-normal leading-[1.45] text-white sm:text-[20px]">
                  {activeProblem.means}
                </dd>
              </div>
              <div className="flex flex-col gap-[2px] border-t border-[#6B577A] py-[17px]">
                <dt className="text-[16px] font-semibold leading-[1.6] text-[#E3CB97]">
                  What should happen next
                </dt>
                <dd className="text-[18px] font-normal leading-[1.45] text-white sm:text-[20px]">
                  {activeProblem.next}
                </dd>
              </div>
              <div className="flex flex-col gap-[2px] border-t border-[#6B577A] py-[17px]">
                <dt className="text-[16px] font-semibold leading-[1.6] text-[#E3CB97]">
                  What it never means
                </dt>
                <dd className="text-[18px] font-normal leading-[1.45] text-white sm:text-[20px]">
                  {activeProblem.neverMeans}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SevenMomentsSection() {
  return (
    <section className="w-full bg-[#08111F] pb-[88px]">
      <div className="relative h-[420px] w-full overflow-hidden sm:h-[660px]">
        <Image
          src="/images/transaction-enablement-infrastructure/moments-bg.webp"
          alt="The moon photographed in changing phases across a dark sky"
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-start px-[20px] pt-[46.8px] lg:px-[60px]">
          <div className="flex max-w-[680px] flex-col gap-[17.2px]">
            <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
              {"Same transaction, seven\ndifferent moments"}
            </h2>
            <p className="text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px] lg:whitespace-pre-line">
              {
                "Like phases of the moon, each status shows one moment.\nReading one as another is how mistakes begin."
              }
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto -mt-[24px] flex max-w-[1440px] flex-col gap-[26px] px-[20px] lg:px-[60px]">
        <ol className="grid grid-cols-1 gap-[2px] sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-7">
          {MOMENT_STAGES.map((stage) => (
            <li
              key={stage.title}
              className={`flex flex-col justify-between px-[16px] pt-[20px] pb-[22px] ${
                stage.highlightedBg ? "bg-[#1D2A40]" : "bg-[#152033]"
              }`}
            >
              <div>
                <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
                  {stage.title}
                </h3>
                <p className="pt-[6px] text-[13.5px] font-normal leading-[1.45] text-[#D5DAE1] lg:whitespace-pre-line xl:text-[15px]">
                  {stage.description}
                </p>
              </div>
              <p className="pt-[32px] text-[15px] font-semibold leading-[1.45] text-[#E3CB97]">
                {stage.notYet}
              </p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col items-start gap-[20px] border-[2px] border-[#B4965A] px-[24px] py-[22px] sm:flex-row sm:items-center sm:px-[28px]">
          <MomentsAlertIcon />
          <p className="text-[15.5px] font-bold leading-[1.5] text-white lg:whitespace-pre-line xl:text-[18px]">
            {
              "Received is not validated. Validated is not accepted. Accepted is not executed. Executed is not settled. Only the authorized external party\ncan declare execution or settlement."
            }
          </p>
        </div>
      </div>
    </section>
  );
}
