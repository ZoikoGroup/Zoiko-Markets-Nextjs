"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ADOPTION_STEPS,
  FAQS,
  PUBLICATION_RECORD,
  RELATED_CARDS,
} from "./data";
import { ButtonArrowIcon, RelatedArrowIcon } from "./icons";
import { SectionHeader } from "./ui";

export function AdoptionAndMandateSection() {
  return (
    <section className="bg-[#E8EEE7] border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 15"
          label="Adoption and mandate fit"
          dots={["#B4965A"]}
          title="What adoption would involve — and why it fits the portfolio"
          lead="Prerequisites for any institution, and the reason this focus sits in the infrastructure mandate."
        />

        <div className="pt-[42px] grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[48px] items-start">
          {/* Left numbered vertical gold timeline */}
          <div className="pl-[18px]">
            <ol className="border-l-[0.8px] border-[#B4965A]">
              {ADOPTION_STEPS.map((step, idx) => (
                <li
                  key={step.num}
                  className={`relative pl-[34px] ${
                    idx === ADOPTION_STEPS.length - 1 ? "pb-[8px]" : "pb-[26px]"
                  }`}
                >
                  <span
                    className="absolute -left-[18.8px] -top-[2px] w-[37.6px] h-[37.6px] rounded-full bg-[#F7F8F3] border-[0.8px] border-[#B4965A]"
                    aria-hidden="true"
                  />

                  <h3 className="text-[18px] font-medium leading-[29.7px] text-[#1F2925]">
                    {step.title}
                  </h3>
                  <p className="text-[14.5px] leading-[26.4px] text-[#5F6863]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Right portfolio mandate fit card */}
          <div className="bg-white border-[0.8px] border-[#DCDED9]">
            <div
              className="relative w-full h-[220px] overflow-hidden"
              style={{
                background:
                  "linear-gradient(150deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <div className="relative w-full h-full opacity-90">
                <Image
                  src="/images/transaction-enablement-infrastructure/adoption-analyst.webp"
                  alt="Analyst reviewing workflow documents"
                  fill
                  sizes="(max-width: 1024px) 100vw, 562px"
                  className="object-cover"
                />
              </div>
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
                }}
              />
            </div>

            <div className="p-[28px]">
              <p className="text-[15px] font-semibold tracking-[0.18em] uppercase text-[#5F6863]">
                Portfolio mandate fit
              </p>
              <h3 className="pt-[8px] text-[24px] font-medium leading-[26.88px] tracking-[-0.025em] text-[#1F2925]">
                Why control and orchestration belong here
              </h3>
              <p className="pt-[8px] text-[15px] leading-[24.75px] text-[#5F6863]">
                Zoiko Markets focuses on infrastructure that makes markets work
                with clearer accountability. Controls, orchestration,
                integration and evidence around financial workflows fit that
                mandate — as owned technology, not as a regulated service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PartnerPathwaysBanner() {
  return (
    <section className="bg-[#F7F8F3] border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <div className="bg-[#34243D] grid grid-cols-1 lg:grid-cols-2">
          <div className="p-[32px] lg:p-[44px] flex flex-col justify-center">
            <p className="pt-[10px] text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#B4965A]">
              Institutional and partner pathways
            </p>
            <h2 className="pt-[10px] text-[32px] sm:text-[36px] font-medium leading-[40.32px] tracking-[-0.03em] text-white">
              Explore the model first
            </h2>
            <p className="pt-[10px] text-[16px] leading-[26.4px] text-[#D9CFDC] max-w-[500px]">
              Partnership contact opens only once a staffed, working and
              consent-reviewed route exists. Until then, use the model and
              related focus areas.
            </p>

            <div className="pt-[24px] flex flex-col items-start gap-[12px]">
              <Link
                href="/contact"
                className="inline-flex items-center gap-[10px] bg-white border-[0.8px] border-white rounded-[2px] px-[22px] py-[13px] text-[14.5px] font-medium text-[#34243D] hover:bg-[#F7F8F3] transition-colors"
              >
                <span>Discuss a strategic infrastructure partnership</span>
                <ButtonArrowIcon />
              </Link>

              <Link
                href="#value-chain"
                className="inline-flex items-center gap-[10px] border-[0.8px] border-white/40 rounded-[2px] px-[22px] py-[13px] text-[14.5px] font-medium text-white hover:border-white/75 transition-colors"
              >
                <span>Revisit the value chain</span>
              </Link>
            </div>
          </div>

          <div
            className="relative min-h-[260px] lg:h-[385.88px] overflow-hidden"
            style={{
              background:
                "linear-gradient(150deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
            }}
          >
            <div className="relative w-full h-full opacity-90">
              <Image
                src="/images/transaction-enablement-infrastructure/pathways-discussion.webp"
                alt="Colleagues discussing a project"
                fill
                sizes="(max-width: 1024px) 100vw, 588px"
                className="object-cover"
              />
            </div>
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(150deg, rgba(52, 36, 61, 0.35) 0%, rgba(36, 29, 50, 0.28) 50%, rgba(8, 17, 31, 0.2) 100%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function DirectAnswersSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 17"
          label="Direct answers"
          title="Questions, answered plainly"
          lead="Including the boundaries of what this focus area is."
        />

        <div className="pt-[42px] grid grid-cols-1 lg:grid-cols-2 gap-x-[40px]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="border-t-[0.8px] border-[#DCDED9]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full py-[20px] flex items-center justify-between gap-[16px] text-left cursor-pointer"
                >
                  <span className="text-[16.5px] font-medium leading-[27.23px] text-[#1F2925]">
                    {item.question}
                  </span>
                  <span
                    className="text-[22px] font-light leading-[22px] text-[#8A6E35] shrink-0"
                    aria-hidden="true"
                  >
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <p className="pb-[20px] text-[15px] leading-[24.75px] text-[#5F6863]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function RelatedFocusAreasSection() {
  return (
    <section className="bg-[#F7F8F3] border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 18"
          label="Related focus areas"
          title="Keep exploring"
          lead="Neighbouring parts of the infrastructure mandate."
        />

        <div className="pt-[42px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[14px]">
          {RELATED_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group bg-white border-[0.8px] border-[#DCDED9] flex flex-col hover:border-[#B4965A] transition-colors"
            >
              <div
                className="relative w-full h-[140px] overflow-hidden"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
                }}
              >
                <div className="relative w-full h-full opacity-90">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 284px"
                    className="object-cover"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(52, 36, 61, 0.35) 0%, rgba(36, 29, 50, 0.28) 50%, rgba(8, 17, 31, 0.2) 100%)",
                  }}
                />
              </div>

              <div className="p-[18px] flex-1 flex flex-col justify-between gap-[4px]">
                <div className="flex items-start justify-between gap-[10px]">
                  <span className="text-[17px] font-medium leading-[28.05px] text-[#1F2925] group-hover:text-[#34243D] transition-colors">
                    {card.title}
                  </span>
                  <RelatedArrowIcon className="w-5 h-5 mt-[4px] shrink-0" />
                </div>
                <p className="text-[13px] leading-[21.45px] text-[#5F6863]">
                  {card.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Publication record strip */}
        <div className="pt-[28px]">
          <dl className="flex flex-wrap lg:flex-nowrap w-full bg-white border-[0.8px] border-[#1F2925]">
            {PUBLICATION_RECORD.map((item, idx) => (
              <div
                key={item.term}
                className={`px-[18px] py-[12px] ${item.widthClass} ${
                  idx < PUBLICATION_RECORD.length - 1
                    ? "border-b-[0.8px] sm:border-b-0 sm:border-r-[0.8px] border-[#DCDED9]"
                    : ""
                }`}
              >
                <dt className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#5F6863]">
                  {item.term}
                </dt>
                <dd className="pt-[2px] text-[13.5px] font-medium leading-[22.27px] text-[#1F2925]">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
