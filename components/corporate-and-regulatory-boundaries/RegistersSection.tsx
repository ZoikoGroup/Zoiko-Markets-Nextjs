import Image from "next/image";
import { RegCorrectionsIcon, RegEvidenceIcon } from "./icons";

const EVIDENCE_FIELDS = ["Owner", "Source", "Reviewed on", "Expiry", "Access"];
const CORRECTION_FIELDS = ["Date", "Reason", "Owner", "Replacement link"];

export function RegistersSection() {
  return (
    <section
      aria-labelledby="rg-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col gap-[40px] px-[20px] pt-[40px] lg:px-[40px]"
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
              Evidence and corrections
            </span>
          </p>
          <h2
            id="rg-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Two public registers, both
            <br />
            open
          </h2>
        </div>

        <p className="flex-1 pb-[1px] text-[18px] leading-[1.6] text-[#6B6372]">
          <span className="xl:block xl:whitespace-nowrap">
            When a supporting document is published, or a name, license or
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            jurisdiction claim changes, it will be recorded here.
          </span>
        </p>
      </div>

      {/* 3-Column Row: Photo + Two Register Cards */}
      <div className="flex flex-col items-stretch gap-[16px] lg:flex-row">
        <div className="relative h-[260px] w-full overflow-hidden rounded-[22px] lg:h-[314px] lg:w-[334px] lg:shrink-0">
          <Image
            src="/images/corporate-and-regulatory-boundaries/registers-book.webp"
            alt="A person reading a book with a cup of tea"
            fill
            sizes="(max-width: 1024px) 100vw, 334px"
            className="object-cover"
          />
        </div>

        {/* Compliance Evidence */}
        <article className="flex min-w-0 flex-1 flex-col gap-[14px] rounded-[22px] border border-[#E7E1E9] bg-white p-[24px] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
          <h3 className="flex items-center gap-[10px] text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
              <RegEvidenceIcon />
            </span>
            <span>Compliance evidence</span>
          </h3>

          <ul
            aria-label="Fields each entry carries"
            className="flex flex-wrap gap-[6px]"
          >
            {EVIDENCE_FIELDS.map((field) => (
              <li
                key={field}
                className="inline-flex h-[30px] items-center rounded-[8px] border border-[#E7E1E9] bg-[#FBF9F5] px-[10px] text-[12.5px] font-semibold leading-[1.6] text-[#6B6372]"
              >
                {field}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-[7.7px] rounded-[14px] border border-dashed border-[#DDD3E3] p-[14px]">
            <span className="inline-flex h-[28.25px] w-fit items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
              <span
                aria-hidden="true"
                className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
              />
              None listed
            </span>
            <p className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
              <span className="xl:block">
                No public supporting document is available for
              </span>{" "}
              <span className="xl:block">
                this claim. Contact an authorized corporate
              </span>{" "}
              <span className="xl:block">
                representative through a verified channel.
              </span>
            </p>
          </div>
        </article>

        {/* Corrections and Withdrawals */}
        <article className="flex min-w-0 flex-1 flex-col gap-[14px] rounded-[22px] border border-[#E7E1E9] bg-white p-[24px] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
          <h3 className="flex items-center gap-[10px] text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
            <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
              <RegCorrectionsIcon />
            </span>
            <span>Corrections and withdrawals</span>
          </h3>

          <ul
            aria-label="Fields each entry carries"
            className="flex flex-wrap gap-[6px]"
          >
            {CORRECTION_FIELDS.map((field) => (
              <li
                key={field}
                className="inline-flex h-[30px] items-center rounded-[8px] border border-[#E7E1E9] bg-[#FBF9F5] px-[10px] text-[12.5px] font-semibold leading-[1.6] text-[#6B6372]"
              >
                {field}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-col gap-[7.6px] rounded-[14px] border border-dashed border-[#DDD3E3] p-[14px]">
            <span className="inline-flex h-[28.25px] w-fit items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
              <span
                aria-hidden="true"
                className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
              />
              None listed
            </span>
            <p className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
              <span className="xl:block">
                Nothing has been corrected or withdrawn on this
              </span>{" "}
              <span className="xl:block">page.</span>
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
