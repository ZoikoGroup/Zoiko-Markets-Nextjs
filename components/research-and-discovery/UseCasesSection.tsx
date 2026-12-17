import Image from "next/image";
import { USE_CASES } from "./data";
import { RdContainer, RdEyebrow } from "./ui";

export function UseCasesSection() {
  return (
    <section className="bg-[#FBF9F5] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15.15px] pt-[6.11px]">
            <RdEyebrow>Problems and responses</RdEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Four research problems, four\nhonest responses"}
            </h2>
          </div>

          <p className="pb-[0.8px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px]">
            Strategic responses describe direction, not delivered results.
          </p>
        </div>

        <div className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {USE_CASES.map((item) => (
            <article
              key={item.problem}
              className="relative flex h-[420px] flex-col justify-end gap-[8px] overflow-hidden rounded-[18px] px-[24px] pt-[26px] pb-[24px]"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 288px, (min-width: 640px) 45vw, 100vw"
                className="object-cover"
              />
              <span
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(30, 18, 38, 0.1) 20%, rgba(30, 18, 38, 0.95) 75%)",
                }}
              />

              <span className="relative w-fit rounded-full bg-white/18 px-[9px] py-[2.7px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-white">
                Problem
              </span>
              <h3 className="relative pb-[6px] text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                {item.problem}
              </h3>

              <span className="relative w-fit rounded-full bg-[#B4965A] px-[9px] py-[2.7px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#150C1B]">
                Response
              </span>
              <p className="relative text-[15px] font-normal leading-[24px] text-white/85 lg:whitespace-pre-line">
                {item.response}
              </p>
            </article>
          ))}
        </div>
      </RdContainer>
    </section>
  );
}
