import Image from "next/image";
import { TALVRIN_CARDS } from "./data";

export function TalvrinSection() {
  return (
    <section id="talvrin" aria-labelledby="tv-h" className="pt-[40px]">
      <div className="relative overflow-hidden bg-[#150C1B] px-[20px] py-[80px] lg:px-[80px] lg:py-[96px]">
        <Image
          src="/images/corporate-and-regulatory-boundaries/talvrin-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(21, 12, 27, 0.95) 30%, rgba(21, 12, 27, 0.6) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center justify-center gap-[40px] px-0 lg:flex-row lg:gap-[56px] lg:px-[40px]">
          {/* Left Copy */}
          <div className="flex min-w-0 flex-1 flex-col gap-[12.9px] pt-[6px]">
            <p className="inline-flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
              />
              <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#D7C08F]">
                Talvrin boundary
              </span>
            </p>

            <h2
              id="tv-h"
              className="pt-[2.4px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-white lg:text-[44px] lg:leading-[50.59px]"
            >
              Is Talvrin a separate
              <br />
              company?
            </h2>

            <p className="text-[18px] leading-[28.8px] text-white/85">
              <span className="xl:block xl:whitespace-nowrap">
                Talvrin is the flagship{" "}
                <strong className="font-bold text-[#E9DBB9]">trading name</strong>{" "}
                of Zoiko Markets. It isn’t
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                presented as a separately incorporated company.
              </span>
            </p>
          </div>

          {/* Right Definition Cards */}
          <dl className="flex w-full flex-col gap-[10px] py-[16px] lg:w-[572px] lg:shrink-0">
            {TALVRIN_CARDS.map((card) => (
              <div
                key={card.label}
                className="flex flex-col gap-[4px] rounded-[18px] border border-white/[0.18] bg-white/[0.08] px-[20px] py-[18px] backdrop-blur-[6px]"
              >
                <dt className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
                  {card.label}
                </dt>
                <dd className="text-[16.5px] font-semibold leading-[1.6] text-white">
                  {card.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
