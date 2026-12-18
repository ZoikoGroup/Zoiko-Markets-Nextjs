"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ANCHORS,
  IMAGES,
  NORMALIZATION_PILLARS,
  NORMALIZATION_STAGES,
  type NormalizationStageKey,
} from "./data";
import { FdContainer, FdEyebrow, SpecimenBadge, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

const STAGE_KEYS: NormalizationStageKey[] = ["raw", "mapped", "normalized"];

export function NormalizationSection() {
  const [stage, setStage] = useState<NormalizationStageKey>("normalized");
  const current = NORMALIZATION_STAGES[stage];

  return (
    <section id={ANCHORS.normalization} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="flex flex-col gap-[20px]">
        <div className="grid items-center gap-12 lg:min-h-[301.75px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[64px]">
          <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
            <FdEyebrow>Data normalization</FdEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Raw, mapped, normalized: and\nnothing thrown away"}
            </h2>
            <p className="pt-[1.7px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
              {
                "Normalization maps different formats, identifiers, units and conventions to\nexplicit common definitions, while keeping the source value and the rule\nused. Select a stage."
              }
            </p>
          </div>

          <div className="relative h-[260px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[301.75px]">
            <Image
              src={`${IMAGES}/normalization-desk.webp`}
              alt="A desktop computer, keyboard and trackpad on a tidy wooden desk"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Tabbed Table Card */}
        <div className="overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white pt-[20px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
          <div className="flex flex-wrap items-center justify-between gap-[14px] border-b border-[#E7E1E9] bg-[#F7F3F8] px-[22px] py-[18px]">
            <SpecimenBadge label="Synthetic specimen · not live data" />

            <div
              role="tablist"
              aria-label="Normalization stage"
              className="flex flex-wrap items-center gap-[6px] rounded-[14px] border border-[#E7E1E9] bg-white p-[5px]"
            >
              {STAGE_KEYS.map((key) => {
                const active = stage === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStage(key)}
                    className={cn(
                      "rounded-[10px] px-[16px] py-[8.5px] text-[14px] font-semibold leading-[22.4px] transition-colors",
                      active
                        ? "bg-[#34243D] text-white"
                        : "text-[#5E4870] hover:bg-[#F7F3F8]"
                    )}
                  >
                    {NORMALIZATION_STAGES[key].tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-[14px] px-[22px] pt-[8px] pb-[22px]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-[#E7E1E9]">
                    <th className="w-[22%] px-[12px] py-[13px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                      Field
                    </th>
                    <th className="w-[21%] px-[12px] py-[13px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                      {current.middleColHeader}
                    </th>
                    <th className="w-[34%] px-[12px] py-[13px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                      Original kept
                    </th>
                    <th className="w-[23%] px-[12px] py-[13px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {current.rows.map((row) => (
                    <tr
                      key={row.field}
                      className={cn(
                        "border-b border-[#E7E1E9]",
                        row.highlightRow && "bg-[#FFFAF0]"
                      )}
                    >
                      <td className="px-[12px] py-[16px]">
                        <code className="inline-block rounded-[6px] bg-[#F7F3F8] px-[7px] py-[1px] font-sans text-[13.5px] font-normal leading-[1.6] text-[#34243D]">
                          {row.field}
                        </code>
                      </td>
                      <td className="px-[12px] py-[16px] text-[15px] font-normal leading-[24px] text-[#1D1722]">
                        {row.value}
                      </td>
                      <td className="px-[12px] py-[16px] text-[15px] font-normal leading-[24px] text-[#1D1722]">
                        {row.originalKept}
                      </td>
                      <td className="px-[12px] py-[14px]">
                        <StatusPill label={row.statusLabel} variant={row.statusVariant} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#6B6372]">
              A mismatch isn&apos;t resolved automatically. It goes to review, and both originals stay visible.
            </p>
          </div>
        </div>

        <ul className="grid gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
          {NORMALIZATION_PILLARS.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-[1px] rounded-[14px] border border-[#E7E1E9] border-t-[3px] border-t-[#B4965A] bg-[#FBF9F5] px-[18px] pt-[15px] pb-[17.59px]"
            >
              <strong className="pb-[0.8px] text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                {item.title}
              </strong>
              <span className="text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
                {item.description}
              </span>
            </li>
          ))}
        </ul>
      </FdContainer>
    </section>
  );
}
