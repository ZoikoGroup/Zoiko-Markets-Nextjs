import Image from "next/image";
import { EVIDENCE_FACTS, FRICTION_POINTS, LIFECYCLE_STAGES } from "./data";
import {
  EvidenceFactIcon,
  FrictionIcon,
  InfoCircleGoldIcon,
  LifecycleStageIcon,
} from "./icons";
import { LinesText, SectionEyebrow } from "./ui";

export function FrictionLifecycleAndEvidenceSections() {
  return (
    <>
      {/* DI-05 MARKET DECISION FRICTION */}
      <section id="friction" className="scroll-mt-[120px] w-full bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-[72px]">
            <div className="relative h-[440px] w-full overflow-hidden rounded-[18px] lg:h-[616.16px]">
              <Image
                src="/images/decision-infrastructure/friction-table.webp"
                alt="People around a table covered in printed papers and magazines"
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(30, 18, 38, 0) 55%, rgba(30, 18, 38, 0.85) 100%)",
                }}
              />
              <div className="absolute right-[24px] bottom-[22px] left-[24px] z-10">
                <p className="text-[18px] font-semibold leading-[25.19px] text-white">
                  <LinesText
                    text={"When inputs scatter, decisions become hard to explain\nlater."}
                  />
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Market decision friction" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Five things that make\ndecisions hard to trace"} />
              </h2>

              <ul className="flex flex-col pt-[10.9px]">
                {FRICTION_POINTS.map((item, idx) => (
                  <li
                    key={item.title}
                    className={`flex items-start gap-[16px] border-b border-[#E7E1E9] py-[16px] ${
                      idx === 0 ? "border-t" : ""
                    }`}
                  >
                    <span className="mt-[2px] flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] border border-[#E7E1E9] bg-white">
                      <FrictionIcon name={item.icon} />
                    </span>
                    <div className="flex flex-col gap-[5px]">
                      <strong className="text-[17px] font-bold leading-[1.4] text-[#1D1722]">
                        {item.title}
                      </strong>
                      <p className="text-[15px] leading-[24px] text-[#4B4452]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-[8px] pt-[12.9px] pb-[1.39px]">
                <InfoCircleGoldIcon className="shrink-0" />
                <p className="text-[14px] leading-[22.4px] text-[#6B6372]">
                  Qualitative observations. No measured benchmark is claimed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DI-06 DECISION LIFECYCLE */}
      <section
        id="decision-lifecycle"
        className="scroll-mt-[120px] w-full bg-white py-[112px]"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[40px] px-6 lg:px-[40px]">
          <div className="mx-auto flex w-full flex-col items-center gap-[15px] pt-[6.11px] text-center">
            <SectionEyebrow label="Decision lifecycle" centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Seven stages, one continuous record
            </h2>
            <p className="max-w-[720px] pt-[1.89px] pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
              <LinesText
                text={
                  "A conceptual lifecycle. Revisions loop back to the start, so a decision can be\nreopened when its evidence changes."
                }
              />
            </p>
          </div>

          <div className="relative pt-[16px]">
            <div
              aria-hidden
              className="pointer-events-none absolute top-[37px] right-[84px] left-[84px] hidden h-[2px] lg:block"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(221, 211, 227, 1) 0%, rgba(180, 150, 90, 1) 100%)",
              }}
            />

            <ol className="relative grid grid-cols-2 gap-[12px] sm:grid-cols-4 lg:grid-cols-7">
              {LIFECYCLE_STAGES.map((stage) => {
                const circleStyle =
                  stage.variant === "gold"
                    ? "border-[#B4965A] bg-[#B4965A] text-[#150C1B]"
                    : stage.variant === "dark"
                      ? "border-[#34243D] bg-[#34243D] text-[#D7C08F]"
                      : "border-[#34243D] bg-white text-[#34243D]";

                return (
                  <li key={stage.number} className="flex flex-col items-center gap-[5.7px] text-center">
                    <span
                      className={`flex h-[44px] w-[44px] items-center justify-center rounded-full border-2 text-[16px] font-bold leading-[1.6] ${circleStyle}`}
                    >
                      {stage.number}
                    </span>
                    <div className="flex h-[32px] items-end justify-center pt-[10px]">
                      <LifecycleStageIcon step={stage.number} />
                    </div>
                    <h3 className="pt-[4px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                      {stage.title}
                    </h3>
                    <p className="text-[14px] leading-[22.4px] text-[#6B6372]">
                      {stage.description}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="relative flex h-[200px] w-full items-center overflow-hidden rounded-[18px]">
            <Image
              src="/images/decision-infrastructure/lifecycle-banner.webp"
              alt="A laptop on a dark wooden desk beside a white chair"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(30, 18, 38, 0.88) 30%, rgba(30, 18, 38, 0.2) 100%)",
              }}
            />
            <div className="relative z-10 px-6 sm:px-[40px]">
              <p className="text-[17px] leading-[1.5] sm:text-[18px]">
                <strong className="font-bold text-[#D7C08F]">Revise isn&apos;t the end.</strong>{" "}
                <span className="font-normal text-white/[0.85]">
                  A revision creates a new linked record,
                  <br className="hidden sm:inline" />
                  and the original stays readable.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DI-07 EVIDENCE & SOURCE LINEAGE */}
      <section id="evidence" className="scroll-mt-[120px] w-full bg-[#F7F3F8] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2 lg:gap-[72px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Evidence and source lineage" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Six facts every piece of\nevidence should carry"} />
              </h2>
              <p className="pt-[1.8px] pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
                <LinesText
                  text={
                    "So a reviewer can tell where information came from, which\nversion was used and how it was changed."
                  }
                />
              </p>

              <div className="relative mt-[12.91px] h-[365.41px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/decision-infrastructure/evidence-library.webp"
                  alt="A long historic library hall lined with bookshelves"
                  fill
                  sizes="(max-width: 1024px) 100vw, 564px"
                  className="object-cover"
                />
              </div>
            </div>

            <ul className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              {EVIDENCE_FACTS.map((fact) => (
                <li
                  key={fact.title}
                  className="flex flex-col gap-[3px] rounded-[18px] border border-[#E7E1E9] bg-white p-[22px]"
                >
                  <div className="pb-[10px]">
                    <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#34243D]">
                      <EvidenceFactIcon name={fact.icon} />
                    </span>
                  </div>
                  <strong className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                    {fact.title}
                  </strong>
                  <p className="pt-[1px] text-[14.5px] leading-[23.2px] text-[#4B4452]">
                    <LinesText text={fact.description} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
