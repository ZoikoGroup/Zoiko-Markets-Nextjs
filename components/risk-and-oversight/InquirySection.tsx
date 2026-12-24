import Image from "next/image";
import Link from "next/link";
import { InquiryArrowIcon, InquiryWarnIcon } from "./icons";

export function InquirySection() {
  return (
    <section
      aria-labelledby="iq-h"
      className="relative overflow-hidden bg-[#1E1226] px-[20px] py-[80px] lg:px-[80px] lg:py-[104px]"
    >
      <Image
        src="/images/risk-and-oversight/inquiry-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[40px] px-0 lg:flex-row lg:gap-[56px] lg:px-[40px]">
        {/* Left Copy */}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-[12.8px] pt-[6px]">
          <p className="inline-flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#D7C08F]">
              Partners, founders and reviewers
            </span>
          </p>

          <h2
            id="iq-h"
            className="pt-[2px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white lg:text-[46px] lg:leading-[52.89px]"
          >
            Doing diligence on Zoiko
            <br />
            Markets?
          </h2>

          <p className="max-w-[540px] pb-[15.8px] text-[18px] leading-[1.6] text-white/80">
            <span className="xl:block xl:whitespace-nowrap">
              Start with the entity boundary and decision rights. An
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              institutional inquiry route will open only once it’s staffed and
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              privacy-reviewed.
            </span>
          </p>

          <Link
            href="/corporate-and-regulatory-boundaries"
            className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-white px-[28px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#FBF9F5]"
          >
            <span>Review the entity boundary</span>
            <InquiryArrowIcon />
          </Link>
        </div>

        {/* Right White Status Card */}
        <div className="flex w-full flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] lg:w-[486.2px] lg:shrink-0">
          <span className="inline-flex h-[28.25px] w-fit items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
            <span
              aria-hidden="true"
              className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
            />
            Institutional inquiries not yet available
          </span>

          <p className="pb-[12px] text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
            No form is offered, and no case materials are
            <br className="hidden sm:inline" /> collected here.
          </p>

          <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] p-[14px]">
            <InquiryWarnIcon className="mt-[2px] shrink-0" />
            <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
              Don’t submit confidential transactions, credentials,
              <br className="hidden xl:inline" /> customer records or sensitive incident details in a
              <br className="hidden xl:inline" /> public inquiry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
