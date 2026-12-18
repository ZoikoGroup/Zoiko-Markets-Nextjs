"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CRITERIA } from "./data";
import { SectionContainer } from "./ui";

export function CriteriaIndexSection() {
  return (
    <section
      id="criteria-index"
      className="scroll-mt-24 bg-[#34243D] py-14 lg:pb-[64px] lg:pt-[56px]"
    >
      <SectionContainer>
        <div className="flex flex-col gap-6">
          {/* Header row */}
          <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-[minmax(0,564px)_1fr] lg:gap-6">
            <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[32px] sm:leading-[36.8px]">
              The eight criteria, exactly as published
            </h2>
            <p className="text-[15px] leading-[24px] text-white/72">
              Each question comes from Zoiko Markets’ About page. Select one to
              read what it means.
            </p>
          </div>

          {/* 4x2 Criteria grid */}
          <ol className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
            {CRITERIA.map((c) => (
              <li key={c.id} className="flex">
                <a
                  href={`#${c.id}`}
                  className="group flex w-full items-start gap-[14px] rounded-[16px] border border-white/[0.14] bg-white/[0.07] p-[14px] transition-colors hover:border-[#D7C08F]/60 hover:bg-white/[0.12]"
                >
                  <div className="relative h-[64px] w-[64px] shrink-0 overflow-hidden rounded-[12px]">
                    <Image
                      src={c.thumbImage}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-[2.3px]">
                    <span className="text-[12px] font-bold leading-[1.6] tracking-[0.1em] text-[#D7C08F]">
                      {c.number}
                    </span>
                    <strong className="text-[16px] font-bold leading-[1.25] text-white">
                      {c.title}
                    </strong>
                    <p className="text-[13px] leading-[18.84px] text-white/72">
                      {c.shortQuestion}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </SectionContainer>
    </section>
  );
}

const NAV_LINKS = [
  ...CRITERIA.map((c) => ({ id: c.id, label: c.navLabel, isFaq: false })),
  { id: "evaluation-philosophy", label: "How we decide", isFaq: false },
  { id: "faqs", label: "FAQs", isFaq: true },
];

export function CriteriaNavBar() {
  const [activeId, setActiveId] = useState<string>("criterion-01");

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Criteria on this page"
      className="sticky top-[80px] z-30 border-b border-[#E7E1E9] bg-[#FBF9F5]/95 backdrop-blur-[10px]"
    >
      <SectionContainer>
        <div className="flex items-center gap-4 py-[10px]">
          <span className="shrink-0 text-[12px] font-bold uppercase tracking-[0.12em] text-[#7A6230]">
            Criteria
          </span>
          <ul className="flex items-center gap-1.5 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    className={
                      item.isFaq
                        ? "inline-flex items-center rounded-full bg-[#34243D] px-[13px] py-[7px] text-[13.5px] font-medium leading-[1.6] text-white transition-colors hover:bg-[#1E1226]"
                        : `inline-flex items-center rounded-full px-[13px] py-[7px] text-[13.5px] font-medium leading-[1.6] transition-colors ${
                            isActive
                              ? "bg-[#34243D]/10 font-semibold text-[#34243D]"
                              : "text-[#4B4452] hover:bg-[#34243D]/5 hover:text-[#1D1722]"
                          }`
                    }
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </SectionContainer>
    </nav>
  );
}
