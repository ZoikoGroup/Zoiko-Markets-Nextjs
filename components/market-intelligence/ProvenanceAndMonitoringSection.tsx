"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ANCHORS,
  CHANGE_TAB_PANELS,
  IMAGES,
  MONITORING_STEPS,
  PROVENANCE_CHAIN,
  type ChangeTabKey,
} from "./data";
import { MiIcon, type MiIconName } from "./icons";
import { GoldExamplePill, MiContainer, MiEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

const PROVENANCE_ICONS: MiIconName[] = [
  "provDoc",
  "provSearch",
  "provMethod",
  "provUsers",
  "provLayers",
];

export function ProvenanceAndMonitoringSection() {
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [changeTab, setChangeTab] = useState<ChangeTabKey>("detected");

  const activeChangePanel = CHANGE_TAB_PANELS[changeTab];

  return (
    <>
      {/* MI-07 EVIDENCE PROVENANCE */}
      <section
        id={ANCHORS.evidenceProvenance}
        className="relative isolate overflow-hidden px-5 py-[112px] sm:px-8 xl:px-[80px]"
        style={{
          backgroundColor: "#150C1B",
          backgroundImage:
            "radial-gradient(circle at 80% 0%, rgba(180, 150, 90, 0.16) 0%, rgba(180, 150, 90, 0) 60%), radial-gradient(circle at 0% 100%, rgba(94, 72, 112, 0.4) 0%, rgba(94, 72, 112, 0) 60%)",
        }}
      >
        <MiContainer className="flex flex-col gap-[24px]">
          <div className="flex flex-col justify-between gap-6 pb-[32px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15.14px] pt-[6.11px]">
              <MiEyebrow tone="dark">Evidence provenance</MiEyebrow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] lg:whitespace-pre-line">
                {"Follow one claim back to its\nsource"}
              </h2>
            </div>

            <p className="pb-[0.6px] text-[17px] font-normal leading-[1.6] text-white/72 lg:shrink-0 xl:text-[18px]">
              <span className="lg:whitespace-nowrap">
                An illustrative chain with five links. Each link keeps a pointer to the
              </span>
              <br className="hidden lg:inline" />{" "}
              <span className="lg:whitespace-nowrap">
                one before, so anyone can check the path. A source link shows
              </span>
              <br className="hidden lg:inline" />{" "}
              <span className="lg:whitespace-nowrap">
                where a claim came from; it doesn&apos;t prove the claim is correct.
              </span>
            </p>
          </div>

          <GoldExamplePill
            label="Illustrative example. Synthetic records, not real market facts."
            useWarnIcon
          />

          <ol className="grid gap-[22px] lg:grid-cols-5">
            {PROVENANCE_CHAIN.map((node, idx) => (
              <li
                key={node.title}
                className={cn(
                  "relative flex flex-col gap-[12px] rounded-[16px] border px-[18px] py-[22px] backdrop-blur-[6px]",
                  node.highlighted
                    ? "border-[#B4965A] bg-[#B4965A]/14"
                    : "border-white/12 bg-white/5"
                )}
              >
                {idx < PROVENANCE_CHAIN.length - 1 ? (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-[22px] top-[37px] hidden items-center lg:flex"
                  >
                    <span className="h-[10px] w-[10px] -ml-[5px] rounded-[5px] bg-[#B4965A] shadow-[0_0_0_4px_#150C1B]" />
                    <span className="h-[2px] w-[18px] border-t-2 border-dashed border-[#B4965A]" />
                  </span>
                ) : null}

                <div className="flex items-center gap-[8px]">
                  <MiIcon
                    name={PROVENANCE_ICONS[idx] ?? "provDoc"}
                    className="h-[18px] w-[18px] shrink-0 text-[#D7C08F]"
                  />
                  <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#D7C08F] lg:whitespace-pre-line">
                    {node.label}
                  </span>
                </div>

                <h3 className="pt-[3px] text-[16px] font-semibold leading-[1.3] tracking-[-0.02em] text-white lg:whitespace-pre-line">
                  {node.title}
                </h3>

                <dl className="flex flex-col gap-[7px]">
                  {node.fields.map((field) => (
                    <div key={field.term} className="flex flex-col">
                      <dt className="text-[11px] font-semibold uppercase leading-[1.6] tracking-[0.08em] text-white/50">
                        {field.term}
                      </dt>
                      <dd className="text-[13.5px] font-normal leading-[1.6] text-white/88">
                        {field.value}
                        {field.isSample ? (
                          <span className="ml-[4px] text-[11.5px] font-normal text-[#D7C08F]">
                            sample
                          </span>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ol>

          <div className="pt-[4px]">
            <div className="overflow-hidden rounded-[14px] border border-white/16 bg-white/4">
              <button
                type="button"
                aria-expanded={glossaryOpen}
                onClick={() => setGlossaryOpen((v) => !v)}
                className="flex h-[68px] w-full items-center justify-between px-[22px] text-left text-[16px] font-semibold leading-[1.6] text-white"
              >
                <span>Open the evidence glossary</span>
                <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[16px] bg-white/10">
                  <MiIcon
                    name="plus"
                    className={cn(
                      "h-[16px] w-[16px] text-[#D7C08F] transition-transform duration-200",
                      glossaryOpen && "rotate-45"
                    )}
                  />
                </span>
              </button>
              {glossaryOpen ? (
                <div className="border-t border-white/12 px-[22px] py-[16px] text-[14.5px] leading-[1.6] text-white/75">
                  Each step preserves its source reference, extraction parser version, comparison rule, reviewer role, and output version so claims can be audited without overwriting earlier snapshots.
                </div>
              ) : null}
            </div>
          </div>
        </MiContainer>
      </section>

      {/* MI-08 MONITORING & CHANGE */}
      <section id={ANCHORS.monitoring} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="flex flex-col gap-[28px]">
          <div className="grid items-center gap-12 pb-[20px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[64px]">
            <div className="flex flex-col gap-[15.2px] pt-[6.11px]">
              <MiEyebrow>How monitoring works</MiEyebrow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
                {"What changes, and how do you\nknow?"}
              </h2>
              <p className="pt-[1.7px] pb-[0.69px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
                {
                  "Monitoring is five separate steps. Spotting a difference isn't the same as\nconfirming it matters, and neither one means anyone has been notified."
                }
              </p>
            </div>

            <div className="relative h-[260px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[319.48px]">
              <Image
                src={`${IMAGES}/monitoring-shore.webp`}
                alt="A person standing on a shore, looking out across calm water"
                fill
                sizes="(min-width: 1024px) 511px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* 5 monitoring steps */}
          <ol className="grid overflow-hidden rounded-[18px] border border-[#E7E1E9] md:grid-cols-5">
            {MONITORING_STEPS.map((st, idx) => (
              <li
                key={st.step}
                className={cn(
                  "relative flex flex-col gap-[6px] px-[22px] pt-[24px] pb-[32px]",
                  st.active ? "bg-[#F7F3F8]" : "bg-white",
                  idx > 0 && "border-t border-[#E7E1E9] md:border-l md:border-t-0"
                )}
              >
                <span
                  className={cn(
                    "flex h-[34px] w-[34px] items-center justify-center rounded-[17px] text-[16px] font-bold leading-[1.6]",
                    st.active ? "bg-[#34243D] text-[#D7C08F]" : "bg-[#F7F3F8] text-[#34243D]"
                  )}
                >
                  {st.step}
                </span>

                <h3 className="pt-[8px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {st.title}
                </h3>

                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
                  {st.description}
                </p>
              </li>
            ))}
          </ol>

          {/* Interactive Baseline vs New version diff card */}
          <div className="flex flex-col gap-[14px] rounded-[22px] border border-[#E7E1E9] bg-[#F7F3F8] px-[26px] pt-[38px] pb-[26px]">
            <div className="flex flex-wrap items-center justify-between gap-[14px]">
              <GoldExamplePill label="Illustrative example. Fictional company and wording." useWarnIcon />

              <div
                role="tablist"
                aria-label="Change status"
                className="flex flex-wrap items-center gap-[6px] rounded-[14px] border border-[#E7E1E9] bg-white p-[5px]"
              >
                {(Object.keys(CHANGE_TAB_PANELS) as ChangeTabKey[]).map((key) => {
                  const tab = CHANGE_TAB_PANELS[key];
                  const selected = changeTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setChangeTab(key)}
                      className={cn(
                        "rounded-[10px] px-[16px] py-[8px] text-[14px] font-semibold leading-[22.4px] transition-colors",
                        selected ? "bg-[#34243D] text-white" : "text-[#5E4870] hover:bg-[#F7F3F8]"
                      )}
                    >
                      {tab.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-[14px] pt-[4px] md:grid-cols-2">
              <div className="flex flex-col gap-[10px] rounded-[14px] border border-[#E7E1E9] bg-white p-[20px]">
                <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]">
                  Baseline · v1 · 2026-01-10{" "}
                  <span className="normal-case text-[#7A6230]">sample</span>
                </p>
                <p className="text-[17px] font-normal leading-[1.55] text-[#1D1722]">
                  Example Holdings plans to open{" "}
                  <del className="rounded-[4px] bg-[#FBE1DA] px-[4px] py-[1px] text-[#8A2F1C]">
                    two regional offices
                  </del>{" "}
                  during the year.
                </p>
              </div>

              <div className="flex flex-col gap-[10px] rounded-[14px] border border-[#E7E1E9] bg-white p-[20px]">
                <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]">
                  New version · v2 · 2026-03-02{" "}
                  <span className="normal-case text-[#7A6230]">sample</span>
                </p>
                <p className="text-[17px] font-normal leading-[1.55] text-[#1D1722]">
                  Example Holdings plans to open{" "}
                  <ins className="rounded-[4px] bg-[#D8F0E2] px-[4px] py-[1px] text-[#17583A] no-underline shadow-[inset_0_-2px_0_0_#3C9A68]">
                    one regional office
                  </ins>{" "}
                  during the year.
                </p>
              </div>
            </div>

            <div
              role="tabpanel"
              className="flex flex-wrap items-center gap-x-[14px] gap-y-[10px] rounded-[12px] border border-dashed border-[#DDD3E3] bg-white px-[16px] py-[14px]"
            >
              <StatusPill label={activeChangePanel.pillLabel} variant={activeChangePanel.pillVariant} />
              <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                {activeChangePanel.note}
              </p>
            </div>
          </div>

          <p className="flex items-center gap-[8px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
            <MiIcon name="info" className="h-[16px] w-[16px] shrink-0 text-[#7A6230]" />
            <span>
              No alerts, cadence or delivery are promised. Monitoring describes information; it never
              recommends a trade.
            </span>
          </p>
        </MiContainer>
      </section>
    </>
  );
}
