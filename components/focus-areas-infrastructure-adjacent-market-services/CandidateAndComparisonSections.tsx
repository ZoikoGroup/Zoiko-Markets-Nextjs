import React from 'react';
import Image from 'next/image';
import { InfoCircleGoldIcon } from './icons';
import { CANDIDATE_AREAS, CORE_VS_ADJACENT_ROWS } from './data';
import { ResponsiveLines, SectionHeader } from './ui';

export function CandidateAreasSection() {
  return (
    <section
      id="candidate-areas"
      className="scroll-mt-24 border-b border-[#08111F] bg-[#08111F] px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[22px] lg:px-[32px]">
        <SectionHeader
          eyebrow="03 · Candidate areas"
          titleLines={['Where adjacent services', 'could fit']}
          subtitleLines={[
            'Five illustrative categories used to explain the idea. None is a product',
            'that exists today.',
          ]}
          isDark
        />

        <ol className="mt-[22px] border-t border-white/20">
          {CANDIDATE_AREAS.map((item) => (
            <li
              key={item.number}
              className="flex flex-col gap-4 border-b border-white/12 py-[22px] lg:flex-row lg:items-center lg:gap-[28px]"
            >
              <span className="w-[60px] shrink-0 text-[14px] font-medium text-[#B4965A]">
                {item.number}
              </span>

              <div className="relative h-[120px] w-full max-w-[220px] shrink-0 overflow-hidden rounded-[2px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-[5.5px]">
                <h3 className="text-[22px] font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-[24px]">
                  {item.title}
                </h3>
                <p className="text-[13.5px] leading-[22px] text-[#AEB7C2] xl:text-[14.5px] xl:leading-[23.93px]">
                  <ResponsiveLines lines={item.lines} />
                </p>
              </div>

              <div className="shrink-0">
                <span className="inline-flex items-center rounded-[2px] border border-[#E8D9B5]/50 px-[10px] py-[5px] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#E8D9B5]">
                  Illustrative · not available
                </span>
              </div>
            </li>
          ))}
        </ol>

        <div className="flex items-start gap-[12px]">
          <span className="pt-[2px]">
            <InfoCircleGoldIcon />
          </span>
          <p className="text-[14px] leading-[1.65] text-[#AEB7C2]">
            These categories describe where adjacent services might sit. They aren’t products, commitments or launch plans.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CoreVsAdjacentSection() {
  return (
    <section
      id="core-vs-adjacent"
      className="scroll-mt-24 border-b border-[#DCDED9] bg-white px-5 py-12 sm:px-8 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] lg:px-[32px]">
        <SectionHeader
          eyebrow="04 · Core vs adjacent"
          titleLines={['How they differ']}
          subtitleLines={[
            'Adjacent services are optional extensions — they don’t carry the same',
            'status as the primary mandate.',
          ]}
        />

        <div className="overflow-x-auto bg-white">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr>
                <th className="w-[282px] border-b border-[#DCDED9] bg-[#F7F8F3] px-[22px] py-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5F6863]">
                  Aspect
                </th>
                <th
                  className="w-[528px] border-b border-[#DCDED9] bg-[#F7F8F3] px-[22px] py-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#34243D]"
                  style={{ boxShadow: 'inset 0px -2px 0px 0px #34243D' }}
                >
                  Core mandate
                </th>
                <th
                  className="w-[366px] border-b border-[#DCDED9] bg-[#F7F8F3] px-[22px] py-[18px] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]"
                  style={{ boxShadow: 'inset 0px -2px 0px 0px #B4965A' }}
                >
                  Adjacent extensions
                </th>
              </tr>
            </thead>
            <tbody>
              {CORE_VS_ADJACENT_ROWS.map((row) => (
                <tr key={row.aspect} className="align-top">
                  <td className="border-b border-[#DCDED9] px-[22px] py-[17.5px] text-[15px] font-medium leading-[1.65] text-[#1F2925]">
                    {row.aspect}
                  </td>
                  <td className="border-b border-[#DCDED9] px-[22px] py-[17.5px] text-[15px] font-normal leading-[1.65] text-[#1F2925]">
                    <ResponsiveLines lines={row.coreLines} />
                  </td>
                  <td className="border-b border-[#DCDED9] bg-[#FDFBF6] px-[22px] py-[17.5px] text-[15px] font-normal leading-[1.65] text-[#1F2925]">
                    <ResponsiveLines lines={row.adjacentLines} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
