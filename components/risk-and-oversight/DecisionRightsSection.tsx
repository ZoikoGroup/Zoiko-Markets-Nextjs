import Image from "next/image";
import { DECISION_RIGHTS_ROWS } from "./data";

export function DecisionRightsSection() {
  return (
    <section
      aria-labelledby="rt-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] py-[80px] lg:px-[40px] lg:py-[112px]"
    >
      {/* Split Head */}
      <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
        <div className="flex flex-1 flex-col gap-[15px] pt-[6px]">
          <p className="inline-flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
              Portfolio versus operating responsibilities
            </span>
          </p>
          <h2
            id="rt-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Central standards, local
            <br />
            execution
          </h2>
        </div>

        <p className="flex-1 text-[18px] leading-[1.6] text-[#6B6372]">
          <span className="xl:block xl:whitespace-nowrap">
            How decision rights are intended to divide. No individuals or
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            committees are named until they’re confirmed.
          </span>
        </p>
      </div>

      {/* Table + Photo Grid */}
      <div className="flex flex-col items-stretch gap-[24px] lg:flex-row">
        {/* Decision Matrix Table */}
        <div className="min-w-0 flex-1 overflow-x-auto rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E7E1E9] bg-[#FBF9F5]">
                <th
                  scope="col"
                  className="w-[221px] px-[20px] py-[20px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]"
                >
                  Topic
                </th>
                <th scope="col" className="w-[312px] px-[20px] py-[16px]">
                  <span className="inline-flex rounded-full bg-[#34243D] px-[12px] py-[4.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-white">
                    Zoiko Markets sets
                  </span>
                </th>
                <th scope="col" className="px-[20px] py-[16px]">
                  <span className="inline-flex rounded-full bg-[#E9DBB9] px-[12px] py-[4.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#150C1B]">
                    Operating business does
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {DECISION_RIGHTS_ROWS.map((row) => (
                <tr key={row.topicLines[0]} className="border-t border-[#E7E1E9]">
                  <th
                    scope="row"
                    className="px-[20px] py-[22px] text-[15px] font-bold leading-[1.6] text-[#1D1722]"
                  >
                    {row.topicLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </th>
                  <td className="bg-[#34243D]/[0.04] px-[20px] py-[22px] text-[15px] leading-[24px] text-[#1D1722]">
                    {row.setsLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br className="hidden xl:inline" />}
                        {i > 0 ? ` ${line}` : line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[20px] py-[22px] text-[15px] leading-[24px] text-[#1D1722]">
                    {row.doesLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br className="hidden xl:inline" />}
                        {i > 0 ? ` ${line}` : line}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Side Photo with Floating Caption */}
        <figure className="relative h-[380px] w-full overflow-hidden rounded-[22px] lg:h-auto lg:w-[323px] lg:shrink-0">
          <Image
            src="/images/risk-and-oversight/decision-photo.webp"
            alt="Colleagues working side by side at a shared table"
            fill
            sizes="(max-width: 1024px) 100vw, 323px"
            className="object-cover"
          />
          <figcaption className="absolute right-[14px] bottom-[14px] left-[14px] flex flex-col gap-[7.2px] rounded-[14px] bg-white/95 p-[14px]">
            <span className="inline-flex h-[28.25px] w-fit items-center gap-[7px] rounded-full border border-[#D9D1EF] bg-[#ECE8F6] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4A3A78]">
              <span
                aria-hidden="true"
                className="inline-block h-[7px] w-[7px] rounded-full bg-[#4A3A78]"
              />
              Proposed
            </span>
            <span className="text-[14px] leading-[22.4px] text-[#1D1722]">
              The final split is set per business and
              <br className="hidden xl:inline" /> confirmed by its legal owners.
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
