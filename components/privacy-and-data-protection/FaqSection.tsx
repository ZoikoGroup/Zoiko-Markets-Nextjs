"use client";

import { useState } from "react";
import Image from "next/image";
import { FAQ_ITEMS, SECTION_ASSETS } from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    FAQ_ITEMS.forEach((item, index) => {
      if (item.defaultOpen) initial[index] = true;
    });
    return initial;
  });

  const toggleItem = (index: number) => {
    setOpenIndices((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  return (
    <section aria-labelledby="privacy-faq-heading" className="bg-white py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[72px]">
          {/* Left Sticky Header + Image */}
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>FAQs</EyebrowRow>
            <h2
              id="privacy-faq-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Privacy, answered plainly
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              General answers, not legal advice. The applicable notice always
              takes priority.
            </p>
            <div className="relative mt-[17px] h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[376px]">
              <Image
                src={SECTION_ASSETS.faqSofa}
                alt="A teal sofa with cushions in a calm living room"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right Accordion */}
          <div className="flex flex-col gap-[12px]">
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = Boolean(openIndices[index]);
              return (
                <div
                  key={item.question}
                  className={
                    isOpen
                      ? "rounded-[14px] border border-[#DDD3E3] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                      : "rounded-[14px] border border-[#E7E1E9] bg-white"
                  }
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(index)}
                    className="flex w-full items-center justify-between gap-[16px] px-[24px] py-[15px] text-left"
                  >
                    <span className="text-[17px] font-semibold leading-[1.6] text-[#1D1722]">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[17px] bg-[#34243D]">
                        <SvgIcon src={SECTION_ASSETS.faqOpenIcon} size={26} />
                      </span>
                    ) : (
                      <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#F7F3F8]">
                        <SvgIcon src={SECTION_ASSETS.faqClosedIcon} size={18} />
                      </span>
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-[24px] pb-[22px]">
                      <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
