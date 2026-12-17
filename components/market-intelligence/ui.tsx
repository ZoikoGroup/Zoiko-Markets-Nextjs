import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { MiIcon } from "./icons";

/** Page-standard 1280px outer / 1200px inner container matching Figma 80px+40px horizontal gutters. */
export function MiContainer({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1280px] xl:px-[40px]", className)}>{children}</div>;
}

/** Eyebrow bar: 28x2 #B4965A rectangle + uppercase tracked label. */
export function MiEyebrow({
  children,
  tone = "light",
  centered = false,
  size = "default",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  centered?: boolean;
  size?: "default" | "lg";
  className?: string;
}) {
  const bar = <span aria-hidden className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />;
  return (
    <div
      className={cn(
        "flex items-center gap-[10px] font-semibold uppercase leading-[1.6] tracking-[0.14em]",
        size === "lg" ? "text-[17px]" : "text-[13px]",
        tone === "dark" ? "text-[#D7C08F]" : "text-[#7A6230]",
        centered && "justify-center",
        className
      )}
    >
      {bar}
      <span>{children}</span>
      {centered ? bar : null}
    </div>
  );
}

export type PillVariant = "amber" | "purple" | "blue" | "green" | "neutral";

const PILL_STYLES: Record<
  PillVariant,
  { wrap: string; dot: string; text: string }
> = {
  amber: {
    wrap: "bg-[#F5ECD9] border-[#E9D7B0]",
    dot: "bg-[#6E5524] rounded-[3.5px] h-[7px] w-[7px]",
    text: "text-[#6E5524]",
  },
  purple: {
    wrap: "bg-[#ECE8F6] border-[#D9D1EF]",
    dot: "bg-[#4A3A78] rounded-[3.5px] h-[7px] w-[7px]",
    text: "text-[#4A3A78]",
  },
  blue: {
    wrap: "bg-[#E7EEFA] border-[#CDDBF3]",
    dot: "bg-[#2C4F86] rounded-[3.5px] h-[7px] w-[7px]",
    text: "text-[#2C4F86]",
  },
  green: {
    wrap: "bg-[#E3F3EA] border-[#C5E5D2]",
    dot: "bg-[#1F6A43] rounded-[3.5px] h-[7px] w-[7px]",
    text: "text-[#1F6A43]",
  },
  neutral: {
    wrap: "bg-[#ECECEE] border-[#DCDBE0]",
    dot: "border-2 border-[#4F4C55] rounded-[4px] h-[8px] w-[8px]",
    text: "text-[#4F4C55]",
  },
};

export function StatusPill({
  label,
  variant = "neutral",
  className,
}: {
  label: string;
  variant?: PillVariant;
  className?: string;
}) {
  const s = PILL_STYLES[variant];
  return (
    <span
      className={cn(
        "inline-flex h-[28.25px] w-fit items-center gap-[7px] whitespace-nowrap rounded-full border px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em]",
        s.wrap,
        className
      )}
    >
      <span aria-hidden className={cn("shrink-0", s.dot)} />
      <span className={s.text}>{label}</span>
    </span>
  );
}

/** Dashed gold status pill for unestablished dark capability cards. */
export function DashedLimitPill({ label }: { label: string }) {
  return (
    <span className="inline-flex w-fit items-center rounded-full border border-dashed border-white/45 px-[11px] py-[4px] text-[12.5px] font-semibold leading-[1.6] text-white">
      {label}
    </span>
  );
}

/** Gold warning badge pill ("Illustrative example..."). */
export function GoldExamplePill({ label, useWarnIcon = true }: { label: string; useWarnIcon?: boolean }) {
  return (
    <span className="inline-flex w-fit items-center gap-[8px] rounded-full bg-[#B4965A] px-[14px] py-[7px]">
      {useWarnIcon ? (
        <MiIcon name="triangleWarn" className="h-[15px] w-[15px] shrink-0 text-[#150C1B]" />
      ) : (
        <MiIcon name="info" className="h-[16px] w-[16px] shrink-0 text-[#150C1B]" />
      )}
      <span className="text-[13px] font-bold leading-[1.6] text-[#150C1B]">{label}</span>
    </span>
  );
}
