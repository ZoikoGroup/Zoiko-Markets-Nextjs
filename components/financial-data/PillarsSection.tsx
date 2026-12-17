import Image from "next/image";
import Link from "next/link";
import { FIVE_PILLARS } from "./data";
import { FdContainer, FdEyebrow } from "./ui";

export function PillarsSection() {
  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="flex flex-col items-center gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <FdEyebrow centered>Five financial-data pillars</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            From acquisition to governed delivery
          </h2>
          <p className="max-w-[760px] pt-[1.89px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "The mandate as a pipeline. Each stage links to where it's explained. These are\nprinciples, not product features."
            }
          </p>
        </div>

        <ol className="relative grid w-full gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-[20px]">
          <span
            aria-hidden
            className="absolute left-[120px] right-[120px] top-[80px] hidden h-[3px] border-t-[3px] border-dashed border-[#B4965A] lg:block"
          />

          {FIVE_PILLARS.map((pillar) => {
            const inner = (
              <div className="group flex flex-col items-center gap-[5.9px] text-center">
                <div className="relative pb-[14px]">
                  <div className="relative h-[160px] w-[160px] overflow-hidden rounded-[80px] border-[6px] border-white shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35),0_0_0_2px_#B4965A]">
                    <Image
                      src={pillar.image}
                      alt=""
                      fill
                      sizes="160px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute left-[118px] top-[118px] flex h-[40px] w-[40px] items-center justify-center rounded-[20px] border-[3px] border-white bg-[#34243D] text-[14px] font-bold leading-[1.6] text-[#D7C08F]">
                    {pillar.number}
                  </span>
                </div>

                <strong className="text-[18px] font-bold leading-[1.6] text-[#1D1722] group-hover:text-[#34243D]">
                  {pillar.title}
                </strong>

                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#6B6372] lg:whitespace-pre-line">
                  {pillar.description}
                </p>
              </div>
            );

            return (
              <li key={pillar.number}>
                {pillar.href ? <Link href={pillar.href}>{inner}</Link> : inner}
              </li>
            );
          })}
        </ol>
      </FdContainer>
    </section>
  );
}
