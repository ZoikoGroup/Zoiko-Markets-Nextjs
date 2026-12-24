import Image from "next/image";
import { AUTHORIZED_TABLE_HEADERS, JURISDICTION_STEPS } from "./data";

export function JurisdictionSection() {
  return (
    <section
      id="jurisdiction"
      aria-labelledby="ju-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col gap-[28px] px-[20px] pt-[40px] pb-[35px] lg:px-[40px]"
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
              Jurisdiction and cross-border
            </span>
          </p>
          <h2
            id="ju-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Where can it operate?
          </h2>
        </div>

        <p className="flex-1 pb-[1px] text-[18px] leading-[1.6] text-[#6B6372]">
          <span className="xl:block xl:whitespace-nowrap">
            The location of a headquarters does not establish authorization to
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            provide regulated services in that jurisdiction.
          </span>
        </p>
      </div>

      {/* Image + 3 Numbered Cards */}
      <div className="flex flex-col items-stretch gap-[22px] pt-[12px] lg:flex-row">
        <div className="relative h-[300px] w-full overflow-hidden rounded-[24px] lg:h-[374.25px] lg:w-[530px] lg:shrink-0">
          <Image
            src="/images/corporate-and-regulatory-boundaries/jurisdiction-map.webp"
            alt="Hands spreading out a paper map on a table"
            fill
            sizes="(max-width: 1024px) 100vw, 530px"
            className="object-cover"
          />
        </div>

        <ol className="flex min-w-0 flex-1 flex-col gap-[12px]">
          {JURISDICTION_STEPS.map((step) => (
            <li
              key={step.num}
              className="flex flex-1 items-start gap-[16px] rounded-[18px] border border-[#E7E1E9] bg-white px-[22px] py-[20px]"
            >
              <b
                className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] text-[16px] font-bold leading-[1.6] ${
                  step.goldBadge
                    ? "bg-[#B4965A] text-[#150C1B]"
                    : "bg-[#34243D] text-[#E9DBB9]"
                }`}
              >
                {step.num}
              </b>
              <div className="flex flex-col gap-[3px]">
                <h3 className="text-[17.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  {step.lines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br className="hidden xl:inline" />}
                      {i > 0 ? ` ${line}` : line}
                    </span>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Separately Authorized Entities Table */}
      <div id="regulated" className="flex flex-col gap-[12px]">
        <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Separately authorized entities
        </h3>

        <div className="overflow-x-auto rounded-[18px] border border-[#E7E1E9] bg-white">
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="bg-[#150C1B]">
                {AUTHORIZED_TABLE_HEADERS.map((col) => (
                  <th
                    key={col.label}
                    scope="col"
                    className={`${col.width} px-[18px] py-[13.6px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-white`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5} className="px-[18px] py-[18px]">
                  <div className="flex flex-wrap items-center gap-[10px]">
                    <span className="inline-flex h-[28.25px] shrink-0 items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
                      <span
                        aria-hidden="true"
                        className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
                      />
                      None listed
                    </span>
                    <span className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                      No separately authorized entity has been verified for publication. Regulator names, logos and license IDs appear only once verified.
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
