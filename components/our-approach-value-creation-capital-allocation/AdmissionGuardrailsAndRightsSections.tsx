import Image from 'next/image';
import Link from 'next/link';
import {
  ADMISSION_VS_ALLOCATION,
  GUARDRAILS_DATA,
  RIGHTS_SECTION_DATA,
} from './data';
import {
  AdmissionBranchBadgeSvg,
  ArrowIcon,
  CapabilityIcon,
  GuardrailIcon,
} from './icons';

export function AdmissionVsAllocationSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-[#F7F8F3] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {ADMISSION_VS_ALLOCATION.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {ADMISSION_VS_ALLOCATION.heading}
        </h2>
        <p className="max-w-[720px] whitespace-pre-line pt-[1px] text-[17px] font-normal leading-[28.05px] text-[#5F6863]">
          {ADMISSION_VS_ALLOCATION.subtitle}
        </p>

        <div className="flex flex-col gap-[22px] pt-[33px]">
          <div className="relative h-[220px] w-full overflow-hidden bg-[linear-gradient(174deg,#34243D_0%,#08111F_100%)]">
            <Image
              src={ADMISSION_VS_ALLOCATION.bannerImage}
              alt={ADMISSION_VS_ALLOCATION.bannerAlt}
              fill
              sizes="(max-width: 1240px) 100vw, 1176px"
              className="object-cover grayscale contrast-[1.05] opacity-[0.84]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(174deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.2)_100%)]" />
            <div className="absolute bottom-[18px] left-[24px] flex flex-col gap-[5.5px] pr-6">
              <span className="text-[10.5px] font-semibold tracking-[0.18em] text-[#B4965A]">
                {ADMISSION_VS_ALLOCATION.bannerEyebrow}
              </span>
              <p className="text-[18px] font-normal leading-[1.65em] tracking-[-0.01em] text-white">
                {ADMISSION_VS_ALLOCATION.bannerCaption}
              </p>
            </div>
          </div>

          <div className="w-full overflow-x-auto bg-white pt-[6px]">
            <table className="w-full min-w-[880px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F7F8F3]">
                  <th className="w-[211.67px] border-b border-[#DCDED9] px-[18px] py-[15px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F6863]">
                    Dimension
                  </th>
                  <th className="w-[509.25px] border-b border-[#DCDED9] px-[18px] py-[15px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#34243D] shadow-[inset_0px_-3px_0px_0px_#34243D]">
                    Admission test (published principle)
                  </th>
                  <th className="w-[455.08px] border-b border-[#DCDED9] px-[18px] py-[15px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6E35] shadow-[inset_0px_-3px_0px_0px_#B4965A]">
                    Allocation consideration (proposed, not policy)
                  </th>
                </tr>
              </thead>
              <tbody>
                {ADMISSION_VS_ALLOCATION.rows.map((row) => (
                  <tr key={row.dimension} className="align-top">
                    <td className="border-b border-[#DCDED9] px-[18px] py-[14.7px] text-[14.5px] font-semibold leading-[23.93px] text-[#1F2925]">
                      {row.dimension}
                    </td>
                    <td className="border-b border-[#DCDED9] px-[18px] py-[14.7px] text-[14.5px] font-normal leading-[23.93px] text-[#1F2925]">
                      {row.admission}
                    </td>
                    <td className="border-b border-[#DCDED9] bg-[#FDFBF6] px-[18px] py-[14.7px] text-[14.5px] font-normal leading-[23.93px] text-[#1F2925]">
                      {row.allocation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 bg-[#34243D] px-[26px] py-[22px] lg:flex-row lg:items-center lg:gap-[20px]">
            <span className="shrink-0">
              <AdmissionBranchBadgeSvg />
            </span>
            <div className="flex flex-1 flex-col">
              <p className="text-[17px] font-medium leading-[28px] text-white">
                {ADMISSION_VS_ALLOCATION.calloutTitle}
              </p>
              <p className="text-[16px] font-normal leading-[1.65em] text-[#E4DCE7]">
                {ADMISSION_VS_ALLOCATION.calloutBody}
              </p>
            </div>
            <Link
              href={ADMISSION_VS_ALLOCATION.calloutHref}
              className="shrink-0 text-[16px] font-normal leading-[1.65em] text-[#B4965A] underline underline-offset-4 hover:text-[#E8D9B5]"
            >
              {ADMISSION_VS_ALLOCATION.calloutLinkLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RiskGuardrailsSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-white px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {GUARDRAILS_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {GUARDRAILS_DATA.heading}
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          {GUARDRAILS_DATA.subtitle}
        </p>

        <div className="flex flex-col gap-[21px] pt-[33px]">
          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            {GUARDRAILS_DATA.cards.map((card) => (
              <article
                key={card.key}
                className="flex min-h-[282.84px] flex-col overflow-hidden border border-[#DCDED9] bg-white"
              >
                <div className="relative mx-[1px] mt-[1px] h-[120px] overflow-hidden bg-[linear-gradient(166deg,#34243D_0%,#08111F_100%)]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 282px"
                    className="object-cover grayscale contrast-[1.05] opacity-[0.84]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(166deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.2)_100%)]" />
                </div>

                <div className="flex flex-col px-[24px] pb-[24px] pt-[16px]">
                  <div className="mb-[19.39px]">
                    <GuardrailIcon name={card.key} />
                  </div>
                  <h3 className="text-[19px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                    {card.title}
                  </h3>
                  <p className="mt-[6px] whitespace-pre-line text-[14px] font-normal leading-[23.09px] text-[#5F6863]">
                    {card.desc}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[48px]">
            <div className="mx-auto w-full max-w-[564px]">
              <svg
                viewBox="0 0 564 462"
                className="h-auto w-full"
                role="img"
                aria-label="Illustration: a stack of five evidence folders — customer demand, economics, product proof, operating capacity and governance documents."
              >
                {GUARDRAILS_DATA.evidenceFolders.map((folder) => (
                  <g key={folder.label}>
                    <path
                      d={`M${folder.x} ${folder.y + 17.945}H${folder.x + 115.363}L${folder.x + 130.745} ${folder.y}H${folder.x + 348.654}V${folder.y + 89.727}H${folder.x}V${folder.y + 17.945}Z`}
                      fill={folder.fill}
                      stroke="rgba(31, 41, 37, 0.5)"
                      strokeWidth="1.2818"
                    />
                    <text
                      x={folder.x + 17.95}
                      y={folder.y + 49}
                      fill="#34243D"
                      fontFamily="Inter, sans-serif"
                      fontSize="15.38"
                      fontWeight="700"
                    >
                      {folder.label}
                    </text>
                    <rect
                      x={folder.x + 17.95}
                      y={folder.y + 58.97}
                      width={folder.barWidth}
                      height="6.41"
                      fill="#B4965A"
                      opacity="0.5"
                    />
                  </g>
                ))}
                <text
                  x="76.91"
                  y="449"
                  fill="#8A6E35"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.82"
                  fontWeight="400"
                >
                  DESCRIBED ABSTRACTLY — NO TEMPLATES OR THRESHOLDS
                </text>
              </svg>
            </div>

            <div className="flex flex-col gap-[9px]">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
                {GUARDRAILS_DATA.evidenceEyebrow}
              </p>
              <h3 className="text-[28px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                {GUARDRAILS_DATA.evidenceHeading}
              </h3>

              <div className="flex flex-col border-t border-[#1F2925] pt-[9px]">
                {GUARDRAILS_DATA.evidenceList.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-stretch gap-[12px] border-b border-[#DCDED9] py-[16px]"
                  >
                    <div className="hidden w-[48px] shrink-0 sm:block" aria-hidden="true" />
                    <div className="flex flex-1 flex-col">
                      <span className="text-[17px] font-medium leading-[28px] text-[#5F6863]">
                        {item.title}
                      </span>
                      <span className="text-[14.5px] font-normal leading-[23.93px] text-[#5F6863]">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CapitalCapabilitiesRightsSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-[#E8EEE7] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[10.8px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {RIGHTS_SECTION_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] whitespace-pre-line text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px] lg:leading-[51.52px]">
          {RIGHTS_SECTION_DATA.heading}
        </h2>

        <div className="grid grid-cols-1 gap-[24px] pt-[33.2px] lg:grid-cols-2">
          <div className="flex flex-col bg-[#08111F] lg:min-h-[526px]">
            <div className="relative h-[247px] w-full overflow-hidden bg-[linear-gradient(168deg,#34243D_0%,#08111F_100%)]">
              <Image
                src={RIGHTS_SECTION_DATA.leftCard.image}
                alt={RIGHTS_SECTION_DATA.leftCard.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 545px"
                className="object-cover grayscale contrast-[1.05] opacity-[0.84]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(168deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.2)_100%)]" />
            </div>

            <div className="flex flex-1 flex-col gap-[15px] p-[30px]">
              <h3 className="pb-[0.88px] text-[24px] font-medium leading-[1.12em] tracking-[-0.025em] text-white">
                {RIGHTS_SECTION_DATA.leftCard.title}
              </h3>

              <div className="flex flex-col gap-[10px] pt-[1px]">
                {RIGHTS_SECTION_DATA.leftCard.items.map((item) => (
                  <div key={item.label} className="flex items-center gap-[12px]">
                    <span className="inline-flex shrink-0">
                      <CapabilityIcon name={item.key} />
                    </span>
                    <span className="text-[15px] font-normal leading-[1.65em] text-[#C9D0D8]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-auto text-[13px] font-normal leading-[1.65em] text-[#8F99A6]">
                {RIGHTS_SECTION_DATA.leftCard.footnote}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-[8px] border border-[#DCDED9] bg-white px-[30px] pb-[36px] pt-[29px] lg:min-h-[526px]">
            <h3 className="pb-[0.88px] text-[24px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
              {RIGHTS_SECTION_DATA.rightCard.title}
            </h3>
            <p className="whitespace-pre-line text-[16px] font-normal leading-[26.39px] text-[#5F6863]">
              {RIGHTS_SECTION_DATA.rightCard.body}
            </p>

            <div className="grid grid-cols-1 border border-[#DCDED9] pt-0 sm:grid-cols-2">
              <div className="flex flex-col gap-[10px] p-[20px]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#34243D]">
                  {RIGHTS_SECTION_DATA.rightCard.holding.heading}
                </p>
                <ul className="flex flex-col gap-[6px]">
                  {RIGHTS_SECTION_DATA.rightCard.holding.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-[8px] text-[14.5px] font-normal leading-[23.93px] text-[#1F2925]"
                    >
                      <span aria-hidden="true">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-[10px] border-t border-[#DCDED9] bg-[#FBF6EC] p-[20px] sm:border-l sm:border-t-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6E35]">
                  {RIGHTS_SECTION_DATA.rightCard.operating.heading}
                </p>
                <ul className="flex flex-col gap-[6px]">
                  {RIGHTS_SECTION_DATA.rightCard.operating.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-[8px] text-[14.5px] font-normal leading-[23.93px] text-[#1F2925]"
                    >
                      <span aria-hidden="true">–</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-[13px]">
              <Link
                href={RIGHTS_SECTION_DATA.rightCard.href}
                className="inline-flex items-center gap-[8px] border-b border-[#1F2925] pb-[2px] text-[14.5px] font-medium text-[#1F2925] hover:border-[#8A6E35] hover:text-[#8A6E35]"
              >
                <span>{RIGHTS_SECTION_DATA.rightCard.linkLabel}</span>
                <ArrowIcon color="currentColor" size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
