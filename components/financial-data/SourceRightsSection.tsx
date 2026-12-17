import Image from "next/image";
import { ANCHORS, IMAGES, SOURCE_CARDS, SOURCE_RECORD_ROWS } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow, SpecimenBadge, StatusPill } from "./ui";

export function SourceRightsSection() {
  return (
    <section id={ANCHORS.sourceRights} className="bg-[#F7F3F8] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
        {/* Left overlapping image + synthetic source record card */}
        <div className="relative mx-auto w-full max-w-[564px] pb-8 lg:h-[589.28px] lg:pb-0">
          <div className="relative h-[380px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[509.28px] lg:w-[485.03px]">
            <Image
              src={`${IMAGES}/source-signing.webp`}
              alt="A hand signing a document on a desk"
              fill
              sizes="(min-width: 1024px) 485px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="relative z-10 mx-4 -mt-20 flex flex-col gap-[14px] rounded-[18px] bg-white p-[22px] shadow-[0_30px_60px_-24px_rgba(30,18,38,0.5)] sm:mx-auto sm:w-[360.95px] lg:absolute lg:left-[203.05px] lg:top-[305.25px] lg:mx-0 lg:mt-0">
            <SpecimenBadge label="Synthetic source record" />

            <dl className="flex flex-col gap-[8px]">
              {SOURCE_RECORD_ROWS.map((row) => (
                <div
                  key={row.term}
                  className="flex items-center justify-between gap-3 border-b border-dashed border-[#E7E1E9] pb-[8px]"
                >
                  <dt className="text-[13.5px] font-normal leading-[1.6] text-[#6B6372]">{row.term}</dt>
                  <dd className="text-right">
                    {row.isPill ? (
                      <StatusPill label={row.value} variant="neutral" />
                    ) : row.isMono ? (
                      <span className="text-[12.5px] font-medium leading-[1.6] text-[#34243D]">
                        {row.value}
                      </span>
                    ) : (
                      <span className="text-[13.5px] font-medium leading-[1.6] text-[#1D1722]">
                        {row.value}
                        {row.isSample ? (
                          <span className="ml-1 text-[12px] font-medium text-[#7A6230]">sample</span>
                        ) : null}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right explanation */}
        <div className="flex flex-col gap-[15.3px] pt-[6.11px]">
          <FdEyebrow>Source ingestion and licensing</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"Every record starts with\nwho published it and what\nyou may do with it"}
          </h2>

          <ul className="flex flex-col gap-[14px] pt-[12.7px]">
            {SOURCE_CARDS.map((card) => (
              <li
                key={card.title}
                className="flex items-start gap-[16px] rounded-[14px] border border-[#E7E1E9] bg-white p-[18px]"
              >
                <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#34243D] text-[#D7C08F]">
                  <FdIcon name={card.icon} className="h-[22px] w-[22px]" />
                </span>
                <div className="min-w-0">
                  <strong className="block text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
                    {card.title}
                  </strong>
                  <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                    {card.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div
            className="flex items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] bg-[#FBF9F5] px-[19px] py-[21px]"
            style={{ borderLeft: "3px solid #B4965A" }}
          >
            <FdIcon name="warning" className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#7A6230]" />
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
              {
                "No source, provider logo or license is named on this page without a\nsigned agreement."
              }
            </p>
          </div>
        </div>
      </FdContainer>
    </section>
  );
}
