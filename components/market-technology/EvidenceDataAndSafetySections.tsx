import Image from "next/image";
import {
  CONTROL_PRINCIPLES,
  DATA_HANDLING_PILLARS,
  EVIDENCE_ITEMS,
  INTEGRATION_PRINCIPLES,
} from "./data";
import { BanCircleIcon, ControlIcon, EvidenceIcon } from "./icons";
import { LinesText, SectionEyebrow, StatusPill, SyntheticExampleBadge } from "./ui";

export function EvidenceDataAndSafetySections() {
  return (
    <>
      {/* MT-08 EVIDENCE AND PROVENANCE */}
      <section id="evidence" className="bg-[#F7F3F8] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-2 lg:gap-[72px]">
            {/* Left 5 Evidence Items */}
            <div className="flex flex-col gap-[15.3px] pt-[6px]">
              <SectionEyebrow label="Evidence and provenance" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Every figure should be able
                <br />
                to answer “where did you
                <br />
                come from?”
              </h2>
              <p className="pb-[0.7px] pt-[1.6px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                Five things an evidence record should carry, so people can check
                <br className="hidden sm:inline" /> it and correct it.
              </p>

              <div className="flex flex-col gap-[10px] pt-[8.7px]">
                {EVIDENCE_ITEMS.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-[14px] rounded-[14px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
                  >
                    <span className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#34243D]">
                      <EvidenceIcon name={item.key} />
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                        {item.title}
                      </span>
                      <span className="text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                        {item.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Notebook Image + Overlapping Lineage Record Card */}
            <div className="relative flex flex-col gap-6 lg:block lg:min-h-[520.91px]">
              <div className="relative h-[260px] w-full overflow-hidden rounded-[18px] sm:h-[289.03px] lg:w-[462.47px]">
                <Image
                  src="/images/market-technology/evidence-notebook.webp"
                  alt="A leather notebook on a dark table beside small bowls and a plant"
                  fill
                  sizes="(max-width: 1024px) 100vw, 463px"
                  className="object-cover"
                />
              </div>

              <div className="relative z-10 w-full rounded-[20px] border border-[#E7E1E9] bg-white p-[22px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:absolute lg:top-[169.03px] lg:left-[124.09px] lg:w-[439.91px]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                    Lineage record
                  </span>
                  <SyntheticExampleBadge />
                </div>

                <div className="mt-[12px] flex flex-col gap-[6px] border-b border-dashed border-[#E7E1E9] pb-[14px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[13.5px] text-[#6B6372]">Source</span>
                    <span className="text-[13.5px] font-semibold text-[#1D1722]">
                      Example Issuer annual filing (fictional)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13.5px] text-[#6B6372]">Source ID</span>
                    <span className="text-[13.5px] font-semibold text-[#1D1722]">
                      SRC-0001{" "}
                      <span className="text-[12px] font-medium text-[#7A6230]">sample</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[13.5px] text-[#6B6372]">Rights</span>
                    <span className="text-[13.5px] font-semibold text-[#1D1722]">
                      Internal use permitted{" "}
                      <span className="text-[12px] font-medium text-[#7A6230]">sample</span>
                    </span>
                  </div>
                </div>

                {/* Vertical Timeline v1 -> v2 */}
                <div className="relative mt-[14px] flex flex-col gap-[12px]">
                  <span
                    aria-hidden
                    className="absolute top-[10px] left-[6px] h-[64px] w-[2px] bg-[#DDD3E3]"
                  />

                  <div className="relative flex items-start gap-[14px]">
                    <span className="relative z-10 mt-[4px] h-[14px] w-[14px] shrink-0 rounded-full border-2 border-[#DDD3E3] bg-white" />
                    <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                      <div className="text-[13.5px] text-[#6B6372] line-through">
                        <strong className="font-bold">v1</strong> captured 2026-03-02 09:14 UTC
                      </div>
                      <StatusPill label="Superseded" tone="neutral" strikethrough />
                    </div>
                  </div>

                  <div className="relative flex items-start gap-[14px]">
                    <span className="relative z-10 mt-[4px] h-[14px] w-[14px] shrink-0 rounded-full border-2 border-[#34243D] bg-[#34243D]" />
                    <div className="flex flex-1 flex-col gap-[6px]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-[13.5px] text-[#1D1722]">
                          <strong className="font-bold">v2</strong> corrected 2026-03-05 11:40 UTC
                        </div>
                        <StatusPill label="Current" tone="green" />
                      </div>
                      <p className="text-[13px] leading-[1.6] text-[#6B6372]">
                        Reason: issuer restated Table 4. Owner: data steward
                        <br />
                        (role).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MT-09 MARKET DATA HANDLING */}
      <section className="relative overflow-hidden bg-[#150C1B] py-[112px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/market-technology/data-handling-bg.webp"
            alt="Financial market technology data display texture"
            fill
            sizes="100vw"
            className="object-cover opacity-[0.32]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(21, 12, 27, 0.88) 0%, rgba(21, 12, 27, 0.78) 60%, rgba(21, 12, 27, 0.94) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-[28px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15px] pt-[6px]">
              <SectionEyebrow label="Market data handling" dark />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                Data rights come before data
              </h2>
            </div>
            <p className="pb-[0.7px] text-[18px] font-normal leading-[1.6] text-white/[0.74]">
              Five boundaries any market data would need to respect before it&apos;s
              <br className="hidden sm:inline" /> shown or shared.
            </p>
          </div>

          <div className="grid gap-[14px] pt-[28px] sm:grid-cols-2 lg:grid-cols-5">
            {DATA_HANDLING_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="flex flex-col gap-[6px] rounded-[18px] border border-white/[0.14] bg-white/[0.06] px-[20px] py-[24px] backdrop-blur-[6px]"
              >
                <span className="text-[30px] font-extrabold leading-[1.6] tracking-[-0.03em] text-[#D7C08F]">
                  {pillar.num}
                </span>
                <h3 className="pt-[6px] text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                  {pillar.title}
                </h3>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-white/[0.76]">
                  <LinesText text={pillar.description} />
                </p>
              </div>
            ))}
          </div>

          <div>
            <div className="inline-flex items-center gap-[10px] rounded-full bg-white px-[18px] py-[12px]">
              <BanCircleIcon size={20} color="#A1402A" className="shrink-0" />
              <span className="text-[14.5px] font-semibold leading-[1.5] text-[#34243D] sm:text-[15px]">
                No market data feed, coverage or source partnership is claimed on this page.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* MT-10 CONTROLS AND OPERATIONAL SAFETY */}
      <section className="bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="pb-[20px]">
            <div className="relative flex min-h-[300px] items-end overflow-hidden rounded-[24px]">
              <Image
                src="/images/market-technology/controls-signing.webp"
                alt="A hand signing a sheet of paper on a desk"
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(30, 18, 38, 0.94) 0%, rgba(30, 18, 38, 0.75) 45%, rgba(30, 18, 38, 0.15) 100%)",
                }}
              />
              <div className="relative z-10 flex flex-col gap-[9.1px] px-[28px] pt-[50px] pb-[44px] sm:px-[44px]">
                <SectionEyebrow label="Controls and operational safety" dark />
                <h2 className="pt-[6px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                  Six principles for operating
                  <br />
                  safely
                </h2>
                <p className="text-[17px] font-normal leading-[27.2px] text-white/80">
                  These are design principles. None of them is presented as
                  <br className="hidden sm:inline" /> deployed, tested or certified.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-[14px] md:grid-cols-2 lg:grid-cols-3">
            {CONTROL_PRINCIPLES.map((item) => (
              <div
                key={item.key}
                className="flex flex-col rounded-[18px] border border-[#E7E1E9] bg-white p-[24px]"
              >
                <div className="pb-[12px]">
                  <span className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#F7F3F8]">
                    <ControlIcon name={item.key} />
                  </span>
                </div>
                <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {item.title}
                </h3>
                <p className="mt-[6px] flex-1 text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                  <LinesText text={item.description} />
                </p>
                <div className="pt-[24px]">
                  <span className="text-[12px] font-bold leading-[1.6] tracking-[0.06em] uppercase text-[#7A6230]">
                    Design principle · not attested
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MT-11 INTEGRATION PRINCIPLES */}
      <section id="integration" className="bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-[72px]">
            {/* Left Desk Photo with Overlay Pill */}
            <div className="relative h-[420px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[614.64px]">
              <Image
                src="/images/market-technology/integration-desk.webp"
                alt="A desktop computer, keyboard and trackpad on a wooden desk"
                fill
                sizes="(max-width: 1024px) 100vw, 536px"
                className="object-cover"
              />
              <div className="absolute bottom-[43px] left-[18px] inline-flex items-center gap-[8px] rounded-full bg-[#34243D] px-[16px] py-[9.5px]">
                <BanCircleIcon size={18} color="#F0B9A8" className="shrink-0" />
                <span className="text-[14px] font-semibold leading-[22.4px] text-white">
                  No published API or connector
                </span>
              </div>
            </div>

            {/* Right 2x3 Grid */}
            <div className="flex flex-col gap-[15.3px] pt-[6px]">
              <SectionEyebrow label="Integration design principles" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                How a connection should
                <br />
                behave, before any
                <br />
                connection exists
              </h2>
              <p className="pb-[0.7px] pt-[1.6px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                Integration examples on this page are conceptual. Any real
                <br className="hidden sm:inline" /> connection would need to meet these six principles.
              </p>

              <ol className="grid gap-[10px] pt-[8.7px] sm:grid-cols-2">
                {INTEGRATION_PRINCIPLES.map((rule) => (
                  <li
                    key={rule.num}
                    className="flex items-start gap-[12px] rounded-[14px] border border-[#E7E1E9] bg-white p-[16px]"
                  >
                    <span className="pt-[2px] text-[13px] font-bold leading-[20.8px] text-[#7A6230]">
                      {rule.num}
                    </span>
                    <div className="flex flex-col gap-[2px]">
                      <span className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                        {rule.title}
                      </span>
                      <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                        <LinesText text={rule.description} />
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
