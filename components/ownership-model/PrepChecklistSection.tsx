"use client";

import Image from "next/image";
import { useCallback, useMemo, useSyncExternalStore } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";
import { Icon } from "./icons";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";

const ITEMS = [
  { title: "Business overview", description: "What you do, for whom, and why it matters" },
  { title: "Mandate alignment", description: "Which published mandate area you relate to" },
  { title: "Legal entity and jurisdictions", description: "Where you operate and what activities you carry out" },
  { title: "Revenue logic and cost drivers", description: "How the economics work as you grow" },
  { title: "IP and data rights", description: "Ownership of technology and rights to data sources" },
  { title: "Architecture and security", description: "A high-level view of systems and controls" },
  { title: "Synergy hypothesis", description: "How you and the portfolio could help each other" },
  { title: "Ownership rationale", description: "Why partner, or why ownership, makes sense" },
];

/* Ticks live only in this browser's localStorage; nothing is sent anywhere. */
const STORAGE_KEY = "zoiko-ownership-model-prep-checklist";
const CHANGE_EVENT = "zoiko-prep-checklist-change";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readStored() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function writeStored(titles: string[]) {
  try {
    if (titles.length) window.localStorage.setItem(STORAGE_KEY, titles.join("|"));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable (private mode etc.) — ticks just won't persist */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function useChecklist() {
  const raw = useSyncExternalStore(subscribe, readStored, () => "");
  const checked = useMemo(() => new Set(raw ? raw.split("|") : []), [raw]);

  const toggle = useCallback(
    (title: string) => {
      const next = new Set(checked);
      if (next.has(title)) next.delete(title);
      else next.add(title);
      writeStored(ITEMS.map((i) => i.title).filter((t) => next.has(t)));
    },
    [checked]
  );
  const clear = useCallback(() => writeStored([]), []);

  return { checked, toggle, clear };
}

function Collage() {
  return (
    <div className="relative mx-auto aspect-[580/600] w-full max-w-[580px]">
      <div className="absolute left-0 top-0 aspect-[460/412] w-[79.3%]">
        <Image
          src={`${IMAGES}/checklist-laptop-desk.webp`}
          alt="A laptop on a wooden desk beside a white chair"
          fill
          sizes="(min-width: 1024px) 460px, 80vw"
          className="object-contain"
        />
      </div>
      <div className="absolute left-[38%] top-[44%] aspect-[359/322] w-[61.9%]">
        <Image
          src={`${IMAGES}/checklist-tablet-tea.webp`}
          alt="A tablet on a wooden desk beside a cup of tea"
          fill
          sizes="(min-width: 1024px) 360px, 62vw"
          className="object-contain"
        />
      </div>
      <p className="absolute bottom-[5%] left-[4%] flex w-[56%] gap-3 rounded-xl bg-brand-plum px-4 py-4 text-xs leading-relaxed text-white shadow-[0_18px_40px_-16px_rgba(52,36,61,0.8)] sm:px-5 sm:text-sm">
        <Icon name="lock" className="mt-0.5 h-4 w-4 shrink-0 text-brand-gold" />
        Never upload confidential documents here. Diligence materials use a separate, secure process.
      </p>
    </div>
  );
}

export function PrepChecklistSection() {
  const { checked, toggle, clear } = useChecklist();

  return (
    <section id={ANCHORS.prepChecklist} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <ScrollReveal>
          <Collage />
        </ScrollReveal>

        <div>
          <SectionHeading
            eyebrow="Evidence readiness"
            title="Your private prep checklist"
            description="Categories of evidence worth preparing before a conversation. Tick them off as you go. Ticks are remembered only in this browser on this device. Nothing is scored or sent."
          />

          <ScrollReveal delay={0.1}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {ITEMS.map((item) => {
                const isChecked = checked.has(item.title);
                return (
                  <li key={item.title}>
                    <label
                      className={cn(
                        "flex h-full cursor-pointer gap-3 rounded-xl border px-4 py-4 transition-colors",
                        isChecked
                          ? "border-brand-plum/50 bg-surface-lavender"
                          : "border-brand-ink/15 bg-white hover:border-brand-plum/40"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggle(item.title)}
                        className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-brand-plum"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-brand-ink">{item.title}</span>
                        <span className="mt-1 block text-[13px] leading-snug text-brand-ink/60">
                          {item.description}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={clear}
                disabled={checked.size === 0}
                className="text-sm font-semibold text-brand-plum underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Clear all ticks
              </button>
              <span className="text-sm text-brand-ink/50" aria-live="polite">
                {checked.size} of {ITEMS.length} ticked
              </span>
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
