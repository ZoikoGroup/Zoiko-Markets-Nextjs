import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function SectionContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10", className)}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "light",
  centered = false,
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  centered?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-[10px]",
        centered && "justify-center",
        className
      )}
    >
      <span aria-hidden="true" className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
      <span
        className={cn(
          "text-[13px] font-semibold uppercase tracking-[0.14em] leading-[1.6]",
          tone === "dark" ? "text-[#D7C08F]" : "text-[#7A6230]"
        )}
      >
        {children}
      </span>
      {centered && (
        <span aria-hidden="true" className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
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

export function StatusPill({
  label,
  tone,
  className,
}: {
  label: string;
  tone: "purple" | "green" | "gray";
  className?: string;
}) {
  const styles = {
    purple: {
      wrapper: "bg-[#ECE8F6] border-[#D9D1EF] text-[#4A3A78]",
      dot: "h-[7px] w-[7px] rounded-full bg-[#4A3A78]",
    },
    green: {
      wrapper: "bg-[#E3F3EA] border-[#C5E5D2] text-[#1F6A43]",
      dot: "h-[7px] w-[7px] rounded-full bg-[#1F6A43]",
    },
    gray: {
      wrapper: "bg-[#ECECEE] border-[#DCDBE0] text-[#4F4C55]",
      dot: "h-[8px] w-[8px] rounded-full border-2 border-[#4F4C55]",
    },
  }[tone];

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-[7px] rounded-full border px-[13px] py-[5px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em]",
        styles.wrapper,
        className
      )}
    >
      <span aria-hidden="true" className={cn("shrink-0", styles.dot)} />
      {label}
    </span>
  );
}

export function CriterionNoteBox({
  iconSrc,
  text,
  variant = "light",
}: {
  iconSrc: string;
  text: string;
  variant?: "light" | "dark";
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-[10px] rounded-[12px] border px-[14px] py-[12px] text-[14px] leading-[22.4px] text-[#1D1722]",
        variant === "dark"
          ? "border-transparent bg-white/95"
          : "border-[#F0DFB8] bg-[#FFFAF0]"
      )}
    >
      <div className="mt-[2px] shrink-0">
        <SvgIcon src={iconSrc} size={18} />
      </div>
      <p>{text}</p>
    </div>
  );
}
