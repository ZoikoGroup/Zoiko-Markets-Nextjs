"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  HERO_LAYERS,
  ON_THIS_PAGE_LINKS,
  STATUS_LEGEND,
  STRATEGIC_FOCUS_POINTS,
} from "./data";
import {
  FocusCheckIcon,
  InfoIcon,
  JumpArrowIcon,
  StatusLegendIcon,
} from "./icons";

export function HeroSection() {
  const [activeLayer, setActiveLayer] = useState<number>(0);

  return (
    <section className="relative w-full overflow-hidden bg-[#241729] px-[20px]">
      {/* Background image matching Figma #384:2841 (opacity 0.62 over #241729) */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.62]">
        <Image
          src="/images/market-infrastructure/hero-bg.webp"
          alt="A lit bridge crossing a calm river at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-1 items-end gap-[48px] px-[20px] pt-[58px] pb-[64px] lg:grid-cols-12 lg:gap-[72px] lg:px-[40px] lg:pt-[130px] lg:pb-[64px]">
        {/* Left copy & CTAs */}
        <div className="flex flex-col gap-[12.9px] lg:col-span-7">
          <p className="text-[14px] font-semibold leading-[1.6] tracking-[0.12em] text-[#E3CB97] uppercase">
            FOCUS AREAS / INFRASTRUCTURE
          </p>

          <h1 className="pt-[6px] text-[52px] font-semibold leading-[1.02] tracking-[-0.035em] text-white whitespace-pre-line sm:text-[68px] xl:text-[87.8px] xl:leading-[87.84px]">
            {"Market\nInfrastructure"}
          </h1>

          <p className="pt-[13.1px] text-[24px] font-medium leading-[1.3] text-white sm:text-[29px]">
            The connective layer beneath markets.
          </p>

          <div className="max-w-[665px]">
            <p className="text-[17px] font-normal leading-[28px] text-[#E9E5EC] whitespace-pre-line sm:text-[19px] sm:leading-[30.4px]">
              {
                "Zoiko Markets focuses on the infrastructure that helps market\nparticipants, systems, venues and data work together with clearer\naccountability and traceability."
              }
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[12px] pt-[19.1px]">
            <a
              href="#principles"
              className="inline-flex items-center justify-center rounded-[2px] bg-[#F7F8F3] px-[28px] pt-[12.2px] pb-[13.8px] text-[16px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:bg-white"
            >
              Explore our approach
            </a>
            <a
              href="#why-connectivity"
              className="inline-flex items-center justify-center rounded-[2px] border border-[#B9B2C0] px-[28px] pt-[11.2px] pb-[12.8px] text-[16px] font-semibold leading-[1.6] text-white transition-colors hover:border-white hover:bg-white/10"
            >
              See why we focus here
            </a>
          </div>

          <div className="mt-[10px] flex max-w-[570px] items-start gap-[10px] pt-[4px]">
            <span className="mt-[2.5px] shrink-0">
              <InfoIcon stroke="#E3CB97" />
            </span>
            <p className="text-[15px] font-normal leading-[22.5px] text-[#E9E5EC] sm:whitespace-pre-line">
              {
                "Examples on this page illustrate strategic focus and proposed design\nprinciples; they do not confirm live connections or regulated services."
              }
            </p>
          </div>
        </div>

        {/* Right interactive 5-layer stack */}
        <div className="flex w-full flex-col items-stretch gap-[14px] lg:col-span-5">
          <ol
            aria-label="Five illustrative layers, from source to evidence"
            className="flex flex-col gap-[5px]"
          >
            {HERO_LAYERS.map((layer, idx) => {
              const isActive = idx === activeLayer;
              return (
                <li
                  key={layer.num}
                  className={`relative overflow-hidden bg-[#241729] transition-all duration-200 ${
                    isActive ? "flex flex-col gap-[84px]" : "h-[66px]"
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 ${
                      isActive ? "opacity-100" : "opacity-[0.72]"
                    }`}
                  >
                    <Image
                      src={layer.image}
                      alt={layer.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover"
                    />
                  </div>

                  <button
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setActiveLayer(idx)}
                    aria-expanded={isActive}
                    className="relative z-10 flex w-full cursor-pointer items-stretch pr-[20px] text-left focus:outline-none"
                  >
                    <span
                      className={`inline-flex h-[66px] items-center gap-[18px] px-[18px] whitespace-nowrap transition-colors ${
                        layer.num === "2" ? "min-w-[285px]" : "min-w-[270px]"
                      } ${
                        isActive
                          ? "bg-[#B4965A] text-[#241729]"
                          : "bg-[#34243D] text-white hover:bg-[#412E4C]"
                      }`}
                    >
                      <em className="text-[14px] font-semibold not-italic leading-[22.4px] opacity-90">
                        {layer.num}
                      </em>
                      <strong className="text-[17px] font-semibold leading-[1.6]">
                        {layer.title}
                      </strong>
                    </span>
                  </button>

                  {isActive && (
                    <div className="relative z-10 w-full max-w-[496px] bg-[#F7F8F3] px-[20px] py-[16px]">
                      <p className="text-[16px] font-normal leading-[24px] text-[#1F2925] sm:whitespace-pre-line">
                        {layer.description}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          <p className="text-[14px] font-normal leading-[21px] text-[#E9E5EC]">
            Illustrative model — not a representation of a deployed Zoiko Markets service.
          </p>
        </div>
      </div>
    </section>
  );
}

export function OnThisPageNavSection() {
  return (
    <nav
      aria-label="On this page"
      className="w-full border-b border-[#D5D9D0] bg-white px-[20px]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-[6px] gap-y-[2px] overflow-x-auto lg:px-[24px]">
        {ON_THIS_PAGE_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex shrink-0 items-center gap-[9px] px-[16px] pt-[13.5px] pb-[14.5px] text-[15px] font-medium leading-[1.6] text-[#1F2925] transition-colors hover:text-[#34243D]"
          >
            <JumpArrowIcon />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}

export function FocusAndAvailabilitySection() {
  return (
    <section
      id="the-focus"
      className="mx-auto flex w-full max-w-[1400px] scroll-mt-[84px] flex-col gap-[32px] px-[20px] pt-[64px] pb-[64px] lg:px-[40px] lg:pt-[94.76px] lg:pb-0"
    >
      <h2 className="max-w-[782px] text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
        {"What we focus on, and\nwhat is available today"}
      </h2>

      {/* Strategic focus vs Verified available operations */}
      <div className="grid grid-cols-1 pt-[8px] lg:grid-cols-12">
        <div className="flex flex-col gap-[9px] bg-[#34243D] px-[28px] py-[32px] sm:px-[44px] sm:py-[40px] lg:col-span-7">
          <h3 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.01em] text-white sm:text-[27px]">
            Strategic focus
          </h3>
          <p className="text-[17px] font-normal leading-[27.2px] text-[#F7F8F3]">
            Zoiko Markets’ mandate is to build, own, govern and scale businesses in this area.
          </p>
          <ul className="flex flex-col gap-[12px] pt-[11px]">
            {STRATEGIC_FOCUS_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-[12px]">
                <span className="mt-[3.5px] shrink-0">
                  <FocusCheckIcon stroke="#D9BF86" />
                </span>
                <span className="text-[17px] font-normal leading-[27.2px] text-[#F7F8F3]">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-[13.1px] border border-[#B7B3AA] bg-white px-[28px] py-[32px] sm:px-[44px] sm:pt-[40px] sm:pb-[64px] lg:col-span-5 lg:border-l-0">
          <h3 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D] sm:text-[27px]">
            Verified available operations
          </h3>
          <p className="text-[17px] font-normal leading-[27.2px] text-[#1F2925] sm:whitespace-pre-line">
            <strong className="font-bold text-[#1F2925]">None listed.</strong>
            {" No operating service has been verified for\nthis page."}
          </p>
          <p className="text-[17px] font-normal leading-[27.2px] text-[#1F2925] sm:whitespace-pre-line">
            {
              "If that changes, each entry will show its owner, scope,\nevidence and review date."
            }
          </p>
        </div>
      </div>

      {/* 6-column Status Legend */}
      <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {STATUS_LEGEND.map((item) => (
          <div key={item.key} className="flex flex-col gap-[3.36px]">
            <div className="flex items-center gap-[8px]">
              <StatusLegendIcon type={item.key} />
              <span className="text-[17px] font-semibold leading-[1.6] text-[#34243D]">
                {item.label}
              </span>
            </div>
            <p className="text-[15px] font-normal leading-[1.45] text-[#4E5854] xl:whitespace-pre-line">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
