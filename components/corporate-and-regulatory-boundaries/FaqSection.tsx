"use client";

import Image from "next/image";
import { useState } from "react";
import { FAQ_ITEMS } from "./data";
import { FaqClosedIcon, FaqOpenIcon } from "./icons";

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(
    () => new Set([0, 1]),
  );

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section
      aria-labelledby="faq-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col items-start gap-[40px] px-[20px] pt-[40px] lg:flex-row lg:gap-[72px] lg:px-[40px]"
    >
      {/* Left Intro + Cafe Photo */}
      <div className="flex w-full flex-col gap-[15px] pt-[6px] lg:w-[479px] lg:shrink-0">
        <p className="inline-flex items-center gap-[10px]">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
          />
          <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
            FAQs
          </span>
        </p>

        <h2
          id="faq-h"
          className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
        >
          Short, factual answers
        </h2>

        <p className="text-[18px] leading-[1.6] text-[#6B6372]">
          <span className="xl:block xl:whitespace-nowrap">
            Corporate facts only. For legal questions about your
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            own situation, speak to your own adviser.
          </span>
        </p>

        <div className="pt-[17px]">
          <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[359px]">
            <Image
              src="/images/corporate-and-regulatory-boundaries/faq-cafe.webp"
              alt="A cup of coffee and a phone on a café table"
              fill
              sizes="(max-width: 1024px) 100vw, 479px"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Right Accordion List */}
      <div className="flex w-full min-w-0 flex-1 flex-col gap-[12px]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndices.has(idx);
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-[14px] border border-[#DDD3E3] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
            >
              <button
                type="button"
                suppressHydrationWarning
                onClick={() => toggleIndex(idx)}
                aria-expanded={isOpen}
                className="flex min-h-[78px] w-full cursor-pointer items-center justify-between gap-[16px] px-[24px] py-[16px] text-left"
              >
                <span className="text-[17px] font-semibold leading-[1.6] text-[#1D1722]">
                  {item.question}
                </span>

                {isOpen ? (
                  <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[17px] bg-[#34243D]">
                    <FaqOpenIcon />
                  </span>
                ) : (
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#F7F3F8]">
                    <FaqClosedIcon />
                  </span>
                )}
              </button>

              {isOpen && (
                <div className="px-[24px] pb-[22.7px]">
                  <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
                    {item.answerLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br className="hidden xl:inline" />}
                        {i > 0 ? ` ${line}` : line}
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
