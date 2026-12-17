import React from "react";

interface SectionBandHeaderProps {
  num: string;
  title: string;
  subtitle: string;
  tag: string;
  theme?: "light" | "dark";
}

export function SectionBandHeader({
  num,
  title,
  subtitle,
  tag,
  theme = "light",
}: SectionBandHeaderProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-[90px_1fr_auto] border ${
        isDark
          ? "bg-[#08111F] border-[#B4965A]/55"
          : "bg-white border-[#1F2925]"
      }`}
    >
      <div className="px-[20px] py-[14px] flex flex-col justify-center gap-[2px]">
        <span
          className={`text-[10px] font-semibold tracking-[0.16em] uppercase leading-none ${
            isDark ? "text-[#B4965A]" : "text-[#8A6E35]"
          }`}
        >
          SHEET
        </span>
        <span
          className={`text-[28px] font-medium tracking-[-0.03em] leading-none ${
            isDark ? "text-white" : "text-[#1F2925]"
          }`}
        >
          {num}
        </span>
      </div>

      <div
        className={`px-[20px] py-[14px] border-t lg:border-t-0 lg:border-l flex flex-col gap-[5px] ${
          isDark ? "border-[#B4965A]/55" : "border-[#1F2925]"
        }`}
      >
        <h2
          className={`text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] leading-[1.15] ${
            isDark ? "text-white" : "text-[#1F2925]"
          }`}
        >
          {title}
        </h2>
        <p
          className={`text-[15.5px] leading-[24.8px] ${
            isDark ? "text-[#AEB7C2]" : "text-[#5F6863]"
          }`}
        >
          {subtitle}
        </p>
      </div>

      <div
        className={`px-[20px] py-[16px] lg:py-[43px] border-t lg:border-t-0 lg:border-l flex items-center ${
          isDark ? "border-[#B4965A]/55" : "border-[#1F2925]"
        }`}
      >
        <span
          className={`text-[11px] font-semibold tracking-[0.16em] uppercase whitespace-pre-line ${
            isDark ? "text-[#AEB7C2]" : "text-[#5F6863]"
          }`}
        >
          {tag}
        </span>
      </div>
    </div>
  );
}
