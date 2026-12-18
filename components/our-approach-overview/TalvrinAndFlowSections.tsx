import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightGoldIcon } from './icons';
import { DECISION_FLOW_STEPS, TALVRIN_SPECS } from './data';
import { ResponsiveLines, SectionShell } from './ui';

export function TalvrinContextSection() {
  return (
    <SectionShell
      id="flagship-brand"
      number="09"
      label="Flagship brand"
      title="Talvrin, in context"
      subtitle={
        <>
          Talvrin is Zoiko Markets’ confirmed flagship brand, being built around source-linked
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          evidence and traceable calculations.
        </>
      }
      variant="firefly"
    >
      <div className="mt-[26px] grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,493px)] lg:gap-[48px]">
        <div className="flex flex-col gap-[16px]">
          <div className="border border-[#B4965A]/40 p-[28px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
              What we can say
            </p>

            <dl className="mt-[12px] flex flex-col">
              {TALVRIN_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-1 border-b border-dashed border-white/14 py-[12px] sm:flex-row sm:items-start sm:gap-[12px]"
                >
                  <dt className="shrink-0 text-[14.5px] leading-[23.93px] text-[#8F99A6] sm:w-[150px]">
                    {spec.label}
                  </dt>
                  <dd className="text-[14.5px] leading-[23.93px] text-white">
                    <ResponsiveLines lines={spec.lines} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="pt-[2px] text-[14px] leading-[23.09px] text-[#8F99A6]">
            Not presented as an independent subsidiary, and no features are
            <span className="lg:hidden"> </span>
            <br className="hidden lg:inline" />
            described as deployed.
          </p>

          <div className="pt-[4px]">
            <Link
              href="/portfolio/talvrin"
              className="inline-flex items-center gap-[8px] border-b border-[#B4965A] pb-[2px] text-[14.5px] font-medium text-[#B4965A] transition-opacity hover:opacity-80"
            >
              <span>Explore Talvrin</span>
              <ArrowRightGoldIcon />
            </Link>
          </div>
        </div>

        <div className="relative h-[300px] w-full overflow-hidden sm:h-[380px]">
          <Image
            src="/images/our-approach-overview/talvrin-market-data.webp"
            alt="Market data on a screen"
            fill
            sizes="(min-width: 1024px) 493px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </SectionShell>
  );
}

export function ExampleFlowSection() {
  return (
    <SectionShell
      id="example"
      number="10"
      label="Example"
      title="How a decision might flow"
      subtitle="An illustrative scenario showing how responsibilities connect in practice."
      variant="white"
    >
      <div className="relative mt-[26px] border border-dashed border-[#B4965A] bg-[#FFFDF8] px-6 pb-[36px] pt-[62px] sm:px-[36px]">
        <div className="absolute left-[29px] top-[14px] inline-flex items-center rounded-[2px] border border-[#8A6E35] bg-[#FFFDF8] px-[10px] py-[5px]">
          <span className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#8A6E35]">
            Example · not an actual approval
          </span>
        </div>

        <p className="max-w-[720px] text-[15.5px] leading-[25.58px] text-[#1F2925]">
          A portfolio business proposes extending a product into a new market segment.
        </p>

        <ol className="mt-[10px] grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {DECISION_FLOW_STEPS.map((step, index) => (
            <li key={step.title} className="relative pt-[20px] lg:pr-[22px]">
              <div className="relative flex items-center">
                <span className="relative z-10 inline-block h-[40px] w-[40px] shrink-0 rounded-full bg-[#34243D]" />
                {index < DECISION_FLOW_STEPS.length - 1 && (
                  <span
                    className="hidden h-[1px] flex-1 bg-[#B4965A] lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>

              <h3 className="mt-[12.5px] text-[16px] font-semibold leading-[1.65] text-[#1F2925]">
                {step.title}
              </h3>
              <p className="mt-[1.5px] text-[14px] leading-[1.65] text-[#5F6863]">
                {step.lines.map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < step.lines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </p>
            </li>
          ))}
        </ol>

        <p className="mt-[14px] pt-[14px] text-[13.5px] leading-[22.28px] text-[#8A6E35]">
          Shown to explain the model only. It does not describe a real proposal, approval or deployment.
        </p>
      </div>
    </SectionShell>
  );
}
