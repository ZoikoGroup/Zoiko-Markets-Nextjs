"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { CAPABILITY_AREAS, SSI_ASSETS } from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function CapabilityDirectorySection() {
  return (
    <section
      id="capability-directory"
      aria-labelledby="dr-h"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={SSI_ASSETS.directoryBg}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: [
            "radial-gradient(circle at 50% 0%, rgba(107, 74, 125, 0.50) 0%, rgba(107, 74, 125, 0) 70%)",
            "linear-gradient(180deg, rgba(21, 12, 27, 0.80) 0%, rgba(21, 12, 27, 0.90) 100%)",
          ].join(", "),
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow tone="straw" centered>
            Shared capability directory
          </EyebrowRow>
          <h2
            id="dr-h"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            Seven capability areas
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/75">
            A taxonomy, not a service catalogue. Every area is a strategic
            capability; none is claimed as verified available.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_AREAS.map((area) => (
            <li key={area.id}>
              <a
                href={`#${area.id}`}
                className="relative flex h-full min-h-[187px] flex-col gap-[5px] rounded-[20px] border border-white/15 bg-white/7 p-[22px] backdrop-blur-[8px] transition hover:border-white/30 hover:bg-white/12"
              >
                <span className="absolute right-[22px] top-[19px] text-[13px] font-bold leading-[1.6] tracking-[0.08em] text-white/40">
                  {area.num}
                </span>
                <span className="mb-[8px] flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-[#B4965A]">
                  <SvgIcon src={area.directoryIcon} size={24} />
                </span>
                <strong className="text-[19px] font-bold leading-[1.6] text-white">
                  {area.shortLabel}
                </strong>
                <span className="text-[14px] leading-[22.4px] text-white/75">
                  {area.directoryDescription}
                </span>
              </a>
            </li>
          ))}

          <li className="flex min-h-[187px] flex-col justify-center gap-[10px] rounded-[20px] border border-dashed border-[#D7C08F]/50 px-[22px] py-[28px]">
            <StatusPill label="Strategic capability" tone="green" />
            <p className="text-[14.5px] leading-[23.2px] text-white/85">
              Use is optional and fit-reviewed. Nothing here is compulsory.
            </p>
          </li>
        </ul>
      </PageContainer>
    </section>
  );
}

export function SevenCapabilityAreasSection() {
  const [activeId, setActiveId] = useState<string>(CAPABILITY_AREAS[6].id);

  return (
    <section
      aria-label="Seven capability areas in depth"
      className="bg-white pb-[112px]"
    >
      {/* Tab Strip */}
      <div className="mb-[56px] border-b border-[#E7E1E9] bg-white/94 backdrop-blur-[10px]">
        <PageContainer>
          <ul className="flex flex-wrap items-center justify-center gap-[6px] py-[10px]">
            {CAPABILITY_AREAS.map((area) => {
              const isActive = activeId === area.id;
              return (
                <li key={area.id}>
                  <a
                    href={`#${area.id}`}
                    onClick={() => setActiveId(area.id)}
                    className={cn(
                      "inline-flex items-center rounded-full px-[16px] py-[8px] text-[14.5px] font-medium leading-[1.6] transition",
                      isActive
                        ? "bg-[#34243D] text-white"
                        : "text-[#4B4452] hover:bg-[#F7F3F8] hover:text-[#1D1722]"
                    )}
                  >
                    {area.shortLabel}
                  </a>
                </li>
              );
            })}
          </ul>
        </PageContainer>
      </div>

      {/* 7 Alternating Deep-Dive Rows */}
      <PageContainer>
        <div className="flex flex-col gap-[28px]">
          {CAPABILITY_AREAS.map((area) => (
            <article
              key={area.id}
              id={area.id}
              className="grid grid-cols-1 items-center gap-[32px] lg:grid-cols-[1.05fr_1fr] lg:gap-[56px]"
            >
              <div
                className={cn(
                  "relative h-[280px] overflow-hidden rounded-[24px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[360px]",
                  !area.imageFirst && "lg:order-2"
                )}
              >
                <Image
                  src={area.image}
                  alt={area.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 590px"
                  className="object-cover"
                />
                <span
                  className="absolute bottom-[10px] left-[20px] text-[64px] font-extrabold leading-none tracking-[-0.05em] text-transparent sm:text-[84px]"
                  style={{ WebkitTextStroke: "2px rgba(255, 255, 255, 0.9)" }}
                >
                  {area.num}
                </span>
              </div>

              <div
                className={cn(
                  "flex flex-col gap-[11px]",
                  !area.imageFirst && "lg:order-1"
                )}
              >
                <div className="flex items-center gap-[10px]">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
                    <SvgIcon src={area.icon} size={20} />
                  </span>
                  <span className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                    {area.eyebrow}
                  </span>
                </div>

                <h3 className="text-[26px] font-semibold leading-[1.3] tracking-[-0.025em] text-[#1D1722] sm:text-[30px]">
                  {area.title}
                </h3>

                <ul className="flex flex-col gap-[7px]">
                  {area.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-[10px] text-[16px] leading-[1.6] text-[#1D1722]"
                    >
                      <span className="mt-[4px] flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#F7F3F8]">
                        <SvgIcon src={SSI_ASSETS.capCheck} size={12} />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-[5px] flex items-start gap-[10px] rounded-[12px] border border-[#E9DBB9] bg-[#FDF6E7] px-[16px] py-[13px]">
                  <span className="mt-[2px] shrink-0">
                    <SvgIcon src={SSI_ASSETS.capWarning} size={18} />
                  </span>
                  <p className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                    {area.boundary}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
