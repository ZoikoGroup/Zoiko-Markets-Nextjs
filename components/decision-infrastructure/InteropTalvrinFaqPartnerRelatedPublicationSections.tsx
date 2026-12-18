"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CLAIM_LEDGER_META, FAQ_ENTRIES, RELATED_FOCUS_AREAS } from "./data";
import {
  AlertTriangleIcon,
  ArrowRightDarkIcon,
  FaqClosedIcon,
  FaqOpenIcon,
  InfoCircleGoldIcon,
} from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

export function InteropTalvrinFaqPartnerRelatedPublicationSections() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleFaq = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <>
      {/* DI-17 TALVRIN */}
      <section className="w-full bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2 lg:gap-[64px]">
            <div className="flex flex-col items-start gap-[16px]">
              <div className="inline-flex items-center gap-[10px]">
                <span className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
                <span className="text-[16.5px] font-semibold leading-[1.6] tracking-[0.14em] uppercase text-[#7A6230]">
                  Talvrin
                </span>
              </div>

              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"The flagship, with its own\nboundaries"} />
              </h2>

              <p className="text-[16.5px] leading-[1.6] text-[#4B4452]">
                <LinesText
                  text={
                    "Talvrin is Zoiko Markets' confirmed flagship: evidence-linked public-\nmarkets intelligence and monitoring, being developed. That doesn't\nmake it a decision engine, an adviser or an integrated part of this focus\narea."
                  }
                />
              </p>

              <div className="flex w-full flex-col gap-[9.5px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <StatusPill label="Being developed" tone="blue" />
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  A trading name, not a separate subsidiary. No live integration is implied.
                </p>
              </div>

              <div className="pt-[6px]">
                <Link
                  href="/talvrin"
                  className="inline-flex items-center gap-[8px] border-b-2 border-[#B4965A] pb-[4px] text-[16px] font-semibold leading-[1.6] text-[#34243D] transition-opacity hover:opacity-80"
                >
                  <span>Read about Talvrin</span>
                  <ArrowRightDarkIcon className="shrink-0" />
                </Link>
              </div>
            </div>

            <div className="relative h-[390.5px] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/decision-infrastructure/talvrin-city.webp"
                alt="Black-and-white aerial view of a dense city at night"
                fill
                sizes="(max-width: 1024px) 100vw, 568px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DI-18 FAQ */}
      <section id="faqs" className="scroll-mt-[120px] w-full bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="FAQs" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Decision Infrastructure,\nanswered"} />
              </h2>
              <p className="pt-[1.9px] pb-[0.8px] text-[18px] leading-[1.6] text-[#6B6372]">
                Ten direct answers, with the limits stated.
              </p>
              <div className="relative mt-[16.9px] h-[376.44px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/decision-infrastructure/faq-desk.webp"
                  alt="A laptop on a white table beside a vase of flowers"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-[12px]">
              {FAQ_ENTRIES.map((item, idx) => {
                const isOpen = openIndices.includes(idx);
                return (
                  <div
                    key={item.question}
                    className={`rounded-[14px] border bg-white ${
                      isOpen
                        ? "border-[#DDD3E3] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
                        : "border-[#E7E1E9]"
                    }`}
                  >
                    <button
                      type="button"
                      suppressHydrationWarning
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(idx)}
                      className="flex min-h-[78px] w-full items-center justify-between gap-4 px-[24px] py-[20px] text-left"
                    >
                      <span className="text-[17px] font-semibold leading-[1.6] text-[#1D1722]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen ? "bg-[#34243D]" : "bg-[#F7F3F8]"
                        }`}
                      >
                        {isOpen ? <FaqOpenIcon /> : <FaqClosedIcon />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-[24px] pb-[22.59px]">
                        <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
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

      {/* DI-19 PARTNER / ENTERPRISE */}
      <section
        id="partnerships"
        className="scroll-mt-[120px] relative w-full overflow-hidden bg-[#1E1226] py-[104px]"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/decision-infrastructure/partner-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.85]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
            <div className="flex flex-col items-start gap-[12.9px] pt-[6.1px]">
              <SectionEyebrow label="Strategic partnerships" dark />
              <h2 className="pt-[2.545px] text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] sm:leading-[52.89px]">
                <LinesText text={"Start with the decision\nlifecycle"} />
              </h2>
              <p className="max-w-[540px] pb-[15.8px] text-[18px] leading-[1.6] text-white/80">
                <LinesText
                  text={
                    "The clearest way to judge fit is to see how evidence, review\nand records are meant to work together."
                  }
                />
              </p>
              <a
                href="#decision-lifecycle"
                className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] pt-[17.09px] pb-[18.91px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-transform hover:-translate-y-0.5"
              >
                <span>Explore the decision lifecycle</span>
                <ArrowRightDarkIcon className="shrink-0" />
              </a>
            </div>

            <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <StatusPill label="Partnership intake not yet available" tone="neutral" />
              <p className="py-[10px] text-[18px] leading-[1.6] text-[#4B4452]">
                <LinesText
                  text={
                    "A strategic partnership discussion will open once\nits destination and staffed intake are approved."
                  }
                />
              </p>
              <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[13px]">
                <AlertTriangleIcon className="mt-[2px] shrink-0" />
                <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                  <LinesText
                    text={
                      "When it opens, share only your organization and a\nhigh-level purpose. No account, portfolio or\nconfidential decision data."
                    }
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DI-16 RELATED FOCUS AREAS */}
      <section className="w-full bg-white pt-[96px] pb-[72px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[20px] px-6 lg:px-[40px]">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Related focus areas
          </h2>

          <ul className="grid grid-cols-1 gap-[16px] pt-[8px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_FOCUS_AREAS.map((area) => (
              <li key={area.title} className="flex">
                <Link
                  href={area.href}
                  className="flex min-h-[285.36px] w-full flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-shadow hover:shadow-[0px_16px_40px_-24px_rgba(52,36,61,0.35)]"
                >
                  <div className="pb-[14px]">
                    <div className="relative h-[150px] w-full overflow-hidden">
                      <Image
                        src={area.image}
                        alt={area.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 286px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[2px] px-[20px] pb-[20px]">
                    <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                      {area.eyebrow}
                    </span>
                    <strong className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                      {area.title}
                    </strong>
                    <p className="text-[14px] leading-[22.4px] text-[#6B6372]">
                      <LinesText text={area.description} />
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-[8px] pb-[1.39px]">
            <InfoCircleGoldIcon className="shrink-0" />
            <p className="text-[14px] leading-[22.4px] text-[#6B6372]">
              Technology and Infrastructure focus areas are in preparation and will be linked once
              published.
            </p>
          </div>
        </div>
      </section>

      {/* DI-20 PUBLICATION */}
      <section className="w-full border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-[32px] px-6 lg:flex-row lg:gap-[48px] lg:px-[40px]">
          <div className="relative h-[280px] w-[280px] shrink-0 overflow-hidden rounded-[18px]">
            <Image
              src="/images/decision-infrastructure/claim-ledger-cafe.webp"
              alt="A cup of coffee and a phone on a café table"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex w-full flex-1 flex-col gap-[16px]">
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
              Claim ledger
            </h2>

            <dl className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
              {CLAIM_LEDGER_META.map((item) => (
                <div
                  key={item.term}
                  className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
                >
                  <dt className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#6B6372]">
                    {item.term}
                  </dt>
                  <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                    {item.isPill ? (
                      <StatusPill label={item.value} tone="neutral" />
                    ) : (
                      <LinesText text={item.value} />
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
              <strong className="font-bold text-[#1D1722]">Sources:</strong> Zoiko Markets
              homepage and About page (holding-company scope; provenance, versioning, auditability
              and AI-
              <br />
              governance principles; Talvrin). All examples are synthetic.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
