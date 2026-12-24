"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  PUBLISHING_LEDGER_CELLS,
  RELATED_DESTINATIONS,
  TL_FAQ_ITEMS,
} from "./data";
import { TlContainer, TlEyebrow, TlStatusPill, TlSvgIcon } from "./ui";

export function TlTalvrinSection() {
  return (
    <section
      id="talvrin"
      className="scroll-mt-[84px] bg-white py-[96px] lg:py-[112px]"
    >
      <TlContainer className="grid grid-cols-1 items-center gap-[44px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[56px]">
        <div className="relative h-[320px] w-full overflow-hidden rounded-[28px] shadow-[0_20px_50px_-24px_rgba(21,12,27,0.3)] sm:h-[361px]">
          <Image
            src="/images/technology-leverage/talvrin-street.webp"
            alt="A neon-lit city street in the rain"
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
          <span className="absolute bottom-[20px] left-[20px] rounded-full bg-[#B4965A] px-[18px] py-[10px] text-[18px] font-extrabold leading-none text-[#150C1B]">
            Talvrin
          </span>
        </div>

        <div className="flex flex-col gap-[11px] pt-[6px]">
          <TlEyebrow>Talvrin illustration</TlEyebrow>
          <h2 className="pt-[4px] text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[40px]">
            The flagship, clearly labeled
          </h2>
          <p className="text-[16.5px] leading-[1.6] text-[#1D1722]">
            Talvrin is the confirmed flagship trading name of Zoiko Markets.
          </p>

          <ul className="flex flex-col gap-[10px] pt-[6px]">
            <li className="flex flex-col gap-[2px] rounded-[14px] border border-[#E7E1E9] bg-[#FBF9F5] px-[18px] py-[14px]">
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#7A6230]">
                Not assumed
              </span>
              <span className="text-[15.5px] text-[#1D1722]">
                That any shared system is deployed for Talvrin
              </span>
            </li>
            <li className="flex flex-col gap-[2px] rounded-[14px] border border-[#E7E1E9] bg-[#FBF9F5] px-[18px] py-[14px]">
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#7A6230]">
                Not claimed
              </span>
              <span className="text-[15.5px] text-[#1D1722]">
                Ownership details beyond the published relationship
              </span>
            </li>
          </ul>

          <Link
            href="/talvrin"
            className="inline-flex w-fit items-center gap-[8px] pt-[10px] text-[16px] font-bold text-[#34243D] underline underline-offset-4 transition hover:text-[#150C1B]"
          >
            <span>Visit the Talvrin page</span>
            <TlSvgIcon
              src="/images/technology-leverage/icon-talvrin-arrow.svg"
              size={18}
            />
          </Link>
        </div>
      </TlContainer>
    </section>
  );
}

export function TlCtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#1E1226] py-[104px]">
      <Image
        src="/images/technology-leverage/cta-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
        }}
      />

      <TlContainer className="relative z-10 grid grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
        <div className="flex flex-col items-start gap-[13px] pt-[6px]">
          <TlEyebrow tone="straw">Strategic fit</TlEyebrow>
          <h2 className="pt-[3px] text-[34px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[42px]">
            Want to discuss strategic fit?
          </h2>
          <p className="max-w-[540px] pb-[15px] text-[16.5px] leading-[1.6] text-white/80">
            Contact opens only after the service, privacy notice, staffing and
            route are verified. Until then, the related pages are the best next
            step.
          </p>
          <Link
            href="#related"
            className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] shadow-[0_14px_32px_-16px_rgba(21,12,27,0.5)] transition hover:bg-[#FBF9F5]"
          >
            <span>See related pages</span>
            <TlSvgIcon
              src="/images/technology-leverage/icon-cta-arrow.svg"
              size={18}
            />
          </Link>
        </div>

        <div className="flex flex-col gap-[14px] rounded-[18px] bg-white p-[26px] shadow-[0_20px_50px_-24px_rgba(21,12,27,0.35)]">
          <TlStatusPill
            tone="gray"
            label="Strategic fit route not yet available"
          />
          <p className="text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
            Zoiko Markets is a specialist strategic holding company, not a
            broker-dealer, investment adviser, exchange, custodian or securities
            execution service.
          </p>
          <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[12px]">
            <span className="pt-[2px]">
              <TlSvgIcon
                src="/images/technology-leverage/icon-cta-warning.svg"
                size={18}
              />
            </span>
            <p className="text-[14px] leading-[21.5px] text-[#5B4720]">
              Please don’t send credentials, source code, customer data or
              personal information through this website.
            </p>
          </div>
        </div>
      </TlContainer>
    </section>
  );
}

export function TlFaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>(() =>
    TL_FAQ_ITEMS.reduce<number[]>((acc, item, index) => {
      if (item.defaultOpen) acc.push(index);
      return acc;
    }, [])
  );

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="bg-white pt-[96px] pb-[72px] lg:pt-[112px]">
      <TlContainer className="grid grid-cols-1 items-start gap-[48px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-[15px] pt-[6px]">
          <TlEyebrow>FAQs and objections</TlEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[38px]">
            Fair questions, straight answers
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#6B6372]">
            Short answers; the sections above have the detail.
          </p>
          <div className="relative mt-[12px] h-[340px] w-full overflow-hidden rounded-[18px] sm:h-[360px]">
            <Image
              src="/images/technology-leverage/faq-photo.webp"
              alt="Team collaborating cleanly with shared technology"
              fill
              sizes="(min-width: 1024px) 460px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[12px]">
          {TL_FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-[14px] border border-[#E7E1E9] bg-white shadow-[0_14px_34px_-22px_rgba(21,12,27,0.2)]"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-[16px] px-[24px] py-[20px] text-left transition hover:bg-[#FBF9F5]/60"
                >
                  <span className="text-[17px] font-bold leading-[1.45] text-[#1D1722]">
                    {item.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className={`flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] transition ${
                      isOpen ? "bg-[#34243D]" : "bg-[#F7F3F8]"
                    }`}
                  >
                    <TlSvgIcon
                      src={
                        isOpen
                          ? "/images/technology-leverage/icon-faq-open.svg"
                          : "/images/technology-leverage/icon-faq-closed.svg"
                      }
                      size={isOpen ? 22 : 18}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-[24px] pt-0 pb-[22px]">
                    <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </TlContainer>
    </section>
  );
}

export function RelatedDestinationsSection() {
  return (
    <section
      id="related"
      className="scroll-mt-[84px] bg-white pt-[48px] pb-[72px]"
    >
      <TlContainer className="flex flex-col gap-[28px]">
        <h2 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1D1722] sm:text-[32px]">
          Related destinations
        </h2>

        <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_DESTINATIONS.map((dest) => {
            const inner = (
              <div
                className={`flex h-full flex-col overflow-hidden rounded-[16px] border ${
                  dest.inPrep
                    ? "border-dashed border-[#E7E1E9] bg-[#FBF9F5]"
                    : "border-[#E7E1E9] bg-white transition hover:border-[#B4965A]"
                }`}
              >
                <div className="relative h-[156px] w-full overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.alt}
                    fill
                    sizes="(min-width: 1024px) 286px, 100vw"
                    className={`object-cover ${dest.inPrep ? "opacity-75" : ""}`}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-[6px] p-[20px]">
                  <span className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#7A6230]">
                    {dest.eyebrow}
                  </span>
                  <strong
                    className={`whitespace-pre-line text-[17px] font-bold leading-[1.3] ${
                      dest.inPrep ? "text-[#6B6372]" : "text-[#1D1722]"
                    }`}
                  >
                    {dest.title}
                  </strong>
                  <p className="text-[14px] leading-[1.5] text-[#6B6372]">
                    {dest.subtitle}
                  </p>
                </div>
              </div>
            );

            return (
              <li key={dest.title}>
                {dest.href ? <Link href={dest.href}>{inner}</Link> : inner}
              </li>
            );
          })}
        </ul>
      </TlContainer>
    </section>
  );
}

export function PublishingLedgerSection() {
  return (
    <section
      id="ledger"
      className="scroll-mt-[84px] border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]"
    >
      <TlContainer>
        <div className="max-w-[872px]">
          <h2 className="text-[26px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1D1722] sm:text-[28px]">
            Publishing and evidence
          </h2>

          <dl className="mt-[20px] grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
            {PUBLISHING_LEDGER_CELLS.map((cell) => (
              <div
                key={cell.term}
                className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
              >
                <dt className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#6B6372]">
                  {cell.term}
                </dt>
                <dd className="whitespace-pre-line text-[15px] font-medium leading-[1.55] text-[#1D1722]">
                  {cell.isStatusPill ? (
                    <TlStatusPill tone="gray" label={cell.detail} />
                  ) : (
                    cell.detail
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-[16px] text-[14.5px] leading-[1.6] text-[#1D1722]">
            <strong className="font-bold">Not claimed:</strong>{" "}
            <span className="font-normal text-[#4B4452]">
              vendors, certifications, systems, regions, service levels,
              roadmaps, API endpoints, deployed AI, or cost and speed statistics.
            </span>
          </p>
        </div>
      </TlContainer>
    </section>
  );
}
