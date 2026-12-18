import Image from "next/image";
import { ANCHORS, EXCLUSION_PILLS, IMAGES, INCLUSION_ITEMS } from "./data";
import { RdIcon } from "./icons";
import { RdContainer, RdEyebrow } from "./ui";

export function GovernanceExclusionsSection() {
  return (
    <section id={ANCHORS.governanceExclusions} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-[14px] pt-[6.11px]">
          <RdEyebrow>Governance and exclusions</RdEyebrow>
          <h2 className="pt-[1.14px] text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"What research and discovery\nwill never be"}
          </h2>

          <ul className="flex flex-wrap gap-[10px] pt-[10px]">
            {EXCLUSION_PILLS.map((pill) => (
              <li
                key={pill}
                className="inline-flex h-[44px] items-center gap-[8px] rounded-full bg-[#FBE9E4] px-[16px] text-[15px] font-semibold leading-[1.6] text-[#8A2F1C] line-through"
              >
                <RdIcon name="ban" className="h-[18px] w-[18px] shrink-0 text-[#8A2F1C]" />
                <span>{pill}</span>
              </li>
            ))}
          </ul>

          <h3 className="pt-[18px] text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
            What stays in place instead
          </h3>

          <ul className="flex flex-col gap-[10px]">
            {INCLUSION_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-[12px] rounded-[14px] bg-[#F7F3F8] px-[16px] py-[14px]"
              >
                <span className="mt-[1px] flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[12px] bg-[#34243D]">
                  <RdIcon name="check" className="h-[16px] w-[16px] text-[#D7C08F]" />
                </span>
                <span className="text-[15.5px] font-normal leading-[1.6] text-[#1D1722] lg:whitespace-pre-line">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-[440px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[583.75px]">
          <Image
            src={`${IMAGES}/exclusions-room.webp`}
            alt="A glass-walled meeting room in a dark office"
            fill
            sizes="(min-width: 1024px) 508px, 100vw"
            className="object-cover"
          />
        </div>
      </RdContainer>
    </section>
  );
}
