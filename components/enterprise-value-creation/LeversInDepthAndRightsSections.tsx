import Image from "next/image";
import {
  DECISION_RIGHTS_ROWS,
  LEVERS_IN_DEPTH,
  type LeverDepthItem,
} from "./data";
import { EvContainer, EvEyebrow, EvStatusPill, EvSvgIcon } from "./ui";

function LeverImageComposition({ item }: { item: LeverDepthItem }) {
  const isLeftPhoto = item.imageFirst;

  return (
    <div className="relative pb-[24px] lg:pb-[32px]">
      <div
        className={`relative h-[320px] w-full overflow-hidden shadow-[0_20px_50px_-24px_rgba(21,12,27,0.3)] sm:h-[380px] ${
          isLeftPhoto
            ? "rounded-[28px] sm:rounded-[28px_28px_28px_120px]"
            : "rounded-[28px] sm:rounded-[28px_28px_120px_28px]"
        }`}
      >
        <Image
          src={item.mainImage}
          alt={item.mainAlt}
          fill
          sizes="(min-width: 1024px) 580px, 100vw"
          className="object-cover"
        />
      </div>

      <div
        className={`absolute -bottom-[6px] h-[145px] w-[195px] overflow-hidden rounded-[20px] border-[6px] border-[#FBF9F5] shadow-[0_20px_50px_-24px_rgba(21,12,27,0.35)] sm:h-[189px] sm:w-[252px] ${
          isLeftPhoto ? "right-[-4px] sm:right-[-8px]" : "left-[-4px] sm:left-[-8px]"
        }`}
      >
        <Image
          src={item.insetImage}
          alt={item.insetAlt}
          fill
          sizes="252px"
          className="object-cover"
        />
      </div>
    </div>
  );
}

function LeverCopyColumn({ item }: { item: LeverDepthItem }) {
  return (
    <div className="flex flex-col justify-center gap-[14px]">
      <div className="flex items-center gap-[12px]">
        <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[12px] bg-[#34243D] text-[14px] font-bold text-[#E9DBB9]">
          {item.num}
        </span>
        <span className="text-[12.5px] font-bold uppercase tracking-[0.12em] text-[#7A6230]">
          {item.eyebrow}
        </span>
      </div>

      <h3 className="text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1D1722] sm:text-[32px]">
        {item.title}
      </h3>

      {item.bullets && (
        <ul className="grid grid-cols-1 gap-x-[20px] gap-y-[10px] py-[4px] sm:grid-cols-2">
          {item.bullets.map((bullet) => (
            <li key={bullet} className="relative pl-[28px]">
              <span
                aria-hidden="true"
                className="absolute top-[2px] left-0 flex h-[20px] w-[20px] items-center justify-center rounded-full bg-[#ECE8F6]"
              >
                <EvSvgIcon
                  src="/images/enterprise-value-creation/icon-check-bullet.svg"
                  size={12}
                />
              </span>
              <span className="text-[15px] leading-[1.55] text-[#1D1722]">
                {bullet}
              </span>
            </li>
          ))}
        </ul>
      )}

      {item.optionsIntro && item.optionsPills && (
        <div className="flex flex-col gap-[12px] py-[4px]">
          <p className="text-[15.5px] leading-[1.55] text-[#1D1722]">
            {item.optionsIntro}
          </p>
          <ul className="flex flex-wrap gap-[8px]">
            {item.optionsPills.map((opt) => (
              <li
                key={opt.label}
                className={`rounded-full px-[16px] py-[7px] text-[14px] font-bold ${
                  opt.dark
                    ? "bg-[#34243D] text-white"
                    : "border border-[#E7E1E9] bg-white text-[#1D1722]"
                }`}
              >
                {opt.label}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex w-fit items-center gap-[10px] rounded-[12px] border border-[#ECD3CF] bg-[#FBF3F1] px-[14px] py-[12px]">
        <EvSvgIcon
          src="/images/enterprise-value-creation/icon-boundary-ban.svg"
          size={18}
        />
        <p className="text-[14.5px] leading-[1.5] text-[#1D1722]">
          {item.boundaryNotice}
        </p>
      </div>
    </div>
  );
}

export function LeversInDepthSection() {
  return (
    <section className="bg-[#FBF9F5] py-[96px] lg:py-[112px]">
      <EvContainer className="flex flex-col gap-[56px]">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-[12px] text-center">
          <EvEyebrow centered>The levers in depth</EvEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[40px]">
            What each lever involves
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#6B6570]">
            What we focus on, and what we won’t claim without approved evidence.
          </p>
        </div>

        <div className="flex flex-col gap-[56px] lg:gap-[64px]">
          {LEVERS_IN_DEPTH.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="grid grid-cols-1 items-center gap-[40px] scroll-mt-[88px] lg:grid-cols-2 lg:gap-[56px]"
            >
              <div className={item.imageFirst ? "lg:order-1" : "lg:order-2"}>
                <LeverImageComposition item={item} />
              </div>
              <div className={item.imageFirst ? "lg:order-2" : "lg:order-1"}>
                <LeverCopyColumn item={item} />
              </div>
            </article>
          ))}
        </div>
      </EvContainer>
    </section>
  );
}

export function DecisionRightsSection() {
  return (
    <section className="bg-white py-[96px] lg:py-[112px]">
      <EvContainer className="flex flex-col gap-[40px]">
        <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end lg:gap-[40px]">
          <div className="flex flex-col gap-[15px] pt-[6px] lg:max-w-[520px]">
            <EvEyebrow>Decision rights</EvEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[38px]">
              What’s central, and what stays local
            </h2>
          </div>
          <p className="max-w-[540px] text-[16px] leading-[1.6] text-[#6B6570]">
            Centralize capital, governance, infrastructure and portfolio
            standards. Decentralize customer knowledge, product choices and
            day-to-day execution.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)]">
          {/* Decision Rights Matrix Table */}
          <div className="overflow-x-auto rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_14px_34px_-18px_rgba(21,12,27,0.16)]">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E7E1E9] bg-[#FBF9F5]">
                  <th className="w-[30%] px-[20px] py-[20px] text-[12.5px] font-bold uppercase tracking-[0.1em] text-[#6B6570]">
                    Decision area
                  </th>
                  <th className="w-[32%] px-[20px] py-[16px]">
                    <span className="inline-flex rounded-full bg-[#34243D] px-[14px] py-[6px] text-[13px] font-bold text-white">
                      Holding company
                    </span>
                  </th>
                  <th className="w-[38%] px-[20px] py-[16px]">
                    <span className="inline-flex rounded-full bg-[#E9DBB9] px-[14px] py-[6px] text-[13px] font-bold text-[#150C1B]">
                      Operating company
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E1E9]">
                {DECISION_RIGHTS_ROWS.map((row) => (
                  <tr key={row.area}>
                    <td className="px-[20px] py-[16px] text-[15px] font-bold text-[#1D1722]">
                      {row.area}
                    </td>
                    <td className="bg-[#34243D]/[0.04] px-[20px] py-[16px] text-[15px] text-[#1D1722]">
                      {row.holdingCompany}
                    </td>
                    <td className="px-[20px] py-[16px] text-[15px] text-[#1D1722]">
                      {row.operatingCompany}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right Boardroom Card */}
          <figure className="relative min-h-[340px] overflow-hidden rounded-[22px] lg:min-h-[448px]">
            <Image
              src="/images/enterprise-value-creation/decision-rights-boardroom.webp"
              alt="A small team meeting in a dark, glass-walled boardroom"
              fill
              sizes="(min-width: 1024px) 380px, 100vw"
              className="object-cover"
            />
            <figcaption className="absolute right-[14px] bottom-[14px] left-[14px] flex flex-col gap-[8px] rounded-[14px] bg-white/95 p-[14px] shadow-[0_12px_28px_-14px_rgba(21,12,27,0.3)]">
              <EvStatusPill tone="lavender" label="Proposed" />
              <p className="text-[14px] leading-[22px] text-[#1D1722]">
                Final decision rights are agreed per business and approved by
                their owners.
              </p>
            </figcaption>
          </figure>
        </div>
      </EvContainer>
    </section>
  );
}
