import Image from "next/image";
import {
  CLAIM_RECORD_ROWS,
  DECISION_RIGHTS_CARDS,
  FIT_EXAMPLES_NEGATIVE,
  FIT_EXAMPLES_POSITIVE,
  IMG_BASE,
} from "./data";
import { Eyebrow, SectionContainer, StatusPill, SvgIcon } from "./ui";

export function DecisionRightsSection() {
  return (
    <section className="bg-[#FBF9F5] py-20 lg:py-[112px]">
      <SectionContainer>
        <div className="flex flex-col gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <Eyebrow>Decision-rights boundary</Eyebrow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Three separate kinds of decision
              </h2>
            </div>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Evaluating fit, running a business and approving a transaction are
              different decisions, made by different people.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
            {DECISION_RIGHTS_CARDS.map((card) => (
              <article
                key={card.badge}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[200px] w-full">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(min-width: 768px) 380px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-[6px] p-[22px]">
                  <span
                    className={`w-fit rounded-full px-[10px] py-[4px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] ${card.badgeClass}`}
                  >
                    {card.badge}
                  </span>
                  <h3 className="mt-1 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                    {card.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function EvidenceGovernanceSection() {
  return (
    <section className="bg-[#FBF9F5] py-20 lg:py-[112px]">
      <SectionContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[72px]">
          {/* Left column */}
          <div className="flex flex-col gap-[15px]">
            <Eyebrow>Evidence and governance</Eyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Every claim on this page has a record behind it
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Each material statement carries its source, owner and review
              dates, so it can be corrected or withdrawn if the evidence
              changes.
            </p>
            <div className="relative mt-[10px] h-[260px] w-full overflow-hidden rounded-[18px] sm:h-[312px]">
              <Image
                src={`${IMG_BASE}/evidence-governance-desk.webp`}
                alt="An open notebook, a phone, a pencil and glasses on a white desk"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right column: Claim record card */}
          <div className="flex flex-col gap-[14px] rounded-[22px] border border-[#B4965A] border-t-[5px] bg-white p-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                Claim record
              </strong>
              <span className="inline-flex items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px] text-[12.5px] font-bold leading-[1.6] tracking-[0.02em] text-[#150C1B]">
                <span
                  aria-hidden="true"
                  className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold text-[#E9DBB9]"
                >
                  !
                </span>
                Synthetic example
              </span>
            </div>

            <div className="rounded-[12px] bg-[#F7F3F8] px-[16px] py-[14px] text-[15.5px] font-semibold leading-[1.6] text-[#34243D]">
              “Zoiko Markets publishes eight portfolio admission criteria.”
            </div>

            <dl className="flex flex-col">
              {CLAIM_RECORD_ROWS.map((row, idx) => {
                const isLast = idx === CLAIM_RECORD_ROWS.length - 1;
                return (
                  <div
                    key={row.term}
                    className={`flex flex-col gap-1 py-[10px] sm:flex-row sm:items-center sm:gap-[12px] ${
                      !isLast ? "border-b border-dashed border-[#E7E1E9]" : ""
                    }`}
                  >
                    <dt className="w-[130px] shrink-0 text-[14px] leading-[22.4px] text-[#6B6372]">
                      {row.term}
                    </dt>
                    <dd className="flex flex-wrap items-center gap-1.5 text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                      {row.pill === "pending" ? (
                        <StatusPill label={row.value} tone="purple" />
                      ) : (
                        <>
                          <span>{row.value}</span>
                          {row.sampleTag && (
                            <span className="text-[12px] font-medium text-[#7A6230]">
                              sample
                            </span>
                          )}
                        </>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

function HypotheticalBadge() {
  return (
    <span className="inline-flex w-fit items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px] text-[12.5px] font-bold leading-[1.6] tracking-[0.02em] text-[#150C1B]">
      <span
        aria-hidden="true"
        className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold text-[#E9DBB9]"
      >
        !
      </span>
      Hypothetical
    </span>
  );
}

export function FitExamplesSection() {
  return (
    <section className="bg-[#FBF9F5] py-20 lg:py-[112px]">
      <SectionContainer>
        <div className="flex flex-col gap-[56px]">
          {/* Centered header */}
          <div className="flex flex-col items-center gap-[15px] text-center">
            <Eyebrow centered>Fit examples and counterexamples</Eyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              What tends to fit, and what doesn&apos;t
            </h2>
            <p className="max-w-[720px] text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Hypothetical examples only. They describe no real business,
              acquisition or portfolio company.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] md:grid-cols-2">
            {/* Positive card */}
            <article className="flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white">
              <div className="relative h-[200px] w-full">
                <Image
                  src={`${IMG_BASE}/fit-example-closer-look.webp`}
                  alt="A person working on a laptop in a blue lounge"
                  fill
                  sizes="(min-width: 768px) 580px, 100vw"
                  className="object-cover"
                />
                <div className="absolute bottom-[18px] left-[18px] inline-flex items-center gap-[8px] rounded-full bg-[#E3F3EA] px-[15px] py-[8.5px]">
                  <SvgIcon src={`${IMG_BASE}/icon-fit-check.svg`} size={18} />
                  <span className="text-[14.5px] font-bold leading-[1.6] text-[#1F6A43]">
                    Might warrant a closer look
                  </span>
                </div>
              </div>

              <ul className="flex flex-col gap-[10px] p-[20px]">
                {FIT_EXAMPLES_POSITIVE.map((ex) => (
                  <li
                    key={ex.text}
                    className="flex flex-col gap-[7px] rounded-[14px] bg-[#FBF9F5] p-[16px]"
                  >
                    <HypotheticalBadge />
                    <p className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                      {ex.text}
                    </p>
                    <span className="text-[13px] font-semibold leading-[1.6] text-[#7A6230]">
                      {ex.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Negative card */}
            <article className="flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white">
              <div className="relative h-[200px] w-full">
                <Image
                  src={`${IMG_BASE}/fit-example-outside-criteria.webp`}
                  alt="Fog drifting over a dark pine forest"
                  fill
                  sizes="(min-width: 768px) 580px, 100vw"
                  className="object-cover"
                />
                <div className="absolute bottom-[18px] left-[18px] inline-flex items-center gap-[8px] rounded-full bg-[#FBE9E4] px-[15px] py-[8.5px]">
                  <SvgIcon src={`${IMG_BASE}/icon-fit-cross.svg`} size={18} />
                  <span className="text-[14.5px] font-bold leading-[1.6] text-[#7A2E1C]">
                    Likely outside the criteria
                  </span>
                </div>
              </div>

              <ul className="flex flex-col gap-[10px] p-[20px]">
                {FIT_EXAMPLES_NEGATIVE.map((ex) => (
                  <li
                    key={ex.text}
                    className="flex flex-col gap-[7px] rounded-[14px] bg-[#FBF9F5] p-[16px]"
                  >
                    <HypotheticalBadge />
                    <p className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                      {ex.text}
                    </p>
                    <span className="text-[13px] font-semibold leading-[1.6] text-[#8A3420]">
                      {ex.tag}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
