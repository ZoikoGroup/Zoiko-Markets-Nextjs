import Image from "next/image";
import {
  ACCESSIBILITY_ITEMS,
  ADOPTION_STEPS,
  RELIABILITY_ROWS,
  RISK_CONTROL_ITEMS,
} from "./data";
import { A11yCheckIcon, InfoCircleGoldIcon } from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

export function RisksReliabilityA11yAndAdoptionSections() {
  return (
    <>
      {/* TW-11 RISK CONTROLS */}
      <section className="w-full bg-[#1E1226] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[64px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Risk control patterns" dark />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                <LinesText text={"Each risk paired with a\ncontrol and an owner"} />
              </h2>
              <p className="pt-[1.81px] pb-[0.69px] text-[18px] leading-[1.6] text-white/[0.72]">
                <LinesText
                  text={
                    "Proposed patterns. Owners are roles, and evidence is what\nwould prove the control works."
                  }
                />
              </p>

              <div className="relative mt-[12.9px] h-[319.49px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/trading-and-workflow-technology/risk-controls-room.webp"
                  alt="A glass-walled meeting room in a dark office"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover"
                />
              </div>
            </div>

            <ul className="flex flex-col gap-[10px]">
              {RISK_CONTROL_ITEMS.map((item) => (
                <li
                  key={item.risk}
                  className="grid grid-cols-1 gap-x-[16px] gap-y-[4px] rounded-[16px] border border-white/[0.12] bg-white/[0.05] px-[18px] py-[16px] sm:grid-cols-2"
                >
                  <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#F0B9A8] sm:col-span-2">
                    {item.risk}
                  </span>
                  <span className="text-[17px] font-bold leading-[1.6] text-white sm:col-span-2">
                    {item.control}
                  </span>
                  <span className="text-[13.5px] leading-[1.6] text-white/[0.76]">
                    {item.owner}
                  </span>
                  <span className="text-[13.5px] leading-[1.6] text-[#D7C08F]">
                    {item.evidence}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TW-12 RELIABILITY */}
      <section id="reliability" className="w-full bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[36px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[15px] pt-[6.11px]">
              <SectionEyebrow label="Reliability and recovery" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                When things go wrong, fail safe
              </h2>
              <p className="pt-[1.9px] pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
                <LinesText
                  text={
                    "Every exception has a safe action, an owner, and a rule: the source of\ntruth wins."
                  }
                />
              </p>
            </div>

            <div className="relative h-[289.58px] w-full overflow-hidden rounded-[18px]">
              <Image
                src="/images/trading-and-workflow-technology/reliability-night-water.webp"
                alt="City lights reflected across dark water at night"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="overflow-x-auto rounded-[20px] border border-[#E7E1E9] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F7F3F8] text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#34243D]">
                  <th className="w-[281px] px-[20px] py-[13.6px]">Situation</th>
                  <th className="px-[20px] py-[13.6px]">Safe action</th>
                  <th className="w-[303px] px-[20px] py-[13.6px]">Responsible</th>
                </tr>
              </thead>
              <tbody>
                {RELIABILITY_ROWS.map((row) => (
                  <tr key={row.status} className="border-t border-[#E7E1E9]">
                    <td className="px-[20px] py-[14.25px]">
                      <StatusPill label={row.status} tone={row.tone} />
                    </td>
                    <td className="px-[20px] py-[16.3px] text-[15px] leading-[24px] text-[#1D1722]">
                      {row.action}
                    </td>
                    <td className="px-[20px] py-[16.3px] text-[15px] font-semibold leading-[1.6] text-[#6B6372]">
                      {row.responsible}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* TW-13 ACCESSIBILITY & I18N */}
      <section className="w-full bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2 lg:gap-[72px]">
            <div className="relative h-[420px] w-full overflow-hidden rounded-[18px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[507.59px]">
              <Image
                src="/images/trading-and-workflow-technology/accessibility-cafe.webp"
                alt="A notebook, phone and laptop showing the time on a café table"
                fill
                sizes="(max-width: 1024px) 100vw, 564px"
                className="object-cover"
              />
              <span className="absolute bottom-[19px] left-[18px] rounded-full bg-white px-[16px] pt-[9px] pb-[10.39px] text-[14px] font-bold leading-[1.6] text-[#34243D] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
                Same time, every time zone
              </span>
            </div>

            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Accessibility and internationalization" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Usable by keyboard,\nreadable anywhere"} />
              </h2>

              <ul className="flex flex-col gap-[10px] pt-[8.9px]">
                {ACCESSIBILITY_ITEMS.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-center gap-[14px] rounded-[14px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
                  >
                    <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#34243D]">
                      <A11yCheckIcon />
                    </span>
                    <div className="flex flex-col gap-[2px]">
                      <strong className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                        {item.title}
                      </strong>
                      <span className="text-[14px] leading-[22.4px] text-[#4B4452]">
                        {item.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-[8px] pt-[12.9px] pb-[1.39px]">
                <InfoCircleGoldIcon className="shrink-0" />
                <p className="text-[14px] leading-[22.4px] text-[#6B6372]">
                  Expectations for any future workflow tool, not a settings panel.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TW-14 INSTITUTIONAL ADOPTION */}
      <section className="w-full bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[40px] px-6 lg:px-[40px]">
          <div className="mx-auto flex w-full flex-col items-center gap-[15px] pt-[6.11px] text-center">
            <SectionEyebrow label="Institutional adoption" centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-nowrap">
              A proposed path from first conversation to change control
            </h2>
            <p className="max-w-[720px] pt-[1.99px] pb-[0.8px] text-[18px] leading-[1.6] text-[#6B6372]">
              No dates or launch commitments. Each stage needs approval before the next.
            </p>
          </div>

          <div className="relative pt-[16px]">
            <div
              aria-hidden
              className="pointer-events-none absolute top-[38px] right-[96px] left-[96px] hidden h-[2px] lg:block"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, #B4965A 0px, #B4965A 8px, transparent 8px, transparent 15px)",
              }}
            />

            <ol className="relative grid grid-cols-2 gap-[12px] sm:grid-cols-3 lg:grid-cols-6">
              {ADOPTION_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="flex flex-col items-center gap-[3.5px] pb-[25.3px] text-center"
                >
                  <div className="pb-[10px]">
                    <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full border-4 border-white bg-[#34243D] text-[16px] font-bold leading-[1.6] text-[#D7C08F] shadow-[0px_0px_0px_1px_#E7E1E9]">
                      {step.number}
                    </span>
                  </div>
                  <strong className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                    <LinesText text={step.title} />
                  </strong>
                  <span className="text-[14px] leading-[22.4px] text-[#6B6372]">
                    {step.description}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative h-[240px] w-full overflow-hidden rounded-[18px]">
            <Image
              src="/images/trading-and-workflow-technology/adoption-office.webp"
              alt="A team talking around desks in an open office"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
