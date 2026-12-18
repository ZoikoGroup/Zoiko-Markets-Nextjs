import Image from "next/image";
import Link from "next/link";
import {
  ESCALATION_TABLE_ROWS,
  EVIDENCE_LOOP_STEPS,
  IMG_BASE,
  IMPROVEMENT_RECORD_ROWS,
} from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function EscalationMatrixSection() {
  return (
    <section className="bg-[#F7F3F8] py-16 lg:py-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Shared infrastructure and autonomy</EyebrowRow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Local decisions, clear escalation
              </h2>
            </div>

            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              A proposed split. Final decision rights would be set for each
              business.
            </p>
          </div>

          <div
            className="overflow-x-auto rounded-[22px] border border-[#E7E1E9] bg-white"
            style={{
              boxShadow: "0px 10px 30px -18px rgba(52, 36, 61, 0.35)",
            }}
          >
            <table className="w-full min-w-[700px] border-collapse text-left">
              <thead>
                <tr className="bg-[#34243D]">
                  <th className="w-[24%] px-[22px] py-[16px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                    Decision area
                  </th>
                  <th className="w-[36%] px-[22px] py-[16px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                    Decided locally
                  </th>
                  <th className="w-[40%] px-[22px] py-[16px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                    Escalated to the group
                  </th>
                </tr>
              </thead>
              <tbody>
                {ESCALATION_TABLE_ROWS.map((row, idx) => (
                  <tr
                    key={row.area}
                    className={idx > 0 ? "border-t border-[#E7E1E9]" : ""}
                  >
                    <td className="px-[22px] py-[16px] text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                      {row.area}
                    </td>
                    <td className="px-[22px] py-[16px] text-[15px] leading-[24px] text-[#1D1722]">
                      {row.local}
                    </td>
                    <td className="px-[22px] py-[16px] text-[15px] leading-[24px] text-[#8A3420]">
                      {row.escalated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function EvidenceLoopSection() {
  return (
    <section className="relative overflow-hidden bg-[#150C1B] py-16 text-white lg:py-[112px]">
      <Image
        src={`${IMG_BASE}/evidence-loop-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-[0.45]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.93) 0%, rgba(21, 12, 27, 0.62) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[64px]">
          {/* Left copy + 5 step pills */}
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow tone="straw">Evidence-led improvement loop</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              Measure, decide, measure again
            </h2>
            <p className="text-[17px] leading-[1.6] text-white/75 sm:text-[18px]">
              Improvement starts from a baseline and returns to it. The example
              is synthetic, with no real figures.
            </p>

            <ol className="flex flex-wrap items-center gap-[10px] pt-[9px]">
              {EVIDENCE_LOOP_STEPS.map((step, idx) => (
                <li
                  key={step.number}
                  className="inline-flex items-center gap-[8px] rounded-full border border-white/20 bg-white/10 px-[14px] py-[8px] pl-[8px]"
                >
                  <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                    {step.number}
                  </span>
                  <span className="text-[14.5px] font-semibold leading-[1.6] text-white">
                    {step.label}
                  </span>
                  {idx < EVIDENCE_LOOP_STEPS.length - 1 && (
                    <span className="pl-[2px] text-[14.5px] font-semibold text-[#D7C08F]">
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Right Improvement Record specimen card */}
          <div
            className="flex flex-col gap-[10px] rounded-[22px] bg-white/[0.97] p-[26px]"
            style={{
              boxShadow: "0px 40px 80px -30px rgba(0, 0, 0, 0.7)",
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                Improvement record
              </strong>

              <span className="inline-flex items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px]">
                <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold text-[#E9DBB9]">
                  !
                </span>
                <span className="text-[12.5px] font-bold tracking-[0.02em] text-[#150C1B]">
                  Synthetic example
                </span>
              </span>
            </div>

            <dl className="flex flex-col">
              {IMPROVEMENT_RECORD_ROWS.map((row) => (
                <div
                  key={row.term}
                  className="grid grid-cols-[120px_minmax(0,1fr)] gap-[12px] border-b border-dashed border-[#E7E1E9] py-[11px]"
                >
                  <dt className="text-[14.5px] leading-[23.2px] text-[#6B6372]">
                    {row.term}
                  </dt>
                  <dd className="text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                    {row.detail}
                  </dd>
                </div>
              ))}
              <div className="grid grid-cols-[120px_minmax(0,1fr)] items-center gap-[12px] py-[11px]">
                <dt className="text-[14.5px] leading-[23.2px] text-[#6B6372]">
                  Revision
                </dt>
                <dd>
                  <StatusBadge label="Pending review" tone="lilac" />
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function TalvrinSection() {
  return (
    <section className="bg-white pb-4 pt-16 lg:pb-[56px] lg:pt-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] bg-[#1E1226] text-white lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {/* Left photo */}
          <div className="relative min-h-[320px] w-full lg:min-h-[518px]">
            <Image
              src={`${IMG_BASE}/talvrin-flagship.webp`}
              alt="Seen from above, a person typing on a laptop beside white flowers and a coffee"
              fill
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
          </div>

          {/* Right copy */}
          <div className="flex flex-col items-start justify-center gap-[15px] p-7 sm:p-[48px]">
            <EyebrowRow tone="straw">Specialist example</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              Talvrin, the confirmed flagship
            </h2>
            <p className="text-[16px] leading-[1.6] text-white/[0.78]">
              Talvrin is Zoiko Markets’ confirmed flagship for evidence-linked
              public-market intelligence and monitoring. It shows the kind of
              specialist business the five levers are meant for.
            </p>

            <div className="grid w-full grid-cols-1 gap-[12px] pt-[1px] sm:grid-cols-2">
              <div className="flex flex-col gap-[8px] rounded-[14px] border border-white/[0.14] bg-white/[0.06] p-[16px]">
                <StatusBadge label="Verified" tone="green" />
                <p className="text-[14.5px] leading-[23.2px] text-white/[0.78]">
                  Talvrin’s identity as flagship and trading name
                </p>
              </div>

              <div className="flex flex-col gap-[8px] rounded-[14px] border border-white/[0.14] bg-white/[0.06] p-[16px]">
                <StatusBadge label="Not asserted" tone="gray" hollowDot />
                <p className="text-[14.5px] leading-[23.2px] text-white/[0.78]">
                  Unlaunched features, connectors or scaling results
                </p>
              </div>
            </div>

            <Link
              href="/talvrin"
              className="mt-1 inline-flex items-center gap-[10px] rounded-full border border-[#D7C08F] px-[24px] py-[14px] text-[15.5px] font-semibold leading-[1.2] text-white transition-colors hover:bg-white/10"
            >
              <span>About Talvrin</span>
              <SvgIcon
                src={`${IMG_BASE}/icon-arrow-right-white.svg`}
                size={18}
              />
            </Link>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
