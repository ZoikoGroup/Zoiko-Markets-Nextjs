"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  AI_PILLARS,
  DECISION_CRITERIA,
  FAQ_ITEMS,
  PORTFOLIO_CAPABILITIES,
  RELATED_FOCUS_AREAS,
  USE_CASE_CARDS,
} from "./data";
import {
  AiChipGoldIcon,
  AiPillarIcon,
  ArrowRightIcon,
  BanCircleIcon,
  DarkCheck14Icon,
  DecisionIcon,
  FaqCloseIcon,
  FaqPlusIcon,
  InfoCirclePesto16,
  PortfolioCapIcon,
  WarnTriangleIcon,
} from "./icons";
import { LinesText, SectionEyebrow, StatusPill, SyntheticExampleBadge } from "./ui";

export function AiUseCasesPortfolioAndGovernanceSections() {
  const [openFaqIndices, setOpenFaqIndices] = useState<Set<number>>(() => new Set([0, 1, 2]));

  const toggleFaq = (idx: number) => {
    setOpenFaqIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <>
      {/* MT-12 AI GOVERNANCE */}
      <section className="bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-2 lg:gap-[72px]">
            {/* Left Copy + 2x2 Grid */}
            <div className="flex flex-col gap-[15px] pt-[6px]">
              <SectionEyebrow label="Technology and AI governance" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                AI can assist. It can&apos;t decide.
              </h2>
              <p className="pb-[0.6px] pt-[1.8px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                Zoiko Markets describes AI as governed assistance with source
                <br className="hidden sm:inline" /> quality and human accountability, not as an
                unquestioned system
                <br className="hidden sm:inline" /> of record.
              </p>

              <div className="grid gap-[10px] pt-[9px] sm:grid-cols-2">
                {AI_PILLARS.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-start gap-[12px] rounded-[14px] bg-[#F7F3F8] p-[16px]"
                  >
                    <span className="mt-[1px] shrink-0">
                      <AiPillarIcon name={item.key} />
                    </span>
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                        {item.title}
                      </span>
                      <span className="text-[13.5px] font-normal leading-[1.6] text-[#4B4452]">
                        <LinesText text={item.description} />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Photo + Overlapping AI-assisted Draft Card */}
            <div className="relative flex flex-col gap-6 lg:block lg:min-h-[595.91px]">
              <div className="relative h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[360.25px] lg:ml-[40px] lg:w-[524px]">
                <Image
                  src="/images/market-technology/ai-governance-desk.webp"
                  alt="Seen from above, a person working at a laptop beside a coffee and glasses"
                  fill
                  sizes="(max-width: 1024px) 100vw, 524px"
                  className="object-cover"
                />
              </div>

              <div className="relative z-10 flex w-full flex-col gap-[11.5px] rounded-[20px] border border-[#E7E1E9] bg-white p-[22px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:absolute lg:top-[210.25px] lg:left-0 lg:w-[429.67px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-[7px] rounded-full bg-[#34243D] px-[12px] py-[5px] text-[12.5px] font-semibold leading-[1.6] text-white">
                    <AiChipGoldIcon className="h-[15px] w-[15px] shrink-0" />
                    <span>AI-assisted draft</span>
                  </span>
                  <SyntheticExampleBadge />
                </div>

                <p className="text-[15.5px] leading-[24px] text-[#1D1722]">
                  Example Issuer restated one table in its annual filing
                  <sup className="ml-[2px] text-[11px] font-bold text-[#34243D]">[1]</sup>. The
                  restated figures replace the earlier version in the record
                  <sup className="ml-[2px] text-[11px] font-bold text-[#34243D]">[2]</sup>.
                </p>

                <div className="flex flex-col gap-[8px] pt-[2.5px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] text-[#6B6372]">Uncertainty</span>
                    <StatusPill label="Medium: table read automatically" tone="gold" />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] text-[#6B6372]">Review</span>
                    <StatusPill label="Pending human review" tone="lilac" />
                  </div>
                </div>

                <div className="flex flex-col gap-[3px] border-t border-dashed border-[#E7E1E9] pt-[12px] text-[12.5px] leading-[1.6] text-[#6B6372]">
                  <span>[1] SRC-0001 v2 (fictional)</span>
                  <span>[2] Correction record, 2026-03-05 (sample)</span>
                </div>

                <div className="flex items-center gap-[8px]">
                  <BanCircleIcon size={16} color="#8A3420" className="shrink-0" />
                  <span className="text-[13px] font-semibold leading-[1.6] text-[#8A3420]">
                    Not advice, and not a recommendation.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MT-13 USE CASES */}
      <section className="bg-[#F7F3F8] py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15px] pt-[6px]">
              <SectionEyebrow label="Audience-specific use cases" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Find the view that matches
                <br />
                your role
              </h2>
            </div>
            <p className="pb-[0.7px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
              Hypothetical examples of the questions each audience brings.
              <br className="hidden sm:inline" /> They aren&apos;t client stories or testimonials.
            </p>
          </div>

          <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
            {USE_CASE_CARDS.map((card) => (
              <div
                key={card.role}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[180px] w-full shrink-0">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 230px"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col items-start p-[18px]">
                  <span className="inline-flex rounded-[6px] border border-dashed border-[#B4965A] px-[8px] py-[3px] text-[11px] font-bold leading-[1.6] tracking-[0.08em] uppercase text-[#7A6230]">
                    Hypothetical example
                  </span>
                  <h3 className="mt-[10px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    <LinesText text={card.role} />
                  </h3>
                  <p className="mt-[6px] flex-1 text-[14px] italic leading-[1.6] text-[#4B4452]">
                    <LinesText text={card.quote} />
                  </p>
                  <a
                    href={card.href}
                    className="mt-[16px] inline-block border-b-2 border-[#B4965A] pb-[2px] text-[13.5px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:text-[#7A6230]"
                  >
                    <LinesText text={card.linkText} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MT-14 PORTFOLIO FIT + MT-15 TALVRIN RELATIONSHIP */}
      <section className="bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[80px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[64px]">
            {/* Left Copy + Photo */}
            <div className="flex flex-col gap-[15.1px] pt-[6px]">
              <SectionEyebrow label="Strategic ownership and portfolio fit" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Shared capabilities,
                <br />
                specialist businesses
              </h2>
              <p className="pb-[0.7px] pt-[1.8px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                How a holding company&apos;s shared capabilities could support
                <br className="hidden sm:inline" /> specialist operating companies.
              </p>

              <div className="pt-[12.9px]">
                <div className="relative h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[332.4px]">
                  <Image
                    src="/images/market-technology/portfolio-office.webp"
                    alt="A loft office with a long table, chairs and large windows"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Holding-to-OpCo Diagram Card */}
            <div className="flex flex-col items-center gap-[22px] rounded-[26px] border border-[#E7E1E9] bg-[#FBF9F5] p-[24px] sm:p-[36px]">
              {/* Top Holding Company Node */}
              <div
                className="flex flex-col items-center gap-[7.7px] rounded-[20px] bg-[#34243D] px-[30px] py-[24px]"
                style={{
                  boxShadow:
                    "0px 0px 0px 22px rgba(52, 36, 61, 0.04), 0px 0px 0px 10px rgba(52, 36, 61, 0.08)",
                }}
              >
                <Image
                  src="/images/market-technology/zoiko-logo-white.webp"
                  alt="Zoiko Markets"
                  width={130}
                  height={45}
                  className="h-[44.64px] w-[130px] object-contain"
                />
                <span className="text-[14px] font-semibold leading-[22.4px] text-[#E9DBB9]">
                  Specialist holding company
                </span>
              </div>

              {/* 4 Shared Capabilities with dashed top bracket */}
              <div className="relative grid w-full grid-cols-2 gap-[10px] sm:grid-cols-4">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-[22px] right-[12%] left-[12%] hidden h-[22px] rounded-t-[14px] border-t-2 border-r-2 border-l-2 border-dashed border-[#B4965A] sm:block"
                />
                {PORTFOLIO_CAPABILITIES.map((cap) => (
                  <div
                    key={cap.key}
                    className="flex flex-col items-center gap-[6px] rounded-[14px] border border-[#E7E1E9] bg-white px-[10px] py-[14px] text-center"
                  >
                    <PortfolioCapIcon name={cap.key} />
                    <span className="text-[13.5px] font-semibold leading-[1.6] text-[#1D1722]">
                      <LinesText text={cap.label} />
                    </span>
                  </div>
                ))}
              </div>

              {/* 3 Specialist Operating Company Dashed Tiles */}
              <div className="relative grid w-full grid-cols-1 gap-[10px] sm:grid-cols-3">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-[22px] right-[16%] left-[16%] hidden h-[22px] rounded-t-[14px] border-t-2 border-r-2 border-l-2 border-dashed border-[#DDD3E3] sm:block"
                />
                {[0, 1, 2].map((idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center gap-[3px] rounded-[14px] border border-dashed border-[#DDD3E3] bg-white px-[10px] py-[16px] text-center"
                  >
                    <PortfolioCapIcon name="opco" />
                    <span className="text-[13.5px] font-semibold leading-[1.6] text-[#6B6372]">
                      Specialist operating
                      <br />
                      company
                    </span>
                    <span className="text-[11px] font-semibold leading-[1.6] tracking-[0.1em] uppercase text-[#7A6230]">
                      Illustrative
                    </span>
                  </div>
                ))}
              </div>

              {/* Figcaption */}
              <div className="flex items-center gap-[8px]">
                <InfoCirclePesto16 className="shrink-0" />
                <span className="text-[13.5px] leading-[1.6] text-[#6B6372]">
                  Illustrative. No new subsidiary or operating company is named or approved here.
                </span>
              </div>
            </div>
          </div>

          {/* MT-15 TALVRIN RELATIONSHIP */}
          <div className="grid overflow-hidden rounded-[26px] bg-[#1E1226] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)]">
            <div className="relative min-h-[320px] lg:min-h-[541.98px]">
              <Image
                src="/images/market-technology/talvrin-home-office.webp"
                alt="A person working at a laptop in a home office"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col items-start justify-center gap-[15.1px] p-[32px] sm:p-[48px]">
              <SectionEyebrow label="Talvrin relationship" dark />
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                One confirmed flagship, one
                <br />
                wider rationale
              </h2>
              <p className="pb-[0.7px] text-[16px] font-normal leading-[1.6] text-white/[0.78]">
                Talvrin is the confirmed flagship business for evidence-linked public-
                <br className="hidden xl:inline" /> market intelligence and monitoring. It shows why
                evidence matters across
                <br className="hidden xl:inline" /> market technology.
              </p>

              <div className="grid w-full gap-[12px] pt-[0.9px] sm:grid-cols-2">
                <div className="flex flex-col items-start gap-[8px] rounded-[14px] border border-white/[0.14] bg-white/[0.06] p-[16px]">
                  <StatusPill label="What Talvrin shows" tone="green" />
                  <p className="text-[14.5px] font-normal leading-[23.2px] text-white/[0.78]">
                    Evidence-linked research and
                    <br />
                    monitoring are a real portfolio
                    <br />
                    priority.
                  </p>
                </div>

                <div className="flex flex-col items-start gap-[8px] rounded-[14px] border border-white/[0.14] bg-white/[0.06] p-[16px]">
                  <StatusPill label="What it doesn't prove" tone="neutral" />
                  <p className="text-[14.5px] font-normal leading-[23.2px] text-white/[0.78]">
                    That every concept on this page is
                    <br />
                    deployed, or that a universal
                    <br />
                    technology stack exists.
                  </p>
                </div>
              </div>

              <Link
                href="/talvrin"
                className="inline-flex items-center justify-center gap-[10px] rounded-full border border-[#D7C08F] px-[24px] py-[14px] text-[15.5px] font-semibold leading-[1.2] text-white transition-colors hover:bg-white/10"
              >
                <span>About Talvrin</span>
                <ArrowRightIcon color="white" className="h-[18px] w-[18px] shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MT-16 DECISION CRITERIA */}
      <section className="bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[40px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[40px] lg:grid-cols-[minmax(0,1.20fr)_minmax(0,0.80fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[15.3px] pt-[6px]">
              <SectionEyebrow label="Decision criteria and readiness" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Eight questions before any market
                <br className="hidden sm:inline" /> technology business moves
                <br className="hidden sm:inline" /> forward
              </h2>
              <p className="pt-[1.7px] pb-[0.8px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                Qualitative criteria. No admission scores are published or implied.
              </p>
            </div>

            <div className="relative h-[240px] overflow-hidden rounded-[18px] sm:h-[286px]">
              <Image
                src="/images/market-technology/decision-notes.webp"
                alt="Handwritten notes and a pen on a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 458px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            {DECISION_CRITERIA.map((item) => (
              <div
                key={item.key}
                className="flex flex-col rounded-[18px] border border-[#E7E1E9] bg-white p-[22px]"
              >
                <DecisionIcon name={item.key} />
                <h3 className="pt-[15.6px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {item.title}
                </h3>
                <p className="mt-[4px] text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                  <LinesText text={item.description} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MT-17 PARTNERSHIP QUALIFICATION */}
      <section id="partnership" className="relative overflow-hidden bg-[#1E1226] py-[104px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/market-technology/partnership-bg.webp"
            alt="Financial district office exterior"
            fill
            sizes="100vw"
            className="object-cover opacity-85"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
            {/* Left Copy */}
            <div className="flex flex-col items-start gap-[14px] pt-[6px]">
              <SectionEyebrow label="Partnership qualification" dark />
              <h2 className="pt-[1.4px] text-[36px] font-bold leading-[52.89px] tracking-[-0.02em] text-white sm:text-[46px]">
                What a technology
                <br />
                collaboration might involve
              </h2>

              <ul className="flex flex-col gap-[9.4px] pb-[14px]">
                {[
                  "A shared problem for market participants",
                  "Clear data rights and integration boundaries",
                  "Agreement on governance and human review",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-center gap-[10px]">
                    <span className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#B4965A]">
                      <DarkCheck14Icon />
                    </span>
                    <span className="text-[16.5px] font-normal leading-[1.6] text-white">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#approach"
                className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F7F3F8]"
              >
                <span>Explore our technology approach</span>
                <ArrowRightIcon color="#34243D" className="h-[18px] w-[18px] shrink-0" />
              </a>
            </div>

            {/* Right Status Card */}
            <div className="flex flex-col items-start gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <StatusPill label="Partnership inquiry not yet available" tone="neutral" />
              <p className="text-[18px] font-normal leading-[1.6] text-[#4B4452]">
                A technology partnership discussion will open only
                <br className="hidden sm:inline" /> once a staffed contact route, a privacy notice
                and
                <br className="hidden sm:inline" /> a response owner are approved.
              </p>
              <div className="mt-[4px] flex w-full items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[12px]">
                <span className="mt-[2px] shrink-0">
                  <WarnTriangleIcon />
                </span>
                <p className="text-[13.5px] font-normal leading-[1.6] text-[#5B4720]">
                  When it opens, please don&apos;t send files, trade details,
                  <br className="hidden sm:inline" /> account information or other confidential
                  records.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MT-18 FAQ */}
      <section className="bg-white pt-[112px] pb-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-start gap-[48px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
            {/* Sticky Left Column */}
            <div className="flex flex-col gap-[15.1px] pt-[6px] lg:sticky lg:top-[104px]">
              <SectionEyebrow label="FAQs" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Market Technology,
                <br />
                answered
              </h2>
              <p className="text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                Direct answers on scope, availability, execution,
                <br className="hidden sm:inline" /> integration and data. The most important limits
                are open
                <br className="hidden sm:inline" /> by default.
              </p>
              <div className="pt-[16.9px]">
                <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[359.54px]">
                  <Image
                    src="/images/market-technology/faq-desk.webp"
                    alt="A laptop on a white desk beside a vase of white flowers"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Accordion */}
            <div className="flex flex-col gap-[12px]">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndices.has(idx);
                return (
                  <div
                    key={item.question}
                    className={`rounded-[14px] border bg-white transition-shadow ${
                      isOpen
                        ? "border-[#DDD3E3] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                        : "border-[#E7E1E9]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      suppressHydrationWarning
                      onClick={() => toggleFaq(idx)}
                      className="flex min-h-[78px] w-full items-center justify-between gap-[16px] px-[24px] py-[15px] text-left"
                    >
                      <span className="text-[17px] font-semibold leading-[1.6] text-[#1D1722]">
                        {item.question}
                      </span>
                      {isOpen ? (
                        <span className="inline-flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[17px] bg-[#34243D]">
                          <FaqCloseIcon className="h-[26px] w-[26px]" />
                        </span>
                      ) : (
                        <span className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] bg-[#F7F3F8]">
                          <FaqPlusIcon className="h-[18px] w-[18px]" />
                        </span>
                      )}
                    </button>

                    {isOpen && (
                      <div className="px-[24px] pb-[22.7px]">
                        <p className="text-[15.5px] font-normal leading-[1.6] text-[#4B4452]">
                          <LinesText text={item.answer} />
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* MT-19 RELATED */}
      <section id="related" className="bg-white pb-[72px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[28px] px-5 sm:px-8 lg:px-[40px]">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Related focus areas
          </h2>

          <div className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_FOCUS_AREAS.map((item) => {
              const inner = (
                <>
                  <div
                    className={`relative h-[150px] w-full shrink-0 overflow-hidden ${
                      item.inPreparation ? "bg-white/70" : ""
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title.replace("\n", " ")}
                      fill
                      sizes="(max-width: 1024px) 50vw, 286px"
                      className={`object-cover ${item.inPreparation ? "opacity-75" : ""}`}
                    />
                  </div>
                  <div className="flex flex-1 flex-col px-[20px] pt-[17px] pb-[22px]">
                    <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                      {item.eyebrow}
                    </span>
                    <h3
                      className={`mt-[2px] text-[17px] font-bold leading-[1.6] ${
                        item.inPreparation ? "text-[#6B6372]" : "text-[#1D1722]"
                      }`}
                    >
                      <LinesText text={item.title} />
                    </h3>
                    <p
                      className={`mt-[4px] text-[14px] leading-[22.4px] text-[#6B6372] ${
                        item.inPreparation ? "italic text-[13.5px]" : ""
                      }`}
                    >
                      <LinesText text={item.description} />
                    </p>
                  </div>
                </>
              );

              if (item.inPreparation || !item.href) {
                return (
                  <div
                    key={item.title}
                    className="flex flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
                  >
                    {inner}
                  </div>
                );
              }

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-colors hover:border-[#B4965A]"
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MT-20 PUBLICATION */}
      <section className="border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col items-start gap-[32px] lg:flex-row lg:items-center lg:gap-[48px]">
            <div className="relative h-[240px] w-[240px] shrink-0 overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[280px]">
              <Image
                src="/images/market-technology/publication-desk.webp"
                alt="A laptop on a dark desk beside candles and dried flowers"
                fill
                sizes="280px"
                className="object-cover"
              />
            </div>

            <div className="flex w-full flex-1 flex-col gap-[16px]">
              <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
                Publishing and governance
              </h2>

              <div className="grid gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                  <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#6B6372]">
                    Status
                  </span>
                  <div className="pt-[2px]">
                    <StatusPill label="Draft, not approved" tone="neutral" />
                  </div>
                </div>

                <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                  <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#6B6372]">
                    Content owner
                  </span>
                  <span className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                    To be named before
                    <br />
                    release
                  </span>
                </div>

                <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                  <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#6B6372]">
                    Review date
                  </span>
                  <span className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                    Not yet reviewed
                  </span>
                </div>

                <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                  <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#6B6372]">
                    Withdrawal
                  </span>
                  <span className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                    Claims removed when
                    <br />
                    evidence lapses
                  </span>
                </div>
              </div>

              <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
                <strong className="font-bold text-[#1D1722]">Sources:</strong> Zoiko Markets About
                page and the Focus Areas navigation. Talvrin is a separate trading name of Zoiko
                Markets and
                <br className="hidden lg:inline" /> isn&apos;t evidence that this category is
                operational. All examples are synthetic.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
