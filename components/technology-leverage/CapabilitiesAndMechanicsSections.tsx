import Image from "next/image";
import {
  CAPABILITY_AREAS,
  ENTERPRISE_SOFTWARE_TAGS,
  IMG_BASE,
  MECHANICS_HIGHLIGHTS,
  MECHANICS_STEPS,
} from "./data";
import {
  DarkGoldCallout,
  Eyebrow,
  SectionContainer,
  StatusPill,
  SvgIcon,
} from "./ui";

export function CapabilitiesGridSection() {
  return (
    <section id="shared-capabilities" className="bg-[#F7F8F3] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[20px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Five capability areas</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                What could be shared
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              Capability categories — not vendor logos or product names. Every
              area needs its own validation before any business relies on it.
            </p>
          </div>

          {/* 5 Capability Cards in 6-col Grid (3 top cards col-span-2, 2 bottom cards col-span-3) */}
          <div className="grid grid-cols-1 gap-[22px] pt-[24px] md:grid-cols-2 lg:grid-cols-6">
            {CAPABILITY_AREAS.map((cap) => {
              const spanClass =
                cap.colSpan === 3
                  ? "lg:col-span-3"
                  : "lg:col-span-2";
              const imgHeightClass =
                cap.colSpan === 3 ? "h-[246.42px]" : "h-[211.11px]";

              return (
                <article
                  key={cap.id}
                  className={`flex flex-col border border-[#DCDED9] bg-white ${spanClass}`}
                >
                  <div
                    className={`relative w-full overflow-hidden ${imgHeightClass}`}
                    style={{
                      background:
                        "linear-gradient(162deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
                    }}
                  >
                    <Image
                      src={cap.image}
                      alt={cap.alt}
                      fill
                      sizes={
                        cap.colSpan === 3
                          ? "(min-width: 1024px) 575px, 100vw"
                          : "(min-width: 1024px) 375px, 100vw"
                      }
                      className="object-cover opacity-90 grayscale"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(162deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                      }}
                    />

                    {/* Top-left square dark icon badge */}
                    <div className="absolute left-[14px] top-[14px] flex h-[44px] w-[44px] items-center justify-center border border-[#B4965A]/50 bg-[#08111F]">
                      <SvgIcon src={cap.icon} size={22} />
                    </div>

                    {/* Top-right pill */}
                    <div className="absolute right-[14px] top-[20px]">
                      <StatusPill status="principle" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-[24px]">
                    <h3 className="text-[22px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                      {cap.title}
                    </h3>
                    <p className="mt-[10px] text-[15px] leading-[1.65] text-[#5F6863]">
                      {cap.description}
                    </p>

                    <dl className="mt-[16px] flex flex-col gap-[10px] border-t border-[#DCDED9] pt-[16px]">
                      <div>
                        <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]">
                          Must be validated
                        </dt>
                        <dd className="mt-[2px] text-[13.5px] leading-[22.27px] text-[#1F2925]">
                          {cap.mustBeValidated}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8A6E35]">
                          Accountable function
                        </dt>
                        <dd className="mt-[2px] text-[13.5px] leading-[22.28px] text-[#1F2925]">
                          {cap.accountableFunction}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Full-width Enterprise Software Context Banner */}
          <div className="grid grid-cols-1 overflow-hidden bg-[#34243D] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div
              className="relative h-[280px] w-full overflow-hidden lg:h-[362.17px]"
              style={{
                background:
                  "linear-gradient(143deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={`${IMG_BASE}/capability-enterprise.webp`}
                alt="Modern enterprise office"
                fill
                sizes="(min-width: 1024px) 490px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(157deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
                }}
              />
            </div>

            <div className="flex flex-col justify-center gap-[12px] p-7 sm:px-[44px] sm:py-[42px]">
              <StatusPill status="proposed" />
              <h3 className="text-[26px] font-medium leading-[1.12] tracking-[-0.025em] text-white">
                Enterprise software context
              </h3>
              <p className="text-[16px] leading-[26.39px] text-[#D8CEDC]">
                Wider Zoiko enterprise software may be reused where it’s
                strategically appropriate. We name capability types here, not
                brands — no product list is published until licensing,
                integration feasibility and support ownership are validated.
              </p>

              <div className="flex flex-wrap gap-[8px] pt-[6px]">
                {ENTERPRISE_SOFTWARE_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="border border-white/20 px-[10px] py-[6px] text-[12.5px] leading-[20.63px] text-[#E8E1EA]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function MechanicsSection() {
  return (
    <section className="bg-[#08111F] py-12 text-white lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[16px]">
          <div className="grid grid-cols-1 items-end gap-6 pb-[20px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow tone="lightGold">Leverage mechanics</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
                From reuse to monitoring
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#AEB6C2] sm:text-[17.5px]">
              An illustrative loop. Approval is never automatic, and evidence
              has an expiry date.
            </p>
          </div>

          {/* 5-step horizontal loop diagram */}
          <div className="relative pt-[16px]">
            {/* Horizontal connecting lines on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[10%] right-[10%] top-[101px] hidden lg:block"
            >
              <div className="h-[1.5px] w-full bg-[#B4965A]" />
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {MECHANICS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="flex flex-col items-center text-center"
                >
                  <span className="text-[20px] font-normal leading-tight text-white">
                    {step.title}
                  </span>
                  <span className="mt-[4px] text-[13.5px] leading-tight text-[#9AA3B2]">
                    {step.subtitle}
                  </span>
                  <div className="mt-[10px] flex h-[62px] w-[62px] items-center justify-center border-[1.6px] border-[#B4965A] bg-[#111C2E] text-[18px] font-bold text-[#B4965A]">
                    {step.number}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom return bracket + caption */}
            <div className="mt-6 flex flex-col items-center">
              <div
                aria-hidden="true"
                className="hidden h-[28px] w-[80%] border-b border-l border-r border-dashed border-[#B4965A]/50 lg:block"
              />
              <p className="mt-[10px] text-center text-[11.5px] uppercase tracking-[0.14em] text-[#B4965A]">
                Continuous review · Evidence can expire
              </p>
            </div>
          </div>

          {/* 3 Visual highlight cards */}
          <div className="grid grid-cols-1 gap-[20px] pt-[12px] md:grid-cols-3">
            {MECHANICS_HIGHLIGHTS.map((card) => (
              <figure
                key={card.eyebrow}
                className="relative h-[200px] overflow-hidden border border-white/10 bg-[#08111F]"
              >
                <Image
                  src={card.image}
                  alt={card.caption}
                  fill
                  sizes="(min-width: 768px) 376px, 100vw"
                  className="object-cover opacity-75 grayscale"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(8, 17, 31, 0) 30%, rgba(8, 17, 31, 0.9) 100%)",
                  }}
                />
                <figcaption className="absolute bottom-[16px] left-[17px] right-[17px]">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                    {card.eyebrow}
                  </p>
                  <p className="mt-[1px] text-[14px] leading-[1.65] text-white">
                    {card.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          <DarkGoldCallout>
            Illustrative sequence only — not a description of a live operating
            process, timeline or service level.
          </DarkGoldCallout>
        </div>
      </SectionContainer>
    </section>
  );
}
