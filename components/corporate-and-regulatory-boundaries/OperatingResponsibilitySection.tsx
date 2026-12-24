import Image from "next/image";
import { OPERATING_OWNERSHIP_PILLS } from "./data";
import { CoCheckIcon } from "./icons";

export function OperatingResponsibilitySection() {
  return (
    <section
      id="operating-responsibility"
      aria-labelledby="co-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-center gap-[40px] px-[20px] pt-[40px] lg:flex-row lg:gap-[64px] lg:px-[40px]"
    >
      {/* Left Overlapping Photo + Floating Card */}
      <div className="relative w-full lg:h-[464.84px] lg:w-[568px] lg:shrink-0">
        <div className="relative h-[340px] w-full overflow-hidden rounded-tl-[28px] rounded-tr-[28px] rounded-br-[120px] rounded-bl-[28px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[424.84px] sm:w-[499.83px]">
          <Image
            src="/images/corporate-and-regulatory-boundaries/operating-photo.webp"
            alt="A hand writing in a notebook next to a laptop"
            fill
            sizes="(max-width: 1024px) 100vw, 500px"
            className="object-cover"
          />
        </div>

        <div className="relative z-10 mx-4 -mt-[48px] flex flex-col gap-[10px] rounded-[20px] border border-[#E7E1E9] bg-white p-[20px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] sm:absolute sm:right-0 sm:bottom-0 sm:mx-0 sm:mt-0 sm:w-[318.08px]">
          <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
            Who owns what
          </p>
          <ul className="flex flex-wrap gap-[6px]">
            {OPERATING_OWNERSHIP_PILLS.map((pill) => (
              <li
                key={pill}
                className="inline-flex h-[30.8px] items-center rounded-full bg-[#F7F3F8] px-[10px] text-[13px] font-semibold leading-[1.6] text-[#34243D]"
              >
                {pill}
              </li>
            ))}
          </ul>
          <p className="pt-[2px] text-[14.5px] font-bold leading-[1.6] text-[#1D1722]">
            → the approved operating business
          </p>
        </div>
      </div>

      {/* Right Copy & 3 Points */}
      <div className="flex min-w-0 flex-1 flex-col gap-[12.9px] pt-[6px]">
        <p className="inline-flex items-center gap-[10px]">
          <span
            aria-hidden="true"
            className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
          />
          <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
            Operating company responsibility
          </span>
        </p>

        <h2
          id="co-h"
          className="pt-[3px] text-[32px] font-bold leading-[1.15] tracking-[-0.03em] text-[#1D1722] lg:text-[40px]"
        >
          Who would I actually contract
          <br />
          with?
        </h2>

        <p className="text-[18px] leading-[1.6] text-[#1D1722]">
          <span className="xl:block xl:whitespace-nowrap">
            Approved operating businesses own their market-specific
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            products, customer terms, fees and service boundaries.
          </span>
        </p>

        <ul className="flex flex-col gap-[10px] pt-[7px]">
          <li className="flex items-start gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-[#FBF9F5] px-[18px] py-[16px]">
            <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
              <CoCheckIcon />
            </span>
            <span className="text-[15.5px] leading-[24.8px] text-[#1D1722]">
              <span className="xl:block xl:whitespace-nowrap">
                Zoiko Markets Inc. is{" "}
                <strong className="font-bold">not automatically</strong> the
                contract counterparty
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                for a product.
              </span>
            </span>
          </li>

          <li className="flex items-start gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-[#FBF9F5] px-[18px] py-[16px]">
            <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
              <CoCheckIcon />
            </span>
            <span className="text-[15.5px] leading-[24.8px] text-[#1D1722]">
              <span className="xl:block xl:whitespace-nowrap">
                Check the product’s own terms for the legal entity that provides
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">it.</span>
            </span>
          </li>

          <li className="flex items-center gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-[#FBF9F5] px-[18px] py-[16px]">
            <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
              <CoCheckIcon />
            </span>
            <span className="text-[15.5px] leading-[24.8px] text-[#1D1722]">
              Don’t infer counterparty status from a brand name or logo.
            </span>
          </li>
        </ul>
      </div>
    </section>
  );
}
