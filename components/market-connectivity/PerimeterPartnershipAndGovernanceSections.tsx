"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FAQ_ITEMS,
  NOT_LIST,
  PARTNERSHIP_CHECKLIST,
  RELATED_PATHWAYS,
  USE_CASE_CARDS,
} from "./data";
import {
  ArrowRightRaffiaIcon,
  BanRedIcon,
  FaqCloseIcon,
  FaqPlusIcon,
  GoldCheckIcon,
  PerimeterBuildingIcon,
  WarningTriangleIcon,
} from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

export function PerimeterPartnershipAndGovernanceSections() {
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
      {/* MC-14 USE CASES */}
      <section className="bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15px] pt-[6px]">
              <SectionEyebrow label="Audience use cases" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                What each audience would
                <br className="hidden sm:inline" /> want to know
              </h2>
            </div>
            <p className="pb-[0.7px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
              Illustrative examples only. No live customers or connections are
              <br className="hidden sm:inline" /> named.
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
                    Illustrative
                  </span>
                  <h3 className="mt-[10px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    {card.role}
                  </h3>
                  <p className="mt-[6px] flex-1 text-[14px] italic leading-[1.6] text-[#4B4452]">
                    <LinesText text={card.quote} />
                  </p>
                  <a
                    href={card.href}
                    className="mt-[12px] inline-block border-b-2 border-[#B4965A] pt-[4px] pb-[2px] text-[13.5px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:text-[#7A6230]"
                  >
                    {card.linkText}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MC-15 GOVERNANCE AND REGULATORY PERIMETER */}
      <section id="perimeter" className="bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-2 lg:gap-[72px]">
            <div className="relative h-[420px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[592.19px]">
              <Image
                src="/images/market-connectivity/perimeter-hall.webp"
                alt="A grand hall with tall columns and a decorated ceiling"
                fill
                sizes="(max-width: 1024px) 100vw, 564px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-[10px] pt-[6px]">
              <SectionEyebrow label="Governance and regulatory perimeter" />
              <h2 className="pt-[5px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                A holding company, inside a
                <br />
                clear perimeter
              </h2>

              <div className="mt-[6px] flex items-start gap-[14px] rounded-[16px] bg-[#34243D] px-[18px] pt-[28px] pb-[18px]">
                <PerimeterBuildingIcon className="mt-[2px] h-[26px] w-[26px] shrink-0" />
                <p className="text-[15px] leading-[24px] text-white/85">
                  <strong className="font-bold text-[#E9DBB9]">Our role:</strong> Zoiko Markets Inc.
                  is a specialist markets holding company
                  <br className="hidden xl:inline" /> within Zoiko Financial Group Inc. It builds
                  and governs businesses; it
                  <br className="hidden xl:inline" /> doesn&apos;t provide regulated services.
                </p>
              </div>

              <div className="pt-[11px] pb-[0.6px] text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                Zoiko Markets is not:
              </div>

              <div className="grid gap-[10px] sm:grid-cols-2">
                {NOT_LIST.map((item) => (
                  <div
                    key={item}
                    className="flex h-[52px] items-center gap-[10px] rounded-[14px] bg-[#FBE9E4] px-[16px] py-[14px]"
                  >
                    <BanRedIcon size={20} color="#7A2E1C" className="shrink-0" />
                    <span className="text-[15px] font-semibold leading-[1.6] text-[#7A2E1C]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MC-16 PORTFOLIO AND TALVRIN */}
      <section className="bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
            <SectionEyebrow label="Portfolio and Talvrin relationship" centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Where connectivity fits, and where Talvrin stops
            </h2>
          </div>

          <div className="grid gap-[16px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)]">
            {/* Left Light Whisper Card */}
            <div className="flex flex-col justify-between gap-[16px] rounded-[24px] bg-[#F7F3F8] p-[28px] sm:p-[36px]">
              <div className="flex flex-col gap-[16px]">
                <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  Why connectivity could fit the portfolio
                </h3>
                <ul className="flex flex-col gap-[12px]">
                  <li className="flex items-start gap-[12px]">
                    <span className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#34243D]">
                      <GoldCheckIcon />
                    </span>
                    <span className="text-[16px] leading-[1.6] text-[#1D1722]">
                      Where a defensible infrastructure role exists
                    </span>
                  </li>
                  <li className="flex items-start gap-[12px]">
                    <span className="mt-[2px] inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#34243D]">
                      <GoldCheckIcon />
                    </span>
                    <span className="text-[16px] leading-[1.6] text-[#1D1722]">
                      Where it links data, technology and distribution
                      <br className="hidden sm:inline" /> partnerships
                    </span>
                  </li>
                  <li className="flex items-start gap-[12px]">
                    <span className="mt-[2px] inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#34243D]">
                      <GoldCheckIcon />
                    </span>
                    <span className="text-[16px] leading-[1.6] text-[#1D1722]">
                      Where shared governance and evidence standards
                      <br className="hidden sm:inline" /> apply
                    </span>
                  </li>
                </ul>
              </div>

              <p className="pt-[12px] text-[14px] leading-[22.4px] text-[#6B6372]">
                Mandate only. No connectivity business is named or approved here.
              </p>
            </div>

            {/* Right Revolver Split Talvrin Card */}
            <div className="grid overflow-hidden rounded-[24px] bg-[#1E1226] sm:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)]">
              <div className="relative h-[240px] sm:h-auto sm:min-h-[335.36px]">
                <Image
                  src="/images/market-connectivity/talvrin-notebook.webp"
                  alt="A person writing in a notebook at a café table beside a stack of books"
                  fill
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col items-start justify-center gap-[11.9px] px-[28px] py-[36px] sm:px-[32px] sm:py-[48px]">
                <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#C5E5D2] bg-[#E3F3EA] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#1F6A43]">
                  <span className="h-[7px] w-[7px] rounded-full bg-[#1F6A43]" />
                  <span>Confirmed flagship</span>
                </span>
                <h3 className="text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                  Talvrin
                </h3>
                <p className="text-[15px] leading-[24px] text-white/[0.78]">
                  Talvrin is the confirmed flagship research
                  <br className="hidden xl:inline" /> and monitoring brand. Its status doesn&apos;t
                  <br className="hidden xl:inline" /> establish a live connectivity product or
                  <br className="hidden xl:inline" /> integration.
                </p>
                <Link
                  href="/talvrin"
                  className="inline-flex items-center gap-[8px] border-b-2 border-[#B4965A] pb-[3.6px] text-[16px] font-semibold leading-[1.6] text-[#E9DBB9] transition-colors hover:text-white"
                >
                  <span>About Talvrin</span>
                  <ArrowRightRaffiaIcon />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MC-17 PARTNERSHIP READINESS */}
      <section className="relative overflow-hidden bg-[#1E1226] py-[104px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/market-connectivity/partnership-bg.webp"
            alt="City financial district architecture backdrop"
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
            {/* Left Checklist */}
            <div className="flex flex-col gap-[14px] pt-[6px]">
              <SectionEyebrow label="Partnership readiness checklist" dark />
              <h2 className="pt-[1.4px] text-[36px] font-bold leading-[52.89px] tracking-[-0.02em] text-white sm:text-[46px]">
                Seven things to have ready
                <br className="hidden sm:inline" /> before a conversation
              </h2>

              <div className="grid max-w-[560px] gap-[10px] sm:grid-cols-2">
                {PARTNERSHIP_CHECKLIST.map((item) => (
                  <div
                    key={item.num}
                    className="flex h-[48px] items-center gap-[10px] rounded-[12px] border border-white/[0.16] bg-white/[0.08] px-[14px] py-[10px]"
                  >
                    <span className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[13px] font-bold text-[#150C1B]">
                      {item.num}
                    </span>
                    <span className="text-[15px] font-medium leading-[1.6] text-white">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="max-w-[435px] pt-[2px] text-[14.5px] font-normal leading-[23.2px] text-white/70">
                Being ready doesn&apos;t guarantee eligibility or a reply.
              </p>
            </div>

            {/* Right White Status Card */}
            <div className="flex flex-col items-start gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <StatusPill label="Partnership inquiry not yet available" tone="neutral" />
              <p className="text-[18px] font-normal leading-[1.6] text-[#4B4452]">
                A strategic partnership discussion will open only
                <br className="hidden sm:inline" /> once a staffed contact route, a privacy notice,
                <br className="hidden sm:inline" /> consent handling and an owner are verified.
              </p>
              <div className="mt-[4px] flex w-full items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[12px]">
                <span className="mt-[2px] shrink-0">
                  <WarningTriangleIcon />
                </span>
                <p className="text-[13.5px] font-normal leading-[1.6] text-[#5B4720]">
                  When it opens, please don&apos;t send account details,
                  <br className="hidden sm:inline" /> credentials, order information or other
                  confidential
                  <br className="hidden sm:inline" /> records.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MC-18 FAQ */}
      <section className="bg-white pt-[112px] pb-0">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-start gap-[48px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
            {/* Left Sticky Column */}
            <div className="flex flex-col gap-[15.1px] pt-[6px] lg:sticky lg:top-[104px]">
              <SectionEyebrow label="FAQs" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Market Connectivity,
                <br />
                answered
              </h2>
              <p className="text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                Definitions, live status, venues, data rights, compliance
                <br className="hidden sm:inline" /> and partnerships. The most important limits are
                open by
                <br className="hidden sm:inline" /> default.
              </p>
              <div className="pt-[16.9px]">
                <div className="relative h-[300px] w-full overflow-hidden rounded-[18px] sm:h-[359.54px]">
                  <Image
                    src="/images/market-connectivity/faq-desk.webp"
                    alt="A laptop on a white desk beside plants and a glass of juice"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right 10-Item Accordion */}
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
                      <div className="px-[24px] pb-[22.6px]">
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

      {/* MC-19 RELATED */}
      <section id="related" className="bg-white pt-[112px] pb-[72px] lg:pt-[208px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[28px] px-5 sm:px-8 lg:px-[40px]">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Related strategic pathways
          </h2>

          <div className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {RELATED_PATHWAYS.map((item) => {
              const cardInner = (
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
                    {cardInner}
                  </div>
                );
              }

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-colors hover:border-[#B4965A]"
                >
                  {cardInner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MC-20 PUBLICATION */}
      <section className="border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col items-start gap-[32px] lg:flex-row lg:items-center lg:gap-[48px]">
            <div className="relative h-[240px] w-[240px] shrink-0 overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[280px]">
              <Image
                src="/images/market-connectivity/publication-coffee.webp"
                alt="A cup of coffee and a phone on a wooden café table"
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
                page, homepage and the Focus Areas navigation. Talvrin is a separate trading name
                of Zoiko
                <br className="hidden lg:inline" /> Markets and isn&apos;t evidence that this
                category is operational. All examples are synthetic.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
