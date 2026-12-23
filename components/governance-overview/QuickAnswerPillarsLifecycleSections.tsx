import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LIFECYCLE_STAGES,
  QUICK_ANSWER_COLUMNS,
  STRUCTURE_PILLAR_CARDS,
} from "./data";
import { ArrowSmIcon } from "./icons";

export function QuickAnswerSection() {
  return (
    <section
      id="quick-answer"
      className="w-full scroll-mt-[84px] bg-white py-[84px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] lg:px-[40px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px] pt-[6px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
              <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
                Quick answer
              </p>
            </div>
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Who governs what?
            </h2>
          </div>

          <p className="pb-[0.6px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Zoiko Markets sets the frame. Operating businesses run their\nmarkets. No committees or named individuals are listed until they’re\nconfirmed."
            }
          </p>
        </div>

        {/* Comparison Split Row */}
        <div className="flex flex-col items-stretch lg:flex-row lg:items-center">
          {QUICK_ANSWER_COLUMNS.map((col, idx) => {
            const isDark = col.variant === "dark";
            return (
              <React.Fragment key={col.badge}>
                {idx === 1 && (
                  <div className="flex h-[56px] w-full shrink-0 items-center justify-center lg:h-auto lg:w-[56px]">
                    <span className="text-[34px] font-extrabold leading-[1.6] text-[#B4965A]">
                      &amp;
                    </span>
                  </div>
                )}

                <article
                  className={`flex flex-1 flex-col overflow-hidden rounded-[24px] border shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] sm:min-h-[275.78px] sm:flex-row ${
                    isDark
                      ? "border-[#34243D] bg-[#34243D]"
                      : "border-[#E7E1E9] bg-white"
                  }`}
                >
                  <figure className="relative h-[220px] w-full shrink-0 overflow-hidden sm:h-auto sm:w-[235px]">
                    <Image
                      src={col.image}
                      alt={col.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 240px"
                      className="object-cover"
                    />
                  </figure>

                  <div
                    className={`flex flex-1 flex-col justify-center gap-[13px] px-[24px] py-[26px] ${
                      isDark ? "" : "lg:py-[44px]"
                    }`}
                  >
                    <span
                      className={`inline-flex w-fit items-center rounded-full px-[14px] py-[6px] text-[12.5px] font-extrabold leading-[1.6] tracking-[0.08em] uppercase ${
                        isDark
                          ? "bg-[#B4965A] text-[#150C1B]"
                          : "bg-[#F7F3F8] text-[#34243D]"
                      }`}
                    >
                      {col.badge}
                    </span>

                    <ul className="flex flex-col gap-[8px]">
                      {col.items.map((item) => (
                        <li
                          key={item}
                          className="relative pl-[22px] text-[15.5px] font-normal leading-[1.55] lg:whitespace-pre-line"
                        >
                          <span
                            className="absolute top-[7.5px] left-0 h-[11.31px] w-[11.31px] rotate-45 rounded-[2px] bg-[#B4965A]"
                            aria-hidden="true"
                          />
                          <span className={isDark ? "text-white" : "text-[#1D1722]"}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PillarsSection() {
  return (
    <section
      id="pillars"
      className="w-full scroll-mt-[84px] bg-[#FBF9F5] py-[84px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[48px] px-[20px] lg:gap-[56px] lg:px-[40px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <div className="flex items-center justify-center gap-[10px]">
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
              Five governance pillars
            </p>
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
          </div>
          <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            How active ownership is structured
          </h2>
          <p className="max-w-[720px] pt-[2px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Principles, not live performance controls. Each pillar has its own page in the\nOwnership Model."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-6">
          {STRUCTURE_PILLAR_CARDS.map((card) => {
            const isInternalRoute = card.href.startsWith("/");
            const cardContent = (
              <>
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes={
                    card.wide
                      ? "(max-width: 1024px) 100vw, 592px"
                      : "(max-width: 1024px) 100vw, 390px"
                  }
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0.05) 15%, rgba(21, 12, 27, 0.9) 80%)",
                  }}
                />

                <span className="absolute top-[18px] left-[20px] z-10 inline-flex rounded-full bg-[#E9DBB9] px-[14px] py-[4px] text-[13px] font-extrabold leading-[1.6] text-[#150C1B]">
                  {card.num}
                </span>

                <div className="relative z-10 flex flex-col gap-[6px]">
                  <h3 className="text-[23px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white">
                    {card.title}
                  </h3>
                  <p className="max-w-[420px] text-[15px] font-normal leading-[24px] text-white/[0.86] lg:whitespace-pre-line">
                    {card.description}
                  </p>
                  <span className="inline-flex items-center gap-[8px] pt-[6px] text-[14.5px] font-bold leading-[1.6] text-[#E9DBB9] underline underline-offset-4">
                    <span>{card.ctaLabel}</span>
                    <ArrowSmIcon />
                  </span>
                </div>
              </>
            );

            const colSpanClass = card.wide
              ? "h-[300px] lg:col-span-3"
              : "h-[260px] lg:col-span-2";

            return isInternalRoute ? (
              <Link
                key={card.num}
                href={card.href}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-[24px] bg-[#150C1B] p-[24px] ${colSpanClass}`}
              >
                {cardContent}
              </Link>
            ) : (
              <a
                key={card.num}
                href={card.href}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-[24px] bg-[#150C1B] p-[24px] ${colSpanClass}`}
              >
                {cardContent}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LifecycleSection() {
  return (
    <section
      id="lifecycle"
      className="relative w-full scroll-mt-[84px] overflow-hidden bg-[#150C1B] py-[84px] lg:py-[100px]"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/governance-overview/lifecycle-bg.webp"
          alt="Portfolio lifecycle architecture"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(21, 12, 27, 0.88) 0%, rgba(52, 36, 61, 0.9) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-[44px] px-[20px] lg:px-[40px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[40px]">
          <div className="flex flex-col gap-[15px] pt-[4.6px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
              <p className="text-[14px] font-semibold leading-[1.6] tracking-[0.14em] text-[#D7C08F] uppercase sm:text-[15.5px]">
                Portfolio oversight lifecycle
              </p>
            </div>
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[44px] sm:leading-[50.59px] sm:whitespace-pre-line">
              {"From first look to change or\nexit"}
            </h2>
          </div>

          <p className="text-[15.5px] font-normal leading-[1.6] text-white/[0.84]">
            <span className="mr-[8px] inline-flex items-center gap-[6px] rounded-full border border-[#D9D1EF] bg-white px-[12px] py-[4px] align-middle text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4A3A78]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#4A3A78]" />
              Illustrative
            </span>
            These labels describe a proposed pathway, not an established public procedure.
          </p>
        </div>

        {/* 5 Stages Horizontal Stepper */}
        <ol className="relative grid grid-cols-1 gap-[28px] sm:grid-cols-2 lg:grid-cols-5 lg:gap-[14px]">
          <span
            className="pointer-events-none absolute top-[26px] right-[10%] left-[10%] hidden border-t-2 border-dashed border-[#D7C08F]/60 lg:block"
            aria-hidden="true"
          />

          {LIFECYCLE_STAGES.map((stage) => (
            <li
              key={stage.num}
              className="relative z-10 flex flex-col items-start px-[6px]"
            >
              <span
                className={`flex h-[52px] w-[52px] items-center justify-center rounded-[26px] text-[19px] font-bold leading-[1.6] text-[#150C1B] shadow-[0_0_0_7px_rgba(180,150,90,0.22)] ${
                  stage.highlightLightCircle ? "bg-white" : "bg-[#B4965A]"
                }`}
              >
                {stage.num}
              </span>
              <h3 className="pt-[17px] text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                {stage.title}
              </h3>
              <p className="pt-[8px] text-[14.5px] font-normal leading-[23.2px] text-white/[0.84] lg:whitespace-pre-line">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
