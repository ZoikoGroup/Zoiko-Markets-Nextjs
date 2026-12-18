import React from "react";

export function LinesText({ text }: { text: string }) {
  const parts = text.split("\n");
  return (
    <>
      {parts.map((part, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <br />}
          {part}
        </React.Fragment>
      ))}
    </>
  );
}

export function SectionEyebrow({
  label,
  dark = false,
  centered = false,
}: {
  label: string;
  dark?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`inline-flex items-center gap-[10px] ${centered ? "justify-center" : ""}`}>
      <span className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
      <span
        className={`text-[13px] font-semibold leading-[1.6] tracking-[0.14em] uppercase ${
          dark ? "text-[#D7C08F]" : "text-[#7A6230]"
        }`}
      >
        {label}
      </span>
      {centered && <span className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />}
    </div>
  );
}

export function StatusPill({
  label,
  tone,
  strikethrough = false,
}: {
  label: string;
  tone: "gold" | "lilac" | "neutral" | "blue" | "green";
  strikethrough?: boolean;
}) {
  const styles = {
    gold: {
      box: "bg-[#F5ECD9] border-[#E9D7B0] text-[#6E5524]",
      dot: "w-[7px] h-[7px] rounded-[3.5px] bg-[#6E5524]",
    },
    lilac: {
      box: "bg-[#ECE8F6] border-[#D9D1EF] text-[#4A3A78]",
      dot: "w-[7px] h-[7px] rounded-[3.5px] bg-[#4A3A78]",
    },
    neutral: {
      box: "bg-[#ECECEE] border-[#DCDBE0] text-[#4F4C55]",
      dot: "w-[8px] h-[8px] rounded-[4px] border-2 border-[#4F4C55]",
    },
    blue: {
      box: "bg-[#E7EEFA] border-[#CDDBF3] text-[#2C4F86]",
      dot: "w-[7px] h-[7px] rounded-[3.5px] bg-[#2C4F86]",
    },
    green: {
      box: "bg-[#E3F3EA] border-[#C5E5D2] text-[#1F6A43]",
      dot: "w-[7px] h-[7px] rounded-[3.5px] bg-[#1F6A43]",
    },
  }[tone];

  return (
    <span
      className={`inline-flex h-[28.25px] items-center gap-[7px] rounded-full border px-[12px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] whitespace-nowrap ${
        styles.box
      } ${strikethrough ? "line-through" : ""}`}
    >
      <span className={`shrink-0 ${styles.dot}`} />
      <span>{label}</span>
    </span>
  );
}

export function SyntheticExampleBadge() {
  return (
    <span className="inline-flex h-[29.59px] items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] text-[12.5px] font-bold leading-[1.6] tracking-[0.02em] text-[#150C1B]">
      <span className="inline-flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold leading-none text-[#E9DBB9]">
        !
      </span>
      <span>Synthetic example</span>
    </span>
  );
}
