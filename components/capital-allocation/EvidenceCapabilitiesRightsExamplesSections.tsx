"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  CAPABILITY_COLUMNS,
  CAPITAL_ALLOCATION_ASSETS,
  EVIDENCE_ITEMS,
  RIGHTS_MATRIX,
  SYNTHETIC_EXAMPLES,
} from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function EvidenceRequirementsSection() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>(
    () => {
      const initial: Record<number, boolean> = {};
      EVIDENCE_ITEMS.forEach((item, index) => {
        if (item.defaultOpen) initial[index] = true;
      });
      return initial;
    }
  );

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section
      id="evidence-requirements"
      aria-labelledby="ev-h"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[64px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Evidence requirements</EyebrowRow>
            <h2
              id="ev-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Five kinds of evidence
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Described in general terms, so you know what matters. Open any one
              to learn more.
            </p>

            <div className="flex flex-col gap-[10px] pt-[7px]">
              {EVIDENCE_ITEMS.map((item, index) => {
                const isOpen = Boolean(openIndices[index]);
                return (
                  <div
                    key={item.num}
                    className={cn(
                      "rounded-[16px] border bg-white transition",
                      isOpen
                        ? "border-[#B4965A] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                        : "border-[#E7E1E9]"
                    )}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(index)}
                      className="flex w-full items-center gap-[14px] px-[18px] py-[12px] text-left"
                    >
                      <span className="w-[32px] shrink-0 text-[20px] font-extrabold leading-[1.6] tracking-[-0.03em] text-[#7A6230]">
                        {item.num}
                      </span>
                      <span className="flex-1 text-[16.5px] font-semibold leading-[1.6] text-[#1D1722]">
                        {item.title}
                      </span>
                      {isOpen ? (
                        <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[14px] bg-[#34243D]">
                          <SvgIcon
                            src={CAPITAL_ALLOCATION_ASSETS.evidenceOpenIcon}
                            size={23}
                          />
                        </span>
                      ) : (
                        <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-[14px] bg-[#F7F3F8]">
                          <SvgIcon
                            src={CAPITAL_ALLOCATION_ASSETS.evidenceClosedIcon}
                            size={16}
                          />
                        </span>
                      )}
                    </button>
                    {isOpen && (
                      <div className="px-[18px] pb-[16px] pl-[64px]">
                        <p className="text-[15px] leading-[24px] text-[#4B4452]">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-[5px] flex items-start gap-[10px] rounded-[12px] border border-[#E9DBB9] bg-[#FDF6E7] px-[17px] py-[14px]">
              <span className="mt-[2px] shrink-0">
                <SvgIcon
                  src={CAPITAL_ALLOCATION_ASSETS.evidenceWarningIcon}
                  size={18}
                />
              </span>
              <p className="text-[14px] leading-[22.4px] text-[#1D1722]">
                Please don&apos;t send business plans, financials or other
                documents through this site. There&apos;s no upload here.
              </p>
            </div>
          </div>

          <div className="relative min-h-[380px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:min-h-[670px]">
            <Image
              src={CAPITAL_ALLOCATION_ASSETS.evidenceNotes}
              alt="People around a table taking handwritten notes"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function CapitalAndCapabilitiesSection() {
  return (
    <section
      aria-labelledby="cp-h"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={CAPITAL_ALLOCATION_ASSETS.capabilitiesBg}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.82) 0%, rgba(30, 18, 38, 0.78) 100%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow tone="straw" centered>
            Capital and capabilities
          </EyebrowRow>
          <h2
            id="cp-h"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            Capital is only one resource
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/75">
            Three different kinds of support. None of them is a guaranteed
            service.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[0.8fr_1.2fr_1fr]">
          {/* Funding card */}
          <div
            className="flex flex-col gap-[16px] rounded-[22px] p-[24px] backdrop-blur-[6px]"
            style={{
              background:
                "linear-gradient(159deg, #E9DBB9 0%, #B4965A 100%)",
            }}
          >
            <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#34243D]">
              Funding
            </p>
            <div className="flex flex-col gap-[16px]">
              <span className="flex h-[64px] w-[64px] items-center justify-center rounded-[18px] bg-[#34243D]">
                <SvgIcon
                  src={CAPITAL_ALLOCATION_ASSETS.capFundingIcon}
                  size={36}
                />
              </span>
              <div className="flex flex-col gap-[2px]">
                <strong className="text-[26px] font-bold leading-[1.3] text-[#150C1B]">
                  Capital
                </strong>
                <span className="text-[15px] leading-[24px] text-[#34243D]">
                  Directed only after authorized review
                </span>
              </div>
            </div>
          </div>

          {/* Capabilities card */}
          <div className="flex flex-col gap-[16px] rounded-[22px] border border-white/16 bg-white/7 p-[24px] backdrop-blur-[6px]">
            <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
              Capabilities
            </p>
            <ul className="flex flex-col gap-[12px]">
              {CAPABILITY_COLUMNS.capabilities.map((item) => (
                <li key={item.title} className="flex items-center gap-[14px]">
                  <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-white/12">
                    <SvgIcon src={item.icon} size={24} />
                  </span>
                  <div className="flex flex-col">
                    <strong className="text-[16.5px] font-bold leading-[1.6] text-white">
                      {item.title}
                    </strong>
                    <span className="text-[14px] leading-[22.4px] text-white/72">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Strategic assistance card */}
          <div className="flex flex-col gap-[16px] rounded-[22px] border border-white/16 bg-white/7 p-[24px] backdrop-blur-[6px]">
            <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
              Strategic assistance
            </p>
            <ul className="flex flex-col gap-[12px]">
              {CAPABILITY_COLUMNS.assistance.map((item) => (
                <li key={item.title} className="flex items-center gap-[14px]">
                  <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-white/12">
                    <SvgIcon src={item.icon} size={24} />
                  </span>
                  <div className="flex flex-col">
                    <strong className="text-[16.5px] font-bold leading-[1.6] text-white">
                      {item.title}
                    </strong>
                    <span className="text-[14px] leading-[22.4px] text-white/72">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function RightsMatrixSection() {
  return (
    <section aria-labelledby="rt-h" className="bg-white py-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[12px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Central versus local rights</EyebrowRow>
              <h2
                id="rt-h"
                className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
              >
                Who leads which decision
              </h2>
            </div>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Centralize capital discipline and governance. Decentralize
              customers, products and execution. This split is a proposal; no
              private board delegations are disclosed.
            </p>
          </div>

          {/* Holding vs Operating Photo Headers */}
          <div className="grid grid-cols-1 gap-[12px] pt-[32px] md:grid-cols-[40fr_30fr_30fr]">
            <div className="hidden md:block" />
            <figure className="relative h-[150px] overflow-hidden rounded-[18px]">
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.rightsHolding}
                alt="Holding company"
                fill
                sizes="(max-width: 768px) 100vw, 359px"
                className="object-cover"
              />
              <figcaption
                className="absolute inset-x-0 bottom-0 px-[16px] pb-[12px] pt-[29px] text-[17px] font-bold leading-[1.6] text-white"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0) 0%, rgba(21, 12, 27, 0.85) 100%)",
                }}
              >
                Holding company
              </figcaption>
            </figure>

            <figure className="relative h-[150px] overflow-hidden rounded-[18px]">
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.rightsOperating}
                alt="Operating company"
                fill
                sizes="(max-width: 768px) 100vw, 359px"
                className="object-cover"
              />
              <figcaption
                className="absolute inset-x-0 bottom-0 px-[16px] pb-[12px] pt-[29px] text-[17px] font-bold leading-[1.6] text-white"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0) 0%, rgba(21, 12, 27, 0.85) 100%)",
                }}
              >
                Operating company
              </figcaption>
            </figure>
          </div>

          <div className="overflow-x-auto rounded-[18px] border border-[#E7E1E9] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-[#FBF9F5]">
                  <th className="w-[40%] px-[20px] py-[14px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Decision area
                  </th>
                  <th className="w-[30%] px-[20px] py-[14px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Holding company
                  </th>
                  <th className="w-[30%] px-[20px] py-[14px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Operating company
                  </th>
                </tr>
              </thead>
              <tbody>
                {RIGHTS_MATRIX.map((row) => (
                  <tr key={row.area} className="border-t border-[#E7E1E9]">
                    <th className="px-[20px] py-[17px] text-[15px] font-semibold leading-[1.6] text-[#1D1722]">
                      {row.area}
                    </th>
                    {[row.holding, row.operating].map((cell, cellIdx) => (
                      <td key={cellIdx} className="px-[20px] py-[12px]">
                        {cell.isLead ? (
                          <span className="inline-flex items-center gap-[8px] rounded-full bg-[#34243D] px-[12px] py-[6px] text-[13.5px] font-bold leading-[1.6] text-white">
                            <span
                              aria-hidden="true"
                              className="h-[8px] w-[8px] rounded-full bg-[#D7C08F]"
                            />
                            {cell.label}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-[8px] rounded-full border border-[#DDD3E3] bg-[#F7F3F8] px-[12px] py-[6px] text-[13.5px] font-bold leading-[1.6] text-[#34243D]">
                            <span
                              aria-hidden="true"
                              className="h-[6px] w-[6px] rounded-full border-2 border-[#34243D]"
                            />
                            {cell.label}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function SyntheticExamplesSection() {
  const [activeTabId, setActiveTabId] = useState<string>(
    SYNTHETIC_EXAMPLES[0].id
  );

  const activeExample =
    SYNTHETIC_EXAMPLES.find((item) => item.id === activeTabId) ??
    SYNTHETIC_EXAMPLES[0];

  return (
    <section aria-labelledby="ex-h" className="bg-[#FBF9F5] py-[112px]">
      <PageContainer>
        <div className="flex flex-col items-center gap-[22px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow centered>Example decision cards</EyebrowRow>
            <h2
              id="ex-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              How trade-offs might be weighed
            </h2>
            <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
              Two made-up archetypes. No real business, deal, amount or return
              is shown.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Synthetic examples"
            className="flex flex-wrap justify-center gap-[8px] pt-[12px]"
          >
            {SYNTHETIC_EXAMPLES.map((tab) => {
              const isSelected = tab.id === activeExample.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={cn(
                    "rounded-full border px-[20px] py-[10px] text-[15px] font-semibold leading-[1.6] transition",
                    isSelected
                      ? "border-[#34243D] bg-[#34243D] text-white"
                      : "border-[#E7E1E9] bg-white text-[#1D1722] hover:border-[#C9BDD1]"
                  )}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="grid w-full grid-cols-1 overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] lg:grid-cols-[1fr_1.1fr]"
          >
            <div className="relative min-h-[260px] w-full lg:min-h-[395px]">
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.exampleCode}
                alt="Lines of code on a dark computer screen"
                fill
                sizes="(max-width: 1024px) 100vw, 570px"
                className="object-cover"
              />
              <span className="absolute left-[16px] top-[16px] z-10 inline-flex items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px] text-[12.5px] font-bold tracking-[0.02em] text-[#150C1B]">
                <span
                  aria-hidden="true"
                  className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold text-[#E9DBB9]"
                >
                  !
                </span>
                <span>Synthetic example</span>
              </span>
            </div>

            <div className="flex flex-col gap-[16px] p-[28px] sm:p-[32px]">
              <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722] sm:text-[24px]">
                {activeExample.heading}
              </h3>

              <dl className="flex flex-col">
                <div className="flex flex-col gap-[6px] border-t border-[#E7E1E9] py-[12px] sm:flex-row sm:gap-[14px]">
                  <dt className="w-[130px] shrink-0 pt-[2px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A6230]">
                    Situation
                  </dt>
                  <dd className="text-[15px] leading-[24px] text-[#1D1722]">
                    {activeExample.situation}
                  </dd>
                </div>

                <div className="flex flex-col gap-[6px] border-t border-[#E7E1E9] py-[12px] sm:flex-row sm:gap-[14px]">
                  <dt className="w-[130px] shrink-0 pt-[2px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A6230]">
                    What&apos;s weighed
                  </dt>
                  <dd className="text-[15px] leading-[24px] text-[#1D1722]">
                    {activeExample.weighed}
                  </dd>
                </div>

                <div className="flex flex-col gap-[6px] border-t border-[#E7E1E9] py-[12px] sm:flex-row sm:gap-[14px]">
                  <dt className="w-[130px] shrink-0 pt-[2px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A6230]">
                    Possible path
                  </dt>
                  <dd className="text-[15px] leading-[26px] text-[#1D1722]">
                    <span className="inline-flex rounded-full bg-[#B4965A] px-[10px] py-[1px] text-[13.5px] font-bold text-[#150C1B]">
                      {activeExample.pathPillA}
                    </span>
                    {activeExample.pathBetween}
                    <span className="inline-flex rounded-full bg-[#B4965A] px-[10px] py-[1px] text-[13.5px] font-bold text-[#150C1B]">
                      {activeExample.pathPillB}
                    </span>
                    {activeExample.pathSuffix}
                  </dd>
                </div>

                <div className="flex flex-col gap-[6px] border-t border-[#E7E1E9] py-[12px] sm:flex-row sm:gap-[14px]">
                  <dt className="w-[130px] shrink-0 pt-[2px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A6230]">
                    Later review
                  </dt>
                  <dd className="text-[15px] leading-[24px] text-[#1D1722]">
                    {activeExample.laterReview}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
