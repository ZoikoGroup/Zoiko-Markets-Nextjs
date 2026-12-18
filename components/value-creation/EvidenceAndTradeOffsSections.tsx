import Image from "next/image";
import {
  EVIDENCE_RECORD_ROWS,
  EVIDENCE_TIERS,
  IMG_BASE,
  TALVRIN_POINTS,
  TRADEOFF_CARDS,
} from "./data";
import { CreamPill, Eyebrow, SectionContainer, SvgIcon } from "./ui";

export function EvidenceAndIntegritySection() {
  return (
    <section className="bg-[#241729] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[52px]">
          {/* Header row */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Value evidence &amp; reporting integrity</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
                How any outcome
                <br />
                claim would be earned
              </h2>
            </div>
            <p className="text-[16.5px] leading-[1.65] text-[#BFB3C4] sm:text-[17.5px]">
              Every measurable claim needs a dated, attributable, approved
              record. Until then, the page stays educational.
            </p>
          </div>

          {/* 2-col Evidence record + Tiers */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[48px]">
            {/* White Specimen Card */}
            <div className="relative bg-white p-[30px] shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.6)]">
              {/* Inner dashed border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[10px] border border-dashed border-[#CFC6B3]"
              />

              <div className="relative flex flex-col gap-[18px]">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[18px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                    Evidence record
                  </h3>
                  <CreamPill label="Specimen" tone="specimen" />
                </div>

                <dl className="flex flex-col">
                  {EVIDENCE_RECORD_ROWS.map((row) => (
                    <div
                      key={row.term}
                      className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-[12px] border-t border-[#DCDED9] py-[10px]"
                    >
                      <dt className="text-[14px] leading-[1.65] text-[#5F6863]">
                        {row.term}
                      </dt>
                      <dd className="text-[12.5px] leading-[21.45px] text-[#1F2925]">
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right: 4 Tiers */}
            <div className="flex flex-col gap-[12px]">
              {EVIDENCE_TIERS.map((tier) => (
                <article
                  key={tier.code}
                  className={`grid grid-cols-1 items-center gap-3 border px-[21px] py-[18px] sm:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)] sm:gap-[20px] ${
                    tier.highlighted
                      ? "border-[#B4965A] bg-[#B4965A]/[0.08]"
                      : "border-white/12 bg-white/[0.03]"
                  }`}
                >
                  <h3 className="text-[15px] font-medium leading-[1.12] tracking-[-0.025em] text-white">
                    {tier.code}
                  </h3>
                  <p className="text-[13.5px] leading-[22.27px] text-[#BFB3C4]">
                    {tier.summary}
                  </p>
                  <p className="text-[13.5px] leading-[22.27px] text-[#E6D8BC]">
                    {tier.condition}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function TradeOffsSection() {
  return (
    <section className="bg-[#F7F8F3] pt-12 lg:pt-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[52px]">
          {/* Header row */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Risks, limits &amp; counterexamples</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Every lever has a
                <br />
                trade-off
              </h2>
            </div>
            <p className="text-[16.5px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              Value creation isn’t free. These tensions are weighed openly
              rather than hidden.
            </p>
          </div>

          {/* 2x2 Tradeoff cards */}
          <div className="grid grid-cols-1 gap-[22px] lg:grid-cols-2">
            {TRADEOFF_CARDS.map((card) => (
              <article
                key={card.left}
                className="flex flex-col border border-[#DCDED9] bg-white sm:flex-row"
              >
                <div className="relative h-[200px] w-full shrink-0 overflow-hidden bg-[#08111F] sm:h-auto sm:w-[180px]">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 180px, 100vw"
                    className="object-cover opacity-90 grayscale"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(147deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
                    }}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center gap-[10px] px-[24px] py-[24px]">
                  <h3 className="flex flex-wrap items-baseline gap-2 text-[19px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                    <span>{card.left}</span>
                    <em className="text-[15px] font-normal not-italic text-[#8A6E35]">
                      vs
                    </em>
                    <span>{card.right}</span>
                  </h3>

                  <div className="flex items-center gap-[10px] pt-[2px]">
                    <span className="flex-1 bg-[#E8EEE7] px-[10px] py-[7.5px] text-center text-[13px] leading-[1.65] text-[#1F2925]">
                      {card.left}
                    </span>
                    <SvgIcon src={`${IMG_BASE}/icon-tradeoff-balance.svg`} size={20} />
                    <span className="flex-1 bg-[#E8EEE7] px-[10px] py-[7.5px] text-center text-[13px] leading-[1.65] text-[#1F2925]">
                      {card.right}
                    </span>
                  </div>

                  <p className="text-[14px] leading-[23.09px] text-[#5F6863]">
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

export function TalvrinIllustrationSection() {
  return (
    <section className="bg-[#F7F8F3] pt-16 lg:pt-[104px]">
      <SectionContainer>
        <div className="flex flex-col gap-[20px]">
          {/* Dark Flagship Card */}
          <div className="relative flex min-h-[460px] items-end overflow-hidden bg-[#08111F] lg:min-h-[520px]">
            <Image
              src={`${IMG_BASE}/talvrin-market-screens.webp`}
              alt="Market data displayed on screens"
              fill
              sizes="(min-width: 1240px) 1176px, 100vw"
              className="object-cover opacity-90 grayscale"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(166deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(8, 17, 31, 0.95) 30%, rgba(8, 17, 31, 0.30) 100%)",
              }}
            />

            <div className="relative z-10 flex max-w-[660px] flex-col gap-[13px] px-7 py-12 sm:px-[56px] sm:py-[58px]">
              <CreamPill label="Flagship · conceptual illustration" tone="gold" />
              <h2 className="text-[36px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
                Talvrin
              </h2>
              <p className="text-[16px] leading-[26.39px] text-[#C9CFD8]">
                Talvrin is the only confirmed flagship business of Zoiko
                Markets. Here it simply illustrates the idea of evidence-led
                research as a way to think about product quality and
                defensibility.
              </p>

              <ul className="mt-[7px] flex flex-col gap-[10px]">
                {TALVRIN_POINTS.map((point) => (
                  <li key={point.text} className="flex items-start gap-[10px]">
                    <div className="mt-[3px] shrink-0">
                      <SvgIcon src={point.icon} size={17} />
                    </div>
                    <span
                      className={`text-[14.5px] leading-[23.93px] ${
                        point.tone === "mutedRed"
                          ? "text-[#E6A5A5]"
                          : "text-[#C9CFD8]"
                      }`}
                    >
                      {point.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* White regulatory disclaimer strip */}
          <div className="flex items-center gap-[14px] border border-[#DCDED9] bg-white px-[22px] py-[18px]">
            <SvgIcon src={`${IMG_BASE}/icon-disclaimer-shield.svg`} size={22} />
            <p className="text-[14px] leading-[23.09px] text-[#1F2925]">
              Zoiko Markets doesn’t provide brokerage, investment advisory,
              asset management, custody, execution or regulated transaction
              services. Nothing here is investment advice.
            </p>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
