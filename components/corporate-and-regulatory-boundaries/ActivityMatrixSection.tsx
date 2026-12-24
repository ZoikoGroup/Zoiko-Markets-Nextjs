import { OUTSIDE_HOLDING_ROLE, WITHIN_HOLDING_ROLE } from "./data";

export function ActivityMatrixSection() {
  return (
    <section aria-labelledby="ac-h" className="pt-[40px]">
      <div className="bg-[#FBF9F5] px-[20px] py-[80px] lg:px-[80px] lg:py-[112px]">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-0 lg:px-[40px]">
          {/* Split Head */}
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-1 flex-col gap-[15px] pt-[6px]">
              <p className="inline-flex items-center gap-[10px]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
                />
                <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
                  Activity boundary
                </span>
              </p>
              <h2
                id="ac-h"
                className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
              >
                Eleven verbs, two sides of a
                <br />
                line
              </h2>
            </div>

            <p className="flex-1 pb-[1px] text-[18px] leading-[1.6] text-[#6B6372]">
              <span className="xl:block xl:whitespace-nowrap">
                Every activity is spelled out in words, so the meaning never
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                depends on an icon or a color.
              </span>
            </p>
          </div>

          {/* Two-Column Matrix with Center Gold Boundary */}
          <div className="flex flex-col items-stretch gap-[20px] lg:flex-row lg:gap-0">
            {/* Left Card: Within the holding role */}
            <div className="flex w-full flex-col gap-[16px] rounded-[24px] border border-[#E7E1E9] bg-white p-[26px] pb-[42px] lg:w-[494px] lg:shrink-0">
              <h3>
                <span className="inline-flex rounded-full bg-[#34243D] px-[14px] py-[6px] text-[13px] font-semibold uppercase leading-[1.3] tracking-[0.08em] text-white">
                  Within the holding role
                </span>
              </h3>

              <dl className="flex flex-col gap-[8px]">
                {WITHIN_HOLDING_ROLE.map((item) => (
                  <div
                    key={item.verb}
                    className="flex flex-col gap-[2px] rounded-[14px] bg-[#F7F3F8] px-[16px] py-[13.5px]"
                  >
                    <dt className="text-[18px] font-extrabold leading-[1.6] tracking-[-0.01em] text-[#1D1722]">
                      {item.verb}
                    </dt>
                    <dd className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      {item.desc}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Center Boundary Spine */}
            <div className="relative flex w-full shrink-0 items-center justify-center lg:w-[64px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-[3px] -translate-x-1/2 border-l-[3px] border-[#B4965A] lg:block"
              />
              <span className="relative z-10 inline-flex items-center justify-center rounded-full bg-[#B4965A] px-[14px] py-[8px] text-[12px] font-extrabold uppercase leading-[1.6] tracking-[0.16em] text-[#150C1B] lg:rotate-180 lg:px-[8px] lg:py-[14px] lg:[writing-mode:vertical-rl]">
                Boundary
              </span>
            </div>

            {/* Right Card: Outside the holding role */}
            <div className="flex min-w-0 flex-1 flex-col gap-[16px] rounded-[24px] border border-[#E7E1E9] bg-white p-[26px] pb-[42px]">
              <h3>
                <span className="inline-flex rounded-full bg-[#F8E4E1] px-[14px] py-[6px] text-[13px] font-semibold uppercase leading-[1.3] tracking-[0.08em] text-[#7C2A1F]">
                  Outside the holding role
                </span>
              </h3>

              <dl className="grid grid-cols-1 gap-[8px] sm:grid-cols-2">
                {OUTSIDE_HOLDING_ROLE.map((item) => (
                  <div
                    key={item.verb}
                    className="flex flex-col gap-[2px] rounded-[14px] border border-dashed border-[#E4C7C2] bg-[#FBF6F5] px-[16px] py-[13.5px]"
                  >
                    <dt className="text-[18px] font-extrabold leading-[1.6] tracking-[-0.01em] text-[#1D1722] line-through">
                      {item.verb}
                    </dt>
                    <dd className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      {item.lines.map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
