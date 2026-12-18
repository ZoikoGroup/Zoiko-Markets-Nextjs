"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FAQ_ITEMS,
  LEDGER_ITEMS,
  PUBLICATION_METADATA,
  RELATED_FOCUS_AREAS,
} from "./data";
import { AlertTriangleIcon, ArrowRightDarkIcon, FaqClosedIcon, FaqOpenIcon } from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

export function LedgerRelatedEngagementFaqAndPublicationSections() {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1, 2]);

  const toggleFaq = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <>
      {/* TW-15 CAPABILITY PROOF LEDGER */}
      <section className="w-full bg-[#F7F3F8] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2 lg:gap-[64px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Capability proof ledger" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Only signed evidence goes\nhere"} />
              </h2>
              <p className="pt-[1.8px] pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
                <LinesText
                  text={
                    "Partners, integrations and markets appear only once they're\nverified. Today, the ledger is intentionally empty."
                  }
                />
              </p>

              <ul className="flex flex-col gap-[10px] pt-[10.9px]">
                {LEDGER_ITEMS.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center justify-between gap-4 rounded-[14px] border border-dashed border-[#DDD3E3] bg-white px-[20px] py-[18px]"
                  >
                    <strong className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                      {item.label}
                    </strong>
                    <StatusPill label={item.status} tone="neutral" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative h-[390.5px] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/trading-and-workflow-technology/ledger-notebook.webp"
                alt="An open blank notebook with a pencil and phone on a white desk"
                fill
                sizes="(max-width: 1024px) 100vw, 568px"
                className="object-cover"
              />
              <div className="absolute right-[18px] bottom-[18px] left-[18px] rounded-[12px] bg-[#1E1226]/[0.86] px-[16px] py-[12px]">
                <p className="text-[15px] font-semibold leading-[1.6] text-white">
                  An empty page is more honest than an invented logo wall.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TW-16 RELATED */}
      <section id="related-focus-areas" className="w-full bg-white pt-[96px] pb-[72px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[28px] px-6 lg:px-[40px]">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Related focus areas
          </h2>

          <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_FOCUS_AREAS.map((area) => {
              const cardContent = (
                <>
                  <div className="pb-[14px]">
                    <div
                      className={`relative h-[150px] w-full overflow-hidden ${
                        area.inPreparation ? "bg-white" : ""
                      }`}
                    >
                      <Image
                        src={area.image}
                        alt={area.title}
                        fill
                        sizes="(max-width: 1024px) 50vw, 286px"
                        className={`object-cover ${area.inPreparation ? "opacity-40" : ""}`}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-[2px] px-[20px] pb-[20px]">
                    <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                      {area.eyebrow}
                    </span>
                    <strong
                      className={`text-[17px] font-bold leading-[1.6] ${
                        area.inPreparation ? "text-[#6B6372]" : "text-[#1D1722]"
                      }`}
                    >
                      {area.title}
                    </strong>
                    <p
                      className={`text-[14px] leading-[22.4px] ${
                        area.inPreparation ? "text-[12.5px] italic text-[#6B6372]" : "text-[#6B6372]"
                      }`}
                    >
                      <LinesText text={area.description} />
                    </p>
                  </div>
                </>
              );

              if (area.inPreparation || !area.href) {
                return (
                  <li
                    key={area.title}
                    className="flex min-h-[285.36px] flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
                  >
                    {cardContent}
                  </li>
                );
              }

              return (
                <li key={area.title} className="flex">
                  <Link
                    href={area.href}
                    className="flex min-h-[285.36px] w-full flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-shadow hover:shadow-[0px_16px_40px_-24px_rgba(52,36,61,0.35)]"
                  >
                    {cardContent}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* TW-17 QUALIFIED ENGAGEMENT */}
      <section className="relative w-full overflow-hidden bg-[#1E1226] py-[104px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/trading-and-workflow-technology/qualified-engagement-bg.webp"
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
              <SectionEyebrow label="Strategic technology partnerships" dark />
              <h2 className="pt-[2.545px] text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] sm:leading-[52.89px]">
                <LinesText text={"Learn the model before the\nconversation"} />
              </h2>
              <p className="max-w-[540px] pb-[15.8px] text-[18px] leading-[1.6] text-white/80">
                <LinesText
                  text={
                    "The workflow model and its controls are the best way to judge\nwhether a collaboration could fit."
                  }
                />
              </p>
              <a
                href="#workflow-model"
                className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] pt-[17.09px] pb-[18.91px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-transform hover:-translate-y-0.5"
              >
                <span>Explore the workflow model</span>
                <ArrowRightDarkIcon className="shrink-0" />
              </a>
            </div>

            <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <StatusPill label="Partnership inquiry not yet available" tone="neutral" />
              <p className="py-[10px] text-[18px] leading-[1.6] text-[#4B4452]">
                <LinesText
                  text={
                    "A strategic technology partnership discussion will\nopen only after staffing, privacy and routing\nchecks pass."
                  }
                />
              </p>
              <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[13px]">
                <AlertTriangleIcon className="mt-[2px] shrink-0" />
                <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                  <LinesText
                    text={
                      "When it opens, please don't send confidential trading\ndata, order details or client-account information."
                    }
                  />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TW-18 FAQ */}
      <section className="w-full bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="FAQs" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Trading & Workflow\nTechnology, answered"} />
              </h2>
              <p className="pt-[1.91px] pb-[0.8px] text-[18px] leading-[1.6] text-[#6B6372]">
                The most important limits are open by default.
              </p>
              <div className="relative mt-[16.89px] h-[376.43px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/trading-and-workflow-technology/faq-studio.webp"
                  alt="A bright studio with desks, shelves and a pinboard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-[12px]">
              {FAQ_ITEMS.map((item, idx) => {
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
                      <div className="px-[24px] pb-[22px]">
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

      {/* TW-19/20 PUBLICATION */}
      <section className="w-full border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-[32px] px-6 lg:flex-row lg:gap-[48px] lg:px-[40px]">
          <div className="relative h-[280px] w-[280px] shrink-0 overflow-hidden rounded-[18px]">
            <Image
              src="/images/trading-and-workflow-technology/publication-desk.webp"
              alt="A laptop on a dark wooden desk beside a white chair"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex w-full flex-1 flex-col gap-[16px]">
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
              Publishing and governance
            </h2>

            <dl className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
              {PUBLICATION_METADATA.map((item) => (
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
              homepage and About page. Talvrin is a separate trading name of Zoiko Markets and
              isn&apos;t described
              <br />
              here as a workflow product. All examples are synthetic.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
