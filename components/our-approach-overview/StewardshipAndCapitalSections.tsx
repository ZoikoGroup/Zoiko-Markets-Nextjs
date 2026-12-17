import React from 'react';
import Image from 'next/image';
import {
  CAPITAL_TESTS,
  STEWARDSHIP_OUTCOMES,
  STEWARDSHIP_STEPS,
} from './data';
import { ResponsiveLines, SectionShell } from './ui';

function StewardshipCycleDiagram() {
  return (
    <div
      className="relative mx-auto aspect-[485/424] w-full max-w-[485px] select-none"
      role="img"
      aria-label="Conceptual stewardship cycle: mandate, priorities, review, outcome and re-assessment."
    >
      <svg
        viewBox="0 0 485 424"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="242.75"
          cy="222"
          rx="165.5"
          ry="151.36"
          stroke="rgba(180, 150, 90, 0.5)"
          strokeWidth="1.01"
          strokeDasharray="4.04 7.06"
        />
      </svg>

      {/* Orbiting pentagon nodes */}
      <div className="absolute left-[41.86%] top-[5.71%] flex h-[17.14%] w-[16.38%] items-center justify-center rounded-full border border-[#B4965A] bg-[#111C2E] text-[10px] text-white sm:text-[11.6px]">
        Mandate
      </div>
      <div className="absolute left-[76.44%] top-[31.91%] flex h-[17.14%] w-[16.38%] items-center justify-center rounded-full border border-[#B4965A] bg-[#111C2E] text-[10px] text-white sm:text-[11.6px]">
        Priorities
      </div>
      <div className="absolute left-[63.25%] top-[74.76%] flex h-[17.14%] w-[16.38%] items-center justify-center rounded-full border border-[#B4965A] bg-[#111C2E] text-[10px] text-white sm:text-[11.6px]">
        Review
      </div>
      <div className="absolute left-[20.48%] top-[74.76%] flex h-[17.14%] w-[16.38%] items-center justify-center rounded-full border border-[#B4965A] bg-[#111C2E] text-[10px] text-white sm:text-[11.6px]">
        Outcome
      </div>
      <div className="absolute left-[7.28%] top-[31.91%] flex h-[17.14%] w-[16.38%] items-center justify-center rounded-full border border-[#B4965A] bg-[#111C2E] text-[10px] text-white sm:text-[11.6px]">
        Re-assess
      </div>

      {/* Center outcomes */}
      <div className="absolute left-1/2 top-[41.78%] flex w-[31.85%] -translate-x-1/2 flex-col gap-[4px]">
        {STEWARDSHIP_OUTCOMES.map((item) => (
          <div
            key={item}
            className="flex h-[14.13px] items-center justify-center rounded-full bg-[#B4965A]/12 text-[10px] text-[#C9D0D8] sm:text-[10.6px]"
          >
            {item}
          </div>
        ))}
      </div>

      <p className="absolute bottom-[1.5%] left-1/2 w-full -translate-x-1/2 text-center text-[10.1px] uppercase tracking-[0.04em] text-[#8F99A6]">
        CONCEPTUAL — NOT A DEPLOYED PROCESS
      </p>
    </div>
  );
}

export function StewardshipSection() {
  return (
    <SectionShell
      id="stewardship"
      number="05"
      label="Stewardship"
      title="A cycle, not a one-off decision"
      subtitle={
        <>
          Stewardship moves from mandate to agreed priorities and regular review. Each review
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          can lead to a different outcome.
        </>
      }
      variant="firefly-gradient"
    >
      <div className="mt-[26px] grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[48px]">
        <StewardshipCycleDiagram />

        <ol className="flex flex-col">
          {STEWARDSHIP_STEPS.map((step) => (
            <li
              key={step.title}
              className="flex gap-[10px] border-b border-white/12 py-[16px] first:pt-0"
            >
              <span className="hidden w-[44px] shrink-0 sm:block" aria-hidden="true" />
              <div className="flex flex-col">
                <h3 className="text-[14.5px] font-medium leading-[23.93px] text-white">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[23.93px] text-[#C9D0D8]">
                  <ResponsiveLines lines={step.descriptionLines} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </SectionShell>
  );
}

export function CapitalSection() {
  return (
    <SectionShell
      id="capital"
      number="06"
      label="Capital"
      title="How capital is assessed"
      subtitle={
        <>
          Proposals come from operating businesses. The owner reviews them against three
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          tests.
        </>
      }
      variant="white"
    >
      <div className="mt-[26px] grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.10fr)_minmax(0,1fr)] lg:gap-[48px]">
        <div className="relative h-[300px] w-full overflow-hidden sm:h-[420px]">
          <Image
            src="/images/our-approach-overview/capital-analyst.webp"
            alt="Analyst reviewing figures at a desk"
            fill
            sizes="(min-width: 1024px) 522px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[20px]">
          <ol className="border-t border-[#1F2925]">
            {CAPITAL_TESTS.map((test) => (
              <li
                key={test.number}
                className="flex gap-[16px] border-b border-[#DCDED9] py-[22px]"
              >
                <span className="w-[56px] shrink-0 text-[28px] font-medium leading-none tracking-[-0.03em] text-[#B4965A]">
                  {test.number}
                </span>
                <div className="flex flex-col gap-[2px]">
                  <h3 className="text-[18px] font-medium leading-[1.65] text-[#5F6863]">
                    {test.title}
                  </h3>
                  <p className="text-[14.5px] leading-[23.93px] text-[#5F6863]">
                    <ResponsiveLines lines={test.descriptionLines} />
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="border-l-2 border-[#B4965A] bg-[#F7F8F3] px-[18px] py-[16px]">
            <p className="text-[14px] leading-[23.09px] text-[#5F6863]">
              Owner review is conditional. Nothing here implies
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              guaranteed funding or returns.
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
