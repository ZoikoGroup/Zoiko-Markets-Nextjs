import Image from "next/image";
import { DATA_QUALITY_CARDS, IMAGES } from "./data";
import { RdIcon } from "./icons";
import { RdContainer, RdEyebrow, SpecimenBadge, StatusPill } from "./ui";

export function DataQualitySection() {
  return (
    <section className="bg-[#FBF9F5] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <RdEyebrow centered>Data quality and licensing</RdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            Fit for purpose, permitted to use
          </h2>
        </div>

        <div className="grid gap-[24px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="grid gap-[14px] sm:grid-cols-2">
            {DATA_QUALITY_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex min-h-[189.56px] flex-col gap-[5px] rounded-[18px] border border-[#E7E1E9] bg-white p-[24px]"
              >
                <div className="pb-[8px]">
                  <span className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-[#34243D] text-[#D7C08F]">
                    <RdIcon name={card.icon} className="h-[24px] w-[24px]" />
                  </span>
                </div>
                <h3 className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">{card.title}</h3>
                <p className="pt-[1px] text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="relative flex flex-col justify-start gap-[14px] overflow-hidden rounded-[22px] bg-[#1E1226] p-[28px] lg:pb-[98.5px]">
            <Image
              src={`${IMAGES}/conflict-bg.webp`}
              alt=""
              fill
              sizes="(min-width: 1024px) 616px, 100vw"
              className="object-cover opacity-[0.18]"
            />

            <div className="relative flex flex-col gap-[14px]">
              <SpecimenBadge label="Synthetic conflict example" />

              <div className="grid gap-[12px] sm:grid-cols-2">
                <div className="flex flex-col gap-[6px] rounded-[14px] bg-white p-[18px]">
                  <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#6B6372]">
                    Source A · v2
                  </span>
                  <p className="text-[16px] font-normal leading-[1.6] text-[#1D1722]">
                    &quot;Regional offices planned:
                    <br />
                    <span className="inline-flex h-[22px] items-center rounded-[4px] bg-[#FBE1DA] px-[6px] font-bold leading-none text-[#8A2F1C]">
                      one
                    </span>&quot;
                  </p>
                </div>

                <div className="flex flex-col gap-[6px] rounded-[14px] bg-white p-[18px]">
                  <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#6B6372]">
                    Source B · v1
                  </span>
                  <p className="text-[16px] font-normal leading-[1.6] text-[#1D1722]">
                    &quot;Regional offices planned:
                    <br />
                    <span className="inline-flex h-[22px] items-center rounded-[4px] bg-[#FBE1DA] px-[6px] font-bold leading-none text-[#8A2F1C]">
                      two
                    </span>&quot;
                  </p>
                </div>
              </div>
            </div>

            <div className="relative flex flex-col gap-[8px] rounded-[14px] border border-dashed border-[#B4965A] bg-[#B4965A]/12 px-[18px] py-[16px]">
              <StatusPill label="Sources disagree: needs review" variant="amber" />
              <p className="text-[15px] font-normal leading-[24px] text-white">
                Both are shown side by side. Neither is silently picked as the answer.
              </p>
            </div>
          </div>
        </div>
      </RdContainer>
    </section>
  );
}
