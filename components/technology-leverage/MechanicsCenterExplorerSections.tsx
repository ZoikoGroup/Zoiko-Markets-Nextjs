"use client";

import { useState } from "react";
import Image from "next/image";
import { CENTER_VS_LOCAL, EXPLORER_TABS, MECHANICS_STEPS } from "./data";
import { TlContainer, TlEyebrow, TlStatusPill, TlSvgIcon } from "./ui";

export function MechanicsSection() {
  return (
    <section
      id="mechanics"
      className="relative overflow-hidden bg-[#150C1B] py-[100px]"
    >
      <Image
        src="/images/technology-leverage/mechanics-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.82) 0%, rgba(21, 12, 27, 0.94) 100%)",
        }}
      />

      <TlContainer className="relative z-10 flex flex-col gap-[44px]">
        <div className="flex max-w-[640px] flex-col gap-[12px] pt-[6px]">
          <TlEyebrow tone="straw">Leverage mechanics</TlEyebrow>
          <h2 className="pt-[4px] text-[36px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[48px]">
            Reuse is earned, not assumed
          </h2>
          <div className="flex flex-wrap items-center gap-[10px]">
            <TlStatusPill tone="proposed-white" label="Proposed pattern" />
            <span className="text-[16px] leading-[1.6] text-white/80">
              Illustrative only. Every step can stop the process.
            </span>
          </div>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden h-[2px] w-full lg:block lg:translate-y-[96px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(180, 150, 90, 1) 0%, rgba(215, 192, 143, 0.15) 100%)",
            }}
          />

          <ol className="grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-5 lg:gap-[14px]">
            {MECHANICS_STEPS.map((step) => (
              <li
                key={step.num}
                className="relative flex flex-col gap-[6px] px-[4px] pb-[26px] lg:pt-0"
              >
                <span
                  className="text-[56px] font-extrabold leading-none tracking-[-0.05em] text-transparent sm:text-[72px]"
                  style={{
                    WebkitTextStroke: "1.5px rgba(215, 192, 143, 0.85)",
                  }}
                >
                  {step.num}
                </span>
                <span
                  aria-hidden="true"
                  className="my-[10px] hidden h-[14px] w-[14px] rounded-full bg-[#B4965A] ring-4 ring-[#150C1B] lg:block"
                />
                <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[23.2px] text-white/80">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </TlContainer>
    </section>
  );
}

export function CenterVsLocalSection() {
  return (
    <section
      id="center-vs-local"
      className="scroll-mt-[84px] bg-white py-[96px] lg:py-[112px]"
    >
      <TlContainer className="flex flex-col gap-[56px]">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-[15px] pt-[6px] text-center">
          <TlEyebrow centered>Center versus operating business</TlEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            Shared standards, local products
          </h2>
          <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
            Adoption is optional and decided case by case. Product, customers
            and execution stay with the operating business.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-[20px] lg:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] lg:gap-0">
          {/* Center Card */}
          <article className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[24px] p-[22px] sm:p-[26px]">
            <Image
              src={CENTER_VS_LOCAL.center.image}
              alt={CENTER_VS_LOCAL.center.alt}
              fill
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(21,12,27,0.18) 0%, rgba(21,12,27,0.82) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-[14px] rounded-[18px] border border-white/25 bg-white/90 p-[20px] backdrop-blur-[10px]">
              <span className="inline-flex w-fit rounded-full bg-[#34243D] px-[14px] py-[6px] text-[13px] font-bold text-white">
                {CENTER_VS_LOCAL.center.badge}
              </span>
              <ul className="flex flex-col gap-[8px]">
                {CENTER_VS_LOCAL.center.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-[12px] bg-white/92 px-[12px] py-[9px] text-[14.5px] font-semibold text-[#1D1722]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Center Double Arrow */}
          <div className="flex items-center justify-center">
            <span
              aria-hidden="true"
              className="text-[30px] font-extrabold leading-none text-[#7A6230]"
            >
              ↔
            </span>
          </div>

          {/* Operating Business Card */}
          <article className="relative flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[24px] p-[22px] sm:p-[26px]">
            <Image
              src={CENTER_VS_LOCAL.local.image}
              alt={CENTER_VS_LOCAL.local.alt}
              fill
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(21,12,27,0.18) 0%, rgba(21,12,27,0.82) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-[14px] rounded-[18px] border border-white/25 bg-white/90 p-[20px] backdrop-blur-[10px]">
              <span className="inline-flex w-fit rounded-full bg-[#B4965A] px-[14px] py-[6px] text-[13px] font-bold text-[#150C1B]">
                {CENTER_VS_LOCAL.local.badge}
              </span>
              <ul className="flex flex-col gap-[8px]">
                {CENTER_VS_LOCAL.local.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-[12px] bg-white/92 px-[12px] py-[9px] text-[14.5px] font-semibold text-[#1D1722]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </TlContainer>
    </section>
  );
}

export function CapabilityExplorerSection() {
  const [activeTabId, setActiveTabId] = useState(EXPLORER_TABS[0].id);
  const current =
    EXPLORER_TABS.find((t) => t.id === activeTabId) ?? EXPLORER_TABS[0];

  return (
    <section
      id="explorer"
      className="scroll-mt-[84px] bg-[#150C1B] py-[96px] lg:py-[112px]"
    >
      <TlContainer className="flex flex-col gap-[36px]">
        <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end lg:gap-[40px]">
          <div className="flex flex-col gap-[16px] pt-[6px]">
            <TlEyebrow tone="straw">Capability explorer</TlEyebrow>
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.035em] text-white sm:text-[46px]">
              How each area is governed
            </h2>
          </div>
          <p className="max-w-[520px] text-[16.5px] leading-[1.6] text-white/82">
            Proposed patterns, each with its limits stated right beside it.
          </p>
        </div>

        <div className="flex flex-col gap-[18px] lg:flex-row">
          {/* Vertical Tablist */}
          <div
            role="tablist"
            aria-label="Capability areas"
            className="flex shrink-0 flex-col gap-[8px] lg:w-[290px]"
          >
            {EXPLORER_TABS.map((tab) => {
              const isSelected = tab.id === current.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`flex items-center gap-[12px] rounded-[16px] border px-[16px] py-[15px] text-left transition ${
                    isSelected
                      ? "border-white bg-white text-[#1D1722]"
                      : "border-white/14 bg-white/5 text-white hover:bg-white/10"
                  }`}
                >
                  <span
                    className={`min-w-[24px] text-[13px] font-bold ${
                      isSelected ? "text-[#7A6230]" : "text-[#D7C08F]"
                    }`}
                  >
                    {tab.num}
                  </span>
                  <span className="text-[15px] font-semibold leading-[1.4]">
                    {tab.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div
            role="tabpanel"
            className="grid flex-1 grid-cols-1 overflow-hidden rounded-[28px] bg-white md:grid-cols-2"
          >
            <div className="relative min-h-[260px] w-full">
              <Image
                src={current.image}
                alt={current.alt}
                fill
                sizes="(min-width: 1024px) 440px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center gap-[13px] px-[26px] py-[32px] sm:px-[34px] sm:py-[38px]">
              <TlStatusPill tone="proposed-janna" label={current.pill} />

              <h3 className="text-[24px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#1D1722] sm:text-[28px]">
                {current.heading}
              </h3>

              <ul className="flex flex-col gap-[8px] py-[4px]">
                {current.bullets.map((bullet) => (
                  <li key={bullet} className="relative pl-[26px]">
                    <span
                      aria-hidden="true"
                      className="absolute top-[5px] left-0 h-[16px] w-[16px] rounded-[5px] bg-[#34243D]"
                    />
                    <span className="text-[15px] leading-[1.55] text-[#1D1722]">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-start gap-[10px] rounded-[12px] border border-[#ECD3CF] bg-[#FBF3F1] px-[15px] py-[13px]">
                <span className="pt-[2px]">
                  <TlSvgIcon
                    src="/images/technology-leverage/icon-explorer-boundary.svg"
                    size={18}
                  />
                </span>
                <p className="text-[14.5px] leading-[1.5] text-[#1D1722]">
                  {current.boundaryNotice}
                </p>
              </div>
            </div>
          </div>
        </div>
      </TlContainer>
    </section>
  );
}
