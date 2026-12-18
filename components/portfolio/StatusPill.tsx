import { cn } from "@/lib/utils";
import { STATUS, type StatusName } from "./data";

export function StatusPill({ status, label, className }: { status: StatusName; label?: string; className?: string }) {
  const s = STATUS[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[13px] font-semibold",
        s.pill,
        className
      )}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {label ?? status}
    </span>
  );
}
