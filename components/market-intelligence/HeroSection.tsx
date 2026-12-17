"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import {
  ANCHORS,
  CAPABILITY_LEGEND_ITEMS,
  HERO_FRAGMENTED_CARDS,
  IMAGES,
} from "./data";
import { MiIcon } from "./icons";
import { MiContainer, MiEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [splitPct, setSplitPct] = useState(47.9);
  const boardRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = boardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(10, Math.min(90, pct)));
  }, []);

  return (
    <>
      {/* MI-02 HERO */}
      <section
        className="relative isolate overflow-hidden px-5 pt-[56px] pb-[96px] sm:px-8 xl:px-[80px]"
        style={{
          backgroundColor: "#FBF9F5",
          backgroundImage:
            "radial-gradient(circle at 92% 0%, rgba(180, 150, 90, 0.18) 0%, rgba(180, 150, 90, 0) 60%), radial-gradient(circle at -5% 100%, rgba(52, 36, 61, 0.09) 0%, rgba(52, 36, 61, 0) 60%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-85">
          <Image
            src={`${IMAGES}/hero-mask-bg.svg`}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <MiContainer className="grid items-center gap-12 lg:min-h-[705.69px] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-[64px]">
          <div className="flex flex-col gap-[16px]">
            <div className="pt-[22.11px]">
              <MiEyebrow>Focus Areas / Intelligence &amp; Data</MiEyebrow>
            </div>

            <h1 className="flex flex-col items-start text-[52px] font-extrabold leading-none tracking-[-0.04em] text-[#34243D] sm:text-[72px] lg:text-[88px]">
              <span>Market</span>
              <span
                className="-mt-[9px] inline-block py-[9px]"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(180, 150, 90, 0) 62%, rgba(180, 150, 90, 0.38) 62%, rgba(180, 150, 90, 0.38) 90%, rgba(180, 150, 90, 0) 90%)",
                }}
              >
                Intelligence
              </span>
            </h1>

            <p className="pb-[0.64px] text-[18px] font-normal leading-[1.55] text-[#1D1722] sm:text-[21px] sm:leading-[32.55px] lg:whitespace-pre-line">
              {
                "Market intelligence brings market information, source\nevidence and research context into a more traceable\nprocess. Zoiko Markets invests in and builds specialist\nbusinesses in this area; specific services depend on each\noperating brand's verified availability."
              }
            </p>

            <div
              className="flex max-w-[576px] flex-wrap items-center gap-x-[14px] gap-y-[10px] rounded-[14px] border border-[#E7E1E9] bg-white px-[16px] pt-[18px] pb-[12px]"
              style={{ borderLeft: "3px solid #B4965A" }}
            >
              <StatusPill label="Strategic focus" variant="amber" />
              <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
                {"Not a statement of live product, source coverage or\nmarket-data licensing."}
              </p>
            </div>

            <div className="flex flex-wrap items-stretch gap-[12px] pt-[14px]">
              <Link
                href={`#${ANCHORS.evidenceProvenance}`}
                className="inline-flex min-h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[24px] py-[17px] text-[15.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition-transform hover:scale-[1.01] sm:text-[16.5px]"
              >
                <span>Explore the evidence-led approach</span>
                <MiIcon name="arrowDown" className="h-[18px] w-[18px] shrink-0 text-white" />
              </Link>

              <Link
                href={`#${ANCHORS.monitoring}`}
                className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-[#34243D] px-[24px] py-[16px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#34243D]/5 sm:text-[16.5px]"
              >
                How monitoring works
              </Link>
            </div>

            <p className="flex max-w-[504px] items-start gap-[8px] pt-[1.2px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
              <MiIcon name="shieldCheck" className="mt-[4px] h-[16px] w-[16px] shrink-0 text-[#7A6230]" />
              <span className="lg:whitespace-pre-line">
                {
                  "Educational corporate information. Not investment advice, trade\nrecommendations or a brokerage service."
                }
              </span>
            </p>
          </div>

          {/* Right comparison board */}
          <figure className="mx-auto flex w-full max-w-[522.56px] flex-col gap-[14px]">
            <div
              ref={boardRef}
              role="slider"
              tabIndex={0}
              aria-label="Compare fragmented sources and traceable intelligence"
              aria-valuemin={10}
              aria-valuemax={90}
              aria-valuenow={Math.round(splitPct)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setSplitPct((v) => Math.max(10, v - 5));
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setSplitPct((v) => Math.min(90, v + 5));
                }
              }}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) updateFromClientX(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              className="relative aspect-[522.56/564.36] w-full cursor-ew-resize select-none overflow-hidden rounded-[26px] border border-[#E7E1E9] shadow-[0_40px_80px_-36px_rgba(52,36,61,0.55)] focus:outline-none focus:ring-2 focus:ring-[#B4965A]"
            >
              {/* Layer B: Traceable (underneath full board, same 6 cards aligned with provenance badges) */}
              <div
                className="absolute inset-0 z-0 overflow-hidden"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 50% 50%, rgba(110, 85, 36, 0.18) 16%, rgba(110, 85, 36, 0) 24%), radial-gradient(circle at 30% 20%, rgba(239, 228, 207, 1) 0%, rgba(227, 212, 182, 1) 100%)",
                }}
              >
                {HERO_FRAGMENTED_CARDS.map((card) => (
                  <div
                    key={`trace-${card.title}`}
                    style={card.style}
                    className={cn(
                      "absolute flex flex-col gap-[5px] rounded-[6px] bg-white p-[5px] pb-[8px] shadow-[0_14px_24px_-12px_rgba(30,18,38,0.45)] sm:gap-[6px] sm:p-[6px] sm:pb-[10px]",
                      card.rotateClass,
                      card.zClass
                    )}
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden rounded-[3px]",
                        card.imgAspect
                      )}
                    >
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="240px"
                        className="object-cover"
                      />
                    </div>
                    <p className="truncate text-[11px] font-bold leading-[1.5] text-[#1D1722] sm:text-[12.5px] sm:leading-[1.6]">
                      {card.title}
                    </p>
                    <span
                      style={card.tagStyle}
                      className="absolute z-20 whitespace-nowrap rounded-[3px] bg-[#34243D] px-[8px] py-[3px] text-[10.5px] font-bold leading-[1.5] text-[#E9DBB9] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.4)] sm:px-[9px] sm:py-[3.5px] sm:text-[11.5px] sm:leading-[1.6]"
                    >
                      {card.provenance}
                    </span>
                  </div>
                ))}
              </div>

              {/* Layer A: Fragmented (clipped by splitPct) */}
              <div
                className="absolute inset-0 z-10 overflow-hidden"
                style={{
                  clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                  backgroundImage:
                    "radial-gradient(circle at 50% 50%, rgba(110, 85, 36, 0.18) 16%, rgba(110, 85, 36, 0) 24%), radial-gradient(circle at 30% 20%, rgba(239, 228, 207, 1) 0%, rgba(227, 212, 182, 1) 100%)",
                }}
              >
                {HERO_FRAGMENTED_CARDS.map((card) => (
                  <div
                    key={card.title}
                    style={card.style}
                    className={cn(
                      "absolute flex flex-col gap-[5px] rounded-[6px] bg-white p-[5px] pb-[8px] shadow-[0_14px_24px_-12px_rgba(30,18,38,0.45)] sm:gap-[6px] sm:p-[6px] sm:pb-[10px]",
                      card.rotateClass,
                      card.zClass
                    )}
                  >
                    <div
                      className={cn(
                        "relative w-full overflow-hidden rounded-[3px]",
                        card.imgAspect
                      )}
                    >
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="240px"
                        className="object-cover"
                      />
                    </div>
                    <p className="truncate text-[11px] font-bold leading-[1.5] text-[#1D1722] sm:text-[12.5px] sm:leading-[1.6]">
                      {card.title}
                    </p>
                    <span
                      style={card.tagStyle}
                      className="absolute z-20 whitespace-nowrap rounded-[3px] bg-[#FFE9A8] px-[8px] py-[3px] text-[10.5px] font-bold leading-[1.5] text-[#7A2E1C] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.4)] sm:px-[9px] sm:py-[3.5px] sm:text-[11.5px] sm:leading-[1.6]"
                    >
                      {card.question}
                    </span>
                  </div>
                ))}
              </div>

              {/* Labels matching Figma exact placement */}
              <span className="pointer-events-none absolute left-[15px] top-[15px] z-20 rounded-full bg-white/92 px-[12px] py-[5.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A2E1C]">
                Fragmented
              </span>
              <span className="pointer-events-none absolute right-[15px] top-[15px] z-20 rounded-full bg-[#34243D] px-[12px] py-[5.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#E9DBB9]">
                Traceable
              </span>

              {/* Draggable Divider & Circular Handle */}
              <div
                aria-hidden
                style={{ left: `${splitPct}%` }}
                className="pointer-events-none absolute bottom-0 top-0 z-30 w-[3px] -translate-x-1/2 bg-[#B4965A] shadow-[0_0_0_1px_rgba(255,255,255,0.6)]"
              >
                <span className="absolute left-1/2 top-1/2 flex h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[26px] border-[3px] border-[#E9DBB9] bg-[#34243D] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5)]">
                  <MiIcon name="chevronLeft" className="-mr-[3px] h-[16px] w-[16px] text-white" />
                  <MiIcon
                    name="chevronLeft"
                    className="-ml-[3px] h-[16px] w-[16px] rotate-180 text-white"
                  />
                </span>
              </div>
            </div>

            <figcaption className="flex items-start gap-[8px]">
              <MiIcon name="info" className="mt-[2px] h-[16px] w-[16px] shrink-0 text-[#7A6230]" />
              <span className="text-[13.5px] font-normal leading-[1.6] text-[#6B6372] lg:whitespace-pre-line">
                {
                  "Drag or use arrow keys to compare. The same six items, without and with\ntheir evidence attached. Illustrative concept, not real sources."
                }
              </span>
            </figcaption>
          </figure>
        </MiContainer>
      </section>

      {/* MI-03 CAPABILITY TRUTH LEGEND */}
      <section className="bg-[#1E1226] px-5 py-[40px] sm:px-8 xl:px-[80px]">
        <MiContainer className="grid items-center gap-8 lg:min-h-[143.8px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2.2fr)] lg:gap-[40px]">
          <div className="flex flex-col gap-[6px]">
            <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.01em] text-white lg:whitespace-pre-line">
              {"How to read claims on this\npage"}
            </h2>
            <p className="text-[15px] font-normal leading-[24px] text-white/78 lg:whitespace-pre-line">
              {"Every capability carries one of three labels.\nThis page sits at the first."}
            </p>
          </div>

          <ol className="grid gap-[12px] md:grid-cols-3">
            {CAPABILITY_LEGEND_ITEMS.map((item, idx) => (
              <li
                key={item.pill}
                className={cn(
                  "relative flex flex-col gap-[8.9px] rounded-[14px] border",
                  item.padClass,
                  item.isThisPage
                    ? "border-[#B4965A] bg-[#B4965A]/14"
                    : "border-white/12 bg-white/5"
                )}
              >
                {idx > 0 ? (
                  <span
                    aria-hidden
                    className="absolute -left-[12px] top-1/2 hidden h-[2px] w-[12px] -translate-y-1/2 bg-[#D7C08F]/50 md:block"
                  />
                ) : null}

                {item.isThisPage ? (
                  <span className="absolute -top-[10px] right-[16px] rounded-full bg-[#B4965A] px-[10px] py-[2.5px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#150C1B]">
                    This page
                  </span>
                ) : null}

                <StatusPill label={item.pill} variant={item.variant} />

                <p className="text-[14px] font-normal leading-[22.4px] text-white/78 lg:whitespace-pre-line">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </MiContainer>
      </section>
    </>
  );
}
