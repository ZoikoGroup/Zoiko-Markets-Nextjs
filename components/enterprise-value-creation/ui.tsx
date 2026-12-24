import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function EvContainer({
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

export function EvEyebrow({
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

export function EvSvgIcon({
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

export type EvPillTone = "lavender" | "lavender-white" | "gray";

const EV_PILL_STYLES: Record<
  EvPillTone,
  { wrap: string; dot: string; text: string }
> = {
  lavender: {
    wrap: "border-[#D9D1EF] bg-[#ECE8F6]",
    dot: "bg-[#4A3A78]",
    text: "text-[#4A3A78]",
  },
  "lavender-white": {
    wrap: "border-[#D9D1EF] bg-white",
    dot: "bg-[#4A3A78]",
    text: "text-[#4A3A78]",
  },
  gray: {
    wrap: "border-[#E7E1E9] bg-[#ECECEE]",
    dot: "border-2 border-[#4F4C55] bg-transparent",
    text: "text-[#4F4C55]",
  },
};

export function EvStatusPill({
  label,
  tone,
  className,
}: {
  label: string;
  tone: EvPillTone;
  className?: string;
}) {
  const s = EV_PILL_STYLES[tone];
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-[7px] rounded-full border px-[12px] py-[5px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em]",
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
