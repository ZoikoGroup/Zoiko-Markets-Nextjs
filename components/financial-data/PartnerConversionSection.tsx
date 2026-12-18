import Image from "next/image";
import Link from "next/link";
import { ANCHORS, IMAGES } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow, StatusPill } from "./ui";

export function PartnerConversionSection() {
  return (
    <section
      id={ANCHORS.partnerConversion}
      className="relative isolate overflow-hidden bg-[#1E1226] px-5 py-[104px] sm:px-8 xl:px-[80px]"
    >
      <Image
        src={`${IMAGES}/partner-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-85"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
        }}
      />

      <FdContainer className="grid items-center gap-12 lg:min-h-[337.42px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[56px]">
        <div className="flex flex-col items-start gap-[12.9px] pt-[6.1px]">
          <FdEyebrow tone="dark">Data partnerships</FdEyebrow>
          <h2 className="pt-[2.55px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px] sm:leading-[52.89px] lg:whitespace-pre-line">
            {"Start with how data becomes\nusable"}
          </h2>
          <p className="max-w-[540px] pb-[15.8px] text-[17px] font-normal leading-[1.6] text-white/80 sm:text-[18px] lg:whitespace-pre-line">
            {
              "The best way to judge fit is to read how sources, normalization,\nprovenance and rights are meant to work together."
            }
          </p>

          <Link
            href={`#${ANCHORS.normalization}`}
            className="inline-flex min-h-[56px] items-center justify-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition-transform hover:scale-[1.01] sm:text-[16.5px]"
          >
            <span>Explore how data becomes usable</span>
            <FdIcon name="arrowRight" className="h-[18px] w-[18px] shrink-0 text-[#34243D]" />
          </Link>
        </div>

        <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
          <StatusPill label="Partnership inquiry not yet available" variant="neutral" />

          <p className="pb-[8px] text-[17px] font-normal leading-[1.6] text-[#4B4452] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Conceptual business and data partnerships will be\ndiscussed only through a verified, staffed, privacy-\nreviewed channel. No response time is promised."
            }
          </p>

          <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[15px] py-[13px]">
            <FdIcon name="warning" className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#8A6A2C]" />
            <p className="text-[13.5px] font-normal leading-[1.6] text-[#5B4720] lg:whitespace-pre-line">
              {
                "When it opens, share a high-level interest only: no\nholdings, account details, trade instructions or\nschema attachments."
              }
            </p>
          </div>
        </div>
      </FdContainer>
    </section>
  );
}
