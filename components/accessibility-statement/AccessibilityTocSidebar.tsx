"use client";

import { useEffect, useState } from "react";
import { TOC_ITEMS, UNDERLINE_LINK_CLASS } from "./data";
import { CopyLinkIcon, PrintIcon, TocChevronIcon } from "./icons";

export function AccessibilityTocSidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const [activeId, setActiveId] = useState<string>("commitment");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sections = TOC_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <aside
      aria-label="On this page"
      className="flex w-full shrink-0 flex-col gap-[20px] lg:sticky lg:top-[112px] lg:w-[240px] lg:self-start"
    >
      <div className="flex flex-col">
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex w-full cursor-pointer items-center justify-between py-[12px] text-left"
        >
          <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
            On this page
          </span>
          <TocChevronIcon
            className={`transition-transform ${isOpen ? "" : "rotate-180"}`}
          />
        </button>

        {isOpen && (
          <ol className="flex flex-col gap-[2px] border-l border-[#E7E1E9]">
            {TOC_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setActiveId(item.id)}
                    className={`-ml-[1px] block border-l-2 py-[7px] pl-[16px] text-[14px] leading-[1.4] transition-colors ${
                      isActive
                        ? "border-[#B4965A] font-semibold text-[#34243D]"
                        : "border-transparent font-normal text-[#6B6372] hover:text-[#1D1722]"
                    }`}
                  >
                    {item.label.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </a>
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col items-start gap-[6px]">
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => window.print()}
          className={`inline-flex h-[40px] cursor-pointer items-center gap-[9px] text-[14px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
        >
          <PrintIcon />
          <span>Print this page</span>
        </button>

        <button
          type="button"
          suppressHydrationWarning
          onClick={handleCopyLink}
          className={`inline-flex h-[40px] cursor-pointer items-center gap-[9px] text-[14px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
        >
          <CopyLinkIcon />
          <span>{copied ? "Link copied" : "Copy link"}</span>
        </button>
      </div>
    </aside>
  );
}
