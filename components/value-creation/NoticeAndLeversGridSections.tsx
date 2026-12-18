import Image from "next/image";
import { IMG_BASE, LEVER_CARDS, OUTCOME_CHAIN_STEPS } from "./data";
import { CreamPill, Eyebrow, SectionContainer, SvgIcon } from "./ui";

export function NoticeBanner() {
  return (
    <div className="bg-[#241729] py-5 lg:py-[22px]">
      <SectionContainer>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-7">
          <div className="flex items-start gap-4 lg:items-center lg:gap-7">
            <SvgIcon src={`${IMG_BASE}/icon-notice-shield.svg`} size={28} />
            <p className="max-w-[854px] text-[14.5px] leading-[1.65] sm:text-[15px]">
              <strong className="font-medium text-white">
                How we seek to create value.
              </strong>{" "}
              <span className="text-[#D3C9D6]">
                Strategic levers on this page are intended methods, not verified
                outcomes or guarantees. Business performance varies; nothing here
                promises investment returns, acquisitions, growth or specific
                results.
              </span>
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-[8px]">
            <CreamPill label="Educational" tone="gold" />
            <CreamPill label="Proposed" tone="amber" />
          </div>
        </div>
      </SectionContainer>
    </div>
  );
}

export function FiveLeversGridSection() {
  return (
    <section className="bg-[#F7F8F3] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[19px]">
          {/* Header row */}
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Five levers</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Where value can be built
              </h2>
            </div>
            <p className="max-w-[465px] text-[16.5px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              Each lever pairs an activity with the kind of evidence that would
              show it’s working — and who owns it.
            </p>
          </div>

          {/* 6-col Bento Grid (3 on row 1, 2 on row 2) */}
          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-6">
            {LEVER_CARDS.map((card, idx) => {
              const isRowTwo = idx >= 3;
              return (
                <a
                  key={card.id}
                  href={`#${card.id}`}
                  className={`group flex flex-col border border-[#DCDED9] bg-white transition-colors hover:border-[#B4965A] ${card.spanClass}`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-[#08111F] ${
                      isRowTwo ? "h-[239.58px]" : "h-[211.11px]"
                    }`}
                  >
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 480px, 100vw"
                      className="object-cover opacity-90 grayscale transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{ background: card.gradientClass }}
                    />
                    <span
                      className="absolute left-[16px] top-[14px] text-[54px] font-light leading-none tracking-[-0.04em] text-white"
                      style={{ textShadow: "0px 2px 20px rgba(0, 0, 0, 0.4)" }}
                    >
                      {card.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-[24px] pb-[24px] pt-[22px]">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[22px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                          {card.title}
                        </h3>
                        <SvgIcon src={`${IMG_BASE}/icon-lever-arrow.svg`} size={20} />
                      </div>
                      <p className="mt-[9px] text-[15px] leading-[1.65] text-[#5F6863]">
                        {card.description}
                      </p>
                    </div>

                    <dl className="mt-[18px] grid grid-cols-2 gap-[12px] border-t border-[#DCDED9] pt-[14px]">
                      <div className="flex flex-col gap-[2px]">
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]">
                          Potential evidence
                        </dt>
                        <dd className="text-[13px] leading-[21.44px] text-[#1F2925]">
                          {card.evidence}
                        </dd>
                      </div>
                      <div className="flex flex-col gap-[2px]">
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]">
                          Owner
                        </dt>
                        <dd className="text-[13px] leading-[21.44px] text-[#1F2925]">
                          {card.owner}
                        </dd>
                      </div>
                      <div className="col-span-2 flex flex-col gap-[2px]">
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]">
                          Maturity
                        </dt>
                        <dd className="text-[13px] leading-[1.65] text-[#1F2925]">
                          {card.maturity}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function OutcomeChainSection() {
  return (
    <section className="bg-[#08111F] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[40px]">
          {/* Header row */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow tone="lightGold">Outcome chain</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
                From inputs to
                <br />
                decisions
              </h2>
            </div>
            <p className="text-[16.5px] leading-[1.65] text-[#AEB6C2] sm:text-[17.5px]">
              How effort is meant to turn into evidence, and evidence into
              better decisions. Illustrative — never a live KPI dashboard.
            </p>
          </div>

          {/* 4-Step flow */}
          <ol className="grid grid-cols-1 gap-8 pt-[12px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[26px]">
            {OUTCOME_CHAIN_STEPS.map((item, idx) => (
              <li key={item.step} className="relative flex flex-col">
                {/* Image card */}
                <div className="relative h-[201px] w-full overflow-hidden border border-white/10 bg-[#111C2E]">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 45vw, 100vw"
                    className="object-cover opacity-90 grayscale"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(157deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
                    }}
                  />
                  <span className="absolute left-[15px] top-[13px] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                    {item.step}
                  </span>
                </div>

                {/* Gold chevron connector */}
                {idx < OUTCOME_CHAIN_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[22px] top-[84px] hidden h-[24px] w-[24px] rotate-45 border-r-2 border-t-2 border-[#B4965A] lg:block"
                  />
                )}

                <h3 className="mt-[13px] text-[21px] font-medium leading-[1.12] tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="mt-[5px] text-[14.5px] leading-[23.93px] text-[#AEB6C2]">
                  {item.description}
                </p>

                <ul className="mt-[10px] flex flex-wrap gap-[6px]">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-white/15 px-[9px] py-[4px] text-[12px] leading-[1.65] text-[#D7DCE3]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          {/* Dashed feedback strip */}
          <div className="flex items-center gap-[16px] border border-dashed border-[#B4965A]/50 px-[20px] py-[16px]">
            <SvgIcon src={`${IMG_BASE}/icon-outcome-loop.svg`} size={20} />
            <p className="text-[14px] leading-[1.65] text-[#E6D8BC]">
              Decisions feed back into inputs. No metrics, targets or results
              are displayed in this illustration.
            </p>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
