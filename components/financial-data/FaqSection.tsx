"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { FD_FAQS, IMAGES } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow } from "./ui";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
          <FdEyebrow>FAQs</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"Financial Data,\nanswered"}
          </h2>
          <p className="pt-[1.9px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px]">
            Short distinctions on rights, provenance and availability.
          </p>

          <div className="relative mt-[16.9px] h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[359.54px]">
            <Image
              src={`${IMAGES}/faq-desk.webp`}
              alt="A laptop on a bright desk beside a plant and a glass of juice"
              fill
              sizes="(min-width: 1024px) 480px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[12px]">
          {FD_FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            const panelId = `${baseId}-faq-${i}`;
            return (
              <div
                key={faq.question}
                className={cn(
                  "rounded-[14px] border border-[#DDD3E3] bg-white transition-shadow",
                  isOpen && "shadow-[0_16px_36px_-24px_rgba(52,36,61,0.45)]"
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex min-h-[78px] w-full items-center justify-between gap-4 px-[24px] py-[18px] text-left text-[17px] font-semibold leading-[1.6] text-[#1D1722]"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={cn(
                        "flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-all duration-300",
                        isOpen
                          ? "rotate-45 bg-[#34243D] text-white"
                          : "bg-[#F7F3F8] text-[#34243D]"
                      )}
                    >
                      <FdIcon name="plus" className="h-[18px] w-[18px]" />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="px-[24px] pb-[22.69px] text-[15.5px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
                      {faq.answer}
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
