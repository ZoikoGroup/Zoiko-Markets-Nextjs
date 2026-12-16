import type { ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "./icons";

/** Gold rule + uppercase label. `centered` adds a rule on both sides. */
export function Eyebrow({
  children,
  centered = false,
  tone = "light",
  className,
}: {
  children: ReactNode;
  centered?: boolean;
  tone?: "light" | "dark";
  className?: string;
}) {
  const rule = (
    <span aria-hidden className={cn("h-px w-7", tone === "dark" ? "bg-brand-gold" : "bg-brand-gold-deep")} />
  );
  return (
    <div
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em]",
        tone === "dark" ? "text-brand-gold" : "text-brand-gold-deep",
        centered && "justify-center",
        className
      )}
    >
      {rule}
      <div>{children}</div>
      {centered ? rule : null}
    </div>
  );
}

/** Eyebrow + h2 + intro used by most sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  wide = false,
  tone = "light",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  centered?: boolean;
  /** Lifts the 768px cap on centered headings so a long title can sit on one line. */
  wide?: boolean;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <ScrollReveal className={cn(centered && "mx-auto text-center", centered && !wide && "max-w-3xl", className)}>
      <Eyebrow centered={centered} tone={tone}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={cn(
          "mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]",
          tone === "dark" ? "text-white" : "text-brand-ink"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            tone === "dark" ? "text-white/70" : "text-brand-ink/60",
            centered && "mx-auto max-w-2xl"
          )}
        >
          {description}
        </p>
      ) : null}
    </ScrollReveal>
  );
}

/** Standard horizontal padding + max width. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px]", className)}>{children}</div>;
}

export const SECTION_PADDING = "px-5 py-20 sm:px-8 lg:py-28";

/** Small icon + text footnote. */
export function Footnote({
  children,
  tone = "light",
  icon = "info",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  icon?: IconName;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-start gap-2 text-sm",
        tone === "dark" ? "text-white/70" : "text-brand-ink/60",
        className
      )}
    >
      <Icon
        name={icon}
        className={cn("mt-0.5 h-4 w-4 shrink-0", tone === "dark" ? "text-white/70" : "text-brand-gold-deep")}
      />
      <span>{children}</span>
    </p>
  );
}
