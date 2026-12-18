"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HERO_SLICES, IMG_BASE, PAGE_STATUS_ITEMS } from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function HeroSection() {
  const [activeId, setActiveId] = useState(HERO_SLICES[0].id);

  return (
    <section className="relative overflow-hidden bg-[#150C1B] pb-16 pt-11 lg:pb-[90px] lg:pt-[44px]">
      {/* Multi-stop ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 12% 20%, rgba(107, 74, 125, 0.55) 0%, rgba(107, 74, 125, 0) 70%), radial-gradient(circle at 85% 80%, rgba(180, 150, 90, 0.28) 0%, rgba(180, 150, 90, 0) 70%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[48px]">
          {/* Left column */}
          <div className="flex flex-col items-start gap-[11px]">
            <EyebrowRow tone="straw" className="pt-[12px]">
              Our Approach / Admission &amp; Growth
            </EyebrowRow>

            <h1 className="pt-[5px] text-[52px] font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-[68px] lg:text-[83.5px]">
              <span className="block text-white">Strategic</span>
              <span className="block bg-gradient-to-r from-[#E9DBB9] via-[#B4965A] to-[#E9C98A] bg-clip-text pb-[4px] text-transparent">
                Partnerships
              </span>
            </h1>

            <p className="pt-[11px] text-[18px] font-medium leading-[1.5] text-white sm:text-[20px]">
              We explore data, technology, infrastructure, distribution and
              research relationships where they strengthen the markets portfolio
              and create useful long-term capabilities.
            </p>

            <p className="text-[15.5px] leading-[1.6] text-white/80">
              Partnership fit depends on relevance to the markets mandate,
              rights and permissions, operational feasibility, and appropriate
              review.
            </p>

            <div className="flex flex-col items-start gap-[12px] pb-[9px] pt-[17px]">
              <Link
                href="#partnership-categories"
                className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-white px-[22px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
              >
                <span>Explore partnership pathways</span>
                <SvgIcon
                  src={`${IMG_BASE}/icon-arrow-right-plum.svg`}
                  size={18}
                />
              </Link>

              <Link
                href="/portfolio-mandate"
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-white/50 px-[22px] text-[16.5px] font-semibold leading-[1.2] text-white transition-colors hover:border-white hover:bg-white/10"
              >
                How our portfolio works
              </Link>
            </div>

            {/* Notice callout */}
            <div className="flex max-w-[476px] items-start gap-[10px] rounded-[12px] border border-white/[0.16] bg-white/[0.07] px-[16px] py-[12px]">
              <div className="pt-[1px]">
                <SvgIcon src={`${IMG_BASE}/icon-hero-notice.svg`} size={18} />
              </div>
              <p className="text-[14px] leading-[22.4px] text-white/80">
                An inquiry is exploratory. It is not a commitment to partner,
                procure, invest, acquire or distribute.
              </p>
            </div>
          </div>

          {/* Right: Interactive Five-Category Slice Wall */}
          <div className="relative mt-6 lg:mt-0">
            {/* Top-left floating circular badge */}
            <div
              className="pointer-events-none absolute -left-[22px] top-[34px] z-30 hidden h-[150px] w-[150px] flex-col items-center justify-center gap-[1px] rounded-full border-[3px] border-[#E9DBB9] bg-[#34243D] sm:-left-[42px] sm:top-[46px] lg:flex"
              style={{
                boxShadow:
                  "0px 30px 50px -20px rgba(0, 0, 0, 0.7), 0px 0px 0px 10px rgba(255, 255, 255, 0.06)",
              }}
            >
              <Image
                src={`${IMG_BASE}/hero-zoiko-badge-logo.webp`}
                alt="Zoiko Markets"
                width={96}
                height={33}
                className="h-auto w-[96px]"
              />
              <span className="pt-[1px] text-[20px] font-extrabold leading-none text-[#D7C08F]">
                +
              </span>
              <span className="text-[14px] font-bold leading-[23.4px] text-white">
                Partners
              </span>
            </div>

            {/* Top-right floating status pill */}
            <div
              className="absolute right-[20px] top-[20px] z-30 hidden items-center gap-[8px] rounded-full bg-white/95 p-[6px_14px_6px_6px] lg:flex"
              style={{
                boxShadow: "0px 10px 30px -18px rgba(52, 36, 61, 0.35)",
              }}
            >
              <StatusBadge label="Exploratory" tone="lilac" />
              <span className="text-[12.5px] font-semibold leading-[1.6] text-[#34243D]">
                Not a live partner programme
              </span>
            </div>

            {/* Desktop 5-slice accordion wall */}
            <div
              className="hidden h-[600px] gap-0 overflow-hidden rounded-[26px] lg:flex"
              style={{
                boxShadow: "0px 40px 120px 0px rgba(0, 0, 0, 0.55)",
              }}
            >
              {HERO_SLICES.map((slice) => {
                const isActive = slice.id === activeId;
                return (
                  <button
                    key={slice.id}
                    type="button"
                    onClick={() => setActiveId(slice.id)}
                    onMouseEnter={() => setActiveId(slice.id)}
                    aria-pressed={isActive}
                    className={`group relative h-full overflow-hidden text-left transition-all duration-300 ease-out focus-visible:outline-none ${
                      isActive ? "flex-[4.2]" : "flex-1"
                    }`}
                  >
                    <Image
                      src={slice.image}
                      alt={slice.title}
                      fill
                      sizes="(min-width: 1024px) 340px, 100vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 transition-opacity duration-300"
                      style={{
                        background: isActive
                          ? "linear-gradient(180deg, rgba(21, 12, 27, 0.1) 20%, rgba(21, 12, 27, 0.9) 100%)"
                          : "linear-gradient(180deg, rgba(52, 36, 61, 0.55) 0%, rgba(21, 12, 27, 0.85) 100%)",
                      }}
                    />

                    {/* Divider line between slices */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 right-0 w-[1px] bg-white/15"
                    />

                    {isActive ? (
                      <div className="absolute bottom-[40px] left-[40px] right-[24px] flex flex-col items-start gap-[4px]">
                        <span className="inline-flex rounded-full bg-[#B4965A] px-[10px] py-[2.5px] text-[12px] font-bold tracking-[0.1em] text-[#150C1B]">
                          {slice.number}
                        </span>
                        <span className="text-[30px] font-bold leading-[1.4] tracking-[-0.02em] text-white">
                          {slice.title}
                        </span>
                        <span className="text-[15px] leading-[24px] text-white/85">
                          {slice.caption}
                        </span>
                      </div>
                    ) : (
                      <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2">
                        <span
                          className="block whitespace-nowrap text-[18px] font-extrabold tracking-[0.04em] text-white"
                          style={{
                            writingMode: "vertical-rl",
                            transform: "rotate(180deg)",
                          }}
                        >
                          {slice.title}
                        </span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile/tablet stacked slice cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
              {HERO_SLICES.map((slice) => (
                <a
                  key={slice.id}
                  href={slice.targetAnchor}
                  className="relative flex h-[140px] items-end overflow-hidden rounded-[18px] p-4"
                >
                  <Image
                    src={slice.image}
                    alt={slice.title}
                    fill
                    sizes="(min-width: 640px) 48vw, 100vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(21, 12, 27, 0.2) 0%, rgba(21, 12, 27, 0.9) 100%)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col gap-0.5">
                    <span className="w-fit rounded-full bg-[#B4965A] px-2 py-0.5 text-[11px] font-bold text-[#150C1B]">
                      {slice.number}
                    </span>
                    <span className="text-[18px] font-bold text-white">
                      {slice.title}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function StatusBannerSection() {
  return (
    <section className="border-b border-[#E7E1E9] bg-white py-[26px]">
      <PageContainer>
        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-3">
          {PAGE_STATUS_ITEMS.map((item) => (
            <div key={item.label} className="flex flex-col items-start gap-[8px]">
              <StatusBadge
                label={item.label}
                tone={item.tone}
                hollowDot={item.hollowDot}
              />
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                {item.copy}
              </p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
