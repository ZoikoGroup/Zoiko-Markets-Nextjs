import Image from "next/image";
import {
  PROVENANCE_ROWS,
  ROLE_MATRIX_ROWS,
  type RoleCellValue,
  WORKFLOW_STEPS,
} from "./data";
import { LinesText, SectionEyebrow, SyntheticProvenanceBadge } from "./ui";

function RoleBadge({ value }: { value: RoleCellValue }) {
  if (value === "No") {
    return <span className="text-[12.5px] font-semibold leading-[1.6] text-[#6B6372]">No</span>;
  }
  if (value === "Yes") {
    return (
      <span className="inline-flex items-center justify-center rounded-full bg-[#34243D] px-[12px] py-[3px] text-[12.5px] font-semibold leading-[1.6] text-white">
        Yes
      </span>
    );
  }
  return (
    <span className="inline-flex items-center justify-center rounded-full bg-[#F5ECD9] px-[9px] py-[3px] text-[12.5px] font-semibold leading-[1.6] text-[#6E5524]">
      {value}
    </span>
  );
}

export function WorkflowRolesAndProvenanceSections() {
  return (
    <>
      {/* TW-05 WORKFLOW ARCHETYPE */}
      <section id="workflow-model" className="w-full bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[40px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,1.20fr)_minmax(0,0.80fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Workflow model" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Seven steps, each with a rule that\ncan't be skipped"} />
              </h2>
              <p className="pt-[1.8px] pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
                <LinesText
                  text={
                    "A synthetic, illustrative flow from research to correction. Zoiko Markets doesn't\npresently operate this workflow, and nothing here can be submitted."
                  }
                />
              </p>
            </div>

            <div className="relative h-[286px] w-full overflow-hidden rounded-[18px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <Image
                src="/images/trading-and-workflow-technology/workflow-model-desk.webp"
                alt="A person working at a laptop on a wooden desk, seen from above"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
          </div>

          <ol className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-7">
            {WORKFLOW_STEPS.map((step) => (
              <li
                key={step.number}
                className={`relative flex flex-col gap-[6px] rounded-[16px] bg-white px-[14px] py-[18px] ${
                  step.featured
                    ? "border border-[#34243D] shadow-[0px_0px_0px_1px_#34243D]"
                    : "border border-[#E7E1E9]"
                }`}
              >
                <span className="text-[26px] font-extrabold leading-none tracking-[-0.03em] text-[#B4965A]">
                  {step.number}
                </span>
                <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#34243D]">
                  {step.title}
                </h3>
                <p className="text-[12.5px] font-semibold leading-[1.6] text-[#6B6372]">
                  <LinesText text={step.actor} />
                </p>
                <div className="rounded-[10px] bg-[#F7F3F8] px-[10px] pt-[6.8px] pb-[8.4px] text-[13.5px] leading-[1.6] text-[#1D1722]">
                  <LinesText text={step.output} />
                </div>
                <div className="mt-auto border-t border-dashed border-[#E7E1E9] pt-[6px] text-left text-[12.5px] font-semibold leading-[1.6] text-[#7A6230]">
                  <LinesText text={step.rule} />
                </div>

                {step.showChevron && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-[29.34px] -right-[7px] z-10 hidden h-[11.31px] w-[11.31px] rotate-45 border-t-2 border-r-2 border-[#B4965A] lg:block"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TW-06 HUMAN ROLES */}
      <section id="human-roles" className="w-full bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15.145px]">
              <SectionEyebrow label="Human roles and approval" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Who can do what:\nsegregation of duties"} />
              </h2>
            </div>
            <p className="pb-[0.695px] text-[18px] leading-[1.6] text-[#6B6372]">
              <LinesText
                text={
                  "No single person drafts, approves and releases the same case. A\nproposed responsibility matrix."
                }
              />
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-[minmax(0,0.70fr)_minmax(0,1.30fr)]">
            <div className="relative min-h-[280px] overflow-hidden rounded-[18px] lg:h-[405.19px]">
              <Image
                src="/images/trading-and-workflow-technology/human-roles-team.webp"
                alt="A team working on laptops around a wooden table"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>

            <div className="overflow-x-auto rounded-[20px] border border-[#E7E1E9] bg-white">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#34243D] text-[12px] font-bold leading-[1.6] tracking-[0.08em] uppercase text-[#E9DBB9]">
                    <th className="py-[13.6px] pr-[10px] pl-[18px]">Role</th>
                    <th className="px-[10px] py-[13.6px] text-center">Draft</th>
                    <th className="px-[10px] py-[13.6px] text-center">Review</th>
                    <th className="px-[10px] py-[13.6px] text-center">Approve</th>
                    <th className="px-[10px] py-[13.6px] text-center">Operate</th>
                    <th className="px-[10px] py-[13.6px] text-center">Access</th>
                  </tr>
                </thead>
                <tbody>
                  {ROLE_MATRIX_ROWS.map((row, idx) => (
                    <tr
                      key={row.role}
                      className={`border-t border-[#E7E1E9] ${
                        idx % 2 === 1 ? "bg-[#FBF9F5]" : "bg-white"
                      }`}
                    >
                      <td className="py-[13px] pr-[10px] pl-[18px] text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                        {row.role}
                      </td>
                      <td className="px-[8px] py-[12px] text-center">
                        <RoleBadge value={row.draft} />
                      </td>
                      <td className="px-[8px] py-[12px] text-center">
                        <RoleBadge value={row.review} />
                      </td>
                      <td className="px-[8px] py-[12px] text-center">
                        <RoleBadge value={row.approve} />
                      </td>
                      <td className="px-[8px] py-[12px] text-center">
                        <RoleBadge value={row.operate} />
                      </td>
                      <td className="px-[8px] py-[12px] text-center">
                        <RoleBadge value={row.access} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* TW-07 PROVENANCE */}
      <section id="provenance" className="w-full bg-[#F7F3F8] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2 lg:gap-[72px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Evidence and provenance" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"The anatomy of a traceable\ninput"} />
              </h2>
              <p className="pt-[1.8px] pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
                <LinesText
                  text={
                    "Every input to a case should carry its origin, its time and its\nversion, plus a way to correct it."
                  }
                />
              </p>

              <div className="relative mt-[12.9px] h-[346.61px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/trading-and-workflow-technology/provenance-book.webp"
                  alt="An open book and a cup of coffee on a marble table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 564px"
                  className="object-cover"
                />
              </div>
            </div>

            <article className="flex flex-col gap-[18px] rounded-[22px] border border-[#E7E1E9] bg-white p-[28px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <SyntheticProvenanceBadge />

              <div className="flex flex-col gap-[10px]">
                {PROVENANCE_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className={`flex flex-col gap-[8px] rounded-[12px] border px-[14px] py-[12px] sm:flex-row sm:items-center sm:gap-[14px] ${
                      row.highlighted
                        ? "border-[#B4965A] bg-[#FFFAF0]"
                        : "border-[#E7E1E9] bg-white"
                    }`}
                  >
                    <span className="shrink-0 text-[12px] font-bold leading-[1.6] tracking-[0.08em] uppercase text-[#34243D] sm:w-[150px]">
                      {row.label}
                    </span>
                    <div className="text-[15px] leading-[24px] text-[#1D1722]">
                      <span>
                        <LinesText text={row.value} />
                      </span>
                      {row.note && (
                        <span className="ml-[7px] text-[12.5px] leading-[1.6] text-[#7A6230]">
                          {row.note}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
