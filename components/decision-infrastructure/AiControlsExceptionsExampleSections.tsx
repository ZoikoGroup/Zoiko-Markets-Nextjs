import Image from "next/image";
import {
  AI_COULD_HELP_WITH,
  AI_NEVER_DOES,
  EXCEPTION_PATTERNS,
  INTEROP_DEPENDENCIES,
  RECORD_CONTROLS,
  TRACEABLE_STEPS,
} from "./data";
import { AiBadgePeopleIcon, AiCheckDarkIcon, AiNeverIcon } from "./icons";
import { LinesText, SectionEyebrow, StatusPill, SyntheticExampleBadge } from "./ui";

export function AiControlsExceptionsExampleSections() {
  return (
    <>
      {/* DI-11 AI-ASSISTANCE BOUNDARY */}
      <section className="w-full bg-[#1E1226] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-[72px]">
            <div className="flex flex-col gap-[15.2px] pt-[6.11px]">
              <SectionEyebrow label="AI-assistance boundary" dark />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                <LinesText text={"AI can assist. A person\ndecides."} />
              </h2>
              <p className="pt-[1.7px] pb-[0.69px] text-[18px] leading-[1.6] text-white/[0.72]">
                <LinesText
                  text={
                    "A proposed design principle: AI as assistance, with traceable sources\nand human accountability, never as the sole authority."
                  }
                />
              </p>

              <div className="grid grid-cols-1 gap-[14px] pt-[12.81px] sm:grid-cols-2">
                {/* Could help with */}
                <div className="flex flex-col gap-[12px] rounded-[16px] border border-white/[0.12] bg-white/[0.05] p-[22px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#B4965A]">
                      <AiCheckDarkIcon />
                    </span>
                    <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                      Could help with
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-[8px]">
                    {AI_COULD_HELP_WITH.map((item) => (
                      <li key={item} className="relative pl-[16px] text-[15px] leading-[24px] text-white/[0.76]">
                        <span
                          aria-hidden
                          className="absolute top-[9.29px] left-0 h-[6px] w-[6px] rounded-[3px] bg-[#D7C08F]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Never */}
                <div className="flex flex-col gap-[12px] rounded-[16px] border border-white/[0.12] bg-white/[0.05] p-[22px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[13px] bg-[#FBE9E4]">
                      <AiNeverIcon />
                    </span>
                    <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                      Never
                    </h3>
                  </div>
                  <ul className="flex flex-col gap-[8px]">
                    {AI_NEVER_DOES.map((item) => (
                      <li key={item} className="relative pl-[16px] text-[15px] leading-[24px] text-white/[0.76]">
                        <span
                          aria-hidden
                          className="absolute top-[9.29px] left-0 h-[6px] w-[6px] rounded-[3px] bg-[#D7C08F]"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="relative h-[420px] w-full overflow-hidden rounded-[18px] lg:h-[558.36px]">
              <Image
                src="/images/decision-infrastructure/ai-boundary-desk.webp"
                alt="A person working at a laptop at a bright table"
                fill
                sizes="(max-width: 1024px) 100vw, 508px"
                className="object-cover"
              />
              <div className="absolute bottom-[19px] left-[18px] inline-flex items-center gap-[10px] rounded-full bg-white px-[16px] py-[10.5px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
                <AiBadgePeopleIcon className="shrink-0" />
                <span className="text-[14.5px] font-bold leading-[1.6] text-[#34243D]">
                  Human verification required
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DI-12 CONTROLS / PERMISSIONS */}
      <section id="controls" className="scroll-mt-[120px] w-full bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[72px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Controls and permissions" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Six controls around every\ndecision record"} />
              </h2>
              <p className="pt-[1.7px] pb-[0.6px] text-[18px] leading-[1.6] text-[#6B6372]">
                <LinesText
                  text={
                    "Design principles for who can see, change and share\ndecision information. Not a claim of implemented security\ncertifications."
                  }
                />
              </p>
              <div className="relative mt-[12.9px] h-[330.14px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/decision-infrastructure/controls-workspace.webp"
                  alt="A calm, tidy workspace with a laptop and a plant"
                  fill
                  sizes="(max-width: 1024px) 100vw, 508px"
                  className="object-cover"
                />
              </div>
            </div>

            <ol className="grid grid-cols-1 overflow-hidden rounded-[20px] border border-[#E7E1E9] bg-white sm:grid-cols-2">
              {RECORD_CONTROLS.map((ctrl, idx) => {
                const borderClasses = [
                  "border-b border-[#E7E1E9] sm:border-r",
                  "border-b border-[#E7E1E9]",
                  "border-b border-[#E7E1E9] sm:border-r",
                  "border-b border-[#E7E1E9]",
                  "border-b border-[#E7E1E9] sm:border-b-0 sm:border-r",
                  "",
                ][idx];

                return (
                  <li
                    key={ctrl.number}
                    className={`flex items-start gap-[14px] p-[22px] ${borderClasses}`}
                  >
                    <span className="w-[30px] shrink-0 text-[22px] font-extrabold leading-[1.6] tracking-[-0.03em] text-[#B4965A]">
                      {ctrl.number}
                    </span>
                    <div className="flex flex-col gap-[2px]">
                      <strong className="text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
                        {ctrl.title}
                      </strong>
                      <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                        <LinesText text={ctrl.description} />
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* DI-13 EXCEPTIONS / CORRECTIONS */}
      <section
        id="exceptions"
        className="scroll-mt-[120px] relative w-full overflow-hidden bg-[#150C1B] py-[112px]"
      >
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/decision-infrastructure/exceptions-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.38]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(21, 12, 27, 0.88) 0%, rgba(21, 12, 27, 0.82) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-[56px] px-6 lg:px-[40px]">
          <div className="mx-auto flex w-full flex-col items-center gap-[15px] pt-[6.11px] text-center">
            <SectionEyebrow label="Exceptions and corrections" dark centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              When something changes, the record says so
            </h2>
            <p className="max-w-[720px] pt-[1.99px] pb-[0.8px] text-[18px] leading-[1.6] text-white/75">
              Each exception has a visible response. Nothing is silently overwritten.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
            {EXCEPTION_PATTERNS.map((card) => (
              <li
                key={card.title}
                className="flex flex-col gap-[8.6px] rounded-[18px] border border-white/[0.14] bg-[#150C1B]/55 px-[18px] py-[22px] backdrop-blur-[8px]"
              >
                <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                  {card.title}
                </h3>
                <p className="text-[14px] leading-[22.4px] text-white/[0.76]">
                  <LinesText text={card.description} />
                </p>
                <div className="mt-auto pt-[16px]">
                  <StatusPill label={card.status} tone={card.tone} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DI-14 TRACEABLE EXAMPLE */}
      <section
        id="traceable-example"
        className="scroll-mt-[120px] w-full bg-white pt-[112px]"
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[64px]">
            <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
              <SectionEyebrow label="Traceable example" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"One synthetic decision,\nfollowed end to end"} />
              </h2>
              <p className="pt-[1.8px] pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
                <LinesText
                  text={
                    "A made-up operational question with its evidence chain\nannotated. No price, security or trading instruction appears."
                  }
                />
              </p>

              <div className="relative mt-[12.91px] h-[332.4px] w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/images/decision-infrastructure/traceable-desk.webp"
                  alt="A white laptop, a phone and a coffee maker on a white table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 508px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col gap-[14.8px] rounded-[24px] border border-[#E7E1E9] bg-white p-[30px] shadow-[0px_30px_60px_-36px_rgba(30,18,38,0.4)]">
              <SyntheticExampleBadge />

              <h3 className="pb-[0.535px] text-[22px] font-semibold leading-[29.69px] tracking-[-0.02em] text-[#34243D]">
                <LinesText text={"\"Should the quarterly source review move to\nmonthly?\""} />
              </h3>

              <ol className="relative flex flex-col gap-[12px] pt-[5.19px] pl-[26px]">
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-[13.19px] bottom-[28px] left-[7px] w-[2px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(221, 211, 227, 1) 0%, rgba(180, 150, 90, 1) 100%)",
                  }}
                />
                {TRACEABLE_STEPS.map((step) => (
                  <li
                    key={step.label}
                    className={`relative flex flex-col gap-[4.1px] rounded-[12px] border px-[14px] pt-[16.5px] pb-[12px] ${
                      step.activeNode
                        ? "border-[#DDD3E3] bg-[#F7F3F8]"
                        : "border-[#E7E1E9] bg-[#FBF9F5]"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`absolute top-[17px] -left-[24px] h-[14px] w-[14px] rounded-[7px] border-2 ${
                        step.activeNode
                          ? "border-[#B4965A] bg-[#B4965A]"
                          : "border-[#34243D] bg-white"
                      }`}
                    />
                    <span className="text-[11.5px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#7A6230]">
                      {step.label}
                    </span>
                    <div className="flex flex-wrap items-center gap-[8px]">
                      {step.statusPill && <StatusPill label={step.statusPill} tone="green" />}
                      <p className="text-[14px] leading-[22.4px] text-[#1D1722]">{step.body}</p>
                    </div>
                    {step.subnote && (
                      <span className="pt-[4px] text-[13px] leading-[1.6] text-[#6B6372]">
                        {step.subnote}
                      </span>
                    )}
                  </li>
                ))}
              </ol>

              <p className="text-[14px] leading-[22.4px] text-[#6B6372]">
                Recorded by the owner role, with a link to revision 1.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DI-15 INTEROPERABILITY */}
      <section id="interoperability" className="scroll-mt-[120px] w-full bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="relative flex min-h-[485.72px] w-full items-center overflow-hidden rounded-[28px]">
            <Image
              src="/images/decision-infrastructure/interoperability-bridge.webp"
              alt="A long bridge spanning a river at dusk"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(30, 18, 38, 0.96) 35%, rgba(30, 18, 38, 0.5) 100%)",
              }}
            />

            <div className="relative z-10 flex w-full max-w-[780px] flex-col gap-[15.1px] px-6 py-[56px] sm:px-[56px] sm:pt-[62.11px]">
              <SectionEyebrow label="Interoperability dependencies" dark />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                <LinesText text={"What has to be true for systems\nto connect"} />
              </h2>

              <ul className="grid grid-cols-2 gap-[10px] pt-[6.9px] sm:grid-cols-5">
                {INTEROP_DEPENDENCIES.map((dep) => (
                  <li
                    key={dep.title}
                    className="flex flex-col justify-between gap-[10px] rounded-[14px] border border-white/[0.16] bg-white/[0.08] p-[14px]"
                  >
                    <strong className="text-[14.5px] font-bold leading-[1.6] text-white">
                      <LinesText text={dep.title} />
                    </strong>
                    <span className="text-[13px] leading-[1.6] text-white/70">
                      <LinesText text={dep.description} />
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-[12px] pt-[4.89px]">
                <StatusPill label="No API offered" tone="neutral" />
                <span className="text-[14px] leading-[22.4px] text-white/75">
                  Dependencies only. No live integration, endpoint or credentials exist.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
