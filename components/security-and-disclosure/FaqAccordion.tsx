"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "./data";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col gap-[8px]">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-[14px] border border-[#E7E1E9] bg-[#FBF9F5]"
          >
            <button
              type="button"
              suppressHydrationWarning
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="relative flex w-full cursor-pointer items-center py-[13px] pr-[52px] pl-[18px] text-left"
            >
              <span className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="absolute top-[13px] right-[16px] flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#34243D] text-[16px] font-bold leading-none text-white transition-transform"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>

            {isOpen && (
              <div className="border-t border-[#E7E1E9] px-[18px] py-[14px] text-[15.5px] leading-[1.65] text-[#4B4452]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
