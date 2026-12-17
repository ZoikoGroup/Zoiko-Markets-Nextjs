import React from "react";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  theme?: "light" | "dark";
  dots?: string[];
}

export function SectionHeader({
  index,
  label,
  title,
  lead,
  theme = "light",
  dots = [],
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-[14px]">
        <span
          className={`inline-flex items-center px-[8px] py-[3px] text-[13px] font-medium tracking-[0.06em] uppercase border-[0.8px] ${
            isDark
              ? "text-white border-white/40"
              : "text-[#1F2925] border-[#1F2925]"
          }`}
        >
          {index}
        </span>

        <span
          className={`text-[11.5px] font-semibold tracking-[0.18em] uppercase ${
            isDark ? "text-[#B4965A]" : "text-[#8A6E35]"
          }`}
        >
          {label}
        </span>

        {dots.length > 0 && (
          <span className="inline-flex items-center gap-[6px]" aria-hidden="true">
            {dots.map((hex, i) => (
              <span
                key={i}
                className="w-[10px] h-[10px] rounded-full inline-block"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
        )}
      </div>

      <h2
        className={`pt-[14px] text-[34px] sm:text-[44px] font-medium leading-[1.12] tracking-[-0.035em] max-w-[820px] ${
          isDark ? "text-white" : "text-[#1F2925]"
        }`}
      >
        {title}
      </h2>

      {lead && (
        <p
          className={`pt-[12px] text-[16.5px] leading-[27.23px] font-normal max-w-[720px] ${
            isDark ? "text-[#AEB7C2]" : "text-[#5F6863]"
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
