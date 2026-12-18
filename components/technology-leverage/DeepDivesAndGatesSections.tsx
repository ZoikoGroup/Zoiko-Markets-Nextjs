"use client";

import Image from "next/image";
import { useState } from "react";
import { ADOPTION_GATES, DEEP_DIVE_TABS, IMG_BASE } from "./data";
import {
  CreamCallout,
  DarkGoldCallout,
  Eyebrow,
  SectionContainer,
  StatusPill,
  SvgIcon,
} from "./ui";

export function DeepDivesSection() {
  const [activeId, setActiveId] = useState(DEEP_DIVE_TABS[0].id);
  const current =
    DEEP_DIVE_TABS.find((t) => t.id === activeId) ?? DEEP_DIVE_TABS[0];

  return (
    <section
      id="inside-each-foundation"
      className="bg-[#08111F] py-12 text-white lg:py-[50px]"
    >
      <SectionContainer>
        <div className="flex flex-col gap-[36px]">
          <div className="grid grid-cols-1 items-end gap-6 pb-[16px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow tone="lightGold">Deep dives</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
                Inside each foundation
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#AEB6C2] sm:text-[17.5px]">
              How each area could work, and the limit that always travels with
              it.
            </p>
          </div>

          {/* Interactive tab strip */}
          <div
            role="tablist"
            aria-label="Capability deep dives"
            className="flex flex-wrap gap-[6px] border-b border-white/[0.14]"
          >
            {DEEP_DIVE_TABS.map((tab) => {
              const isActive = tab.id === current.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(tab.id)}
                  className={`inline-flex items-center gap-[9px] border-b-2 px-[18px] py-[14.5px] text-[14.5px] font-medium transition-colors ${
                    isActive
                      ? "border-[#B4965A] text-white"
                      : "border-transparent text-[#AEB6C2] hover:text-white"
                  }`}
                >
                  <SvgIcon src={tab.tabIcon} size={17} />
                  <span>{tab.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active tabpanel */}
          <div
            role="tabpanel"
            className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-[48px]"
          >
            {/* Left framed photo */}
            <div
              className="relative h-[340px] w-full overflow-hidden border border-white/10 sm:h-[452px]"
              style={{
                background:
                  "linear-gradient(155deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={current.image}
                alt={current.imageCaption}
                fill
                sizes="(min-width: 1024px) 564px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                }}
              />
              <div
                className="absolute inset-x-0 bottom-0 px-[18px] py-[15.5px]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(8, 17, 31, 0) 0%, rgba(8, 17, 31, 0.9) 100%)",
                }}
              >
                <span className="text-[13px] leading-[1.65] text-white">
                  {current.imageCaption}
                </span>
              </div>
            </div>

            {/* Right details */}
            <div className="flex flex-col gap-[11px] pt-[3px]">
              <StatusPill status="proposed" darkSurface />

              <h3 className="text-[28px] font-medium leading-[1.12] tracking-[-0.025em] text-white">
                {current.heading}
              </h3>

              <p className="pt-[2px] text-[16px] leading-[26.39px] text-[#AEB6C2]">
                {current.description}
              </p>

              <div className="grid grid-cols-1 gap-[12px] pt-[11px] sm:grid-cols-2">
                {current.items.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-[10px] border border-white/10 bg-white/[0.03] p-[14px]"
                  >
                    <div className="pt-[2px]">
                      <SvgIcon
                        src={`${IMG_BASE}/icon-deepdive-check.svg`}
                        size={18}
                      />
                    </div>
                    <p className="text-[14.5px] leading-[23.92px]">
                      <strong className="block font-medium text-white">
                        {item.title}
                      </strong>
                      <span className="text-[#C9CFD8]">{item.body}</span>
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-[4px]">
                <DarkGoldCallout>{current.notice}</DarkGoldCallout>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function AdoptionGatesSection() {
  return (
    <section className="bg-[#F7F8F3] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[16px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Technical adoption path</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Six gates before anything is used
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              Each gate has an owner. A business can stop at any gate — choosing
              not to adopt is a valid outcome.
            </p>
          </div>

          {/* 6-Gate horizontal stepped timeline */}
          <div className="relative pt-[36px]">
            {/* Horizontal dashed gold line connecting diamonds */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[48px] right-[48px] top-[70px] hidden border-t-2 border-dashed border-[#B4965A]/60 lg:block"
            />

            <ol className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
              {ADOPTION_GATES.map((gate) => (
                <li key={gate.number} className="flex flex-col items-start">
                  {/* Rotated square diamond */}
                  <div className="mb-[28px] ml-[12px] flex h-[68px] w-[68px] items-center justify-center">
                    <div className="flex h-[56px] w-[56px] rotate-45 items-center justify-center border border-[#B4965A] bg-[#F7F8F3]">
                      <span className="-rotate-45 text-[17px] font-semibold text-[#8A6E35]">
                        {gate.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-[17px] font-medium leading-[19px] tracking-[-0.025em] text-[#1F2925]">
                    {gate.title}
                  </h3>
                  <p className="mt-[8px] whitespace-pre-line text-[14px] leading-[23.09px] text-[#5F6863]">
                    {gate.description}
                  </p>
                  <p
                    className={`mt-[12px] text-[12px] font-semibold leading-[1.65] tracking-[0.04em] ${
                      gate.ownerGold ? "text-[#8A6E35]" : "text-[#34243D]"
                    }`}
                  >
                    {gate.owner}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* 3-photo strip */}
          <div className="grid grid-cols-1 gap-[16px] pt-[36px] md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
            <div
              className="relative h-[220px] overflow-hidden sm:h-[260px]"
              style={{
                background:
                  "linear-gradient(165deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={`${IMG_BASE}/gates-01-engineers.webp`}
                alt="Engineers reviewing a system"
                fill
                sizes="(min-width: 768px) 572px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(165deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                }}
              />
            </div>

            <div
              className="relative h-[220px] overflow-hidden sm:h-[260px]"
              style={{
                background:
                  "linear-gradient(152deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={`${IMG_BASE}/gates-02-typing.webp`}
                alt="Hands typing on a laptop"
                fill
                sizes="(min-width: 768px) 277px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(152deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
                }}
              />
            </div>

            <div
              className="relative h-[220px] overflow-hidden sm:h-[260px]"
              style={{
                background:
                  "linear-gradient(152deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={`${IMG_BASE}/gates-03-handshake.webp`}
                alt="Handshake after an agreement"
                fill
                sizes="(min-width: 768px) 277px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(152deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                }}
              />
            </div>
          </div>

          <CreamCallout>
            Illustrative gate sequence. No timeline, approval rate or
            eligibility promise is implied.
          </CreamCallout>
        </div>
      </SectionContainer>
    </section>
  );
}
