"use client";

import Image from "next/image";
import { useState } from "react";
import { ROLES, SCOPE_EXCLUSIONS, VALUE_CHAIN_STEPS } from "./data";
import { ScopeRestrictionIcon } from "./icons";
import { SectionHeader } from "./ui";

export function ScopeAndAvailabilitySection() {
  return (
    <section className="bg-[#E8EEE7] border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="03"
          label="Scope and availability"
          dots={["#34243D", "#8FA597"]}
          title="What this page is — and isn’t"
          lead="Read this first. Everything below explains a strategic focus, not a live service."
        />

        <div className="pt-[42px] grid grid-cols-1 lg:grid-cols-[676.8px_1fr] gap-[32px] lg:gap-[48px] items-start">
          <p className="text-[24px] sm:text-[30px] leading-[1.3] tracking-[-0.025em] text-[#1F2925] font-normal">
            Execution, custody, clearing and settlement remain with{" "}
            <span className="text-[#8A6E35]">
              appropriately authorized, responsible institutions.
            </span>{" "}
            Illustrative flows explain possible controls; they do not describe
            a live Zoiko Markets network.
          </p>

          <div className="grid grid-cols-1 gap-[10px]">
            {SCOPE_EXCLUSIONS.map((item) => (
              <div
                key={item}
                className="bg-white px-[16px] py-[14px] flex items-center gap-[12px]"
              >
                <ScopeRestrictionIcon />
                <span className="text-[14.5px] leading-[23.92px] text-[#1F2925]">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ValueChainSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = VALUE_CHAIN_STEPS[selectedIndex];

  return (
    <section
      id="value-chain"
      className="bg-[#08111F] border-b-[0.8px] border-[#08111F] py-[50px]"
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="04"
          label="Value chain"
          theme="dark"
          dots={["#34243D", "#B4965A"]}
          title="From request to reconciliation"
          lead="Seven separate steps. Select one to see who would own it — conceptually."
        />

        <div className="pt-[42px]">
          <div
            role="tablist"
            aria-label="Value chain steps"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-[6px]"
          >
            {VALUE_CHAIN_STEPS.map((step, idx) => {
              const isSelected = idx === selectedIndex;
              const isLast = idx === VALUE_CHAIN_STEPS.length - 1;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIndex(idx)}
                  className={`relative flex flex-col justify-between text-left h-[128.9px] px-[14px] py-[16px] transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#B4965A] border-[0.8px] border-[#B4965A]"
                      : step.dashed
                      ? "border-[0.8px] border-dashed border-white/[0.18] hover:border-[#B4965A]/60"
                      : "border-[0.8px] border-white/[0.18] hover:border-[#B4965A]/60"
                  }`}
                >
                  <div>
                    <p
                      className={`text-[12px] font-medium tracking-[0.1em] ${
                        isSelected ? "text-[#08111F]" : "text-[#B4965A]"
                      }`}
                    >
                      {step.num}
                    </p>
                    <p
                      className={`pt-[10px] text-[15.5px] font-medium leading-[20.15px] ${
                        isSelected ? "text-[#08111F]" : "text-white"
                      }`}
                    >
                      {step.title}
                    </p>
                  </div>

                  <p
                    className={`text-[12px] leading-[19.8px] ${
                      isSelected ? "text-[#08111F]" : "text-[#8F99A6]"
                    }`}
                  >
                    {step.tag}
                  </p>

                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className="hidden lg:block absolute -right-[8px] top-[56.67px] z-10 w-[11px] h-[11px] rotate-45 bg-[#08111F] border-t-[0.8px] border-r-[0.8px] border-[#B4965A]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="mt-[18px] border-[0.8px] border-[#B4965A]/50 grid grid-cols-1 lg:grid-cols-[663.79px_1fr]"
          >
            <div className="p-[26px] flex flex-col justify-between">
              <div>
                <h3 className="text-[24px] font-medium leading-[26.88px] tracking-[-0.025em] text-white">
                  {current.title}
                </h3>
                <p className="pt-[8px] text-[16px] leading-[26.4px] text-[#C9D0D8] max-w-[612px]">
                  {current.description}
                </p>
              </div>
            </div>

            <div className="p-[26px] bg-[#111C2E] border-t-[0.8px] lg:border-t-0 lg:border-l-[0.8px] border-[#B4965A]/50 flex flex-col justify-center">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B4965A]">
                Owner (conceptual)
              </p>
              <p className="pt-[8px] text-[20px] leading-[33px] tracking-[-0.01em] text-white">
                {current.owner}
              </p>
              <p className="pt-[12px] text-[13px] leading-[21.45px] text-[#8F99A6]">
                {current.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RolesAndResponsibilitiesSection() {
  return (
    <section className="bg-white border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="05"
          label="Roles and responsibilities"
          dots={["#34243D"]}
          title="Who does what"
          lead="Five conceptual roles. Responsibility for regulated outcomes never moves silently between them."
        />

        <div className="pt-[42px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[14px]">
          {ROLES.map((role) => (
            <article
              key={role.title}
              className="flex flex-col bg-white border-[0.8px] border-[#DCDED9] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            >
              <div
                className="relative w-full h-[150px] overflow-hidden"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
                }}
              >
                <div className="relative w-full h-full opacity-90">
                  <Image
                    src={role.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 224px"
                    className="object-cover"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(52, 36, 61, 0.35) 0%, rgba(36, 29, 50, 0.28) 50%, rgba(8, 17, 31, 0.2) 100%)",
                  }}
                />
              </div>

              <div className="p-[20px] flex-1 flex flex-col justify-between gap-[6px]">
                <div>
                  <h3 className="text-[17px] font-semibold leading-[19.04px] tracking-[-0.01em] text-[#1F2925]">
                    {role.title}
                  </h3>
                  <p className="pt-[6px] text-[14px] leading-[23.1px] text-[#5F6863]">
                    {role.description}
                  </p>
                </div>

                <p className="pt-[10px] mt-[8px] border-t-[0.8px] border-dashed border-[#DCDED9] text-[12px] leading-[19.8px] text-[#8A6E35]">
                  {role.footer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
