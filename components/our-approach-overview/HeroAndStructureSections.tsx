import React from 'react';
import Image from 'next/image';
import {
  ArrowRightWhiteIcon,
  DoctrineCheckIcon,
  InfoCircleIcon,
} from './icons';
import { DOCTRINE_COLUMNS, OWNERSHIP_STACK } from './data';
import { ResponsiveLines, SectionShell } from './ui';

function HeroOwnershipDiagram() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[410.66px] select-none"
      role="img"
      aria-label="Diagram: the holding company core (stewardship, capital, governance, shared infrastructure) surrounded by operating businesses that lead customers, product and execution."
    >
      <svg
        viewBox="0 0 410.66 410.66"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="205.33"
          cy="205.33"
          r="186.66"
          stroke="rgba(247, 248, 243, 0.5)"
          strokeWidth="0.9333"
          strokeDasharray="2.8 5.6"
        />
        <circle
          cx="205.33"
          cy="205.33"
          r="140"
          fill="rgba(247, 248, 243, 0.08)"
          stroke="rgba(247, 248, 243, 0.7)"
          strokeWidth="0.9333"
        />
        <circle
          cx="205.33"
          cy="205.33"
          r="80.265"
          fill="#F7F8F3"
          stroke="#B4965A"
          strokeWidth="1.8666"
        />
      </svg>

      <div className="absolute left-1/2 top-[0.9%] -translate-x-1/2 whitespace-nowrap text-center text-[9.33px] font-normal tracking-[0.06em] text-[#E8D9B5]">
        DECENTRALIZE
      </div>

      {/* Outer ring operating badges */}
      <div className="absolute left-[4.55%] top-[12.73%] flex h-[26.13px] w-[108.26px] items-center justify-center rounded-full border border-[#B4965A]/60 bg-[#34243D] text-[10.27px] text-white">
        Customers
      </div>
      <div className="absolute right-[4.55%] top-[12.73%] flex h-[26.13px] w-[108.26px] items-center justify-center rounded-full border border-[#B4965A]/60 bg-[#34243D] text-[10.27px] text-white">
        Product
      </div>
      <div className="absolute bottom-[12.73%] right-[4.55%] flex h-[26.13px] w-[108.26px] items-center justify-center rounded-full border border-[#B4965A]/60 bg-[#34243D] text-[10.27px] text-white">
        Execution
      </div>
      <div className="absolute bottom-[12.73%] left-[4.55%] flex h-[26.13px] w-[108.26px] items-center justify-center rounded-full border border-[#B4965A]/60 bg-[#34243D] text-[10.27px] text-white">
        Category expertise
      </div>

      {/* Middle ring holding company badges */}
      <div className="absolute left-1/2 top-[12.95%] flex h-[24.27px] w-[89.6px] -translate-x-1/2 items-center justify-center rounded-full border border-[#B4965A] bg-[#F7F8F3] text-[10.27px] text-[#1F2925]">
        Stewardship
      </div>
      <div className="absolute right-[9.98%] top-1/2 flex h-[24.27px] w-[67.2px] -translate-y-1/2 items-center justify-center rounded-full border border-[#B4965A] bg-[#F7F8F3] text-[10.27px] text-[#1F2925]">
        Capital
      </div>
      <div className="absolute bottom-[12.95%] left-1/2 flex h-[24.27px] w-[130.66px] -translate-x-1/2 items-center justify-center rounded-full border border-[#B4965A] bg-[#F7F8F3] text-[10.27px] text-[#1F2925]">
        Shared infrastructure
      </div>
      <div className="absolute left-[7.73%] top-1/2 flex h-[24.27px] w-[85.86px] -translate-y-1/2 items-center justify-center rounded-full border border-[#B4965A] bg-[#F7F8F3] text-[10.27px] text-[#1F2925]">
        Governance
      </div>

      {/* Core circle */}
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
        <span className="text-[9.33px] font-normal tracking-[0.06em] text-[#8A6E35]">
          CENTRALIZE
        </span>
        <span className="mt-1 text-[14px] font-bold leading-[1.2] text-[#1F2925]">
          Holding
          <br />
          company
        </span>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="border-b border-[#DCDED9] bg-[#F7F8F3] px-5 sm:px-8 lg:px-[100px]">
      <div className="mx-auto max-w-[1240px] pb-8 pt-[28px] lg:px-[32px] lg:pb-[32px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[56px]">
          <div className="pt-[20px] lg:pt-[48.8px]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
              Our approach / Active ownership
            </p>
            <h1 className="mt-[15.2px] text-[44px] font-bold leading-[1.02] tracking-[-0.04em] text-[#1F2925] sm:text-[58px] lg:text-[68px]">
              Our Approach
              <br />
              Overview
            </h1>

            <p className="mt-[18px] max-w-[606px] text-[22px] font-normal leading-[1.3] tracking-[-0.015em] text-[#1F2925] sm:text-[26px]">
              Active ownership with room for{' '}
              <span className="text-[#8A6E35]">operating speed.</span>
            </p>

            <div className="mt-[15.2px] max-w-[580px] border-l-2 border-[#B4965A] pl-[18px] pt-[6.8px]">
              <p className="text-[16px] leading-[26px] text-[#5F6863] sm:text-[17px] sm:leading-[28.05px]">
                Zoiko Markets combines holding-company portfolio stewardship,
                <span className="lg:hidden"> </span>
                <br className="hidden lg:inline" />
                capital discipline, governance and reusable strategic capabilities with
                <span className="lg:hidden"> </span>
                <br className="hidden lg:inline" />
                operating-company expertise and day-to-day decision-making.
              </p>
            </div>

            <div className="mt-[30px] flex flex-wrap items-center gap-[12px]">
              <a
                href="#five-functions"
                className="inline-flex h-[46px] items-center gap-[10px] rounded-[2px] border border-[#34243D] bg-[#34243D] px-[22px] text-[14.5px] font-medium text-white transition-colors hover:bg-[#26192d]"
              >
                <span>See the five ownership functions</span>
                <ArrowRightWhiteIcon />
              </a>
              <a
                href="#decision-rights"
                className="inline-flex h-[46px] items-center rounded-[2px] border border-[#B9BDB8] px-[22px] text-[14.5px] font-medium text-[#1F2925] transition-colors hover:bg-white"
              >
                Who decides what
              </a>
            </div>
          </div>

          <div
            className="relative flex min-h-[460px] w-full flex-col justify-between overflow-hidden px-6 py-10 sm:min-h-[540px] lg:h-[593.89px] lg:px-[28px] lg:py-0"
            style={{
              background: 'linear-gradient(144deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)',
            }}
          >
            <Image
              src="/images/our-approach-overview/hero-bg.webp"
              alt="Modern financial office architectural backdrop"
              fill
              priority
              sizes="(min-width: 1024px) 467px, 100vw"
              className="object-cover opacity-90"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(144deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)',
              }}
            />

            <div className="relative z-10 my-auto flex w-full items-center justify-center lg:pt-[18px]">
              <HeroOwnershipDiagram />
            </div>

            <p className="relative z-10 mt-6 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/75 lg:absolute lg:bottom-[18px] lg:left-[20px] lg:mt-0">
              Illustrative ownership model
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NoteBanner() {
  return (
    <div className="border-b border-[#DCDED9] bg-[#E8EEE7] px-5 sm:px-8 lg:px-[100px]">
      <div className="mx-auto flex max-w-[1240px] items-start gap-[12px] py-[16px] lg:px-[32px]">
        <div className="pt-[2px]">
          <InfoCircleIcon />
        </div>
        <p className="text-[14px] leading-[1.65] text-[#3C4641]">
          The examples on this page explain an ownership approach. They are not evidence of a specific investment approval, operational deployment or promised financial outcome.
        </p>
      </div>
    </div>
  );
}

export function StructureSection() {
  return (
    <SectionShell
      id="structure"
      number="01"
      label="Structure"
      title="Where Zoiko Markets sits"
      subtitle={
        <>
          A specialist markets holding company within Zoiko Financial Group Inc. that builds,
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          owns, governs and scales businesses across market intelligence, financial data and
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          market infrastructure.
        </>
      }
      variant="white"
    >
      <div className="mt-[27px] grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-[40px]">
        <div className="flex flex-col items-end gap-[14px] pb-[14px]">
          {OWNERSHIP_STACK.map((item) => {
            const isTalvrin = item.variant === 'talvrin';
            const isBusinesses = item.variant === 'businesses';
            const hasElbow = item.variant !== 'parent';

            return (
              <div
                key={item.title}
                className={`relative flex items-center justify-between gap-3 px-[20px] py-[18px] ${
                  item.desktopWidthClass
                } ${
                  isTalvrin
                    ? 'border border-[#B4965A] bg-[#FBF8F1]'
                    : isBusinesses
                      ? 'border border-dashed border-[#DCDED9] bg-white'
                      : 'border border-[#DCDED9] bg-white'
                }`}
              >
                {hasElbow && (
                  <span
                    className="pointer-events-none hidden lg:block absolute -left-[19px] -top-[14px] h-[45px] w-[19px] border-b border-l border-[#B4965A]"
                    aria-hidden="true"
                  />
                )}
                <div className="flex items-center gap-[10px]">
                  <span className="h-[8px] w-[8px] shrink-0 rounded-full bg-[#B4965A]" />
                  <span className="whitespace-pre-line text-[16px] font-semibold leading-[26.39px] text-[#1F2925]">
                    {item.title}
                  </span>
                </div>
                <div className="shrink-0 text-right text-[12.5px] leading-[1.65] text-[#5F6863]">
                  {item.roleLines.map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i < item.roleLines.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-[6px]">
          <div className="relative h-[280px] w-full overflow-hidden sm:h-[360px]">
            <Image
              src="/images/our-approach-overview/structure-towers.webp"
              alt="Corporate office towers"
              fill
              sizes="(min-width: 1024px) 558px, 100vw"
              className="object-cover"
            />
          </div>
          <p className="text-[13.5px] leading-[22.27px] text-[#5F6863]">
            Only approved portfolio entries are listed. Talvrin is shown as a flagship
            <span className="lg:hidden"> </span>
            <br className="hidden lg:inline" />
            brand, not as a separate legal entity.
          </p>
        </div>
      </div>
    </SectionShell>
  );
}

export function DoctrineSection() {
  return (
    <SectionShell
      id="doctrine"
      number="02"
      label="Doctrine"
      title="One principle, two directions"
      subtitle={
        <>
          The holding company concentrates what benefits from scale. The businesses keep
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          what depends on closeness to customers and speed.
        </>
      }
      variant="white"
    >
      <div className="mt-[26px] grid grid-cols-1 border border-[#DCDED9] lg:grid-cols-2">
        <div className="bg-[#08111F] p-7 sm:p-[40px] lg:pb-[65px]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
            {DOCTRINE_COLUMNS.holding.label}
          </p>
          <h3 className="mt-[10px] text-[26px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[30px] sm:leading-[33.59px]">
            {DOCTRINE_COLUMNS.holding.headingPrefix}
            <br />
            <span className="text-[#B4965A]">{DOCTRINE_COLUMNS.holding.headingEmphasis}</span>
          </h3>
          <ul className="mt-[23px] flex flex-col gap-[12px]">
            {DOCTRINE_COLUMNS.holding.items.map((item) => (
              <li key={item} className="flex items-start gap-[12px]">
                <span className="pt-[3px]">
                  <DoctrineCheckIcon />
                </span>
                <span className="text-[15.5px] leading-[25.58px] text-[#C9D0D8]">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-[#DCDED9] bg-white p-7 sm:p-[40px] lg:border-l lg:border-t-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
            {DOCTRINE_COLUMNS.operating.label}
          </p>
          <h3 className="mt-[10px] text-[26px] font-medium leading-[1.15] tracking-[-0.03em] text-[#1F2925] sm:text-[30px] sm:leading-[33.59px]">
            {DOCTRINE_COLUMNS.operating.headingPrefix}
            <br />
            <span className="text-[#8A6E35]">{DOCTRINE_COLUMNS.operating.headingEmphasis}</span>
          </h3>
          <ul className="mt-[23px] flex flex-col gap-[12px]">
            {DOCTRINE_COLUMNS.operating.items.map((item) => (
              <li key={item} className="flex items-start gap-[12px]">
                <span className="pt-[3px]">
                  <DoctrineCheckIcon />
                </span>
                <span className="text-[15.5px] leading-[25.58px] text-[#1F2925]">
                  <ResponsiveLines lines={item.split('\n')} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-[18px] flex items-start gap-[12px]">
        <div className="pt-[2px]">
          <InfoCircleIcon />
        </div>
        <p className="text-[14.5px] leading-[23.93px] text-[#5F6863]">
          {DOCTRINE_COLUMNS.footnote}
        </p>
      </div>
    </SectionShell>
  );
}
