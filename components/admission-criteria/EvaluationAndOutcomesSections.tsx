import Image from "next/image";
import { CRITERIA, EVALUATION_PRINCIPLES, IMG_BASE } from "./data";
import { Eyebrow, SectionContainer, StatusPill, SvgIcon } from "./ui";

export function EvaluationPhilosophySection() {
  return (
    <section
      id="evaluation-philosophy"
      className="scroll-mt-36 bg-[#F7F3F8] py-20 lg:py-[112px]"
    >
      <SectionContainer>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-[64px]">
          {/* Left column */}
          <div className="flex flex-col gap-[15px]">
            <Eyebrow>Evaluation philosophy</Eyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Eight lenses inform one human judgment
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              The criteria are read together, case by case, by people. There are
              no pass marks, weights, scores or committee votes on this page.
            </p>

            <ul className="mt-[6px] flex flex-col gap-[8px]">
              {EVALUATION_PRINCIPLES.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-[10px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[12px]"
                >
                  <SvgIcon src={item.icon} size={18} />
                  <span className="text-[15px] font-semibold leading-[1.6] text-[#1D1722]">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: 01..08 -> converging lines -> Human judgment */}
          <div className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[64px_minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-0">
            {/* Number badges 01..08 */}
            <ol className="flex flex-col items-center gap-[8px]">
              {CRITERIA.map((c) => (
                <li
                  key={c.number}
                  className="flex h-[32px] w-[48px] items-center justify-center rounded-[10px] bg-[#34243D] text-[13px] font-extrabold leading-[1.6] text-[#E9DBB9]"
                >
                  {c.number}
                </li>
              ))}
            </ol>

            {/* Converging SVG lines */}
            <div className="hidden items-center justify-center sm:flex">
              <Image
                src={`${IMG_BASE}/evaluation-converge-lines.svg`}
                alt=""
                width={230}
                height={230}
                className="h-[230px] w-full object-contain"
              />
            </div>

            {/* Human judgment card */}
            <div className="relative h-[312px] overflow-hidden rounded-[24px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <Image
                src={`${IMG_BASE}/evaluation-human-judgment.webp`}
                alt="People collaborating in a workspace"
                fill
                sizes="(min-width: 1024px) 280px, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-x-[14px] bottom-[14px] flex items-center justify-center gap-[8px] rounded-[12px] bg-[#34243D] px-4 py-[12px]">
                <SvgIcon src={`${IMG_BASE}/icon-human-judgment.svg`} size={18} />
                <span className="text-[16px] font-bold leading-[1.6] text-white">
                  Human judgment
                </span>
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function DecisionOutcomesSection() {
  return (
    <section className="relative overflow-hidden bg-[#150C1B] py-20 lg:py-[112px]">
      <Image
        src={`${IMG_BASE}/decision-outcomes-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-[0.45]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.85) 0%, rgba(21, 12, 27, 0.75) 100%)",
        }}
      />

      <SectionContainer className="relative z-10">
        <div className="flex flex-col gap-[56px]">
          {/* Centered header */}
          <div className="flex flex-col items-center gap-[15px] text-center">
            <Eyebrow tone="dark" centered>
              Decision outcomes
            </Eyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              Where a conversation could lead
            </h2>
            <p className="max-w-[720px] text-[17px] leading-[1.6] text-white/75 sm:text-[18px]">
              A proposed, conceptual set of outcomes. Interest is not admission,
              and admission is not a capital commitment.
            </p>
          </div>

          {/* 3-column outcomes flow */}
          <ol className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-[40px]">
            {/* Step 1: Inquiry */}
            <li className="relative flex flex-col gap-[6px] rounded-[18px] bg-white/95 p-[22px]">
              <StatusPill label="Proposed" tone="purple" />
              <strong className="mt-1 text-[18px] font-bold leading-[1.6] text-[#1D1722]">
                Inquiry
              </strong>
              <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                A first, high-level conversation
              </p>
              {/* Desktop connector */}
              <span
                aria-hidden="true"
                className="absolute -right-[32px] top-1/2 hidden h-[2px] w-[24px] -translate-y-1/2 bg-[#D7C08F] lg:block"
              />
            </li>

            {/* Step 2: Exploratory review */}
            <li className="relative flex flex-col gap-[6px] rounded-[18px] bg-white/95 p-[22px]">
              <StatusPill label="Proposed" tone="purple" />
              <strong className="mt-1 text-[18px] font-bold leading-[1.6] text-[#1D1722]">
                Exploratory review
              </strong>
              <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                A closer look at fit
              </p>
              {/* Desktop connector */}
              <span
                aria-hidden="true"
                className="absolute -right-[32px] top-1/2 hidden h-[2px] w-[24px] -translate-y-1/2 bg-[#D7C08F] lg:block"
              />
            </li>

            {/* Step 3: Three possible outcomes */}
            <li className="flex flex-col gap-[10px]">
              <div className="flex flex-col gap-[6px] rounded-[18px] bg-white/95 px-[18px] py-[14px]">
                <StatusPill label="Proposed" tone="green" />
                <strong className="text-[18px] font-bold leading-[1.6] text-[#1D1722]">
                  Qualified discussion
                </strong>
                <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                  Both sides continue
                </p>
              </div>

              <div className="flex flex-col gap-[6px] rounded-[18px] bg-white/95 px-[18px] py-[14px]">
                <StatusPill label="Proposed" tone="gray" />
                <strong className="text-[18px] font-bold leading-[1.6] text-[#1D1722]">
                  Deferred
                </strong>
                <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                  Not now; maybe later
                </p>
              </div>

              <div className="flex flex-col gap-[6px] rounded-[18px] bg-white/95 px-[18px] py-[14px]">
                <StatusPill label="Proposed" tone="gray" />
                <strong className="text-[18px] font-bold leading-[1.6] text-[#1D1722]">
                  Declined
                </strong>
                <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                  Not a fit
                </p>
              </div>
            </li>
          </ol>
        </div>
      </SectionContainer>
    </section>
  );
}
