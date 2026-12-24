import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ADMISSION_CRITERIA,
  BOUNDARY_EXCLUSIONS,
  COMPANY_RELATIONSHIP_STEPS,
  RISK_DOMAINS,
} from "./data";
import { BoundaryXIcon, HeroArrowIcon, RiskDomainIcon } from "./icons";

export function AdmissionSection() {
  return (
    <section
      id="admission"
      className="w-full scroll-mt-[84px] bg-white py-[84px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] lg:flex-row lg:items-center lg:gap-[56px] lg:px-[40px]">
        {/* Left Copy Column (0.85fr ≈ 42.5%) */}
        <div className="flex w-full flex-col gap-[14px] pt-[6px] lg:w-[41%] lg:shrink-0">
          <div className="flex items-center gap-[10px]">
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
              Portfolio admission
            </p>
          </div>

          <h2 className="pt-[2px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-[#1D1722] sm:text-[40px] sm:whitespace-pre-line">
            {"Eight questions before\nany business joins"}
          </h2>

          <p className="border-l-[3px] border-[#B4965A] pl-[17px] text-[15px] font-normal leading-[1.6] text-[#1D1722] xl:text-[16px]">
            <span className="lg:block lg:whitespace-nowrap">
              Evaluation is discretionary. Meeting these criteria doesn’t
            </span>{" "}
            <span className="lg:block lg:whitespace-nowrap">
              guarantee approval or financing, and no scoring weights are
            </span>{" "}
            <span className="lg:block lg:whitespace-nowrap">published.</span>
          </p>

          <Link
            href="/admission-criteria"
            className="inline-flex w-fit items-center gap-[6px] pt-[8px] text-[16px] font-bold leading-[1.6] text-[#34243D] underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            <span>Read the Portfolio Admission Criteria</span>
            <HeroArrowIcon className="shrink-0" />
          </Link>
        </div>

        {/* Right 4x2 Criteria Grid (1.15fr) */}
        <ol className="grid flex-1 grid-cols-1 gap-[12px] sm:grid-cols-2 md:grid-cols-4">
          {ADMISSION_CRITERIA.map((item) => (
            <li
              key={item.num}
              className={`flex min-h-[130px] flex-col justify-between rounded-[18px] border p-[18px] ${
                item.dark
                  ? "border-[#34243D] bg-[#34243D]"
                  : "border-[#E7E1E9] bg-[#FBF9F5]"
              }`}
            >
              <span
                className={`text-[13px] font-black leading-[1.3] tracking-[0.08em] ${
                  item.dark ? "text-[#E9DBB9]" : "text-[#7A6230]"
                }`}
              >
                {item.num}
              </span>
              <span
                className={`pt-[16px] text-[16px] font-bold leading-[20.8px] whitespace-pre-line ${
                  item.dark ? "text-white" : "text-[#1D1722]"
                }`}
              >
                {item.title}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function RiskDomainsSection() {
  return (
    <section
      id="risk-domains"
      className="w-full scroll-mt-[84px] bg-[#F7F3F8] py-[84px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] lg:px-[40px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px] pt-[6px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
              <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
                Risk domains and ownership
              </p>
            </div>
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] sm:whitespace-pre-line">
              {"Seven kinds of risk, each\nwith an owner"}
            </h2>
          </div>

          <p className="pb-[0.7px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Ownership sits with the entity that carries the activity. This isn’t a\nclaim of universal coverage or compliance certification."
            }
          </p>
        </div>

        <div className="flex flex-col gap-[20px] lg:flex-row lg:items-stretch">
          {/* Left Featured Image Card (0.80fr) */}
          <figure className="relative h-[340px] w-full overflow-hidden rounded-[24px] bg-[#150C1B] lg:h-[466.72px] lg:w-[40%] lg:shrink-0">
            <Image
              src="/images/governance-overview/risk-ridge.webp"
              alt="Fog rolling over a dark, forested mountain ridge"
              fill
              sizes="(max-width: 1024px) 100vw, 464px"
              className="object-cover"
            />
            <figcaption className="absolute bottom-[16px] left-[16px] z-10">
              <a
                href="#matrix"
                className="inline-flex items-center gap-[8px] rounded-full bg-white px-[18px] pt-[9.5px] pb-[10.5px] text-[15px] font-bold leading-[1.6] text-[#34243D] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] transition-colors hover:bg-[#FBF9F5]"
              >
                <span>Explore Risk &amp; Oversight</span>
                <HeroArrowIcon className="h-[16px] w-[16px] shrink-0" />
              </a>
            </figcaption>
          </figure>

          {/* Right 7-Domain Cards (1.20fr) */}
          <ul className="grid flex-1 grid-cols-1 gap-[10px] sm:grid-cols-2">
            {RISK_DOMAINS.map((domain) => (
              <li
                key={domain.key}
                className={`flex items-start gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-white p-[18px] ${
                  domain.wide ? "min-h-[89.98px] sm:col-span-2" : "min-h-[115.58px]"
                }`}
              >
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] bg-[#34243D]">
                  <RiskDomainIcon itemKey={domain.key} />
                </span>
                <div className="flex flex-col gap-[1px]">
                  <strong className="text-[16.5px] font-bold leading-[1.5] text-[#1D1722]">
                    {domain.title}
                  </strong>
                  {domain.lines.map((line) => (
                    <span
                      key={line}
                      className="text-[14.5px] font-normal leading-[21.5px] text-[#4B4452]"
                    >
                      {line}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function BoundariesSection() {
  return (
    <section
      id="boundaries"
      className="relative w-full scroll-mt-[84px] overflow-hidden bg-[#FBF9F5] py-[80px] lg:py-[96px]"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/governance-overview/boundary-bg.webp"
          alt="Corporate boundary architectural backdrop"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(251, 249, 245, 0.97) 45%, rgba(251, 249, 245, 0.78) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] lg:flex-row lg:items-center lg:gap-[56px] lg:px-[40px]">
        {/* Left Exclusion Statement & Pills (1.15fr ≈ 56%) */}
        <div className="flex w-full flex-col gap-[14px] pt-[6px] lg:w-[56%] lg:shrink-0">
          <div className="flex items-center gap-[10px]">
            <span className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold leading-[1.6] tracking-[0.14em] text-[#7A6230] uppercase">
              Regulatory and company boundaries
            </p>
          </div>

          <h2 className="pt-[2px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-[#1D1722] sm:text-[40px] sm:whitespace-pre-line">
            {"A holding company, not a regulated\nservice"}
          </h2>

          <p className="text-[16.5px] font-normal leading-[1.6] text-[#1D1722]">
            Authorization is entity-specific. Zoiko Markets doesn’t present itself as any of these:
          </p>

          <ul className="flex flex-wrap gap-[8px] pt-[2px]">
            {BOUNDARY_EXCLUSIONS.map((item) => (
              <li
                key={item}
                className="inline-flex h-[38.39px] items-center gap-[8px] rounded-full border border-[#E7E1E9] bg-white px-[14px]"
              >
                <BoundaryXIcon />
                <span className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="#documents"
            className="inline-flex w-fit items-center gap-[6px] pt-[8px] text-[16px] font-bold leading-[1.6] text-[#34243D] underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            <span>Read Corporate &amp; Regulatory Boundaries</span>
            <HeroArrowIcon className="shrink-0" />
          </a>
        </div>

        {/* Right Entity Hierarchy Timeline (0.85fr) */}
        <ul
          aria-label="Company relationship"
          className="relative flex flex-1 flex-col gap-[12px]"
        >
          <span
            className="pointer-events-none absolute top-[38px] bottom-[38px] left-[29px] border-l-2 border-dashed border-[#B4965A]"
            aria-hidden="true"
          />

          {COMPANY_RELATIONSHIP_STEPS.map((step) => {
            const isActive = step.variant === "active";
            const isFuture = step.variant === "future";

            return (
              <li
                key={step.term}
                className={`relative flex flex-col gap-[1px] rounded-[16px] border py-[16px] pr-[18px] pl-[62px] ${
                  isActive
                    ? "border-[#34243D] bg-[#34243D] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                    : isFuture
                      ? "border-dashed border-[#E7E1E9] bg-white/70"
                      : "border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                }`}
              >
                <span
                  className={`absolute top-1/2 left-[21px] h-[18px] w-[18px] -translate-y-1/2 rounded-[9px] shadow-[0_0_0_4px_#FFFFFF] ${
                    isFuture
                      ? "border-2 border-[#B4965A] bg-white"
                      : "bg-[#B4965A]"
                  }`}
                  aria-hidden="true"
                />
                <span
                  className={`text-[11.5px] font-bold leading-[1.6] tracking-[0.1em] uppercase ${
                    isActive ? "text-[#D7C08F]" : "text-[#7A6230]"
                  }`}
                >
                  {step.term}
                </span>
                <strong
                  className={`text-[17px] leading-[1.6] ${
                    isActive
                      ? "font-bold text-white"
                      : isFuture
                        ? "font-semibold text-[#6B6372]"
                        : "font-bold text-[#1D1722]"
                  }`}
                >
                  {step.name}
                </strong>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
