import Image from "next/image";
import Link from "next/link";
import { NoticeIcon } from "./icons";

export function RoutesNoticeSection() {
  return (
    <section
      aria-labelledby="ro-h"
      className="bg-[#FBF9F5] px-[20px] py-[96px] lg:px-[80px] lg:pt-[152px] lg:pb-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-[24px] px-0 lg:px-[40px]">
        {/* Header */}
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <p className="inline-flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
              Engagement routes
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
          </p>

          <h2
            id="ro-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Which conversation do you need?
          </h2>
        </div>

        {/* Legal Notice */}
        <div
          aria-label="Legal notice"
          className="flex w-full max-w-[860px] items-start gap-[14px] rounded-[16px] border border-[#E7E1E9] border-l-[4px] border-l-[#B4965A] bg-white px-[20px] py-[16px]"
        >
          <NoticeIcon className="mt-[1px] shrink-0" />
          <p className="text-[15px] leading-[24px] text-[#1D1722]">
            <strong className="font-bold">General corporate information.</strong>{" "}
            <span className="font-normal">
              Nothing on this page is regulated advice, a solicitation, an offer to buy or sell,
            </span>{" "}
            <br className="hidden lg:inline" />
            <span className="font-normal">
              or an offer to execute transactions. Please don’t upload or send confidential, account or personal financial
            </span>{" "}
            <br className="hidden lg:inline" />
            <span className="font-normal">information.</span>
          </p>
        </div>

        {/* 3 Route Cards */}
        <ul className="grid w-full grid-cols-1 gap-[16px] pt-[4px] md:grid-cols-3">
          {/* Card 1 */}
          <li className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white">
            <div className="relative h-[170px] w-full overflow-hidden">
              <Image
                src="/images/corporate-and-regulatory-boundaries/route-corp.webp"
                alt="Corporate and strategic route backdrop"
                fill
                sizes="(max-width: 768px) 100vw, 390px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-[7.5px] p-[22px] pb-[32px]">
              <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                Corporate &amp; strategic
              </span>
              <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                Discuss a strategic opportunity
              </h3>
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                For partners, founders and institutions.
              </p>
              <div className="pt-[6px]">
                <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
                  />
                  Not yet available
                </span>
              </div>
            </div>
          </li>

          {/* Card 2 */}
          <li className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white">
            <div className="relative h-[170px] w-full overflow-hidden">
              <Image
                src="/images/corporate-and-regulatory-boundaries/route-prod.webp"
                alt="Operating products route backdrop"
                fill
                sizes="(max-width: 768px) 100vw, 390px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-[7.5px] p-[22px] pb-[32px]">
              <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                Operating products
              </span>
              <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                Ask about a product
              </h3>
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                Handled by the business that provides it.
              </p>
              <div className="pt-[6px]">
                <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
                  />
                  No live product route
                </span>
              </div>
            </div>
          </li>

          {/* Card 3 */}
          <li className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white">
            <div className="relative h-[170px] w-full overflow-hidden">
              <Image
                src="/images/corporate-and-regulatory-boundaries/route-legal.webp"
                alt="Legal and privacy notices backdrop"
                fill
                sizes="(max-width: 768px) 100vw, 390px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-[7.5px] p-[22px] pb-[32px]">
              <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                Legal &amp; privacy
              </span>
              <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                Read our notices
              </h3>
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                The notices directory and privacy approach.
              </p>
              <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[6px] pt-[6px]">
                <Link
                  href="/legal-and-policies"
                  className="py-[4px] text-[16px] font-bold leading-[1.6] text-[#34243D] underline transition-colors hover:text-[#150C1B]"
                >
                  Legal &amp; Policies
                </Link>
                <Link
                  href="/privacy-and-data-protection"
                  className="py-[4px] text-[16px] font-bold leading-[1.6] text-[#34243D] underline transition-colors hover:text-[#150C1B]"
                >
                  Privacy &amp; Data Protection
                </Link>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
