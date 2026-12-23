import Image from "next/image";
import { EVIDENCE_CARDS } from "./data";

export function EvidenceStatesSection() {
  return (
    <section
      aria-labelledby="ev-h"
      className="bg-[#FBF9F5] px-[20px] py-[80px] lg:px-[80px] lg:py-[112px]"
    >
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
                Lifecycle evidence and assurance limits
              </span>
            </p>
            <h2
              id="ev-h"
              className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
            >
              Four kinds of evidence,
              <br />
              never blurred
            </h2>
          </div>

          <p className="flex-1 text-[18px] leading-[1.6] text-[#6B6372]">
            <span className="xl:block xl:whitespace-nowrap">
              A principle isn’t a control, and a control isn’t an audit. Each
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              statement is meant to say which it is.
            </span>
          </p>
        </div>

        {/* Photo + 2x2 Grid */}
        <div className="flex flex-col items-stretch gap-[20px] lg:flex-row">
          <div className="relative h-[280px] w-full overflow-hidden rounded-[24px] lg:h-[365.28px] lg:w-[442px] lg:shrink-0">
            <Image
              src="/images/risk-and-oversight/ev-book.webp"
              alt="An open book lying on grass"
              fill
              sizes="(max-width: 1024px) 100vw, 442px"
              className="object-cover"
            />
          </div>

          <ol className="grid min-w-0 flex-1 grid-cols-1 gap-[14px] sm:grid-cols-2">
            {EVIDENCE_CARDS.map((card) => {
              const badgeStyles =
                card.variant === "lilac"
                  ? "bg-[#ECE8F6] border-[#D9D1EF] text-[#4A3A78] [&>span]:bg-[#4A3A78]"
                  : card.variant === "green"
                    ? "bg-[#E3F3EA] border-[#C5E5D2] text-[#1F6A43] [&>span]:bg-[#1F6A43]"
                    : card.variant === "warm"
                      ? "bg-[#F5ECD9] border-[#E9D7B0] text-[#6E5524] [&>span]:bg-[#6E5524]"
                      : "bg-[#ECECEE] border-[#DCDBE0] text-[#4F4C55] [&>span]:border-[2px] [&>span]:border-[#4F4C55]";

              return (
                <li
                  key={card.badge}
                  className={`flex flex-col justify-between gap-[10px] rounded-[20px] bg-white p-[22px] ${
                    card.isActive
                      ? "border-2 border-[#34243D] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
                      : "border border-[#E7E1E9]"
                  }`}
                >
                  <div className="flex flex-col gap-[10px]">
                    <span
                      className={`inline-flex h-[28.25px] w-fit items-center gap-[7px] rounded-full border px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] ${badgeStyles}`}
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-[7px] w-[7px] rounded-full"
                      />
                      {card.badge}
                    </span>

                    <p className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                      {card.bodyLines.map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br className="hidden xl:inline" />}
                          {i > 0 ? ` ${line}` : line}
                        </span>
                      ))}
                    </p>
                  </div>

                  <strong
                    className={`border-t border-[#E7E1E9] pt-[10px] text-[13px] font-semibold leading-[1.6] ${
                      card.isActive ? "text-[#34243D]" : "text-[#6B6372]"
                    }`}
                  >
                    {card.footer}
                  </strong>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
