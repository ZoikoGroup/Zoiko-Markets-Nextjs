import Image from "next/image";
import { DECISION_ROWS, IMG_BASE, type StripPanel } from "./data";
import { CreamCallout, Eyebrow, SectionContainer } from "./ui";

export function DecisionRightsSection() {
  return (
    <section id="who-decides-what" className="bg-[#F7F8F3] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[52px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Center vs operating business</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Who decides what
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              Standards can be shared. Product, customer and execution decisions
              stay with the business closest to the market.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-[40px] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
            {/* Left overlapping dual-photo composition + callout */}
            <div className="flex flex-col gap-[16px]">
              <div className="relative pb-[86px]">
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(157deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
                  }}
                >
                  <Image
                    src={`${IMG_BASE}/decision-main-meeting.webp`}
                    alt="Leadership team in a meeting"
                    fill
                    sizes="(min-width: 1024px) 378px, 100vw"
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

                {/* Inset team photo */}
                <div
                  className="absolute bottom-0 right-0 aspect-[16/9] w-[78%] overflow-hidden border-[6px] border-[#F7F8F3]"
                  style={{
                    background:
                      "linear-gradient(163deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
                  }}
                >
                  <Image
                    src={`${IMG_BASE}/decision-inset-team.webp`}
                    alt="Product team at work"
                    fill
                    sizes="(min-width: 1024px) 295px, 75vw"
                    className="object-cover opacity-90 grayscale"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(163deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
                    }}
                  />
                </div>
              </div>

              <CreamCallout>
                Proposed decision-rights pattern; subject to approval by
                Portfolio Governance.
              </CreamCallout>
            </div>

            {/* Right comparison table */}
            <div className="overflow-x-auto border border-[#DCDED9] bg-white">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#DCDED9] bg-[#F7F8F3]">
                    <th className="w-[20%] px-[20px] pb-[24px] pt-[18.5px] align-top text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F6863]">
                      Decision
                    </th>
                    <th className="w-[25%] px-[20px] pb-[20px] pt-[18px] align-top text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#34243D] shadow-[inset_0_-3px_0_0_#34243D]">
                      Holding company / shared
                    </th>
                    <th className="w-[27%] px-[20px] pb-[20px] pt-[18px] align-top text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35] shadow-[inset_0_-3px_0_0_#B4965A]">
                      Operating business
                    </th>
                    <th className="w-[28%] px-[20px] pb-[24px] pt-[18.5px] align-top text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5F6863]">
                      Boundary
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {DECISION_ROWS.map((row, idx) => {
                    const isLast = idx === DECISION_ROWS.length - 1;
                    return (
                      <tr
                        key={row.decision}
                        className={!isLast ? "border-b border-[#DCDED9]" : ""}
                      >
                        <td className="px-[20px] py-[18px] align-top whitespace-pre-line text-[14.5px] font-semibold leading-[23.92px] text-[#1F2925]">
                          {row.decision}
                        </td>
                        <td className="px-[20px] py-[18px] align-top whitespace-pre-line text-[14.5px] leading-[23.93px] text-[#1F2925]">
                          {row.holding}
                        </td>
                        <td className="px-[20px] py-[18px] align-top whitespace-pre-line text-[14.5px] leading-[23.93px] text-[#1F2925]">
                          {row.operating}
                        </td>
                        <td className="bg-[#FCF8F8] px-[20px] py-[18px] align-top text-[13.5px] leading-[22.27px] text-[#8A2E2E]">
                          <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em]">
                            Hard boundary ·{" "}
                          </span>
                          <span className="text-[13.5px]">No </span>
                          <span className="whitespace-pre-line">
                            {row.boundary}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function PhotoStripSection({ panels }: { panels: StripPanel[] }) {
  return (
    <section className="w-full overflow-hidden">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)]">
        {panels.map((panel) => (
          <figure
            key={panel.eyebrow}
            className="relative h-[260px] overflow-hidden sm:h-[300px]"
            style={{
              background:
                "linear-gradient(158deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
            }}
          >
            <Image
              src={panel.image}
              alt={panel.caption}
              fill
              sizes={
                panel.wide
                  ? "(min-width: 1024px) 420px, 50vw"
                  : "(min-width: 1024px) 300px, 50vw"
              }
              className="object-cover grayscale"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8, 17, 31, 0) 40%, rgba(8, 17, 31, 0.82) 100%)",
              }}
            />
            <figcaption className="absolute bottom-[22px] left-[22px] right-[22px] flex flex-col gap-[3.5px]">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                {panel.eyebrow}
              </span>
              <span className="text-[14px] leading-[1.65] text-white">
                {panel.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
