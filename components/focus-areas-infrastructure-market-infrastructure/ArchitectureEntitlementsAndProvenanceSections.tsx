"use client";

import { useState } from "react";
import {
  ARCHITECTURE_STEPS,
  ENTITLEMENT_BOUNDARIES,
  PROVENANCE_STATES,
} from "./data";
import {
  EntitlementIcon,
  EntitlementInfoIcon,
  ProvenanceIcon,
} from "./icons";
import { SectionBandHeader } from "./ui";

export function ReferenceArchitectureSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ARCHITECTURE_STEPS[activeIndex];

  return (
    <section
      id="architecture"
      className="bg-[#08111F] border-b border-[#DCDED9] py-[50px]"
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="07"
          title="Illustrative reference architecture"
          subtitle="How a record could move through governed infrastructure. Select a step."
          tag={"Illustrative\nmodel"}
          theme="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[28px] lg:gap-[40px] items-start">
          {/* Left tablist */}
          <div role="tablist" aria-label="Architecture steps" className="flex flex-col gap-[8px]">
            {ARCHITECTURE_STEPS.map((step, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  suppressHydrationWarning
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full px-[18px] py-[14px] border flex items-center justify-between gap-[14px] text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#111C2E] border-[#B4965A]"
                      : "bg-transparent border-white/15 hover:border-[#B4965A]/50"
                  }`}
                >
                  <div className="flex items-center gap-[14px]">
                    <span
                      className={`w-[32px] h-[32px] border flex items-center justify-center text-[12px] font-medium ${
                        isSelected
                          ? "bg-[#B4965A] border-[#B4965A] text-[#08111F]"
                          : "border-[#B4965A]/50 text-[#B4965A]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="text-[16px] font-medium text-white">
                      {step.title}
                    </span>
                  </div>

                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path
                      d="M6 3L11 8L6 13"
                      stroke={isSelected ? "#B4965A" : "#8F99A6"}
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              );
            })}
          </div>

          {/* Right tabpanel */}
          <div
            role="tabpanel"
            className="bg-[#111C2E] border border-[#B4965A]/50 p-[28px] flex flex-col gap-[12px]"
          >
            {/* 5-step visual pipeline diagram from Figma */}
            <svg viewBox="0 0 539 90" fill="none" className="w-full h-[90px]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((stepIdx) => {
                const x = 8.086 + stepIdx * 121.275;
                const isActive = stepIdx === activeIndex;
                return (
                  <g key={stepIdx}>
                    <rect
                      x={x}
                      y={26.775}
                      width={37.73}
                      height={35.7}
                      fill={isActive ? "#B4965A" : "none"}
                      stroke="#B4965A"
                      strokeWidth={1.275}
                    />
                    {stepIdx < 4 && (
                      <line
                        x1={x + 40.42}
                        y1={44.625}
                        x2={x + 118.58}
                        y2={44.625}
                        stroke="#B4965A"
                        strokeOpacity="0.35"
                        strokeWidth={1.275}
                        strokeDasharray="3.7 5"
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <h3 className="text-[22px] font-medium text-white">
              {current.title}
            </h3>
            <p className="text-[15.5px] leading-[24.8px] text-[#C9D0D8]">
              {current.description}
            </p>
            <ul className="pt-[6px] flex flex-col gap-[6px]">
              {current.bullets.map((b) => (
                <li key={b} className="text-[14.5px] text-[#C9D0D8] flex items-center gap-[8px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B4965A]" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <p className="pt-[10px] text-[13.5px] leading-[21.45px] text-[#B4965A]">
              Illustrative model — not a representation of a deployed Zoiko
              <br className="hidden lg:inline" /> Markets service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EntitlementBoundariesSection() {
  return (
    <section className="bg-[#F7F8F3] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="08"
          title="Identity and entitlement boundaries"
          subtitle="Five separate checks. Passing one never implies the others."
          tag="Principle"
        />

        <div className="flex flex-col gap-[10px]">
          {ENTITLEMENT_BOUNDARIES.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-[#DCDED9] px-[20px] py-[16px] grid grid-cols-1 md:grid-cols-[220px_1fr_auto] gap-[12px] items-center"
            >
              <div className="flex items-center gap-[10px]">
                <EntitlementIcon title={item.title} />
                <span className="text-[15.5px] font-medium text-[#1F2925]">
                  {item.title}
                </span>
              </div>
              <p className="text-[14.5px] text-[#5F6863]">{item.description}</p>
              <span className="inline-block px-[10px] py-[4px] border border-[#B4965A]/60 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8A6E35]">
                Checked separately
              </span>
            </div>
          ))}
        </div>

        <p className="text-[14px] text-[#5F6863] flex items-center gap-[8px]">
          <EntitlementInfoIcon />
          <span>
            For example, a valid role doesn’t grant venue access, and venue access
            doesn’t grant redistribution rights.
          </span>
        </p>
      </div>
    </section>
  );
}

export function ProvenanceSection() {
  return (
    <section className="bg-[#F7F8F3] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[32px]">
        <SectionBandHeader
          num="09"
          title="Data exchange and provenance"
          subtitle="Plain definitions for the status of a record — so “received” is never mistaken for “validated”."
          tag="Definitions"
        />

        <div className="relative">
          <div
            className="hidden lg:block absolute top-[26px] left-[47px] right-[47px] h-[1px] bg-[#1F2925]"
            aria-hidden="true"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[24px]">
            {PROVENANCE_STATES.map((state) => (
              <div key={state.title} className="relative z-10 flex flex-col items-start">
                <div
                  className={`w-[52px] h-[52px] border flex items-center justify-center bg-white ${
                    state.alert ? "border-[#9A3E1C]" : "border-[#1F2925]"
                  }`}
                >
                  <ProvenanceIcon title={state.title} />
                </div>
                <h3 className="pt-[14px] text-[16px] font-medium text-[#1F2925]">
                  {state.title}
                </h3>
                <p className="pt-[4px] text-[13.5px] leading-[21px] text-[#5F6863]">
                  {state.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
