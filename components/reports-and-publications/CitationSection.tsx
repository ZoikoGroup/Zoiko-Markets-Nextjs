"use client";

import { useState } from "react";
import Image from "next/image";
import { CITATION_NOTES, SECTION_ASSETS } from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

const CITATION_STRING =
  "Zoiko Markets Inc. (Year). Title (Version x.y). Stable URL";

export function CitationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CITATION_STRING);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="citation"
      aria-labelledby="citation-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[64px]">
          <div className="relative h-[400px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[531px]">
            <Image
              src={SECTION_ASSETS.citationDesk}
              alt="A laptop, glasses, a phone and a cup of coffee on a white desk, seen from above"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Citation and metadata</EyebrowRow>
            <h2
              id="citation-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Cite publications with confidence
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Every published record will carry the details you need for an
              accurate reference.
            </p>

            {/* Citation Pattern Box */}
            <div className="mt-[6px] overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-[12px] border-b border-[#E7E1E9] bg-[#FBF9F5] py-[10px] pr-[10px] pl-[18px]">
                <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                  Citation pattern
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-[8px] rounded-full border border-[#34243D] bg-white px-[16px] py-[9px] text-[14px] font-semibold leading-[22.4px] text-[#34243D] transition hover:bg-[#F7F3F8]"
                >
                  <SvgIcon src={SECTION_ASSETS.copyPatternIcon} size={16} />
                  {copied ? "Copied" : "Copy pattern"}
                </button>
              </div>
              <div className="p-[18px]">
                <p className="text-[16.5px] leading-[1.6] text-[#1D1722]">
                  Zoiko Markets Inc. (Year). <em>Title</em> (Version x.y).
                  Stable URL
                </p>
              </div>
            </div>

            <ul className="flex flex-col gap-[10px] pt-[3px]">
              {CITATION_NOTES.map((note) => (
                <li key={note.text} className="flex items-start gap-[12px]">
                  <span className="mt-[2px] flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#F7F3F8]">
                    <SvgIcon src={note.icon} size={14} />
                  </span>
                  <span className="text-[15px] leading-[24px] text-[#1D1722]">
                    {note.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
