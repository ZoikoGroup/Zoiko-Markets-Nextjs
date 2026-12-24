"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  CAPABILITY_CARDS,
  CONNECTIVITY_MATTERS,
  FIVE_GROUPS,
} from "./data";
import { GroupIcon, InfoIcon } from "./icons";

export function FiveGroupsHubSection() {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  return (
    <section
      id="how-it-could-work"
      className="w-full scroll-mt-[84px] bg-white px-[20px] pt-[96px] pb-[96px] lg:pt-[191px]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-[44px] px-[20px] lg:px-[40px]">
        <div className="flex flex-col gap-[17.2px]">
          <h2 className="max-w-[782px] text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
            Five groups rely on the same layer
          </h2>
          <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "Each has a different job, and each needs to trust what it receives. Select a group\nto see its part."
            }
          </p>
        </div>

        <div className="flex flex-col items-center gap-[48px] lg:flex-row lg:gap-[72px]">
          {/* Left 600x600 Hub Diagram */}
          <div className="flex w-full items-center justify-center lg:w-[54.55%] lg:px-[40px]">
            <div className="relative aspect-square w-full max-w-[600px]">
              {/* Dynamic spoke lines matching Figma hub-diagram.svg */}
              <svg
                viewBox="0 0 600 600"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {FIVE_GROUPS.map((group, idx) => {
                  const isActive = idx === selectedIndex;
                  return (
                    <line
                      key={group.id}
                      x1="300"
                      y1="300"
                      x2={group.cx}
                      y2={group.cy}
                      stroke={isActive ? "#7A602C" : "#B7B3AA"}
                      strokeWidth={isActive ? 5.4 : 2.1}
                      strokeDasharray={isActive ? undefined : "7 6"}
                    />
                  );
                })}
              </svg>

              {/* Center circle */}
              <div
                style={{ left: "35.5%", top: "35.5%", width: "29%", height: "29%" }}
                className="absolute z-10 flex items-center justify-center rounded-full bg-[#34243D] p-[12px] text-center"
              >
                <span className="text-[14px] font-semibold leading-[1.25] text-white sm:text-[16px]">
                  Connective layer
                </span>
              </div>

              {/* 5 Outer Circular Image Nodes */}
              {FIVE_GROUPS.map((group, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={group.id}
                    type="button"
                    suppressHydrationWarning
                    aria-label={group.title}
                    aria-pressed={isActive}
                    onClick={() => setSelectedIndex(idx)}
                    style={{
                      left: `${(group.x / 600) * 100}%`,
                      top: `${(group.y / 600) * 100}%`,
                      width: `${(186 / 600) * 100}%`,
                      height: `${(186 / 600) * 100}%`,
                    }}
                    className={`absolute z-10 cursor-pointer overflow-hidden rounded-full border-[5px] border-white transition-shadow duration-200 focus:outline-none ${
                      isActive
                        ? "shadow-[0_14px_34px_0_rgba(36,23,41,0.3),0_0_0_5px_#B4965A]"
                        : "shadow-[0_10px_26px_0_rgba(36,23,41,0.2)] hover:shadow-[0_12px_30px_0_rgba(36,23,41,0.28)]"
                    }`}
                  >
                    <Image
                      src={group.image}
                      alt={group.alt}
                      fill
                      sizes="186px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Group Selector List */}
          <div className="flex w-full flex-col gap-[20px] lg:flex-1">
            <ul className="flex flex-col border-t border-[#D5D9D0]">
              {FIVE_GROUPS.map((group, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <li key={group.id} className="border-b border-[#D5D9D0]">
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={() => setSelectedIndex(idx)}
                      aria-current={isActive ? "true" : undefined}
                      className={`flex w-full cursor-pointer items-start gap-[16px] px-[14px] py-[17px] text-left transition-colors ${
                        isActive ? "bg-[#E8EEE7]" : "bg-white hover:bg-[#F7F8F3]"
                      }`}
                    >
                      <span
                        className={`flex h-[44px] w-[44px] shrink-0 items-center justify-center transition-colors ${
                          isActive ? "bg-[#34243D]" : "bg-[#E8EEE7]"
                        }`}
                      >
                        <GroupIcon id={group.id} active={isActive} />
                      </span>
                      <span className="flex flex-col gap-[3px]">
                        <span className="text-[19px] font-semibold leading-[1.3] text-[#34243D]">
                          {group.title}
                        </span>
                        <span className="text-[16px] font-normal leading-[24px] text-[#4E5854] sm:whitespace-pre-line">
                          {group.description}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-start gap-[10px] pt-[2px]">
              <span className="mt-[2px] shrink-0">
                <InfoIcon stroke="#7A602C" />
              </span>
              <p className="text-[15px] font-normal leading-[22.5px] text-[#4E5854] sm:whitespace-pre-line">
                {
                  "Illustrative model — not a representation of a deployed Zoiko Markets\nservice. The lines show relationships in general, not real connections."
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ConnectivityMattersSection() {
  return (
    <section
      id="why-connectivity"
      className="w-full scroll-mt-[84px] bg-[#E8EEE7] px-[20px] pt-[95px] pb-[96px]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-[48px] px-[20px] lg:px-[40px]">
        <div className="flex flex-col gap-[17.2px]">
          <h2 className="max-w-[782px] text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
            Why connectivity matters
          </h2>
          <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "When the layer beneath is weak, people do the joining by hand. Four problems\nshow up again and again."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {CONNECTIVITY_MATTERS.map((card) => (
            <div
              key={card.title}
              className={card.offsetDown ? "lg:pt-[56px]" : ""}
            >
              <article className="flex flex-col bg-white pb-[56px]">
                <figure className="relative h-[230px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 315px"
                    className="object-cover"
                  />
                </figure>
                <div className="flex flex-col gap-[7.1px] px-[24px] pt-[22px] pb-[28px]">
                  <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
                    {card.title}
                  </h3>
                  <p className="text-[16px] font-normal leading-[1.6] text-[#4E5854] xl:whitespace-pre-line">
                    {card.description}
                  </p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilitiesSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1400px] flex-col gap-[44px] px-[20px] pt-[94.75px] pb-[96px] lg:px-[40px]">
      <div className="flex flex-col gap-[17px]">
        <h2 className="max-w-[782px] text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
          {"Where infrastructure\nbusinesses can help"}
        </h2>
        <p className="max-w-[743.14px] text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px]">
          These five categories describe opportunity areas. They are not a product list.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
        {CAPABILITY_CARDS.map((card) => (
          <article key={card.title} className="flex flex-col">
            <figure className="relative h-[270px] w-full overflow-hidden">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 424px"
                className="object-cover"
              />
            </figure>
            <div className="relative z-10 -mt-[52px] w-full max-w-[392px] bg-white px-[24px] pt-[28px] pb-[26px]">
              <span className="inline-flex items-center rounded-[2px] border border-[#B4965A] bg-white px-[10px] py-[5px] text-[16px] font-semibold leading-[24px] text-[#4E5854]">
                {card.status}
              </span>
              <h3 className="pt-[12px] text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-[#34243D]">
                {card.title}
              </h3>
              <p className="pt-[6px] text-[16px] font-normal leading-[24px] text-[#4E5854] xl:whitespace-pre-line">
                {card.description}
              </p>
            </div>
          </article>
        ))}

        {/* 6th dark highlight card */}
        <div className="flex min-h-[401.3px] flex-col justify-center bg-[#34243D] px-[32px] py-[40px]">
          <h3 className="text-[25px] font-semibold leading-[1.3] tracking-[-0.01em] text-white whitespace-pre-line">
            {"Why every card says\n“Proposed”"}
          </h3>
          <p className="mt-[14px] text-[17px] font-normal leading-[27.2px] text-[#F7F8F3] xl:whitespace-pre-line">
            {
              "No capability here has been verified as\navailable. If one is, its label will change and\nits evidence will be listed beside it."
            }
          </p>
          <a
            href="#the-focus"
            className="mt-[22px] inline-block py-[8px] text-[17px] font-semibold leading-[1.6] text-white underline underline-offset-4 hover:text-[#E3CB97]"
          >
            See what each status means
          </a>
        </div>
      </div>
    </section>
  );
}
