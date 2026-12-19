"use client";

import Image from "next/image";
import { useState } from "react";
import { REFERENCE_LAYERS, WORKFLOW_STATUS_ROWS, WORKFLOW_STEPS } from "./data";
import { InfoCirclePesto20, WorkflowStepIcon } from "./icons";
import { LinesText, SectionEyebrow, StatusPill, SyntheticExampleBadge } from "./ui";

export function LayersAndWorkflowSections() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentLayer = REFERENCE_LAYERS[activeIndex];

  return (
    <>
      {/* MT-06 REFERENCE LAYERS (tab explorer) */}
      <section id="approach" className="bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
            <SectionEyebrow label="Our technology approach" centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Six reference layers, explained one at a time
            </h2>
            <p className="max-w-[720px] pt-[1.9px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
              A proposed conceptual architecture. Choose a layer to see what it&apos;s for, what
              it&apos;s
              <br className="hidden sm:inline" /> designed to do, and what we don&apos;t claim.
            </p>
          </div>

          <div className="flex flex-col gap-[20px] lg:flex-row lg:items-start">
            {/* Tablist */}
            <div
              role="tablist"
              aria-label="Reference technology layers"
              className="grid grid-cols-2 gap-[8px] sm:grid-cols-3 lg:flex lg:w-[280px] lg:shrink-0 lg:flex-col"
            >
              {REFERENCE_LAYERS.map((layer, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={layer.code}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    suppressHydrationWarning
                    onClick={() => setActiveIndex(idx)}
                    className={`flex h-[62px] items-center gap-[14px] rounded-[14px] border px-[17px] text-left transition-colors ${
                      selected
                        ? "border-[#34243D] bg-[#34243D] text-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                        : "border-[#E7E1E9] bg-white text-[#1D1722] hover:border-[#B4965A]"
                    }`}
                  >
                    <span
                      className={`inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] text-[12.5px] font-bold ${
                        selected
                          ? "bg-[#B4965A] text-[#150C1B]"
                          : "bg-[#F7F3F8] text-[#34243D]"
                      }`}
                    >
                      {layer.code}
                    </span>
                    <span className="truncate text-[16px] font-semibold leading-[1.6]">
                      {layer.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Tabpanel */}
            <div
              role="tabpanel"
              className="grid flex-1 overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]"
            >
              <div className="relative h-[280px] sm:h-[340px] lg:h-[410px]">
                <Image
                  src={currentLayer.image}
                  alt={currentLayer.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 472px"
                  className="object-cover"
                />
                <span className="absolute top-[11.84px] left-[15.04px] rounded-[6px] border-2 border-[#E9DBB9] bg-[#150C1B]/60 px-[11px] py-[5px] text-[11px] font-extrabold leading-[1.6] tracking-[0.12em] uppercase text-[#E9DBB9]">
                  Illustrative
                </span>
              </div>

              <div className="flex flex-col justify-center px-6 py-8 sm:px-[34px]">
                <h3 className="text-[30px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {currentLayer.title}
                </h3>
                <p className="mt-[8px] text-[18px] font-normal leading-[1.6] text-[#1D1722]">
                  <LinesText text={currentLayer.subtitle} />
                </p>

                <div className="mt-[22px] flex flex-col gap-[10px]">
                  <div className="flex flex-col gap-[3px] rounded-[14px] bg-[#F7F3F8] px-[16px] py-[14px]">
                    <span className="text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#34243D]">
                      Designed to
                    </span>
                    <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                      <LinesText text={currentLayer.designedTo} />
                    </span>
                  </div>
                  <div className="flex flex-col gap-[3px] rounded-[14px] bg-[#FBE9E4] px-[16px] py-[14px]">
                    <span className="text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#8A3420]">
                      Not claimed
                    </span>
                    <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                      {currentLayer.notClaimed}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MT-07 HUMAN-SUPERVISED WORKFLOW */}
      <section id="workflow" className="bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-[30px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid w-full items-center gap-[40px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[15.1px] pt-[6px]">
              <SectionEyebrow label="Human-supervised workflow" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                People decide. The system
                <br />
                keeps the record.
              </h2>
              <p className="pb-[0.7px] pt-[1.8px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                A proposed flow from first context to closure. Every step names a person,
                <br className="hidden sm:inline" /> and nothing here places an order.
              </p>
            </div>

            <div className="relative h-[260px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[303.88px]">
              <Image
                src="/images/market-technology/workflow-team.webp"
                alt="People around a table writing notes on paper"
                fill
                sizes="(max-width: 1024px) 100vw, 490px"
                className="object-cover"
              />
            </div>
          </div>

          {/* 6 Circular Workflow Steps */}
          <div className="relative w-full pt-[14px]">
            <div className="relative grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6 lg:gap-[12px]">
              <div className="pointer-events-none absolute top-[32px] right-[72px] left-[72px] hidden border-t-2 border-dashed border-[#B4965A] lg:block" />

              {WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="relative z-10 flex flex-col items-center gap-[1.2px] px-[4px] text-center"
                >
                  <div className="pb-[12px]">
                    <span
                      className={`inline-flex h-[64px] w-[64px] items-center justify-center rounded-full border-2 shadow-[0_0_0_6px_rgba(255,255,255,1)] ${
                        step.highlighted
                          ? "border-[#B4965A] bg-[#34243D]"
                          : "border-[#DDD3E3] bg-white"
                      }`}
                    >
                      <WorkflowStepIcon num={step.num} />
                    </span>
                  </div>
                  <span className="text-[12px] font-bold leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                    {step.num}
                  </span>
                  <span className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                    {step.title}
                  </span>
                  <span
                    className={`text-[13.5px] leading-[1.6] ${
                      step.highlighted ? "font-semibold text-[#8A3420]" : "font-normal text-[#6B6372]"
                    }`}
                  >
                    <LinesText text={step.sub} />
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Acknowledge Notice Box */}
          <div className="flex w-full max-w-[720px] items-start gap-[10px] rounded-[14px] border border-[#F0DFB8] bg-[#FFFAF0] px-[18px] py-[14px]">
            <span className="mt-[2px] shrink-0">
              <InfoCirclePesto20 />
            </span>
            <p className="text-[15px] leading-[24px] text-[#4B4452]">
              <strong className="font-bold text-[#1D1722]">
                Acknowledge is not execution or regulatory approval.
              </strong>{" "}
              It means a person has received the
              <br className="hidden sm:inline" /> work.
            </p>
          </div>

          {/* Status Model Table */}
          <div className="w-full overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E7E1E9] bg-[#FBF9F5] px-[22px] py-[18px]">
              <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                Proposed example status model
              </h3>
              <SyntheticExampleBadge />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#F7F3F8] text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#34243D]">
                    <th className="w-[201.61px] px-[22px] py-[11.5px]">Step</th>
                    <th className="w-[270.91px] px-[22px] py-[11.5px]">Visible status</th>
                    <th className="w-[352.75px] px-[22px] py-[11.5px]">Required metadata</th>
                    <th className="w-[372.73px] px-[22px] py-[11.5px]">Not implied</th>
                  </tr>
                </thead>
                <tbody>
                  {WORKFLOW_STATUS_ROWS.map((row) => (
                    <tr key={row.step} className="border-t border-[#E7E1E9]">
                      <td className="px-[22px] py-[16.3px] text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                        {row.step}
                      </td>
                      <td className="px-[22px] py-[14px]">
                        <StatusPill label={row.status} tone={row.tone} />
                      </td>
                      <td className="px-[22px] py-[16.3px] text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                        {row.metadata}
                      </td>
                      <td className="px-[22px] py-[16.3px] text-[14.5px] font-medium leading-[1.6] text-[#8A3420]">
                        {row.notImplied}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
