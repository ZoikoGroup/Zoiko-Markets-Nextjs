import React from "react";
import Image from "next/image";
import {
  DECISION_MATRIX_ROWS,
  DECISION_RECORD_FIELDS,
  RESPONSIBLE_TECH_CARDS,
} from "./data";
import { MatrixSliderSvg, MatrixWarnIcon } from "./icons";

export function ResponsibleTechSection() {
  return (
    <section
      id="responsible-tech"
      className="w-full scroll-mt-[84px] bg-white py-[84px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] lg:flex-row lg:items-center lg:gap-[56px] lg:px-[40px]">
        {/* Left Feature Photo Card (0.90fr ≈ 44%) */}
        <div className="relative h-[380px] w-full overflow-hidden rounded-[28px_120px_28px_28px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[540.53px] lg:w-[44%] lg:shrink-0">
          <Image
            src="/images/governance-overview/tech-monitors.webp"
            alt="Two monitors glowing on a desk in a dark room"
            fill
            sizes="(max-width: 1024px) 100vw, 515px"
            className="object-cover"
          />
          <span className="absolute bottom-[18px] left-[18px] z-10 inline-flex items-center gap-[7px] rounded-full border border-[#D9D1EF] bg-white px-[14px] py-[5px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4A3A78]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#4A3A78]" />
            Design intent
          </span>
        </div>

        {/* Right Technology Evidence Cards (1.10fr) */}
        <div className="flex flex-1 flex-col gap-[12px] pt-[6px]">
          <div className="flex items-center gap-[10px]">
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
              Responsible technology commitments
            </p>
          </div>

          <h2 className="pt-[4px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-[#1D1722] sm:text-[40px] sm:whitespace-pre-line">
            {"Technology claims need evidence\ntoo"}
          </h2>

          <p className="text-[16.5px] font-normal leading-[1.6] text-[#4B4452]">
            Described as design intent until policies are adopted and evidenced.
          </p>

          <ul className="grid grid-cols-1 gap-[10px] pt-[8px] sm:grid-cols-2">
            {RESPONSIBLE_TECH_CARDS.map((card) => (
              <li
                key={card.title}
                className="flex flex-col gap-[2px] rounded-[16px] border border-[#E7E1E9] border-l-[4px] border-l-[#B4965A] bg-[#FBF9F5] px-[18px] py-[15px]"
              >
                <strong className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                  {card.title}
                </strong>
                <span className="text-[14.5px] font-normal leading-[23.2px] text-[#1D1722] lg:whitespace-pre-line">
                  {card.body}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-[4px]">
            <span className="inline-flex items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[14px] py-[5px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
              <span className="h-[8px] w-[8px] rounded-full border-2 border-[#4F4C55]" />
              Responsible Technology: page in preparation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DecisionMatrixSection() {
  return (
    <section
      id="matrix"
      className="w-full scroll-mt-[84px] bg-[#FBF9F5] py-[84px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] lg:px-[40px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px] pt-[6px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
              <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
                Centralize or delegate
              </p>
            </div>
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] sm:whitespace-pre-line">
              {"What’s shared, and what\nstays local"}
            </h2>
          </div>

          <p className="pb-[0.7px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "A conceptual view of decision rights, not a live internal portal. The\nfinal split is agreed per business."
            }
          </p>
        </div>

        <div className="flex flex-col gap-[20px] lg:flex-row lg:items-stretch">
          {/* Left Matrix Table (1.40fr -> 826px alongside 354px sidebar) */}
          <div className="flex w-full min-w-0 flex-1 flex-col rounded-[24px] border border-[#E7E1E9] bg-white p-[26px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <div className="hidden items-center pb-[14px] pl-[220px] sm:flex">
              <span className="flex-1 text-[11.5px] font-extrabold leading-[1.6] tracking-[0.1em] text-[#6B6372] uppercase">
                Portfolio standard
              </span>
              <span className="flex-1 text-center text-[11.5px] font-extrabold leading-[1.6] tracking-[0.1em] text-[#6B6372] uppercase">
                Shared
              </span>
              <span className="flex-1 text-right text-[11.5px] font-extrabold leading-[1.6] tracking-[0.1em] text-[#6B6372] uppercase">
                Operating autonomy
              </span>
            </div>

            <ul className="flex flex-col">
              {DECISION_MATRIX_ROWS.map((row) => (
                <li
                  key={row.label}
                  className="flex flex-col border-t border-[#E7E1E9] py-[6px] sm:flex-row sm:items-center sm:py-0"
                >
                  <strong className="w-full shrink-0 pr-[12px] text-[15px] font-bold leading-[1.6] text-[#1D1722] sm:w-[220px]">
                    {row.label}
                  </strong>
                  <div className="min-w-0 flex-1">
                    <MatrixSliderSvg cx={row.cx} tone={row.tone} />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side Image & Exception Card (354px per Figma) */}
          <aside className="flex w-full flex-col gap-[12px] lg:w-[354px] lg:shrink-0">
            <figure className="relative h-[260px] w-full overflow-hidden rounded-[20px] sm:h-[305.55px]">
              <Image
                src="/images/governance-overview/matrix-notes.webp"
                alt="Hands working over a table covered in handwritten notes"
                fill
                sizes="(max-width: 1024px) 100vw, 354px"
                className="object-cover"
              />
            </figure>

            <div className="flex flex-1 flex-col justify-center gap-[6px] rounded-[18px] bg-[#150C1B] p-[20px]">
              <h3 className="flex items-center gap-[10px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                <MatrixWarnIcon />
                <span>When something doesn’t fit</span>
              </h3>
              <p className="text-[14.5px] font-normal leading-[23.2px] text-white/[0.84] lg:whitespace-pre-line">
                {
                  "Every exception has an accountable owner,\nand escalates to the appropriate level.\nOwners are named per business once\nconfirmed."
                }
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export function DecisionRecordsSection() {
  return (
    <section
      id="records"
      className="w-full scroll-mt-[84px] bg-white py-[84px] lg:py-[112px]"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-[40px] px-[20px] lg:grid-cols-12 lg:gap-[64px] lg:px-[40px]">
        {/* Left Copy + Laptop Image (6 cols) */}
        <div className="flex flex-col gap-[14px] pt-[6px] lg:col-span-6">
          <div className="flex items-center gap-[10px]">
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
              Decision evidence and auditability
            </p>
          </div>

          <h2 className="pt-[2px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-[#1D1722] sm:text-[40px]">
            Every decision leaves a record
          </h2>

          <p className="text-[16px] font-normal leading-[1.6] text-[#4B4452] sm:text-[16.5px] lg:whitespace-pre-line">
            {
              "Decisions are meant to carry their type, owner, evidence time, status\nand revision. Records stay private; this is an illustration, not a public log\nof minutes."
            }
          </p>

          <figure className="relative mt-[6px] h-[240px] w-full overflow-hidden rounded-[22px] sm:h-[288.38px]">
            <Image
              src="/images/governance-overview/records-laptop.webp"
              alt="Hands typing on a laptop at a white desk"
              fill
              sizes="(max-width: 1024px) 100vw, 568px"
              className="object-cover"
            />
          </figure>
        </div>

        {/* Right Stacked Layered Record Card (6 cols) */}
        <div className="relative pt-[24px] pr-[24px] lg:col-span-6">
          <div
            className="pointer-events-none absolute top-[10px] right-0 left-[14px] h-[calc(100%-10px)] rounded-[22px] bg-[#EFE9F2]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute top-[26px] right-[10px] left-[5px] h-[calc(100%-26px)] rounded-[22px] bg-[#E9DBB9]/60"
            aria-hidden="true"
          />

          <article className="relative z-10 flex flex-col gap-[16px] rounded-[22px] border border-[#E7E1E9] bg-white px-[26px] pt-[26px] pb-[42px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-[10px]">
              <span className="inline-flex items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px] text-[12.5px] font-bold leading-[1.6] tracking-[0.02em] text-[#150C1B]">
                <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold text-[#E9DBB9]">
                  !
                </span>
                Illustrative record
              </span>
              <span className="text-[12.7px] font-normal leading-[20.8px] text-[#6B6372]">
                DEC-EXAMPLE-07
              </span>
            </div>

            <dl className="flex flex-col">
              {DECISION_RECORD_FIELDS.map((field) => (
                <div
                  key={field.term}
                  className="flex flex-col gap-[6px] border-t border-[#E7E1E9] py-[12px] sm:flex-row sm:items-center sm:gap-[12px]"
                >
                  <dt className="w-full shrink-0 text-[13px] font-bold leading-[20.8px] tracking-[0.06em] text-[#6B6372] uppercase sm:w-[160px] sm:whitespace-pre-line">
                    {field.term}
                  </dt>
                  <dd className="flex-1">
                    {field.isStatusPill ? (
                      <span className="inline-flex items-center gap-[7px] rounded-full border border-[#C5E5D2] bg-[#E3F3EA] px-[12px] py-[5px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#1F6A43]">
                        <span className="h-[7px] w-[7px] rounded-full bg-[#1F6A43]" />
                        {field.value}
                      </span>
                    ) : (
                      <span className="text-[15px] font-semibold leading-[1.6] text-[#1D1722]">
                        {field.value}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
