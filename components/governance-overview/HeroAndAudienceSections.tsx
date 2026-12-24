"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  AUDIENCE_OPTIONS,
  HERO_EMPHASIZES,
  HERO_PILLAR_LINKS,
} from "./data";
import {
  AudienceIcon,
  HeroApproachIcon,
  HeroArrowIcon,
  HeroInfoIcon,
} from "./icons";

export function HeroSection() {
  return (
    <section className="relative flex w-full flex-col overflow-hidden bg-[#150C1B]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/governance-overview/hero-bg.webp"
          alt="Governance boardroom table and glass conference space"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 85% 30%, rgba(180, 150, 90, 0.25) 0%, rgba(180, 150, 90, 0) 52%), linear-gradient(107deg, rgba(21, 12, 27, 0.96) 34%, rgba(21, 12, 27, 0.72) 71%, rgba(52, 36, 61, 0.6) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-[20px] pt-[36px] lg:px-[40px]">
        <div className="flex flex-col gap-[40px] py-[32px] lg:min-h-[659.81px] lg:flex-row lg:items-center lg:gap-[56px] lg:pt-[32px] lg:pb-[56px]">
          {/* Left Hero Copy (1.60fr ≈ 60%) */}
          <div className="flex w-full flex-col gap-[15px] pt-[6px] lg:w-[60%] lg:shrink-0">
            <div className="flex items-center gap-[10px]">
              <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
              <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#D7C08F] uppercase">
                Zoiko Markets / Governance
              </p>
            </div>

            <h1 className="pb-[1px] text-[48px] font-extrabold leading-[1.02] tracking-[-0.05em] text-white whitespace-pre-line sm:text-[68px] lg:text-[78px] xl:text-[86.4px] xl:leading-[82.94px]">
              {"Governance\nOverview"}
            </h1>

            <p className="max-w-[660px] pt-[2px] text-[22px] font-bold leading-[1.25] tracking-[-0.02em] text-white sm:text-[26px] xl:text-[30px] lg:whitespace-pre-line">
              {"Governance is a portfolio design input, "}
              <span className="text-[#E9DBB9]">{"not an\nafterthought."}</span>
            </p>

            <p className="max-w-[646px] text-[15.5px] font-normal leading-[25.5px] text-white/[0.84] xl:text-[17px] xl:leading-[27.2px] lg:whitespace-pre-line">
              {
                "Zoiko Markets is a specialist holding company within Zoiko Financial Group Inc.\nIt describes common governance and risk oversight as part of its ownership\nmodel, while operating businesses retain market-specific execution\nresponsibilities."
              }
            </p>

            <div className="flex flex-wrap items-center gap-[14px] pt-[11px]">
              <a
                href="#risk-domains"
                className="inline-flex shrink-0 items-center justify-center gap-[10px] rounded-full bg-white px-[24px] pt-[16px] pb-[18px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F7F3F8] xl:px-[28px] xl:pt-[17px] xl:pb-[19px] xl:text-[16.5px]"
              >
                <span>Explore Risk &amp; Oversight</span>
                <HeroArrowIcon className="shrink-0" />
              </a>

              <a
                href="#boundaries"
                className="inline-flex shrink-0 items-center justify-center rounded-full border border-white/50 px-[24px] pt-[15px] pb-[17px] text-[15.5px] font-semibold leading-[1.2] text-white transition-colors hover:bg-white/10 xl:px-[28px] xl:pt-[16px] xl:pb-[18px] xl:text-[16.5px]"
              >
                Read Corporate &amp; Regulatory Boundaries
              </a>
            </div>

            <div className="flex max-w-[560px] items-start gap-[10px] pt-[3px]">
              <span className="mt-[2px]">
                <HeroInfoIcon />
              </span>
              <p className="text-[14px] font-normal leading-[22.4px] text-white/[0.72] lg:whitespace-pre-line">
                {
                  "This page describes governance principles. It is not evidence of regulatory\nauthorization, an audit certification, financial advice or a live governance portal."
                }
              </p>
            </div>
          </div>

          {/* Right Glass Card (1fr) */}
          <aside className="flex flex-1 flex-col gap-[12.8px] rounded-[24px] border border-white/20 bg-white/[0.08] p-[26px] backdrop-blur-[10px]">
            <p className="text-[12px] font-bold leading-[1.6] tracking-[0.12em] text-[#D7C08F] uppercase">
              Our approach emphasizes
            </p>

            <ul className="flex flex-col gap-[8px] pt-[1px]">
              {HERO_EMPHASIZES.map((item) => (
                <li
                  key={item.key}
                  className="flex h-[50px] items-center gap-[12px] rounded-[12px] bg-white/[0.07] px-[12px]"
                >
                  <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] bg-[#B4965A]">
                    <HeroApproachIcon type={item.key} />
                  </span>
                  <span className="text-[15.5px] font-semibold leading-[1.6] text-white">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-[13.5px] font-normal leading-[1.6] text-white/70 lg:whitespace-pre-line">
              {
                "The exact controls and responsible entities for any\noperating service require verification."
              }
            </p>
          </aside>
        </div>

        {/* Bottom 5 Pillars Strip */}
        <nav
          aria-label="Five governance pillars"
          className="grid grid-cols-1 border-t border-white/[0.18] sm:grid-cols-2 lg:grid-cols-5"
        >
          {HERO_PILLAR_LINKS.map((pillar, idx) => (
            <a
              key={pillar.num}
              href={pillar.href}
              className={`flex flex-col gap-[5.5px] p-[20px] transition-colors hover:bg-white/[0.05] ${
                idx < HERO_PILLAR_LINKS.length - 1
                  ? "border-b border-white/[0.14] lg:border-r lg:border-b-0"
                  : ""
              }`}
            >
              <span className="text-[13px] font-black leading-[1.3] tracking-[0.08em] text-[#D7C08F]">
                {pillar.num}
              </span>
              <span className="text-[16px] font-bold leading-[1.3] text-white whitespace-pre-line">
                {pillar.label}
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function AudiencePathsSection() {
  const [selectedId, setSelectedId] = useState<string>("inst");
  const activeAudience =
    AUDIENCE_OPTIONS.find((item) => item.id === selectedId) ?? AUDIENCE_OPTIONS[0];

  return (
    <section className="w-full border-b border-[#E7E1E9] bg-[#FBF9F5] py-[56px]">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[20px] px-[20px] lg:px-[40px]">
        <div className="flex flex-col justify-between gap-[12px] lg:flex-row lg:items-baseline">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[32px]">
            Start with your question
          </h2>
          <p className="text-[16px] font-normal leading-[1.6] text-[#4B4452]">
            Choose who you are and we’ll point you to the parts of this page that answer it.
          </p>
        </div>

        <div className="flex flex-col gap-[16px] lg:flex-row lg:items-stretch">
          {/* Left 3x2 Audience Buttons (1.35fr ≈ 56.6%) */}
          <div
            role="group"
            aria-label="Who are you?"
            className="grid w-full grid-cols-1 gap-[8px] sm:grid-cols-2 md:grid-cols-3 lg:w-[56.6%] lg:shrink-0"
          >
            {AUDIENCE_OPTIONS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedId(item.id)}
                  className={`flex min-h-[96px] cursor-pointer items-center gap-[10px] rounded-[14px] border px-[14px] py-[20px] text-left transition-colors lg:h-[125.19px] ${
                    isSelected
                      ? "border-[#34243D] bg-[#34243D] text-white"
                      : "border-[#E7E1E9] bg-white text-[#1D1722] hover:border-[#34243D]/40"
                  }`}
                >
                  <span
                    className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] ${
                      isSelected ? "bg-[#B4965A]" : "bg-[#F7F3F8]"
                    }`}
                  >
                    <AudienceIcon id={item.id} active={isSelected} />
                  </span>
                  <span className="text-[14.5px] font-semibold leading-[1.45]">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Answer Card (1fr) */}
          <div className="flex flex-1 flex-col justify-between gap-[12px] rounded-[18px] border-[2px] border-[#34243D] bg-white px-[22px] pt-[21px] pb-[22px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] xl:px-[24px]">
            <p className="text-[15.5px] font-bold italic leading-[25.5px] text-[#1D1722] xl:text-[16.5px] xl:leading-[27.19px]">
              {activeAudience.question.split("\n").map((line, i, arr) => (
                <React.Fragment key={line}>
                  <span className="lg:whitespace-nowrap">{line}</span>
                  {i < arr.length - 1 && <br />}
                </React.Fragment>
              ))}
            </p>

            <ol className="flex flex-col gap-[6px]">
              {activeAudience.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center justify-between gap-[12px] rounded-[12px] bg-[#F7F3F8] px-[12px] py-[9px] transition-colors hover:bg-[#EFE9F2]"
                  >
                    <span className="flex items-center gap-[12px]">
                      <span className="h-[26px] w-[26px] shrink-0 rounded-[13px] bg-[#B4965A]" />
                      <span className="text-[15px] font-semibold leading-[1.6] text-[#34243D]">
                        {link.label}
                      </span>
                    </span>
                    <span className="text-[15px] font-semibold leading-[1.6] text-[#7A6230]">
                      ↓
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
