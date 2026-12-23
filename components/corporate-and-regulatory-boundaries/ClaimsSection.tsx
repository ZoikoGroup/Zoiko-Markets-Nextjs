import { CLAIM_TAXONOMY } from "./data";

export function ClaimsSection() {
  return (
    <section
      aria-labelledby="cl-h"
      className="bg-[#F7F3F8] px-[20px] py-[96px] lg:px-[80px] lg:pt-[152px] lg:pb-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[56px] px-0 lg:px-[40px]">
        {/* Centered Header */}
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <p className="inline-flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
              Responsible claims
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
          </p>

          <h2
            id="cl-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Five kinds of statement, labelled
          </h2>

          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            <span className="lg:block lg:whitespace-nowrap">
              Material statements are checked against this taxonomy before they’re published.
            </span>{" "}
            <span className="lg:block lg:whitespace-nowrap">
              The examples show how each type reads.
            </span>
          </p>
        </div>

        {/* 5 Statement Cards */}
        <ol className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-5">
          {CLAIM_TAXONOMY.map((item) => (
            <li
              key={item.labelLines.join(" ")}
              style={{ borderTopColor: item.borderTopColor }}
              className="flex flex-col gap-[12.8px] rounded-[20px] border border-[#E7E1E9] border-t-[6px] bg-white px-[18px] pt-[22px] pb-[28px]"
            >
              <span className="text-[12.5px] font-extrabold uppercase leading-[1.6] tracking-[0.08em] text-[#1D1722]">
                {item.labelLines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </span>

              <p
                className={
                  item.isMutedEmpty
                    ? "text-[15.5px] leading-[24.8px] text-[#6B6372]"
                    : "text-[15.5px] italic leading-[24.8px] text-[#1D1722]"
                }
              >
                {item.quoteLines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
