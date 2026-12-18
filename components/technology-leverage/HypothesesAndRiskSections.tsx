import Image from "next/image";
import {
  EVIDENCE_RECORD_ROWS,
  HYPOTHESES_TO_TEST,
  IMG_BASE,
  RISK_CARDS,
  WHAT_WE_WONT_SAY,
} from "./data";
import { DarkGoldCallout, Eyebrow, SectionContainer, SvgIcon } from "./ui";

export function HypothesesSection() {
  return (
    <section className="bg-[#E8EEE7] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[52px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Value evidence</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Hypotheses, not statistics
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              We describe where reuse might reduce friction — and what we won’t
              claim until a dated, approved study exists.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-3">
            {/* Card 1: Hypotheses to test */}
            <div className="flex flex-col gap-[16px] border border-[#DCDED9] bg-white p-[28px]">
              <div className="flex items-center gap-[10px]">
                <SvgIcon src={`${IMG_BASE}/icon-hypotheses.svg`} size={20} />
                <h3 className="text-[19px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                  Hypotheses to test
                </h3>
              </div>

              <ul className="flex flex-col gap-[12px]">
                {HYPOTHESES_TO_TEST.map((item) => (
                  <li key={item} className="flex items-start gap-[10px]">
                    <div className="pt-[3px]">
                      <SvgIcon
                        src={`${IMG_BASE}/icon-hypothesis-check.svg`}
                        size={16}
                      />
                    </div>
                    <span className="text-[14.5px] leading-[23.93px] text-[#1F2925]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2: What we won't say */}
            <div className="flex flex-col gap-[16px] border border-[#DCDED9] bg-white p-[28px]">
              <div className="flex items-center gap-[10px]">
                <SvgIcon src={`${IMG_BASE}/icon-wont-say.svg`} size={20} />
                <h3 className="text-[19px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                  What we won’t say
                </h3>
              </div>

              <ul className="flex flex-col gap-[12px]">
                {WHAT_WE_WONT_SAY.map((item) => (
                  <li key={item} className="flex items-start gap-[10px]">
                    <div className="pt-[3px]">
                      <SvgIcon
                        src={`${IMG_BASE}/icon-wont-say-cross.svg`}
                        size={16}
                      />
                    </div>
                    <span className="text-[14.5px] leading-[23.93px] text-[#1F2925]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3: Evidence record with SPECIMEN ribbon */}
            <div className="relative flex flex-col gap-[3px] overflow-hidden bg-[#08111F] p-[28px]">
              {/* Diagonal Specimen Stamp */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[38px] top-[18px] w-[150px] rotate-45 bg-[#B4965A] py-[5px] text-center text-[10px] font-bold uppercase tracking-[0.2em] text-[#08111F]"
              >
                SPECIMEN
              </div>

              <h3 className="text-[17px] font-medium leading-[19px] tracking-[-0.025em] text-white">
                Evidence record
              </h3>
              <p className="text-[12.5px] leading-[20.63px] text-[#8E98A8]">
                How any future claim would be documented.
              </p>

              <dl className="mt-[13px] flex flex-col">
                {EVIDENCE_RECORD_ROWS.map((row) => (
                  <div
                    key={row.term}
                    className="flex items-center justify-between gap-4 border-t border-white/[0.08] py-[10px]"
                  >
                    <dt className="text-[13.5px] leading-[22.28px] text-[#8E98A8]">
                      {row.term}
                    </dt>
                    <dd className="text-right text-[13.5px] leading-[22.28px] text-white">
                      {row.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function RiskSection() {
  return (
    <section className="bg-[#241729] py-12 text-white lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[16px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Risk, exception &amp; rollback</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
                When things go wrong
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#BFB3C4] sm:text-[17.5px]">
              Illustrative response patterns. In every case, the public claim is
              paused and a neutral fallback shown.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] pt-[20px] sm:grid-cols-2 lg:grid-cols-5">
            {RISK_CARDS.map((card) => (
              <article
                key={card.title}
                className="flex flex-col border border-white/10 bg-white/[0.04]"
              >
                <div
                  className="relative h-[165.29px] w-full overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(157deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 1024px) 220px, 50vw"
                    className="object-cover opacity-90 grayscale"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(157deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                    }}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-[20px]">
                  <div>
                    <h3 className="text-[17px] font-medium leading-[19px] tracking-[-0.025em] text-white">
                      {card.title}
                    </h3>
                    <p className="mt-[9px] text-[13px] leading-[21.44px] text-[#AEB6C2]">
                      {card.trigger}
                    </p>
                  </div>

                  <div className="mt-[12px] border-t border-white/10 pt-[11px]">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                      Response pattern
                    </p>
                    <p className="mt-[4px] text-[13.5px] leading-[22.27px] text-[#E6D8BC]">
                      {card.response}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <DarkGoldCallout>
            Patterns are illustrative and not a description of an
            incident-response service or commitment.
          </DarkGoldCallout>
        </div>
      </SectionContainer>
    </section>
  );
}
