import { cn } from "@/lib/utils";
import { STATUS_STYLES, type StatusName } from "./data";

/** `label` overrides the visible text while keeping the status colours. */
export function StatusPill({
  status,
  label,
  className,
}: {
  status: StatusName;
  label?: string;
  className?: string;
}) {
  const style = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold",
        style.pill,
        className
      )}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", style.dot)} />
      {label ?? status}
    </span>
  );
}
