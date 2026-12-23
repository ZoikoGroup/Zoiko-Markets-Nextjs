import Image from "next/image";
import { NOT_THESE_EIGHT, WHAT_ZOIKO_MARKETS_IS } from "./data";
import { AreCheckIcon, NotCircleSlashIcon, NotXIcon } from "./icons";

export function AreNotSection() {
  return (
    <section id="are-not" aria-labelledby="an-h" className="pt-[40px]">
      <div className="relative overflow-hidden bg-[#150C1B] px-[20px] py-[80px] lg:px-[80px] lg:py-[100px]">
        {/* Background Photo */}
        <Image
          src="/images/corporate-and-regulatory-boundaries/are-not-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        {/* White 40% tint + dark gradient overlay matching Figma */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-white/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(140deg, rgba(21, 12, 27, 0.95) 0%, rgba(52, 36, 61, 0.86) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col gap-[36px] px-0 lg:px-[40px]">
          {/* Section Header */}
          <div className="flex flex-col gap-[16px] pt-[6px]">
            <p className="inline-flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
              />
              <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#D7C08F]">
                What we are, and are not
              </span>
            </p>
            <h2
              id="an-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-white lg:text-[48px]"
            >
              Is Zoiko Markets a broker? No.
            </h2>
          </div>

          {/* Asymmetric 2-Card Grid */}
          <div className="flex flex-col items-stretch gap-[20px] lg:flex-row">
            {/* Left White Card */}
            <div className="flex w-full flex-col gap-[18px] rounded-[24px] bg-white p-[30px] pb-[42px] lg:w-[498px] lg:shrink-0">
              <h3 className="flex items-center gap-[12px] text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#E3F3EA]">
                  <AreCheckIcon />
                </span>
                <span>What Zoiko Markets is</span>
              </h3>

              <ul className="flex flex-col gap-[10.8px]">
                {WHAT_ZOIKO_MARKETS_IS.map((lines, index) => (
                  <li
                    key={lines[0]}
                    className={`flex items-start gap-[12px] ${
                      index < WHAT_ZOIKO_MARKETS_IS.length - 1
                        ? "border-b border-[#E7E1E9] pb-[12px]"
                        : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[5px] inline-block h-[16px] w-[16px] shrink-0 rounded-full bg-[#B4965A]"
                    />
                    <span className="text-[16px] leading-[1.6] text-[#1D1722]">
                      {lines.map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br className="hidden sm:inline" />}
                          {i > 0 ? ` ${line}` : line}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Glass Card */}
            <div className="flex min-w-0 flex-1 flex-col gap-[16px] rounded-[24px] border border-white/[0.18] bg-white/[0.07] p-[30px]">
              <h3 className="flex items-center gap-[12px] text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#F8E4E1]">
                  <NotXIcon />
                </span>
                <span>Not, itself, any of these eight</span>
              </h3>

              <ul className="grid grid-cols-2 gap-[10px] pt-[2px] sm:grid-cols-4">
                {NOT_THESE_EIGHT.map((item) => (
                  <li
                    key={item.num}
                    className="flex min-h-[97px] flex-col justify-between gap-[7.5px] rounded-[16px] bg-white/95 px-[14px] py-[16px]"
                  >
                    <b className="flex items-center justify-between text-[12px] font-bold leading-[1.3] text-[#6B6372]">
                      <span>{item.num}</span>
                      <NotCircleSlashIcon />
                    </b>
                    <span className="text-[15px] font-bold leading-[1.3] text-[#1D1722]">
                      {item.lines.map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="text-[14.5px] leading-[23.2px] text-white/78">
                Regulated activities require an appropriately authorized entity and legally approved copy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
