"use client";

import Image from "next/image";
import { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow, Footnote, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

type RightsState = "open" | "link" | "restricted";

const STATES: Record<
  RightsState,
  { label: string; icon: IconName; notice: string; detail: string; noticeClass: string; noticeIcon: IconName }
> = {
  open: {
    label: "Open allowed",
    icon: "link",
    notice: "Open allowed.",
    detail: "The full source can be viewed alongside the research view.",
    noticeClass: "bg-[#e3f2e8] text-[#24683f]",
    noticeIcon: "check",
  },
  link: {
    label: "Link only",
    icon: "externalLink",
    notice: "Link only.",
    detail: "The source is linked, and opens on the publisher's own site.",
    noticeClass: "bg-[#e3ebf8] text-[#2c4f8a]",
    noticeIcon: "externalLink",
  },
  restricted: {
    label: "Restricted",
    icon: "unlink",
    notice: "Restricted.",
    detail: "Details about the source are shown, but its content isn't reproduced.",
    noticeClass: "bg-[#fbe5df] text-[#b4452b]",
    noticeIcon: "lock",
  },
};

const META = [
  ["Published", "March 2"],
  ["Effective", "March 9"],
  ["Jurisdiction", "Example region"],
  ["Provenance", "Collected from publisher page"],
];

function Preview({ state }: { state: RightsState }) {
  if (state === "link") {
    return (
      <div className="flex items-center gap-3 rounded-xl border border-dashed border-brand-ink/15 p-5 text-sm text-brand-ink/70">
        <Icon name="externalLink" className="h-4 w-4 shrink-0 text-[#2c4f8a]" />
        <span className="truncate">example-public-office.example/notices/issuer-notice</span>
      </div>
    );
  }
  return (
    <div className="relative rounded-xl border border-dashed border-brand-ink/15 p-5">
      <div className={cn("space-y-2.5", state === "restricted" && "blur-[3px]")}>
        {["w-full", "w-11/12", "w-full", "w-2/3"].map((w, i) => (
          <span key={i} className={cn("block h-2 rounded-full bg-[#ece6ef]", w)} />
        ))}
      </div>
      {state === "restricted" ? (
        <span className="absolute inset-0 flex items-center justify-center gap-2 text-sm font-medium text-brand-ink/70">
          <Icon name="lock" className="h-4 w-4" />
          Content not reproduced
        </span>
      ) : null}
    </div>
  );
}

export function SourceInspectionSection() {
  const [state, setState] = useState<RightsState>("open");
  const current = STATES[state];

  return (
    <section id={ANCHORS.source} className={cn("scroll-mt-24 overflow-hidden bg-white", SECTION_PADDING)}>
      <Container className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <ScrollReveal>
          <Eyebrow>Source inspection</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
            What inspecting a source looks like
          </h2>
          <p className="mt-5 text-base leading-relaxed text-brand-ink/60 sm:text-lg">
            A synthetic source card. Switch the rights state to see how access changes. Nothing here is real market
            evidence.
          </p>

          <div role="radiogroup" aria-label="Source rights state" className="mt-8 flex flex-wrap gap-3">
            {(Object.keys(STATES) as RightsState[]).map((key) => {
              const s = STATES[key];
              const selected = key === state;
              return (
                <button
                  key={key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setState(key)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-5 py-3 text-[15px] font-semibold transition-colors",
                    selected
                      ? "border-brand-plum bg-brand-plum text-white"
                      : "border-brand-ink/15 bg-white text-brand-ink hover:border-brand-plum/50"
                  )}
                >
                  <Icon name={s.icon} className={cn("h-4 w-4", selected && "text-brand-gold")} />
                  {s.label}
                </button>
              );
            })}
          </div>

          <Footnote className="mt-6">
            Note the difference between when a source was published and when it takes effect.
          </Footnote>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="relative lg:pr-0">
          <div className="relative aspect-[435/612] w-[80%] max-w-[435px] overflow-hidden rounded-3xl">
            <Image
              src={`${IMAGES}/source-inspection-laptop.webp`}
              alt=""
              fill
              sizes="(min-width: 1024px) 435px, 80vw"
              className="object-cover"
            />
          </div>

          <div
            aria-live="polite"
            className="relative -mt-48 ml-auto w-[92%] max-w-[460px] rounded-2xl border border-brand-ink/10 bg-white p-7 shadow-[0_30px_60px_-28px_rgba(52,36,61,0.55)] sm:-mt-80 lg:absolute lg:right-0 lg:top-10 lg:mt-0"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-md bg-[#f6ead3] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#7a5a1d]">
                Synthetic example
              </span>
              <span className="text-sm text-brand-ink/60">Version 2 of 2</span>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-brand-plum">Example issuer notice</h3>
            <p className="mt-1 text-sm text-brand-ink/60">Publisher: Example Public Office (fictional)</p>

            <dl className="mt-5 grid grid-cols-2 gap-2.5">
              {META.map(([k, v]) => (
                <div key={k} className="rounded-lg bg-surface-lavender px-3.5 py-3">
                  <dt className="text-xs text-brand-ink/55">{k}</dt>
                  <dd className="mt-0.5 text-[15px] font-semibold text-brand-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <p className={cn("mt-4 flex items-start gap-2.5 rounded-lg px-4 py-3.5 text-[15px]", current.noticeClass)}>
              <Icon name={current.noticeIcon} className="mt-1 h-4 w-4 shrink-0" />
              <span>
                <strong className="font-semibold">{current.notice}</strong> {current.detail}
              </span>
            </p>

            <div className="mt-4">
              <Preview state={state} />
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
