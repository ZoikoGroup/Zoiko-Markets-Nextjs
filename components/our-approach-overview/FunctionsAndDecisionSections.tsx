import React from 'react';
import { FunctionIcon } from './icons';
import {
  DECISION_LEGEND,
  DECISION_RIGHTS_ROWS,
  FIVE_FUNCTIONS,
  type DecisionBadgeKind,
} from './data';
import { ResponsiveLines, SectionShell } from './ui';

function DecisionDot({ kind }: { kind: DecisionBadgeKind }) {
  if (kind === 'leads') {
    return (
      <span
        className="mt-[6px] inline-block h-[10px] w-[10px] shrink-0 rounded-full border-2 border-[#34243D] bg-[#34243D]"
        aria-hidden="true"
      />
    );
  }
  if (kind === 'approves') {
    return (
      <span
        className="mt-[6px] inline-block h-[10px] w-[10px] shrink-0 rounded-full border-2 border-[#B4965A] bg-[#B4965A]"
        aria-hidden="true"
      />
    );
  }
  if (kind === 'baseline') {
    return (
      <span
        className="mt-[6px] inline-block h-[10px] w-[10px] shrink-0 rounded-full border-2 border-[#34243D]"
        style={{
          background: 'linear-gradient(90deg, #34243D 50%, rgba(52, 36, 61, 0) 50%)',
        }}
        aria-hidden="true"
      />
    );
  }
  return (
    <span
      className="mt-[6px] inline-block h-[10px] w-[10px] shrink-0 rounded-full border-2 border-[#34243D] bg-transparent"
      aria-hidden="true"
    />
  );
}

export function FiveFunctionsSection() {
  return (
    <SectionShell
      id="five-functions"
      number="03"
      label="Five functions"
      title="How the holding company adds value"
      subtitle="Five published ownership functions describe what Zoiko Markets does as an owner."
      variant="nurse"
    >
      <div className="mt-[30px] grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-6">
        {FIVE_FUNCTIONS.map((fn, index) => (
          <article
            key={fn.number}
            className={`flex min-h-[247px] flex-col border border-[#DCDED9] bg-white p-[29px] lg:min-h-[258px] ${fn.rowSpanClass}`}
          >
            <span className="text-[13px] font-medium tracking-[0.1em] text-[#8A6E35]">
              {fn.number}
            </span>
            <div className="mt-[10px] flex h-[48px] w-[48px] items-center justify-center rounded-full border border-[#B4965A]">
              <FunctionIcon index={index} />
            </div>
            <h3 className="mt-[12px] text-[21px] font-medium leading-[23.52px] tracking-[-0.025em] text-[#1F2925]">
              <ResponsiveLines lines={fn.titleLines} />
            </h3>
            <p className="mt-[10px] text-[14.5px] leading-[23.93px] text-[#5F6863]">
              <ResponsiveLines lines={fn.descriptionLines} />
            </p>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

export function DecisionRightsSection() {
  return (
    <SectionShell
      id="decision-rights"
      number="04"
      label="Decision rights"
      title="Who decides what"
      subtitle={
        <>
          A proposed view of accountability between the holding company and operating
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          businesses.
        </>
      }
      variant="white"
    >
      <div className="mt-[25px]">
        <p className="pb-[12px] text-[13px] leading-[1.65] text-[#5F6863]">
          Proposed decision rights — subject to approval
        </p>

        <div className="overflow-x-auto bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#DCDED9] bg-[#F7F8F3]">
                <th className="w-[262px] px-[20px] py-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6863]">
                  Decision area
                </th>
                <th className="w-[184px] px-[20px] py-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6863]">
                  Holding company
                </th>
                <th className="w-[195px] px-[20px] py-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6863]">
                  Operating business
                </th>
                <th className="px-[20px] py-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6863]">
                  Exception / escalation
                </th>
              </tr>
            </thead>
            <tbody>
              {DECISION_RIGHTS_ROWS.map((row) => (
                <tr key={row.areaLines.join(' ')} className="border-b border-[#DCDED9] align-top">
                  <td className="px-[20px] py-[18px] text-[15px] font-medium leading-[1.65] text-[#1F2925]">
                    <ResponsiveLines lines={row.areaLines} />
                  </td>
                  <td className="px-[20px] py-[18px] text-[15px] font-medium leading-[1.65] text-[#1F2925]">
                    <div className="flex items-start gap-[8px]">
                      <DecisionDot kind={row.holdingCompany.badge} />
                      <span>
                        <ResponsiveLines lines={row.holdingCompany.labelLines} />
                      </span>
                    </div>
                  </td>
                  <td className="px-[20px] py-[18px] text-[15px] font-medium leading-[1.65] text-[#1F2925]">
                    <div className="flex items-start gap-[8px]">
                      <DecisionDot kind={row.operatingBusiness.badge} />
                      <span>
                        <ResponsiveLines lines={row.operatingBusiness.labelLines} />
                      </span>
                    </div>
                  </td>
                  <td className="px-[20px] py-[18px] text-[15px] font-normal leading-[1.65] text-[#1F2925]">
                    <ResponsiveLines lines={row.escalationLines} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-[22px] flex flex-wrap items-center gap-x-[20px] gap-y-[10px]">
          {DECISION_LEGEND.map((item) => (
            <div key={item.label} className="flex items-center gap-[8px] text-[13px] text-[#5F6863]">
              <span className="-mt-[5px] flex items-center">
                <DecisionDot kind={item.badge} />
              </span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
