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

export function CreamPill({
  label,
  tone = "gold",
  className,
}: {
  label: string;
  tone?: "gold" | "amber" | "specimen";
  className?: string;
}) {
  const styles = {
    gold: {
      box: "bg-[#FBF6EC] border-[#8A6E35] text-[#8A6E35]",
      dot: "bg-[#8A6E35]",
    },
    amber: {
      box: "bg-[#FCF2E2] border-[#7A4B12] text-[#7A4B12]",
      dot: "bg-[#7A4B12]",
    },
    specimen: {
      box: "bg-[#B4965A]/10 border-[#B4965A] text-[#B4965A]",
      dot: "bg-[#B4965A]",
    },
  }[tone];

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-[7px] rounded-full border px-[12px] py-[5.5px] text-[10.5px] font-semibold uppercase leading-none tracking-[0.14em]",
        styles.box,
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-[6px] w-[6px] shrink-0 rounded-[3px]", styles.dot)}
      />
      {label}
    </span>
  );
}
