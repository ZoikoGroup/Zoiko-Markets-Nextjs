import Image from "next/image";
import { IMAGES, TEMPORAL_CLOCKS } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow } from "./ui";

export function TemporalSemanticsSection() {
  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="grid items-center gap-12 lg:min-h-[555.2px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[64px]">
        <div className="relative h-[380px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[555.2px]">
          <Image
            src={`${IMAGES}/temporal-clocks.webp`}
            alt="Calendar cards, a watch and a laptop on a dark desk"
            fill
            sizes="(min-width: 1024px) 480px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[15.2px] pt-[6.11px]">
          <FdEyebrow>Time and freshness</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"Three clocks behind every data\npoint"}
          </h2>

          <div className="grid gap-[14px] pt-[12.8px] sm:grid-cols-3">
            {TEMPORAL_CLOCKS.map((clock) => (
              <article
                key={clock.title}
                className="flex flex-col items-start gap-[7px] rounded-[18px] border border-[#E7E1E9] bg-white px-[18px] py-[22px] text-left shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
              >
                <div className="pb-[7.59px]">
                  <span className="flex h-[46px] w-[46px] items-center justify-center rounded-[23px] border-2 border-[#E9DBB9] bg-[#F7F3F8] text-[#34243D]">
                    <FdIcon name={clock.icon} className="h-[18px] w-[18px]" />
                  </span>
                </div>

                <h3 className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">{clock.title}</h3>

                <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452] lg:whitespace-pre-line">
                  {clock.description}
                </p>

                <code className="mt-auto inline-block w-fit whitespace-nowrap rounded-[8px] bg-[#34243D] px-[9px] py-[5px] font-sans text-[12px] font-normal leading-[1.6] text-[#E9DBB9]">
                  {clock.timestamp}
                </code>
              </article>
            ))}
          </div>

          <div
            className="flex items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] bg-[#FBF9F5] py-[21px] pl-[19px] pr-[12px]"
            style={{ borderLeft: "3px solid #B4965A" }}
          >
            <FdIcon name="warning" className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#7A6230]" />
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
              Synthetic timestamps. Refresh frequency and freshness are unknown unless a signed
              service level says otherwise, so none is claimed.
            </p>
          </div>
        </div>
      </FdContainer>
    </section>
  );
}
