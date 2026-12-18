"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ANCHORS,
  EDITORIAL_TRUST_FIELDS,
  EVIDENCE_REGISTER_ROWS,
  IMAGES,
  MI_FAQS,
  MI_RELATED_AREAS,
  ROLE_PATHWAYS,
} from "./data";
import { MiIcon } from "./icons";
import { MiContainer, MiEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

export function ConversionAndFooterBands() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* MI-13 TALVRIN */}
      <section id={ANCHORS.talvrin} className="bg-white px-5 pb-[112px] sm:px-8 xl:px-[80px]">
        <div className="mx-auto grid w-full max-w-[1200px] overflow-hidden rounded-[28px] bg-[#1E1226] shadow-[0_40px_80px_-40px_rgba(30,18,38,0.7)] lg:grid-cols-[minmax(0,1fr)_544px]">
          <div className="flex flex-col gap-[15px] px-7 py-12 sm:px-[56px] sm:pt-[63.4px] sm:pb-[60px]">
            <MiEyebrow tone="dark" size="lg">
              Talvrin
            </MiEyebrow>

            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              The flagship example
            </h2>

            <p className="text-[16px] font-normal leading-[27.2px] text-white/78 sm:text-[17px] lg:whitespace-pre-line">
              {
                "Talvrin is the confirmed flagship trading name within Zoiko\nMarkets. It's a product concept being built around evidence-\nlinked public-markets research and change monitoring."
              }
            </p>

            <div className="grid gap-[12px] py-[13px] sm:grid-cols-2">
              <div className="flex flex-col gap-[6px] rounded-[14px] border border-white/12 bg-white/6 p-[18px]">
                <strong className="text-[15px] font-bold leading-[1.6] text-[#D7C08F]">
                  Zoiko Markets
                </strong>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-white/78 lg:whitespace-pre-line">
                  {"The holding company. This\npage explains its strategic\nmandate."}
                </p>
              </div>

              <div className="flex flex-col gap-[6px] rounded-[14px] border border-[#D7C08F]/50 bg-[#B4965A]/12 p-[18px]">
                <strong className="text-[15px] font-bold leading-[1.6] text-[#D7C08F]">
                  Talvrin
                </strong>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-white/78 lg:whitespace-pre-line">
                  {"A trading name and product\nconcept. Not a separate\nsubsidiary."}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[9.1px] border-t border-white/12 pt-[20px]">
              <StatusPill label="Being developed" variant="blue" />
              <p className="text-[16px] font-normal leading-[27.2px] text-white/66 sm:text-[17px] lg:whitespace-pre-line">
                {
                  "No live intelligence platform, market coverage or launch date\nis implied, and Talvrin doesn't offer investment advice."
                }
              </p>
            </div>
          </div>

          <div className="relative min-h-[280px] lg:min-h-[619.64px]">
            <Image
              src={`${IMAGES}/talvrin-city.webp`}
              alt="Black-and-white aerial view of a dense city at night"
              fill
              sizes="(min-width: 1024px) 544px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(30, 18, 38, 1) 0%, rgba(30, 18, 38, 0) 40%)",
              }}
            />
          </div>
        </div>
      </section>

      {/* MI-14 EVIDENCE REGISTER */}
      <section
        id={ANCHORS.evidenceRegister}
        className="bg-[#FBF9F5] px-5 py-[112px] sm:px-8 xl:px-[80px]"
      >
        <MiContainer className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[64px]">
          <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
            <MiEyebrow>Proof and responsible claims</MiEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"The evidence register\nbehind this page"}
            </h2>
            <p className="pt-[1.8px] pb-[0.69px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
              {
                "Each claim has a source, an owner, a review date and\na rule for what happens when it expires."
              }
            </p>

            <div className="pt-[12.9px]">
              <div className="relative h-[260px] w-full overflow-hidden rounded-[18px] sm:h-[284px]">
                <Image
                  src={`${IMAGES}/evidence-tablet.webp`}
                  alt="A tablet, a pen and a cup of tea on a wooden desk"
                  fill
                  sizes="(min-width: 1024px) 454px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[16px]">
            <div className="overflow-hidden rounded-[14px] border border-[#E7E1E9] bg-white">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#34243D] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                      <th className="w-[314.59px] px-[16px] py-[11.5px]">Claim</th>
                      <th className="w-[108.81px] px-[16px] py-[11.5px]">Source</th>
                      <th className="w-[88.06px] px-[16px] py-[11.5px]">Review</th>
                      <th className="w-[168.14px] px-[16px] py-[11.5px]">State</th>
                    </tr>
                  </thead>
                  <tbody>
                    {EVIDENCE_REGISTER_ROWS.map((row) => (
                      <tr key={row.claim} className="border-t border-[#E7E1E9] align-top">
                        <td className="px-[16px] py-[12.7px] text-[14.5px] font-normal leading-[23.2px] text-[#1D1722] lg:whitespace-pre-line">
                          {row.claim}
                        </td>
                        <td className="px-[16px] py-[12.7px] text-[14.5px] font-normal leading-[23.2px] text-[#6B6372] lg:whitespace-pre-line">
                          {row.source}
                        </td>
                        <td className="px-[16px] py-[12.7px] text-[14.5px] font-normal leading-[23.2px] text-[#1D1722]">
                          {row.review}
                        </td>
                        <td className="px-[16px] py-[13px]">
                          <StatusPill label={row.state} variant={row.stateVariant} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="flex items-start gap-[10px] text-[14.5px] font-normal leading-[23.2px] text-[#6B6372]">
              <MiIcon name="refresh" className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#7A6230]" />
              <span className="lg:whitespace-pre-line">
                {
                  "When a claim expires or its source is withdrawn, it's marked withdrawn or removed, never left\nshowing as current."
                }
              </span>
            </p>
          </div>
        </MiContainer>
      </section>

      {/* MI-15 ROLE PATHWAYS */}
      <section id={ANCHORS.rolePathways} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="flex flex-col items-center gap-[56px]">
          <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
            <MiEyebrow centered>Where to go next</MiEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Pathways by role
            </h2>
          </div>

          <ul className="flex w-full max-w-[880px] flex-col gap-[12px]">
            {ROLE_PATHWAYS.map((item) => (
              <li
                key={item.role}
                className="flex min-h-[67.19px] flex-wrap items-center gap-x-[14px] gap-y-[8px] rounded-[16px] border border-[#E7E1E9] bg-white px-[19px] py-[15px]"
              >
                <span className="inline-flex min-w-[170px] justify-center rounded-full bg-[#34243D] px-[14px] py-[6.5px] text-[14.5px] font-semibold leading-[1.6] text-white">
                  {item.role}
                </span>

                <span
                  aria-hidden
                  className="hidden shrink-0 items-center sm:inline-flex"
                >
                  <svg
                    width="62"
                    height="10"
                    viewBox="0 0 62 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <line
                      x1="0"
                      y1="5"
                      x2="56"
                      y2="5"
                      stroke="#B4965A"
                      strokeWidth="2"
                      strokeDasharray="6 4"
                    />
                    <path d="M54 0L62 5L54 10V0Z" fill="#B4965A" />
                  </svg>
                </span>

                {item.inPrep ? (
                  <div className="flex flex-wrap items-center gap-[8px]">
                    <Link
                      href={item.href}
                      className="text-[16px] font-semibold leading-[1.6] text-[#6B6372] hover:text-[#34243D]"
                    >
                      {item.label}
                    </Link>
                    <span className="rounded-full border border-dashed border-[#DDD3E3] px-[9px] py-[0.5px] text-[13px] font-medium italic leading-[1.6] text-[#6B6372]">
                      Page in preparation
                    </span>
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-[16px] font-semibold leading-[1.6] text-[#34243D] underline decoration-[#B4965A] underline-offset-4 hover:opacity-80"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </MiContainer>
      </section>

      {/* MI-16 FAQ */}
      <section id={ANCHORS.faq} className="bg-white px-5 pb-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
          <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
            <MiEyebrow>FAQs</MiEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Market Intelligence,\nanswered"}
            </h2>
            <p className="pt-[1.9px] pb-[0.8px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Eight direct answers, each with its limits stated.
            </p>

            <div className="pt-[16.9px]">
              <div className="relative h-[260px] w-full overflow-hidden rounded-[18px] sm:h-[359.54px]">
                <Image
                  src={`${IMAGES}/faq-coffee.webp`}
                  alt="A cup of coffee and a phone on a café table"
                  fill
                  sizes="(min-width: 1024px) 479px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[12px]">
            {MI_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className={cn(
                    "overflow-hidden rounded-[14px] border border-[#DDD3E3] bg-white transition-shadow",
                    isOpen && "shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
                  )}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex min-h-[78px] w-full items-center justify-between gap-4 px-[24px] py-[18px] text-left text-[17px] font-semibold leading-[1.6] text-[#1D1722]"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={cn(
                        "flex shrink-0 items-center justify-center rounded-full transition-all duration-200",
                        isOpen
                          ? "h-[48.08px] w-[48.08px] bg-[#34243D] text-white"
                          : "h-[34px] w-[34px] bg-[#F7F3F8] text-[#34243D]"
                      )}
                    >
                      {isOpen ? (
                        <MiIcon name="close" className="h-[26px] w-[26px]" />
                      ) : (
                        <MiIcon name="plus" className="h-[18px] w-[18px]" />
                      )}
                    </span>
                  </button>

                  {isOpen ? (
                    <p className="px-[24px] pb-[22.6px] text-[15.5px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
                      {faq.answer}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </MiContainer>
      </section>

      {/* MI-17 QUALIFIED CONVERSION */}
      <section
        id={ANCHORS.conversion}
        className="relative isolate overflow-hidden bg-[#1E1226] px-5 py-[104px] sm:px-8 xl:px-[80px]"
      >
        <Image
          src={`${IMAGES}/conversion-bg.webp`}
          alt=""
          fill
          sizes="100vw"
          className="-z-20 object-cover opacity-85"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
          }}
        />

        <MiContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
          <div className="flex flex-col items-start gap-[12.9px] pt-[6.1px]">
            <MiEyebrow tone="dark">Next step</MiEyebrow>
            <h2 className="pt-[2.55px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] sm:leading-[52.89px] lg:whitespace-pre-line">
              {"Start with the evidence-led\napproach"}
            </h2>
            <p className="max-w-[540px] pb-[15.8px] text-[17px] font-normal leading-[1.6] text-white/80 sm:text-[18px] lg:whitespace-pre-line">
              {
                "The clearest way to judge fit is to read how provenance,\nmonitoring and review are meant to work."
              }
            </p>
            <Link
              href={`#${ANCHORS.evidenceProvenance}`}
              className="inline-flex min-h-[56px] items-center justify-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition-transform hover:scale-[1.01] sm:text-[16.5px]"
            >
              <span>Explore the evidence-led approach</span>
              <MiIcon name="arrowRight" className="h-[18px] w-[18px] shrink-0 text-[#34243D]" />
            </Link>
          </div>

          <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <StatusPill label="Institutional inquiry not yet available" variant="neutral" />

            <p className="text-[17px] font-normal leading-[1.6] text-[#4B4452] sm:text-[18px] lg:whitespace-pre-line">
              {
                "Partnership discussions depend on a functioning,\nprivacy-reviewed inquiry pathway. There's no\ncommitment to accept proposals."
              }
            </p>

            <div className="mt-[6px] flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[12px]">
              <MiIcon
                name="triangleWarn"
                className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#8A6A2C]"
              />
              <p className="text-[13.5px] font-normal leading-[1.6] text-[#5B4720] lg:whitespace-pre-line">
                {
                  "When it opens, share only a high-level business\npurpose: no account, portfolio or confidential details."
                }
              </p>
            </div>
          </div>
        </MiContainer>
      </section>

      {/* MI-18 RELATED FOCUS AREAS */}
      <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="flex flex-col gap-[28px]">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Related focus areas
          </h2>

          <div className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {MI_RELATED_AREAS.map((area) => {
              const cardContent = (
                <article
                  className={cn(
                    "flex h-[262.97px] flex-col overflow-hidden rounded-[16px] transition-shadow",
                    area.inPrep
                      ? "border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
                      : "border border-[#E7E1E9] bg-white hover:shadow-[0_14px_30px_-20px_rgba(52,36,61,0.35)]"
                  )}
                >
                  <div className="relative h-[150px] w-full shrink-0 overflow-hidden">
                    <Image
                      src={area.image}
                      alt={area.title}
                      fill
                      sizes="(min-width: 1024px) 288px, (min-width: 640px) 50vw, 100vw"
                      className={cn("object-cover", area.inPrep && "opacity-75")}
                    />
                    {area.inPrep ? <span aria-hidden className="absolute inset-0 bg-white/30" /> : null}
                  </div>

                  <div className="flex flex-1 flex-col justify-center px-[20px] py-[14px]">
                    <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                      {area.eyebrow}
                    </span>
                    <h3
                      className={cn(
                        "mt-[2px] text-[17px] font-bold leading-[1.6]",
                        area.inPrep ? "text-[#6B6372]" : "text-[#1D1722]"
                      )}
                    >
                      {area.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-[4px] text-[13.5px] leading-[1.6] text-[#6B6372]",
                        area.inPrep ? "italic" : "text-[14px]"
                      )}
                    >
                      {area.description}
                    </p>
                  </div>
                </article>
              );

              return area.href ? (
                <Link key={area.title} href={area.href} className="block">
                  {cardContent}
                </Link>
              ) : (
                <div key={area.title}>{cardContent}</div>
              );
            })}
          </div>
        </MiContainer>
      </section>

      {/* MI-19 EDITORIAL TRUST */}
      <section className="border-t border-[#E7E1E9] bg-[#FBF9F5] px-5 py-[72px] sm:px-8 xl:px-[80px]">
        <MiContainer className="flex flex-col items-center gap-[48px] lg:flex-row">
          <div className="relative h-[240px] w-[240px] shrink-0 overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[280px]">
            <Image
              src={`${IMAGES}/trust-desk.webp`}
              alt="A tidy workspace with a laptop and a plant by a window"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex w-full flex-1 flex-col gap-[16px]">
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
              Editorial trust and updates
            </h2>

            <dl className="flex flex-col gap-[12px] pt-[4px] lg:flex-row">
              {EDITORIAL_TRUST_FIELDS.map((field) => (
                <div
                  key={field.term}
                  className={cn(
                    "flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px]",
                    field.colClass,
                    field.padClass
                  )}
                >
                  <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                    {field.term}
                  </dt>
                  <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722] lg:whitespace-pre-line">
                    {field.isPill ? (
                      <StatusPill label={field.value} variant="neutral" className="px-[10px]" />
                    ) : (
                      field.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372] lg:whitespace-pre-line">
              <strong className="font-bold text-[#1D1722]">Limitations:</strong>{" "}
              {
                "this page explains a strategic focus area using synthetic examples. It doesn't describe live sources, coverage or\nupdate schedules, and there's no fixed update cadence."
              }
            </p>
          </div>
        </MiContainer>
      </section>
    </>
  );
}
