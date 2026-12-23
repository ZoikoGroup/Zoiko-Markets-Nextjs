import Image from "next/image";
import { NOT_LIST } from "./data";
import { NotSlashIcon, TierArrowIcon } from "./icons";

export function EntityBoundarySection() {
  return (
    <section
      aria-labelledby="bd-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-[20px] py-[80px] lg:px-[40px] lg:py-[112px]"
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
              Entity and responsibility boundary
            </span>
          </p>
          <h2
            id="bd-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Who is responsible for what
          </h2>
        </div>

        <p className="flex-1 text-[18px] leading-[1.6] text-[#6B6372]">
          <span className="xl:block xl:whitespace-nowrap">
            Three levels, each with its own role. Principles flow down from the
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            holding company; controls are run and evidenced by the entity
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            responsible for the activity.
          </span>
        </p>
      </div>

      {/* Stepped 3-Tier Cards */}
      <ol className="grid grid-cols-1 items-end gap-[28px] pt-[12px] lg:grid-cols-3">
        {/* Tier 1: Parent group */}
        <li className="lg:pb-[48px]">
          <div className="overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <div className="relative flex h-[170px] w-full items-center justify-center overflow-hidden">
              <Image
                src="/images/risk-and-oversight/tier-1-bg.webp"
                alt="A city skyline in black and white"
                fill
                sizes="(max-width: 1024px) 100vw, 381px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-white/80"
              />
              <Image
                src="/images/risk-and-oversight/tier-1-logo.webp"
                alt="Zoiko Financial Group Inc."
                width={188}
                height={78}
                className="relative z-10 object-contain"
              />
            </div>

            <div className="flex flex-col gap-[6px] px-[24px] pt-[22px] pb-[26px]">
              <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                Parent group
              </span>
              <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                Zoiko Financial Group Inc.
              </h3>
              <p className="text-[15px] leading-[24px] text-[#4B4452]">
                The group that Zoiko Markets belongs to.
              </p>
            </div>
          </div>
        </li>

        {/* Tier 2: Holding company (active dark plum card) */}
        <li className="lg:pb-[24px]">
          <div className="relative rounded-[24px] border border-[#34243D] bg-[#34243D] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <span
              aria-hidden="true"
              className="absolute top-[85px] -left-[24px] z-20 hidden h-[20px] w-[20px] items-center justify-center rounded-full bg-[#B4965A] lg:flex"
            >
              <TierArrowIcon />
            </span>

            <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden rounded-t-[23px]">
              <Image
                src="/images/risk-and-oversight/tier-2-bg.webp"
                alt="Seen from above, a person working at a laptop on a wooden desk"
                fill
                sizes="(max-width: 1024px) 100vw, 381px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-white/60"
              />
              <Image
                src="/images/risk-and-oversight/tier-2-logo.webp"
                alt="Zoiko Markets Inc."
                width={162}
                height={55}
                className="relative z-10 object-contain"
              />
            </div>

            <div className="flex flex-col gap-[6px] px-[24px] pt-[22px] pb-[26px]">
              <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
                Holding company · this page
              </span>
              <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                Zoiko Markets Inc.
              </h3>
              <p className="text-[15px] leading-[24px] text-white/82">
                Sets portfolio-level governance principles and
                <br className="hidden xl:inline" /> makes major portfolio decisions.
              </p>
            </div>
          </div>
        </li>

        {/* Tier 3: Operating businesses */}
        <li>
          <div className="relative rounded-[24px] border border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <span
              aria-hidden="true"
              className="absolute top-[85px] -left-[24px] z-20 hidden h-[20px] w-[20px] items-center justify-center rounded-full bg-[#B4965A] lg:flex"
            >
              <TierArrowIcon />
            </span>

            <div className="relative flex h-[170px] w-full items-center justify-center overflow-hidden rounded-t-[23px]">
              <Image
                src="/images/risk-and-oversight/tier-3-bg.webp"
                alt="A team working together around a desk with laptops"
                fill
                sizes="(max-width: 1024px) 100vw, 383px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-white/70"
              />
              <Image
                src="/images/risk-and-oversight/tier-3-logo.webp"
                alt="Talvrin"
                width={174}
                height={38}
                className="relative z-10 object-contain"
              />
            </div>

            <div className="flex flex-col gap-[6px] px-[24px] pt-[22px] pb-[26px]">
              <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                Operating businesses
              </span>
              <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                Talvrin and future businesses
              </h3>
              <p className="text-[15px] leading-[24px] text-[#4B4452]">
                Run their own products, controls and any
                <br className="hidden xl:inline" /> authorizations their activities require. Talvrin is
                <br className="hidden xl:inline" /> a trading name of Zoiko Markets.
              </p>
            </div>
          </div>
        </li>
      </ol>

      {/* What Zoiko Markets is not strip */}
      <div
        aria-label="What Zoiko Markets is not"
        className="flex flex-wrap items-center gap-[8px] rounded-[18px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5] px-[21px] py-[19px]"
      >
        <span className="pr-[6px] text-[14px] font-bold leading-[1.6] text-[#1D1722]">
          Zoiko Markets is not a
        </span>
        {NOT_LIST.map((label) => (
          <span
            key={label}
            className="inline-flex h-[35.59px] items-center gap-[6px] rounded-full border border-[#E7E1E9] bg-white px-[13px] text-[13.5px] font-semibold leading-[1.6] text-[#1D1722]"
          >
            <NotSlashIcon />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </section>
  );
}
