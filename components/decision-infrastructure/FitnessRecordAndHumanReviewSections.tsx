import Image from "next/image";
import {
  ACCOUNTABILITY_ROLES,
  DATA_FITNESS_CRITERIA,
  DATA_FITNESS_LABELS,
  DECISION_RECORD_FIELDS,
} from "./data";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

export function FitnessRecordAndHumanReviewSections() {
  return (
    <>
      {/* DI-08 DATA FITNESS / FRESHNESS */}
      <section className="w-full bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[72px]">
            <div className="relative h-[420px] w-full overflow-hidden rounded-[18px] lg:h-[583.72px]">
              <Image
                src="/images/decision-infrastructure/fitness-desk.webp"
                alt="A bright desk with a laptop, a framed print and plants"
                fill
                sizes="(max-width: 1024px) 100vw, 508px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-[12px] pt-[6.11px]">
              <SectionEyebrow label="Data fitness and freshness" />
              <h2 className="pt-[3px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Is the data fit for this decision?
              </h2>

              <dl className="grid grid-cols-1 gap-[12px] pt-[12px] sm:grid-cols-3">
                {DATA_FITNESS_CRITERIA.map((item) => (
                  <div
                    key={item.term}
                    className="flex flex-col gap-[3.2px] rounded-[14px] border border-[#E7E1E9] bg-[#FBF9F5] p-[16px]"
                  >
                    <dt className="text-[15px] font-bold leading-[1.6] text-[#34243D]">
                      {item.term}
                    </dt>
                    <dd className="pb-[0.58px] text-[14px] leading-[22.4px] text-[#4B4452]">
                      <LinesText text={item.detail} />
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="pt-[14px] text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                Status labels, always in words
              </p>

              <ul className="flex flex-col gap-[8px]">
                {DATA_FITNESS_LABELS.map((row) => (
                  <li
                    key={row.status}
                    className="flex flex-col gap-2 rounded-[12px] border border-[#E7E1E9] px-[14px] py-[10px] sm:flex-row sm:items-center sm:gap-[24px]"
                  >
                    <div className="w-[120px] shrink-0">
                      <StatusPill label={row.status} tone={row.tone} />
                    </div>
                    <span className="text-[15px] leading-[24px] text-[#4B4452]">
                      {row.description}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* DI-09 DECISION RECORD SPECIFICATION */}
      <section id="decision-record" className="scroll-mt-[120px] w-full bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15.15px] pt-[6.11px]">
              <SectionEyebrow label="Decision record" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Eight fields that make a\ndecision revisitable"} />
              </h2>
            </div>
            <p className="pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
              <LinesText
                text={
                  "A proposed structure, not a live product. Hover or focus a field on\nthe record to see what it holds."
                }
              />
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-[24px] lg:grid-cols-[minmax(0,0.80fr)_minmax(0,1.20fr)]">
            <div className="relative min-h-[300px] overflow-hidden rounded-[18px] lg:h-[495.06px]">
              <Image
                src="/images/decision-infrastructure/record-spec-laptop.webp"
                alt="Hands typing on a white laptop beside a phone and a notebook"
                fill
                sizes="(max-width: 1024px) 100vw, 464px"
                className="object-cover"
              />
            </div>

            <ol className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
              {DECISION_RECORD_FIELDS.map((field) => (
                <li
                  key={field.number}
                  tabIndex={0}
                  className="flex flex-col justify-center gap-[3px] rounded-[16px] border border-[#E7E1E9] bg-white px-[20px] py-[18px] transition-colors hover:border-[#B4965A] focus:border-[#B4965A] focus:outline-none"
                >
                  <span className="text-[12px] font-bold leading-[1.6] text-[#7A6230]">
                    {field.number}
                  </span>
                  <strong className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                    {field.title}
                  </strong>
                  <span className="text-[14px] leading-[22.4px] text-[#6B6372]">
                    {field.description}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* DI-10 HUMAN REVIEW & ACCOUNTABILITY */}
      <section id="human-review" className="scroll-mt-[120px] w-full bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-6 lg:px-[40px]">
          <div className="mx-auto flex w-full flex-col items-center gap-[15px] pt-[6.11px] text-center">
            <SectionEyebrow label="Human review and accountability" centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Three roles. Every decision has an owner.
            </h2>
            <p className="max-w-[720px] pt-[2px] pb-[0.8px] text-[18px] leading-[1.6] text-[#6B6372]">
              The responsible person stays visible at every step. No system replaces them.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-[24px] lg:grid-cols-3">
            {ACCOUNTABILITY_ROLES.map((item) => (
              <li key={item.step} className="relative flex flex-col gap-[6px]">
                <div className="relative h-[240px] w-full overflow-hidden rounded-[18px]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 384px"
                    className="object-cover"
                  />
                  <span className="absolute top-[16px] left-[16px] flex h-[40px] w-[40px] items-center justify-center rounded-full border-[3px] border-white bg-[#34243D] text-[16px] font-bold leading-[1.6] text-[#D7C08F]">
                    {item.step}
                  </span>
                </div>

                {item.showChevron && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-[107.51px] -left-[20.49px] z-10 hidden h-[16.97px] w-[16.97px] rotate-45 border-t-2 border-r-2 border-[#B4965A] lg:block"
                  />
                )}

                <h3 className="pt-[12px] text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[24px] text-[#4B4452]">
                  <LinesText text={item.description} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
