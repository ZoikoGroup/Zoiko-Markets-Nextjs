"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CONTROL_PATTERNS, EVIDENCE_VERSIONS, GATEWAY_CARDS } from "./data";

export function FourWaysPatternsSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1440px] flex-col gap-[17px] px-[20px] pt-[95px] pb-[96px] lg:px-[60px]">
      <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
        Four ways to keep a workflow under control
      </h2>
      <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px]">
        These patterns are proposed. They describe good habits for any complex process.
      </p>

      <div className="grid grid-cols-1 gap-[20px] pt-[12px] lg:grid-cols-12">
        {CONTROL_PATTERNS.map((card) => {
          const isWide = card.span === "7";
          return (
            <article
              key={card.title}
              className={`relative flex h-[340px] items-end overflow-hidden bg-[#241729] sm:h-[400px] ${
                isWide ? "lg:col-span-7" : "lg:col-span-5"
              }`}
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes={
                  isWide
                    ? "(max-width: 1024px) 100vw, 762px"
                    : "(max-width: 1024px) 100vw, 538px"
                }
                className="object-cover"
              />
              <div className="relative z-10 flex w-full max-w-[420px] flex-col gap-[5px] bg-[#34243D] px-[24px] py-[24px] sm:px-[28px] sm:pb-[26px]">
                <h3 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
                  {card.title}
                </h3>
                <p className="text-[17px] font-normal leading-[27.2px] text-[#E9E5EC] sm:whitespace-pre-line">
                  {card.description}
                </p>
                <p className="text-[15px] font-normal leading-[22.5px] text-[#E3CB97] sm:whitespace-pre-line">
                  {card.analogy}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function EvidenceRecordSection() {
  const [selectedVersion, setSelectedVersion] = useState<"v1" | "v2">("v1");
  const activeRecord =
    EVIDENCE_VERSIONS.find((v) => v.id === selectedVersion) ?? EVIDENCE_VERSIONS[0];

  return (
    <section
      id="evidence"
      className="relative w-full scroll-mt-[84px] overflow-hidden bg-[#08111F]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.6]">
        <Image
          src="/images/transaction-enablement-infrastructure/record-bg.webp"
          alt="A set of objects arranged neatly so each can be identified"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-[48px] px-[20px] py-[64px] lg:min-h-[814px] lg:grid-cols-12 lg:gap-[48px] lg:px-[60px] lg:py-[96px] xl:gap-[64px]">
        {/* Left Control Panel (5 cols) */}
        <div className="flex flex-col gap-[17.1px] bg-[#08111F] px-[28px] py-[32px] lg:col-span-5 xl:px-[32px] xl:py-[36px]">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
            {"A record that\nexplains itself"}
          </h2>
          <p className="pb-[8.9px] text-[16px] font-normal leading-[26px] text-[#D6D3DA] xl:text-[18px] xl:leading-[29px]">
            <span className="lg:block lg:whitespace-nowrap">
              Good evidence answers simple questions: where
            </span>{" "}
            <span className="lg:block lg:whitespace-nowrap">
              from, when, who, and under which rules.
            </span>{" "}
            <span className="lg:block lg:whitespace-nowrap">
              Corrections are added as a new version, so the
            </span>{" "}
            <span className="lg:block lg:whitespace-nowrap">
              first entry is never lost.
            </span>
          </p>

          <div
            role="group"
            aria-label="Choose a version of the record"
            className="inline-flex w-fit flex-wrap border border-[#B4965A]"
          >
            {EVIDENCE_VERSIONS.map((ver) => {
              const isSelected = ver.id === selectedVersion;
              return (
                <button
                  key={ver.id}
                  type="button"
                  suppressHydrationWarning
                  onClick={() => setSelectedVersion(ver.id)}
                  className={`cursor-pointer px-[20px] pt-[10.4px] pb-[11.6px] text-[17px] font-semibold leading-[1.6] transition-colors ${
                    isSelected
                      ? "bg-[#B4965A] text-[#08111F]"
                      : "bg-transparent text-white hover:bg-white/10"
                  }`}
                >
                  {ver.buttonLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Record Table Card (7 cols) */}
        <div className="flex flex-col border-t-[6px] border-[#B4965A] bg-[#F7F8F3] lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-[12px] border-b border-[#C9CEC4] px-[24px] py-[18px] sm:px-[28px]">
            <span className="text-[18px] font-semibold leading-[1.6] text-[#34243D]">
              {activeRecord.heading}
            </span>
            <span className="inline-flex items-center rounded-[2px] border border-[#B4965A] bg-white px-[10px] py-[5px] text-[13px] font-semibold leading-[1.3] text-[#5E4A20]">
              {activeRecord.badge}
            </span>
          </div>

          <dl className="flex flex-col">
            {activeRecord.rows.map((row) => (
              <div
                key={row.term}
                className="flex flex-col gap-[6px] border-b border-[#DDE1D8] px-[24px] pt-[12px] pb-[13px] sm:flex-row sm:gap-[20px] sm:px-[28px]"
              >
                <dt className="w-full shrink-0 text-[17px] font-semibold leading-[1.6] text-[#34243D] sm:w-[150px]">
                  {row.term}
                </dt>
                <dd className="flex flex-col">
                  <span className="text-[17px] font-semibold leading-[1.6] text-[#1F2925]">
                    {row.value}
                  </span>
                  <span className="text-[15px] font-normal leading-[24px] text-[#4E5854]">
                    {row.hint}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <p className="px-[24px] pt-[16px] pb-[20px] text-[13.5px] font-normal leading-[22.5px] text-[#1F2925] sm:px-[28px] lg:whitespace-pre-line xl:text-[15px]">
            {activeRecord.footerNote}
          </p>
        </div>
      </div>
    </section>
  );
}

export function OneGatewaySection() {
  return (
    <section
      id="gateway"
      className="w-full scroll-mt-[84px] bg-[#E8EEE7] px-0 py-[96px]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-[24px] px-[20px] pb-[44px] lg:grid-cols-2 lg:gap-[64px] lg:px-[60px]">
        <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
          {"One gateway in, one\nclear way through"}
        </h2>
        <p className="text-[16.5px] font-normal leading-[28px] text-[#4E5854] lg:whitespace-pre-line xl:text-[19px] xl:leading-[30.4px]">
          {
            "Systems speak different languages. A gateway would check each\nmessage, translate it and send it on. No interface or connector has\nbeen deployed or claimed."
          }
        </p>
      </div>

      <figure className="relative h-[360px] w-full overflow-hidden sm:h-[619px]">
        <Image
          src="/images/transaction-enablement-infrastructure/gateway-arch.webp"
          alt="A natural stone arch rising from the sea, open in the middle"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </figure>

      <div className="relative z-10 mx-auto -mt-[56px] max-w-[1440px] px-[20px] lg:px-[60px]">
        <div className="grid grid-cols-1 gap-[20px] md:grid-cols-3">
          {GATEWAY_CARDS.map((card) => (
            <article key={card.title} className="flex flex-col bg-white">
              <figure className="relative h-[190px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 426px"
                  className="object-cover"
                />
              </figure>
              <div className="flex flex-col px-[26px] py-[28px]">
                <span className="inline-flex w-fit items-center rounded-[2px] border border-[#B4965A] bg-white px-[10px] py-[5px] text-[16px] font-semibold leading-[1.3] text-[#4E5854]">
                  {card.status}
                </span>
                <h3 className="pt-[12px] text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
                  {card.title}
                </h3>
                <p className="pt-[5px] text-[14.5px] font-normal leading-[1.6] text-[#4E5854] lg:whitespace-pre-line xl:text-[16px]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
