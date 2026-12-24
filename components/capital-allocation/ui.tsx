import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function PageContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1280px] px-5 sm:px-[40px]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function EyebrowRow({
  children,
  tone = "gold",
  centered = false,
  className,
}: {
  children: ReactNode;
  tone?: "gold" | "straw";
  centered?: boolean;
  className?: string;
}) {
  const textColor = tone === "straw" ? "text-[#D7C08F]" : "text-[#7A6230]";

  return (
    <div
      className={cn(
        "flex items-center gap-[10px]",
        centered ? "justify-center" : "",
        className
      )}
    >
      <span
        aria-hidden="true"
        className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
      />
      <span
        className={cn(
          "text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em]",
          textColor
        )}
      >
        {children}
      </span>
      {centered && (
        <span
          aria-hidden="true"
          className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
        />
      )}
    </div>
  );
}

export function SvgIcon({
  src,
  size = 18,
  className,
}: {
  src: string;
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className={cn("shrink-0", className)}
    />
  );
}

export type StatusPillTone = "green" | "lavender" | "gray";

const PILL_STYLES: Record<
  StatusPillTone,
  { wrap: string; dot: string; text: string }
> = {
  green: {
    wrap: "border-[#C5E5D2] bg-[#E3F3EA]",
    dot: "bg-[#1F6A43]",
    text: "text-[#1F6A43]",
  },
  lavender: {
    wrap: "border-[#D9D1EF] bg-[#ECE8F6]",
    dot: "bg-[#4A3A78]",
    text: "text-[#4A3A78]",
  },
  gray: {
    wrap: "border-[#DCDBE0] bg-[#ECECEE]",
    dot: "border-2 border-[#4F4C55] bg-transparent",
    text: "text-[#4F4C55]",
  },
};

export function StatusPill({
  label,
  tone,
  className,
}: {
  label: string;
  tone: StatusPillTone;
  className?: string;
}) {
  const s = PILL_STYLES[tone];
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-[7px] rounded-full border px-[13px] py-[5px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em]",
        s.wrap,
        s.text,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "shrink-0 rounded-full",
          tone === "gray" ? "h-[8px] w-[8px]" : "h-[7px] w-[7px]",
          s.dot
        )}
      />
      <span>{label}</span>
    </span>
  );
}
