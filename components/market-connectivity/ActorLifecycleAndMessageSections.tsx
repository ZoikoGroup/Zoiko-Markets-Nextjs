"use client";

import Image from "next/image";
import { useState } from "react";
import {
  INTERCHANGE_ACTORS,
  LIFECYCLE_ROWS,
  LIFECYCLE_STEPS,
  MESSAGE_STATES,
} from "./data";
import { InfoCirclePestoIcon } from "./icons";
import { SectionEyebrow, StatusPill, SyntheticExampleBadge } from "./ui";

export function ActorLifecycleAndMessageSections() {
  const [activeTab, setActiveTab] = useState(0);
  const currentActor = INTERCHANGE_ACTORS[activeTab];

  return (
    <>
      {/* MC-06 ACTOR MAP */}
      <section className="bg-white pt-[112px] pb-0">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15px] pt-[6px]">
              <SectionEyebrow label="Connectivity actor map" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Six kinds of participant, each
                <br className="hidden sm:inline" /> with its own boundary
              </h2>
            </div>
            <p className="pb-[0.6px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
              Choose an actor to see what a connection could carry and where it
              <br className="hidden sm:inline" /> must stop. These are conceptual relationships, not
              an actual
              <br className="hidden sm:inline" /> network map.
            </p>
          </div>

          {/* 6 Actor Tabs */}
          <div
            role="tablist"
            aria-label="Connectivity actors"
            className="grid grid-cols-2 gap-[10px] pt-[56px] sm:grid-cols-3 lg:grid-cols-6"
          >
            {INTERCHANGE_ACTORS.map((actor, idx) => {
              const selected = idx === activeTab;
              return (
                <button
                  key={actor.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  suppressHydrationWarning
                  onClick={() => setActiveTab(idx)}
                  className={`flex flex-col items-center gap-[9px] rounded-[16px] border px-[12px] py-[16px] text-center transition-colors ${
                    selected
                      ? "border-[#34243D] bg-[#34243D] text-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                      : "border-[#E7E1E9] bg-white text-[#1D1722] hover:border-[#B4965A]"
                  }`}
                >
                  <Image
                    src={actor.tabAvatar}
                    alt={actor.tabLabel}
                    width={56}
                    height={56}
                    className={`h-[56px] w-[56px] rounded-[28px] border-[3px] object-cover ${
                      selected ? "border-[#B4965A]" : "border-[#F7F3F8]"
                    }`}
                  />
                  <span className="text-[14.5px] font-semibold leading-[18.13px]">
                    {actor.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Actor Tabpanel */}
          <div
            role="tabpanel"
            className="mt-[16px] grid overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)]"
          >
            <div className="relative h-[260px] sm:h-[320px] lg:h-[360px]">
              <Image
                src={currentActor.panelImage}
                alt={currentActor.panelTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 660px"
                className="object-cover"
              />
              <span className="absolute top-[16px] left-[16px] rounded-full bg-[#150C1B]/70 px-[11px] py-[4.5px] text-[11.5px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#E9DBB9]">
                Conceptual
              </span>
            </div>

            <div className="flex flex-col justify-center px-6 py-8 sm:px-[34px] lg:py-[32px]">
              <h3 className="text-[28px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                {currentActor.panelTitle}
              </h3>
              <p className="mt-[8px] text-[17px] font-normal leading-[27.2px] text-[#1D1722]">
                {currentActor.panelSubtitle}
              </p>

              <div className="mt-[22px] flex flex-col gap-[10px]">
                <div className="flex flex-col gap-[3px] rounded-[14px] bg-[#F7F3F8] px-[16px] py-[14px]">
                  <span className="text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#34243D]">
                    A connection could carry
                  </span>
                  <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                    {currentActor.couldCarry}
                  </span>
                </div>
                <div className="flex flex-col gap-[3px] rounded-[14px] bg-[#FBE9E4] px-[16px] py-[14px]">
                  <span className="text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#8A3420]">
                    Boundary
                  </span>
                  <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                    {currentActor.boundary}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MC-07 CONNECTION LIFECYCLE */}
      <section className="bg-[#FBF9F5] pt-[112px] pb-[112px] lg:pt-[224px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[28px] px-5 sm:px-8 lg:px-[40px]">
          {/* Header Row */}
          <div className="grid items-end gap-[32px] lg:grid-cols-[minmax(0,1.40fr)_minmax(0,0.60fr)] lg:gap-[48px]">
            <div className="flex flex-col gap-[15px] pt-[6px]">
              <SectionEyebrow label="Conceptual connection lifecycle" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                From discovery to retirement, every step
                <br className="hidden sm:inline" /> approved
              </h2>
              <p className="max-w-[720px] pt-[1.8px] pb-[0.7px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                How a connection could be governed over its whole life. This describes a design,
                <br className="hidden sm:inline" /> not an open onboarding process.
              </p>
            </div>

            <div className="flex flex-col items-start gap-[7.6px] rounded-[16px] border border-dashed border-[#DDD3E3] bg-white p-[18px]">
              <StatusPill label="Onboarding not open" tone="neutral" />
              <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                No connection requests are accepted
                <br />
                through this page.
              </p>
            </div>
          </div>

          {/* 7-Step Hills Strip */}
          <div className="relative flex min-h-[300px] items-end overflow-hidden rounded-[24px]">
            <Image
              src="/images/market-connectivity/lifecycle-road.webp"
              alt="A road winding through green hills and cliffs"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(21, 12, 27, 0.1) 0%, rgba(21, 12, 27, 0.82) 100%)",
              }}
            />
            <div className="relative z-10 w-full p-[28px]">
              <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7 lg:gap-[8px]">
                {/* Dashed Horizontal Connector behind circles */}
                <div className="pointer-events-none absolute top-[22px] right-[56px] left-[56px] hidden border-t-2 border-dashed border-[#E9DBB9] lg:block" />

                {LIFECYCLE_STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="relative z-10 flex flex-col items-center gap-[10px]"
                  >
                    <span
                      className={`inline-flex h-[46px] w-[46px] items-center justify-center rounded-[23px] text-[16px] font-bold leading-[1.6] shadow-[0_0_0_5px_rgba(255,255,255,0.25)] ${
                        step.highlighted
                          ? "bg-[#B4965A] text-[#150C1B]"
                          : "bg-white text-[#34243D]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <span className="text-center text-[15px] font-bold leading-[1.6] text-white">
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Status Model Table Card */}
          <div className="overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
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
                    <th className="w-[288.94px] px-[22px] py-[11.5px]">Step</th>
                    <th className="w-[244.64px] px-[22px] py-[11.5px]">Visible status</th>
                    <th className="w-[373.84px] px-[22px] py-[11.5px]">Required metadata</th>
                    <th className="w-[290.58px] px-[22px] py-[11.5px]">Not implied</th>
                  </tr>
                </thead>
                <tbody>
                  {LIFECYCLE_ROWS.map((row) => (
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

      {/* MC-08 MESSAGE, STATUS AND PROVENANCE */}
      <section className="bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-2 lg:gap-[72px]">
            {/* Left overlapping Telephone + Message envelope card */}
            <div className="relative flex flex-col gap-6 lg:min-h-[532.42px] lg:block">
              <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] border border-[#E7E1E9] sm:h-[341.2px] lg:w-[496.31px]">
                <Image
                  src="/images/market-connectivity/message-telephone.webp"
                  alt="A black vintage rotary telephone with its handset off the hook"
                  fill
                  sizes="(max-width: 1024px) 100vw, 496px"
                  className="object-cover"
                />
              </div>

              <div className="relative z-10 w-full rounded-[20px] border border-[#E7E1E9] border-t-[5px] border-t-[#34243D] bg-white p-[22px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:absolute lg:top-[201.2px] lg:left-[135.38px] lg:w-[428.63px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                    Message envelope
                  </span>
                  <SyntheticExampleBadge />
                </div>

                <div className="mt-[12px] flex flex-col gap-[7px]">
                  <div className="flex items-center justify-between border-b border-dashed border-[#E7E1E9] pb-[7px]">
                    <span className="text-[13.5px] text-[#6B6372]">Sender</span>
                    <span className="text-[13.5px] font-semibold text-[#1D1722]">
                      Example Institution A (fictional)
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-dashed border-[#E7E1E9] pb-[7px]">
                    <span className="text-[13.5px] text-[#6B6372]">Recipient</span>
                    <span className="text-[13.5px] font-semibold text-[#1D1722]">
                      Example Provider B (fictional)
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-dashed border-[#E7E1E9] pb-[7px]">
                    <span className="text-[13.5px] text-[#6B6372]">Timestamp</span>
                    <span className="text-[13.5px] font-semibold text-[#1D1722]">
                      2026-04-14 08:02:11 UTC{" "}
                      <span className="text-[12px] font-medium text-[#7A6230]">sample</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-dashed border-[#E7E1E9] pb-[7px]">
                    <span className="text-[13.5px] text-[#6B6372]">Source</span>
                    <span className="text-[13.5px] font-semibold text-[#1D1722]">
                      SRC-0042 v3{" "}
                      <span className="text-[12px] font-medium text-[#7A6230]">sample</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-b border-dashed border-[#E7E1E9] pb-[7px]">
                    <span className="text-[13.5px] text-[#6B6372]">Delivery state</span>
                    <StatusPill label="Received, not yet accepted" tone="lilac" />
                  </div>
                  <div className="flex items-center justify-between pb-[1px]">
                    <span className="text-[13.5px] text-[#6B6372]">Correction ref.</span>
                    <span className="text-[13.5px] font-semibold text-[#1D1722]">
                      Supersedes MSG-0041{" "}
                      <span className="text-[12px] font-medium text-[#7A6230]">sample</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Stepped Cascade */}
            <div className="flex flex-col gap-[15.1px] pt-[6px]">
              <SectionEyebrow label="Message, status and provenance" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Four states that must never
                <br className="hidden sm:inline" /> be blurred
              </h2>
              <p className="text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                Every message should carry its sender, recipient, time, source
                <br className="hidden sm:inline" /> and corrections, and its delivery state should be
                precise.
              </p>

              <div className="flex flex-col gap-[8px] pt-[8.9px]">
                {MESSAGE_STATES.map((item) => (
                  <div key={item.num} className={item.indentClass}>
                    <div
                      className={`flex items-center gap-[14px] rounded-[14px] border px-[16px] py-[14px] ${
                        item.highlighted
                          ? "border-[#B4965A] bg-[#FFFAF0]"
                          : "border-[#E7E1E9] bg-white"
                      }`}
                    >
                      <span className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#34243D] text-[14px] font-extrabold text-[#E9DBB9]">
                        {item.num}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
                          {item.title}
                        </span>
                        <span className="text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                          {item.description}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-1 flex items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] border-l-[3px] border-l-[#B4965A] bg-[#FBF9F5] px-[16px] pt-[20.9px] pb-[14px]">
                <span className="mt-[2px] shrink-0">
                  <InfoCirclePestoIcon size={18} />
                </span>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                  Sent ≠ received ≠ accepted ≠ completed. A correction points to what it
                  <br className="hidden sm:inline" /> replaces, and nothing is silently overwritten.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
