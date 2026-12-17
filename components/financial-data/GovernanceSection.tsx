import Image from "next/image";
import { ANCHORS, GOVERNANCE_TABLE_ROWS, IMAGES } from "./data";
import { FdContainer, FdEyebrow } from "./ui";

export function GovernanceSection() {
  return (
    <section id={ANCHORS.governance} className="bg-[#FBF9F5] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="grid items-center gap-12 lg:min-h-[605.25px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-[56px]">
        <div className="flex flex-col gap-[15.3px] pt-[6.1px]">
          <FdEyebrow>Governance and operational risk</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"Who's responsible\nwhen something goes\nwrong"}
          </h2>

          <div className="relative mt-[12.7px] h-[300px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[388.96px]">
            <Image
              src={`${IMAGES}/governance-room.webp`}
              alt="A glass-walled meeting room in a dark office"
              fill
              sizes="(min-width: 1024px) 458px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-[14px] border border-[#E7E1E9] bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="bg-[#34243D]">
                <th className="w-[25.3%] px-[16px] py-[11.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                  Area
                </th>
                <th className="w-[35.6%] px-[16px] py-[11.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                  Principle
                </th>
                <th className="w-[39.1%] px-[16px] py-[11.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                  If it fails
                </th>
              </tr>
            </thead>
            <tbody>
              {GOVERNANCE_TABLE_ROWS.map((row) => (
                <tr key={row.area} className="border-t border-[#E7E1E9] align-top">
                  <td className="px-[16px] py-[14px] text-[14.5px] font-bold leading-[1.6] text-[#34243D] lg:whitespace-pre-line">
                    {row.area}
                  </td>
                  <td className="px-[16px] py-[14px] text-[14.5px] font-normal leading-[23.2px] text-[#6B6372] lg:whitespace-pre-line">
                    {row.principle}
                  </td>
                  <td className="px-[16px] py-[14px] text-[14.5px] font-normal leading-[23.2px] text-[#1D1722] lg:whitespace-pre-line">
                    {row.failure}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FdContainer>
    </section>
  );
}
