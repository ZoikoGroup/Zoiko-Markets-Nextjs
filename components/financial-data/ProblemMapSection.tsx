"use client";

import Image from "next/image";
import { useState } from "react";
import { IMAGES, PROBLEM_MAP_CARDS } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow } from "./ui";
import { cn } from "@/lib/utils";

export function ProblemMapSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative isolate overflow-hidden bg-[#150C1B] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <Image
        src={`${IMAGES}/problem-map-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-35"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.92) 0%, rgba(21, 12, 27, 0.7) 50%, rgba(21, 12, 27, 0.95) 100%)",
        }}
      />

      <FdContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col gap-[15px] pt-[6.11px]">
          <FdEyebrow tone="dark">Today&apos;s market-data friction</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
            Five ways the same fact ends up looking different
          </h2>
          <p className="max-w-[760px] pt-[1.89px] text-[17px] font-normal leading-[1.6] text-white/72 sm:text-[18px] lg:whitespace-pre-line">
            {
              "Each card shows a small synthetic example. Open it for the short explanation. No\nbenchmark or measured result is claimed."
            }
          </p>
        </div>

        <div className="grid gap-[16px] md:grid-cols-2 lg:grid-cols-6">
          {PROBLEM_MAP_CARDS.map((card, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={card.eyebrow}
                className={cn(
                  "rounded-[18px] border border-white/14 bg-white/7 backdrop-blur-[8px] transition-colors",
                  isOpen && "border-[#B4965A]/60 bg-white/10",
                  card.gridClass
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="relative flex min-h-[146.78px] w-full flex-col gap-[11px] px-[22px] pt-[22px] pb-[20px] text-left"
                >
                  <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.14em] text-[#D7C08F]">
                    {card.eyebrow}
                  </span>

                  <div className="flex flex-wrap items-center gap-[6px] pt-[1px]">
                    {card.chips.map((chip) => (
                      <code
                        key={chip}
                        className="rounded-[7px] bg-white/92 px-[9px] py-[4px] font-sans text-[13px] font-bold leading-[1.6] text-[#34243D]"
                      >
                        {chip}
                      </code>
                    ))}
                  </div>

                  <strong className="pr-[40px] text-[18px] font-bold leading-[1.6] text-white">
                    {card.title}
                  </strong>

                  <span
                    className={cn(
                      "absolute bottom-[20px] right-[20px] flex h-[30px] w-[30px] items-center justify-center rounded-[15px] bg-white/12 transition-transform duration-300",
                      isOpen && "rotate-45 bg-[#B4965A] text-[#150C1B]"
                    )}
                  >
                    <FdIcon
                      name="plus"
                      className={cn("h-[16px] w-[16px]", isOpen ? "text-[#150C1B]" : "text-[#D7C08F]")}
                    />
                  </span>
                </button>

                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-[22px] pb-[20px] text-[14.5px] font-normal leading-[23.2px] text-white/75">
                      {card.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </FdContainer>
    </section>
  );
}
