"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AI_BOUNDARIES,
  ANCHORS,
  GOVERNANCE_RIGHTS_CARDS,
  IMAGES,
  INTEGRATION_STEPS,
  WORKFLOW_TABS,
} from "./data";
import { MiIcon } from "./icons";
import { DashedLimitPill, MiContainer, MiEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

export function WorkflowsAndGovernanceSection() {
  const [activeWorkflow, setActiveWorkflow] = useState(0);
  const [disclosureOpen, setDisclosureOpen] = useState(false);

  const currentWorkflow = WORKFLOW_TABS[activeWorkflow];

  return (
    <>
      {/* MI-09 RESEARCH WORKFLOWS */}
      <section id={ANCHORS.workflows} className="bg-[#F7F3F8] px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="flex flex-col gap-[56px]">
          <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
            <MiEyebrow centered>Research workflows</MiEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Five research operations, done repeatably
            </h2>
            <p className="max-w-[760px] pt-[1.89px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
              {
                "A conceptual workflow. Select a step to see what it involves; nothing here is an\ninteractive product."
              }
            </p>
          </div>

          <div className="flex flex-col gap-[28px] lg:flex-row lg:items-stretch">
            <div
              role="tablist"
              aria-label="Research operations"
              className="flex flex-row gap-[6px] overflow-x-auto rounded-[18px] border border-[#E7E1E9] bg-white p-[8px] lg:w-[240px] lg:shrink-0 lg:flex-col lg:pb-[26px]"
            >
              {WORKFLOW_TABS.map((tab, idx) => {
                const selected = idx === activeWorkflow;
                return (
                  <button
                    key={tab.num}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveWorkflow(idx)}
                    className={cn(
                      "flex h-[56px] shrink-0 items-center gap-[12px] rounded-[12px] px-[16px] text-left transition-all lg:w-full",
                      selected
                        ? "bg-[#34243D] text-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                        : "text-[#1D1722] hover:bg-[#F7F3F8]"
                    )}
                  >
                    <span
                      className={cn(
                        "text-[13px] font-bold leading-[1.6]",
                        selected ? "text-[#D7C08F]" : "text-[#7A6230]"
                      )}
                    >
                      {tab.num}
                    </span>
                    <span className="text-[17px] font-semibold leading-[1.6]">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              className="grid flex-1 overflow-hidden rounded-[20px] border border-[#E7E1E9] bg-white md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
            >
              <div className="relative h-[240px] w-full md:h-[338px]">
                <Image
                  src={`${IMAGES}/workflow-book.webp`}
                  alt="Hands holding an open book beside a cup"
                  fill
                  sizes="(min-width: 1024px) 488px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center gap-[12px] p-7 sm:px-[36px] sm:py-[40px]">
                <h3 className="text-[28px] font-bold leading-[1.3] tracking-[-0.02em] text-[#34243D]">
                  {currentWorkflow.label}
                </h3>

                <p className="text-[16px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
                  {currentWorkflow.description}
                </p>

                <div className="pt-[6px]">
                  <div
                    className="rounded-[12px] bg-[#FBF9F5] px-[14px] py-[11.6px] text-[14.5px] leading-[23.19px]"
                    style={{ borderLeft: "3px solid #B4965A" }}
                  >
                    <strong className="font-bold text-[#1D1722]">Kept with the work:</strong>{" "}
                    <span className="font-normal text-[#4B4452] lg:whitespace-pre-line">
                      {currentWorkflow.keptText}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MiContainer>
      </section>

      {/* MI-10 HUMAN JUDGMENT & AI */}
      <section id={ANCHORS.humanAi} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[72px]">
          <div className="relative h-[420px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[583.72px]">
            <Image
              src={`${IMAGES}/human-ai-analyst.webp`}
              alt="An analyst working at a laptop with a drink beside her"
              fill
              sizes="(min-width: 1024px) 508px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(30, 18, 38, 0) 50%, rgba(30, 18, 38, 0.85) 100%)",
              }}
            />
            <p className="absolute bottom-[24px] left-[26px] right-[26px] text-[22px] font-bold leading-[28.59px] tracking-[-0.01em] text-white lg:whitespace-pre-line">
              {"The person stays accountable. The source\nstays visible."}
            </p>
          </div>

          <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
            <MiEyebrow>Human judgment and AI</MiEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"AI can help find things. People\ndecide what they mean."}
            </h2>
            <p className="pt-[1.8px] pb-[0.69px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
              {
                "AI-assisted summarization may help discovery, but users must be able\nto inspect original sources, methodology and human review status."
              }
            </p>

            <div className="grid gap-[14px] pt-[12.9px] pb-[8.9px] sm:grid-cols-2">
              <div className="flex flex-col gap-[12px] rounded-[16px] border border-[#E7E1E9] bg-[#F7F3F8] p-[22px]">
                <div className="flex items-center gap-[10px]">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#34243D]">
                    <MiIcon name="aiCheck" className="h-[16px] w-[16px] text-[#D7C08F]" />
                  </span>
                  <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    AI may
                  </h3>
                </div>
                <ul className="flex flex-col gap-[9px]">
                  {AI_BOUNDARIES.may.map((item) => (
                    <li
                      key={item}
                      className="relative pl-[16px] text-[15px] font-normal leading-[24px] text-[#1D1722] lg:whitespace-pre-line"
                    >
                      <span
                        aria-hidden
                        className="absolute left-0 top-[9px] h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-[12px] rounded-[16px] border border-[#E7E1E9] bg-white p-[22px]">
                <div className="flex items-center gap-[10px]">
                  <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#FBE9E4]">
                    <MiIcon name="aiBan" className="h-[16px] w-[16px] text-[#9A3A22]" />
                  </span>
                  <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    AI may not
                  </h3>
                </div>
                <ul className="flex flex-col gap-[9px]">
                  {AI_BOUNDARIES.mayNot.map((item) => (
                    <li
                      key={item}
                      className="relative pl-[16px] text-[15px] font-normal leading-[24px] text-[#1D1722] lg:whitespace-pre-line"
                    >
                      <span
                        aria-hidden
                        className="absolute left-0 top-[9px] h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="overflow-hidden rounded-[14px] border border-[#E7E1E9] bg-white">
              <button
                type="button"
                aria-expanded={disclosureOpen}
                onClick={() => setDisclosureOpen((v) => !v)}
                className="flex h-[68px] w-full items-center justify-between px-[22px] text-left text-[16px] font-semibold leading-[1.6] text-[#1D1722]"
              >
                <span>Open the methodology disclosure</span>
                <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[16px] bg-[#F7F3F8]">
                  <MiIcon
                    name="plus"
                    className={cn(
                      "h-[16px] w-[16px] text-[#34243D] transition-transform duration-200",
                      disclosureOpen && "rotate-45"
                    )}
                  />
                </span>
              </button>
              {disclosureOpen ? (
                <div className="border-t border-[#E7E1E9] px-[22px] py-[16px] text-[14.5px] leading-[1.6] text-[#4B4452]">
                  Drafts generated with AI assistance are labeled as unverified until a human reviewer verifies primary source citations, methodology assumptions, and applicable boundaries.
                </div>
              ) : null}
            </div>
          </div>
        </MiContainer>
      </section>

      {/* MI-11 DATA QUALITY & COVERAGE */}
      <section
        id={ANCHORS.dataRights}
        className="relative isolate overflow-hidden bg-[#150C1B] px-5 py-[112px] sm:px-8 xl:px-[80px]"
      >
        <Image
          src={`${IMAGES}/data-quality-bg.webp`}
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-40"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(21, 12, 27, 1) 20%, rgba(21, 12, 27, 0.75) 60%, rgba(21, 12, 27, 0.55) 100%)",
          }}
        />

        <MiContainer className="flex flex-col gap-[28px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15.14px] pt-[6.11px]">
              <MiEyebrow tone="dark">Governance and data rights</MiEyebrow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] lg:whitespace-pre-line">
                {"What depends on data rights\nand coverage"}
              </h2>
            </div>

            <p className="max-w-[540px] pb-[0.69px] text-[17px] font-normal leading-[1.6] text-white/72 sm:text-[18px] lg:whitespace-pre-line">
              {
                "Intelligence is only as usable as the rights behind it. Where\nsomething isn't established, we say so plainly."
              }
            </p>
          </div>

          <ul className="grid gap-[16px] pt-[28px] sm:grid-cols-2 lg:grid-cols-3">
            {GOVERNANCE_RIGHTS_CARDS.map((card) => (
              <li
                key={card.title}
                className="grid min-h-[160.47px] grid-cols-[44px_minmax(0,1fr)] gap-x-[16px] gap-y-[4px] rounded-[16px] border border-white/12 bg-[#150C1B]/60 p-[22px] backdrop-blur-[8px]"
              >
                <span className="row-span-2 flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#B4965A]/16 text-[#D7C08F]">
                  <MiIcon name={card.icon} className="h-[22px] w-[22px]" />
                </span>

                <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                  {card.title}
                </h3>

                <p className="text-[14.5px] font-normal leading-[23.2px] text-white/75 lg:whitespace-pre-line">
                  {card.description}
                </p>

                <div className="col-start-2 pt-[8px]">
                  <DashedLimitPill label={card.status} />
                </div>
              </li>
            ))}
          </ul>

          <p className="flex items-center gap-[8px] text-[14px] font-normal leading-[22.4px] text-white/72">
            <MiIcon name="info" className="h-[16px] w-[16px] shrink-0 text-[#D7C08F]" />
            <span>
              No data provider, coverage map or refresh frequency is named until it&apos;s approved
              and licensed.
            </span>
          </p>
        </MiContainer>
      </section>

      {/* MI-12 INTEGRATION & HANDOFFS */}
      <section id={ANCHORS.integration} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[72px]">
          <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
            <MiEyebrow>Integration and handoffs</MiEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"How intelligence should move\nbetween systems"}
            </h2>

            <ul className="flex flex-col gap-[14px] pt-[12.9px]">
              {INTEGRATION_STEPS.map((st) => (
                <li key={st.code} className="flex items-start gap-[16px]">
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#34243D] text-[16px] font-bold leading-[1.6] text-[#D7C08F]">
                    {st.code}
                  </span>
                  <div>
                    <h3 className="text-[17.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                      {st.title}
                    </h3>
                    <p className="mt-[2px] text-[15px] font-normal leading-[24px] text-[#4B4452]">
                      {st.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="grid gap-[12px] pt-[10.9px] sm:grid-cols-2">
              <div className="flex flex-col gap-[7.2px] rounded-[14px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5] p-[16px]">
                <StatusPill label="API" variant="neutral" />
                <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452] lg:whitespace-pre-line">
                  {"Offered only once registered. None is\nregistered."}
                </p>
              </div>
              <div className="flex flex-col gap-[7.2px] rounded-[14px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5] p-[16px]">
                <StatusPill label="Export" variant="neutral" />
                <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452] lg:whitespace-pre-line">
                  {"Offered only once rights are approved.\nNone is approved."}
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-[420px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[589.38px]">
            <Image
              src={`${IMAGES}/integration-bridge.webp`}
              alt="A long bridge spanning a river at dusk"
              fill
              sizes="(min-width: 1024px) 536px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(30, 18, 38, 0) 40%, rgba(30, 18, 38, 0.85) 100%)",
              }}
            />

            <ol className="absolute bottom-[22px] left-[22px] right-[22px] grid grid-cols-3 items-center gap-[26px]">
              <li className="rounded-[12px] bg-white/94 px-[8px] py-[11px] text-center text-[13.5px] font-semibold leading-[1.6] text-[#1D1722]">
                Source system
              </li>
              <li className="relative rounded-[12px] bg-[#B4965A] px-[8px] py-[11px] text-center text-[13.5px] font-semibold leading-[1.6] text-[#150C1B]">
                <span aria-hidden className="absolute -left-[22px] top-1/2 h-[2px] w-[18px] -translate-y-1/2 bg-white" />
                Intelligence record
              </li>
              <li className="relative rounded-[12px] bg-white/94 px-[8px] py-[11px] text-center text-[13.5px] font-semibold leading-[1.6] text-[#1D1722]">
                <span aria-hidden className="absolute -left-[22px] top-1/2 h-[2px] w-[18px] -translate-y-1/2 bg-white" />
                Your workflow
              </li>
            </ol>
          </div>
        </MiContainer>
      </section>
    </>
  );
}
