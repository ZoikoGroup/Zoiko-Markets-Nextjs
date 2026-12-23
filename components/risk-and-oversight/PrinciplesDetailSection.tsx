"use client";

import Image from "next/image";
import { useState } from "react";
import { DETAIL_TABS } from "./data";
import { DetailCheckIcon, DetailWarnIcon, DomainIcon } from "./icons";

export function PrinciplesDetailSection() {
  const [activeTab, setActiveTab] = useState(0);
  const current = DETAIL_TABS[activeTab];

  return (
    <section
      aria-labelledby="dt-h"
      className="bg-[#F7F3F8] px-[20px] py-[80px] lg:px-[80px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[56px] px-0 lg:px-[40px]">
        {/* Centered Header */}
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <p className="inline-flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
              Principles in detail
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
          </p>

          <h2
            id="dt-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Seven areas, one standard of evidence
          </h2>

          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            <span className="lg:block lg:whitespace-nowrap">
              Choose an area. Each one lists what we design for and, just as importantly, what this
            </span>{" "}
            <span className="lg:block lg:whitespace-nowrap">
              page doesn’t claim.
            </span>
          </p>
        </div>

        {/* Interactive Tab Layout */}
        <div className="flex flex-col gap-[20px] lg:flex-row">
          {/* Left Rail */}
          <div
            role="tablist"
            aria-label="Governance areas"
            className="flex w-full shrink-0 flex-col gap-[8px] lg:w-[300px]"
          >
            {DETAIL_TABS.map((tab, idx) => {
              const isSelected = idx === activeTab;
              return (
                <button
                  key={tab.id}
                  id={tab.id}
                  type="button"
                  role="tab"
                  suppressHydrationWarning
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(idx)}
                  className={`flex w-full cursor-pointer items-center gap-[12px] rounded-[14px] border px-[16px] py-[10px] text-left text-[15px] font-semibold leading-[1.6] transition-colors ${
                    isSelected
                      ? "border-[#34243D] bg-[#34243D] text-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
                      : "border-[#E7E1E9] bg-white text-[#1D1722] hover:border-[#B4965A]"
                  }`}
                >
                  <span
                    className={`flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[10px] ${
                      isSelected ? "bg-[#B4965A]" : "bg-[#F7F3F8]"
                    }`}
                  >
                    <DomainIcon
                      index={tab.iconIndex}
                      strokeColor={isSelected ? "#150C1B" : "#34243D"}
                    />
                  </span>
                  <span>{tab.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div
            id="p-legal"
            role="tabpanel"
            aria-labelledby={current.id}
            className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-[26px] border border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)] md:min-h-[470px] md:flex-row"
          >
            <div className="relative h-[240px] w-full shrink-0 md:h-auto md:w-[372px]">
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 372px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-center gap-[12.8px] p-[28px] lg:px-[36px] lg:py-[37px]">
              <h3 className="text-[28px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                {current.heading}
              </h3>

              <p className="text-[16px] leading-[1.6] text-[#1D1722]">
                {current.introLines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br className="hidden xl:inline" />}
                    {i > 0 ? ` ${line}` : line}
                  </span>
                ))}
              </p>

              <ul className="flex flex-col gap-[7px]">
                {current.bullets.map((lines) => (
                  <li
                    key={lines[0]}
                    className="relative pl-[28px] text-[15.5px] leading-[1.6] text-[#1D1722]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-[4.1px] left-0 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#F7F3F8]"
                    >
                      <DetailCheckIcon />
                    </span>
                    {lines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br className="hidden xl:inline" />}
                        {i > 0 ? ` ${line}` : line}
                      </span>
                    ))}
                  </li>
                ))}
              </ul>

              <div className="mt-[2px] flex items-start gap-[10px] rounded-[12px] border border-[#ECD3CF] bg-[#FBF3F1] px-[15px] py-[14px]">
                <DetailWarnIcon className="mt-[2px] shrink-0" />
                <p className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                  {current.notClaimedLines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br className="hidden xl:inline" />}
                      {i > 0 ? ` ${line}` : line}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
