"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icons";

/** "What evidence matters" expandable row on each criterion. */
export function EvidenceDisclosure({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="rounded-lg border border-brand-ink/10 bg-white">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-semibold text-brand-ink"
      >
        What evidence matters
        <Icon
          name="plus"
          className={cn("h-4 w-4 shrink-0 transition-transform duration-300", open && "rotate-45")}
        />
      </button>
      <div
        id={panelId}
        className={cn(
          "grid transition-[grid-template-rows] duration-300 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <ul className="min-h-0 space-y-2 overflow-hidden px-4 text-sm leading-relaxed text-brand-ink/70">
          {items.map((item, i) => (
            <li key={item} className={cn("flex gap-2.5", i === items.length - 1 && "pb-4")}>
              <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-gold-deep" strokeWidth={2.25} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
