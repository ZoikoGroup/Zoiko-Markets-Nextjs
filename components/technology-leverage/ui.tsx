import type { ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { IMG_BASE } from "./data";

export function SectionContainer({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1240px] px-5 sm:px-8",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "gold",
  className,
}: {
  children: ReactNode;
  tone?: "gold" | "lightGold" | "plum";
  className?: string;
}) {
  const colorClass = {
    gold: "text-[#8A6E35]",
    lightGold: "text-[#B4965A]",
    plum: "text-[#34243D]",
  }[tone];

  return (
    <p
      className={cn(
        "text-[11.5px] font-semibold uppercase tracking-[0.18em]",
        colorClass,
        className
      )}
    >
      {children}
    </p>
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

export type ClaimStatus =
  | "published"
  | "proposed"
  | "verified"
  | "withdrawn"
  | "principle";

export function StatusPill({
  status,
  darkSurface = false,
  className,
}: {
  status: ClaimStatus;
  darkSurface?: boolean;
  className?: string;
}) {
  const config = {
    published: {
      label: "Published principle",
      box: "bg-[#F1ECF3] border-[#34243D] text-[#34243D]",
      dot: "bg-[#34243D]",
    },
    principle: {
      label: "Principle",
      box: "bg-[#F7F8F3]/[0.94] border-[#34243D] text-[#34243D]",
      dot: "bg-[#34243D]",
    },
    proposed: {
      label: "Proposed pattern",
      box: darkSurface
        ? "bg-[#F0C98A]/[0.08] border-[#F0C98A] text-[#F0C98A]"
        : "bg-[#FCF2E2] border-[#7A4B12] text-[#7A4B12]",
      dot: darkSurface ? "bg-[#F0C98A]" : "bg-[#7A4B12]",
    },
    verified: {
      label: "Verified live",
      box: "bg-[#EAF3EC] border-[#2F5A3F] text-[#2F5A3F]",
      dot: "bg-[#2F5A3F]",
    },
    withdrawn: {
      label: "Withdrawn",
      box: "bg-[#F8EAEA] border-[#8A2E2E] text-[#8A2E2E]",
      dot: "bg-[#8A2E2E]",
    },
  }[status];

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-[7px] rounded-full border px-[11px] py-[5.5px] text-[10.5px] font-semibold uppercase leading-none tracking-[0.14em]",
        config.box,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-[6px] w-[6px] shrink-0 rounded-[3px]", config.dot)}
      />
      {config.label}
    </span>
  );
}

export function CreamCallout({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-[10px] border-l-[3px] border-[#B4965A] bg-[#FBF6EC] px-[14px] py-[12px]",
        className
      )}
    >
      <div className="pt-[1px]">
        <SvgIcon src={`${IMG_BASE}/icon-callout-info.svg`} size={17} />
      </div>
      <p className="text-[13.5px] leading-[20.92px] text-[#5B4A2A]">{children}</p>
    </div>
  );
}

export function DarkGoldCallout({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-[10px] border-l-[3px] border-[#B4965A] bg-[#B4965A]/[0.09] px-[14px] py-[12px]",
        className
      )}
    >
      <div className="pt-[1px]">
        <SvgIcon src={`${IMG_BASE}/icon-callout-dark-info.svg`} size={17} />
      </div>
      <p className="text-[13.5px] leading-[20.93px] text-[#E6D8BC]">{children}</p>
    </div>
  );
}
