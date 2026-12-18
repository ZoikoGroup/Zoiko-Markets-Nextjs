"use client";

import Image from "next/image";
import { useState } from "react";
import { ENTITLEMENT_CHECKS, EXCEPTIONS, STATUS_SEMANTICS } from "./data";
import { CheckTickIcon, ExceptionIcon } from "./icons";
import { SectionHeader } from "./ui";

export function EntitlementChecksSection() {
  const [checkedState, setCheckedState] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(ENTITLEMENT_CHECKS.map((item) => [item.id, true]))
  );

  const failedChecks = ENTITLEMENT_CHECKS.filter((item) => !checkedState[item.id]);
  const allPass = failedChecks.length === 0;

  const toggle = (id: string) => {
    setCheckedState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="bg-[#F7F8F3] border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 09"
          label="Identity, permissions and entitlements"
          dots={["#34243D"]}
          title="Seven independent checks"
          lead="Try it: untick any check. One failure blocks the action — passing the others doesn’t compensate."
        />

        <div className="pt-[42px] grid grid-cols-1 lg:grid-cols-[743.59px_400.4px] gap-[32px] items-start">
          {/* Left interactive checklist */}
          <div className="grid grid-cols-1 gap-[8px]">
            {ENTITLEMENT_CHECKS.map((check) => {
              const isPassed = checkedState[check.id];
              return (
                <button
                  key={check.id}
                  type="button"
                  role="checkbox"
                  aria-checked={isPassed}
                  onClick={() => toggle(check.id)}
                  className="w-full text-left bg-white border-[0.8px] border-[#DCDED9] px-[18px] py-[14px] grid grid-cols-[20px_1fr_auto] gap-[14px] items-center hover:border-[#B4965A] transition-colors cursor-pointer"
                >
                  <span
                    className={`w-[20px] h-[20px] rounded-[2px] flex items-center justify-center border transition-colors ${
                      isPassed
                        ? "bg-[#34243D] border-[#34243D]"
                        : "bg-white border-[#767676]"
                    }`}
                  >
                    {isPassed && <CheckTickIcon />}
                  </span>

                  <span>
                    <span className="block text-[16px] font-medium leading-[26.4px] text-[#1F2925]">
                      {check.title}
                    </span>
                    <span className="block text-[13px] leading-[21.45px] text-[#5F6863]">
                      {check.description}
                    </span>
                  </span>

                  <span
                    className={`inline-flex items-center px-[8px] py-[3px] text-[10.5px] font-semibold tracking-[0.12em] uppercase border-[0.8px] ${
                      isPassed
                        ? "text-[#2F5A3F] border-[#2F5A3F]"
                        : "text-[#9A3E1C] border-[#9A3E1C] bg-[#FFF8F4]"
                    }`}
                  >
                    {isPassed ? "Pass" : "Fail"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right outcome + server rack image */}
          <div className="flex flex-col gap-[10px]">
            <div className="bg-[#08111F] p-[28px] min-h-[180.25px]">
              <p className="pt-[6px] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B4965A]">
                Outcome (illustrative)
              </p>
              <p
                className={`pt-[10px] text-[28px] font-medium tracking-[-0.02em] leading-[1.2] ${
                  allPass ? "text-white" : "text-[#F2B9A0]"
                }`}
              >
                {allPass ? "May proceed" : "Action blocked"}
              </p>
              <p className="pt-[10px] text-[14.5px] leading-[23.92px] text-[#C9D0D8]">
                {allPass
                  ? "All seven checks pass. Each one was evaluated on its own."
                  : `Blocked by failing check: ${failedChecks.map((c) => c.title).join(", ")}. Passing the remaining checks does not override a single failure.`}
              </p>
            </div>

            <div className="relative w-full h-[399.9px] overflow-hidden bg-[#08111F]">
              <Image
                src="/images/transaction-enablement-infrastructure/checks-server.webp"
                alt="Server rack infrastructure hardware"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExceptionsAndRecoverySection() {
  return (
    <section className="bg-[#E8EEE7] border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 10"
          label="Exceptions and recovery"
          dots={["#34243D", "#B4965A", "#8FA597"]}
          title="When things don’t go to plan"
          lead="Eight conceptual exception types — each handled explicitly rather than silently."
        />

        <div className="pt-[42px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[12px]">
          {EXCEPTIONS.map((item) => (
            <div
              key={item.id}
              className="relative bg-white border-[0.8px] border-[#DCDED9] p-[22px] min-h-[170.45px]"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 bottom-0 w-[3px]"
                style={{ backgroundColor: item.barColor }}
              />
              <ExceptionIcon id={item.id} />
              <h3 className="pt-[12px] text-[17px] font-medium leading-[28.05px] text-[#1F2925]">
                {item.title}
              </h3>
              <p className="pt-[2px] text-[14px] leading-[24px] text-[#5F6863]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TransactionStatusSemanticsSection() {
  return (
    <section
      id="status-semantics"
      className="bg-[#08111F] border-b-[0.8px] border-[#08111F] py-[50px]"
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 11"
          label="Transaction status semantics"
          theme="dark"
          dots={["#8FA597"]}
          title="Five words that mean five different things"
          lead="The authorized external party owns final outcomes. A receipt is never proof of settlement."
        />

        <div className="pt-[42px]">
          <div className="flex flex-col lg:flex-row lg:items-start gap-[24px] lg:gap-0">
            {STATUS_SEMANTICS.map((item, idx) => (
              <div key={item.word} className="flex flex-col lg:flex-row lg:items-start lg:flex-1">
                <div className="px-0 lg:px-[10px] flex-1">
                  <p className="text-[32px] xl:text-[38px] font-medium tracking-[-0.035em] leading-[1.15] text-white">
                    {item.word}
                  </p>
                  <p className="pt-[8px] text-[13.5px] leading-[22.27px] text-[#AEB7C2]">
                    {item.meaning}
                  </p>
                  <div className="pt-[10px]">
                    <span className="inline-block px-[7.8px] py-[3.8px] border-[0.8px] border-[#B4965A]/50 text-[10.5px] font-semibold tracking-[0.12em] uppercase text-[#B4965A]">
                      {item.badge}
                    </span>
                  </div>
                </div>

                {idx < STATUS_SEMANTICS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden lg:block px-[6px] pt-[2px] text-[40px] font-light leading-none text-[#B4965A] select-none"
                  >
                    ≠
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-[30px] border-[0.8px] border-[#B4965A]/50 px-[20px] py-[18px] flex items-center gap-[12px]">
            <svg
              viewBox="0 0 20 20"
              fill="none"
              className="w-5 h-5 shrink-0"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="7.5" stroke="#B4965A" strokeWidth="1.33333" />
              <path
                d="M10 9.16602V13.3327M10 6.66602H10.0083"
                stroke="#B4965A"
                strokeWidth="1.33333"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <p className="text-[15px] leading-[24.75px] text-[#E8D9B5]">
              Each status is recorded separately. Showing one never implies the
              next.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
