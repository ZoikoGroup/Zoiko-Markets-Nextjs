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

export type BadgeTone = "lilac" | "janna" | "gray" | "green";

export function StatusBadge({
  label,
  tone = "lilac",
  hollowDot = false,
  className,
}: {
  label: string;
  tone?: BadgeTone;
  hollowDot?: boolean;
  className?: string;
}) {
  const styles = {
    lilac: {
      box: "bg-[#ECE8F6] border-[#D9D1EF] text-[#4A3A78]",
      dot: "bg-[#4A3A78]",
    },
    janna: {
      box: "bg-[#F5ECD9] border-[#E9D7B0] text-[#6E5524]",
      dot: "bg-[#6E5524]",
    },
    gray: {
      box: "bg-[#ECECEE] border-[#DCDBE0] text-[#4F4C55]",
      dot: hollowDot ? "border-2 border-[#4F4C55]" : "bg-[#4F4C55]",
    },
    green: {
      box: "bg-[#E3F3EA] border-[#C5E5D2] text-[#1F6A43]",
      dot: "bg-[#1F6A43]",
    },
  }[tone];

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-[7px] rounded-full border px-[13px] py-[5px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em]",
        styles.box,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-[7px] w-[7px] shrink-0 rounded-full",
          styles.dot
        )}
      />
      {label}
    </span>
  );
}
