import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  ADMISSION_COMPARISON_ROWS,
  ALLOCATION_CHOICES,
  CAPITAL_ALLOCATION_ASSETS,
  DECISION_FLOW_STEPS,
  GUARDRAILS,
} from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function DecisionFlowSection() {
  return (
    <section
      aria-labelledby="fl-h"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={CAPITAL_ALLOCATION_ASSETS.flowBg}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.88) 0%, rgba(30, 18, 38, 0.72) 100%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow tone="straw" centered>
            Allocation decision flow
          </EyebrowRow>
          <h2
            id="fl-h"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            From thesis to monitored outcome
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/75">
            A conceptual path. It doesn&apos;t describe an approved internal
            workflow, and it carries no timeline.
          </p>
        </div>

        <ol className="relative grid grid-cols-1 gap-[28px] sm:grid-cols-2 lg:grid-cols-5 lg:gap-[14px]">
          {/* Horizontal road connector on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[32px] hidden h-[2px] lg:block"
            style={{
              background:
                "linear-gradient(90deg, #D7C08F 0%, #D7C08F 72%, rgba(215, 192, 143, 0.25) 100%)",
            }}
          />

          {DECISION_FLOW_STEPS.map((item) => (
            <li
              key={item.step}
              className="relative z-10 flex flex-col items-center px-[4px] text-center"
            >
              <span
                className={cn(
                  "mb-[12px] flex h-[64px] w-[64px] items-center justify-center rounded-full border-2 border-[#D7C08F] text-[20px] font-extrabold shadow-[0_0_0_7px_rgba(21,12,27,0.55)]",
                  item.highlighted
                    ? "bg-[#B4965A] text-[#150C1B]"
                    : "bg-[#150C1B] text-[#E9DBB9]"
                )}
              >
                {item.step}
              </span>
              <strong className="text-[17px] font-bold leading-[1.6] text-white">
                {item.title}
              </strong>
              <em className="mt-[4px] max-w-[200px] text-[14px] not-italic leading-[22.4px] text-white/72">
                {item.description}
              </em>
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
}

export function AllocationChoicesSection() {
  return (
    <section aria-labelledby="ch-h" className="bg-white pt-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Allocation choices</EyebrowRow>
              <h2
                id="ch-h"
                className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
              >
                Seven possible paths
              </h2>
            </div>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Strategic paths that could follow a review. They&apos;re not
              funding statuses, and there&apos;s no public decision tool.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-4">
            {ALLOCATION_CHOICES.map((choice) => (
              <li
                key={choice.id}
                id={choice.id}
                className={cn(
                  "relative flex min-h-[230px] items-end overflow-hidden rounded-[20px]",
                  choice.spanClass
                )}
              >
                <Image
                  src={choice.image}
                  alt={choice.title}
                  fill
                  sizes={
                    choice.spanClass
                      ? "(max-width: 1024px) 100vw, 593px"
                      : "(max-width: 1024px) 100vw, 290px"
                  }
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0) 30%, rgba(21, 12, 27, 0.88) 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-[4px] p-[20px]">
                  <b className="inline-flex w-fit rounded-full bg-[#B4965A] px-[9px] py-[3px] text-[11.5px] font-bold leading-[1.6] tracking-[0.1em] text-[#150C1B]">
                    {choice.num}
                  </b>
                  <span
                    className={cn(
                      "font-bold tracking-[-0.02em] text-white",
                      choice.large
                        ? "text-[32px] leading-[1.2] sm:text-[40px]"
                        : "text-[24px] leading-[1.3]"
                    )}
                  >
                    {choice.title}
                  </span>
                  <em className="text-[14.5px] not-italic leading-[23.2px] text-white/85">
                    {choice.description}
                  </em>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}

export function AdmissionVsAllocationSection() {
  return (
    <section
      aria-labelledby="ad-h"
      className="bg-[#F7F3F8] pt-[112px] pb-[112px] lg:pt-[180px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[18px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow centered>Admission versus allocation</EyebrowRow>
            <h2
              id="ad-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Two separate questions
            </h2>
            <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
              Passing one never implies approval of the other.
            </p>
          </div>

          {/* Question Cards */}
          <div className="grid grid-cols-1 items-stretch gap-[16px] pt-[20px] lg:grid-cols-[1fr_1.1fr_94px_1.1fr]">
            <div className="relative min-h-[220px] overflow-hidden rounded-[20px]">
              <Image
                src={CAPITAL_ALLOCATION_ASSETS.admissionDesk}
                alt="A laptop, a coffee maker and a phone on a bright white desk"
                fill
                sizes="(max-width: 1024px) 100vw, 320px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-[5px] rounded-[20px] border border-[#E7E1E9] bg-white p-[24px]">
              <StatusPill label="Published principle" tone="green" />
              <p className="pt-[7px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                Admission asks
              </p>
              <h3 className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-[#1D1722]">
                Does this belong in the portfolio?
              </h3>
              <p className="pt-[1px] text-[14.5px] leading-[23.2px] text-[#4B4452]">
                A qualitative fit assessment against eight published criteria.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center gap-[6px] py-[8px]">
              <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-[#B4965A]">
                <SvgIcon
                  src={CAPITAL_ALLOCATION_ASSETS.admissionArrow}
                  size={22}
                />
              </span>
              <span className="text-center text-[12.5px] italic leading-[1.6] text-[#6B6372]">
                later, separately
              </span>
            </div>

            <div className="flex flex-col gap-[5px] rounded-[20px] border border-[#34243D] bg-[#34243D] p-[24px]">
              <StatusPill label="Proposed, not policy" tone="lavender" />
              <p className="pt-[7px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                Allocation asks
              </p>
              <h3 className="text-[21px] font-semibold leading-[1.25] tracking-[-0.02em] text-white">
                Where should limited resources go next?
              </h3>
              <p className="pt-[1px] text-[14.5px] leading-[23.2px] text-white/80">
                A comparative choice, made later, between real alternatives.
              </p>
            </div>
          </div>

          {/* 8-Row Comparison Matrix */}
          <div className="mt-[8px] overflow-x-auto rounded-[20px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="bg-[#150C1B] text-white">
                  <th className="w-[22%] px-[20px] py-[16px] align-bottom text-[14px] font-bold leading-[1.6]">
                    Dimension
                  </th>
                  <th className="w-[43%] px-[20px] py-[15px] text-[14px] font-bold leading-[1.6]">
                    <div>Admission test</div>
                    <div className="text-[12px] font-medium text-[#E9DBB9]">
                      Published principle
                    </div>
                  </th>
                  <th className="w-[35%] px-[20px] py-[15px] text-[14px] font-bold leading-[1.6]">
                    <div>Allocation consideration</div>
                    <div className="text-[12px] font-medium text-[#E9DBB9]">
                      Proposed, not policy
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {ADMISSION_COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.dimension}
                    className="border-t border-[#E7E1E9]"
                  >
                    <th className="px-[20px] py-[18px] text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                      {row.dimension}
                    </th>
                    <td className="px-[20px] py-[14px] text-[15px] leading-[24px] text-[#4B4452]">
                      {row.admission}
                    </td>
                    <td className="bg-[#B4965A]/7 px-[20px] py-[14px] text-[15px] leading-[24px] text-[#1D1722]">
                      {row.allocation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-center pt-[12px]">
            <Link
              href="/admission-criteria"
              className="inline-flex items-center gap-[8px] text-[16px] font-semibold leading-[1.6] text-[#34243D] transition hover:text-[#7A6230]"
            >
              <span>Read the Portfolio Admission Criteria</span>
              <SvgIcon
                src={CAPITAL_ALLOCATION_ASSETS.admissionLinkArrow}
                size={18}
              />
            </Link>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function GuardrailsSection() {
  return (
    <section
      id="risk-guardrails"
      aria-labelledby="gd-h"
      className="bg-white py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[26px]">
        <div className="grid grid-cols-1 items-stretch gap-[40px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[64px]">
          <div className="relative min-h-[340px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:min-h-[602px]">
            <Image
              src={CAPITAL_ALLOCATION_ASSETS.guardrailsMountains}
              alt="Black-and-white mountains half hidden in fog"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-cover"
            />
            <div className="absolute left-[18px] top-[18px] z-10">
              <StatusPill
                label="Proposed review dimensions"
                tone="lavender"
                className="bg-white"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center gap-[15px]">
            <EyebrowRow>Risk and regulatory guardrails</EyebrowRow>
            <h2
              id="gd-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Four things checked before any choice
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Each would be assessed case by case. None of them is a published
              threshold.
            </p>

            <ul className="grid grid-cols-1 gap-[12px] pt-[7px] sm:grid-cols-2">
              {GUARDRAILS.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col gap-[11px] rounded-[18px] border border-[#E7E1E9] bg-white p-[20px]"
                >
                  <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#34243D]">
                    <SvgIcon src={item.icon} size={24} />
                  </span>
                  <div className="flex flex-col gap-[2px]">
                    <strong className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                      {item.title}
                    </strong>
                    <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-center gap-[10px] rounded-[14px] bg-[#F7F3F8] px-[18px] py-[14px]">
          <SvgIcon
            src={CAPITAL_ALLOCATION_ASSETS.guardrailsNoteIcon}
            size={20}
          />
          <p className="text-[15px] font-semibold leading-[1.6] text-[#34243D]">
            Zoiko Markets is a strategic holding company, not a bank, broker,
            custodian or investment adviser.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
