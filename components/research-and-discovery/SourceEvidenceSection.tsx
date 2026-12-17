import Image from "next/image";
import { ANCHORS, IMAGES } from "./data";
import { RdContainer, RdEyebrow, SpecimenBadge, StatusPill } from "./ui";

export function SourceEvidenceSection() {
  return (
    <section id={ANCHORS.sourceEvidence} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,564fr)_minmax(0,573.8fr)] lg:gap-[67px]">
        <div className="flex flex-col gap-[15.2px] pt-[6.11px]">
          <RdEyebrow>Source evidence and provenance</RdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"What a well-kept evidence\ncard records"}
          </h2>
          <p className="pt-[1.6px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "The date a source was published and the date it was retrieved are\ndifferent facts, and both matter. So do its version and the rights\nattached to it."
            }
          </p>

          <div className="relative mt-[12.8px] h-[300px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[352px]">
            <Image
              src={`${IMAGES}/evidence-desk.webp`}
              alt="Hands on a laptop beside glasses and a cup on a white desk"
              fill
              sizes="(min-width: 1024px) 564px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <article
          className="relative flex flex-col gap-[14px] rounded-[6px] border-t-[6px] border-[#B4965A] bg-[#FFFDF8] px-6 pt-[36px] pb-[28px] shadow-[0_2px_0_0_rgba(240,232,216,1),0_30px_60px_-28px_rgba(30,18,38,0.45)] sm:px-[32px]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(180deg, rgba(52, 36, 61, 0) 0px, rgba(52, 36, 61, 0) 32px, rgba(52, 36, 61, 0.07) 32px, rgba(52, 36, 61, 0.07) 33px)",
          }}
        >
          {/* Decorative push-pin */}
          <span
            aria-hidden
            className="absolute left-1/2 -top-[8.37px] h-[26.53px] w-[26.53px] -translate-x-1/2 rounded-full shadow-[0_6px_10px_-4px_rgba(0,0,0,0.5)]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 35% 35%, rgba(138, 111, 160, 1) 0%, rgba(52, 36, 61, 1) 60%)",
            }}
          />

          <SpecimenBadge label="Specimen · synthetic" />

          <h3 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#34243D]">
            Annual report 2025
          </h3>

          <dl className="flex flex-col">
            <div className="flex flex-col gap-1 py-[6.5px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[140.44px] shrink-0 text-[13.5px] font-semibold leading-[1.6] text-[#6B6372]">
                Publisher
              </dt>
              <dd className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                Example Holdings (fictional)
              </dd>
            </div>

            <div className="flex flex-col gap-1 py-[7px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[140.44px] shrink-0 text-[13.5px] font-semibold leading-[1.6] text-[#6B6372]">
                Observed date
              </dt>
              <dd className="flex flex-wrap items-baseline gap-2">
                <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">2026-04-30</span>
                <span className="text-[12.5px] font-normal leading-[1.6] text-[#7A6230]">when published</span>
              </dd>
            </div>

            <div className="flex flex-col gap-1 py-[7px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[140.44px] shrink-0 text-[13.5px] font-semibold leading-[1.6] text-[#6B6372]">
                Retrieved
              </dt>
              <dd className="flex flex-wrap items-baseline gap-2">
                <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                  2026-05-01 08:12 UTC
                </span>
                <span className="text-[12.5px] font-normal leading-[1.6] text-[#7A6230]">when collected</span>
              </dd>
            </div>

            <div className="flex flex-col gap-1 py-[6.5px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[140.44px] shrink-0 text-[13.5px] font-semibold leading-[1.6] text-[#6B6372]">
                Version
              </dt>
              <dd className="text-[15px] font-normal leading-[24px] text-[#1D1722]">v2, amended</dd>
            </div>

            <div className="flex flex-col gap-1 py-[7px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[140.44px] shrink-0 text-[13.5px] font-semibold leading-[1.6] text-[#6B6372]">
                License posture
              </dt>
              <dd>
                <StatusPill label="Reuse not confirmed" variant="neutral" />
              </dd>
            </div>

            <div className="flex flex-col gap-1 py-[7px] sm:flex-row sm:items-center sm:gap-[12px]">
              <dt className="w-[140.44px] shrink-0 text-[13.5px] font-semibold leading-[1.6] text-[#6B6372]">
                Status
              </dt>
              <dd>
                <StatusPill label="Reviewed" variant="green" />
              </dd>
            </div>
          </dl>

          <div className="border-t border-dashed border-[#DDD3E3] pt-[14px]">
            <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
              <strong className="font-bold">Citation:</strong> Example Holdings,{" "}
              <em className="italic">Annual report 2025</em>, v2, section 4.
            </p>
            <code className="mt-[6px] inline-block rounded-[6px] bg-[#F7F3F8] px-[7px] py-[2px] font-sans text-[12.5px] font-normal leading-[1.6] text-[#34243D]">
              example.org/reports/2025
            </code>
          </div>
        </article>
      </RdContainer>
    </section>
  );
}
