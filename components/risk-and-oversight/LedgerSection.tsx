import Image from "next/image";

export function LedgerSection() {
  return (
    <section
      aria-labelledby="trust-h"
      className="border-t border-[#E7E1E9] bg-[#FBF9F5] px-[20px] py-[64px] lg:px-[80px] lg:py-[72px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-center gap-[32px] px-0 lg:flex-row lg:gap-[48px] lg:px-[40px]">
        {/* Left Square Photo */}
        <div className="relative h-[280px] w-[280px] shrink-0 overflow-hidden rounded-[18px]">
          <Image
            src="/images/risk-and-oversight/ledger-photo.webp"
            alt="A laptop, glasses and a cup of coffee on a wooden café table"
            fill
            sizes="280px"
            className="object-cover"
          />
        </div>

        {/* Right Metadata */}
        <div className="flex min-w-0 flex-1 flex-col gap-[16px]">
          <h2
            id="trust-h"
            className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
          >
            Publishing and review
          </h2>

          <dl className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px] pb-[20px]">
              <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                Status
              </dt>
              <dd className="pt-[2px]">
                <span className="inline-flex h-[28.25px] items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55] whitespace-nowrap">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
                  />
                  Draft, not approved
                </span>
              </dd>
            </div>

            <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px] pb-[20px]">
              <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                Content owner
              </dt>
              <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                Corporate Governance
                <br />
                (to be confirmed)
              </dd>
            </div>

            <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px] pb-[38px]">
              <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                Last reviewed
              </dt>
              <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                Not yet reviewed
              </dd>
            </div>

            <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px] pb-[38px]">
              <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                Evidence state
              </dt>
              <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                Proposed policy only
              </dd>
            </div>
          </dl>

          <p className="text-[14.5px] leading-[23.19px] text-[#1D1722]">
            <strong className="font-bold">Sources:</strong>{" "}
            <span className="font-normal text-[#6B6372]">
              the Governance menu, and the Zoiko Markets homepage and About page. No certifications, audits, named
            </span>{" "}
            <br className="hidden xl:inline" />
            <span className="font-normal text-[#6B6372]">
              committees, thresholds or monitoring are claimed. Talvrin is a trading name of Zoiko Markets.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
