import Image from "next/image";
import {
  BOUNDARIES_EXCLUSIONS,
  INBOUND_INTEGRATION_ITEMS,
  WORKSPACE_CHECKPOINTS,
  WORKSPACE_DECISION_ROWS,
  WORKSPACE_QUEUE_ITEMS,
} from "./data";
import { BanCircleMochaIcon, BoundariesNoteIcon, InfoCircleGoldIcon } from "./icons";
import { LinesText, SectionEyebrow } from "./ui";

function TrustBoundaryDivider() {
  return (
    <div className="relative flex h-[48px] items-center justify-center lg:h-[280px]">
      <span
        aria-hidden
        className="hidden h-[280px] border-l-2 border-dashed border-[#B4965A] lg:block"
      />
      <span className="relative z-10 bg-[#FBF9F5] px-[10px] py-[4px] text-[11.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230] lg:absolute lg:px-[4px] lg:py-[10px] lg:whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180">
        Trust boundary
      </span>
    </div>
  );
}

export function WorkspaceBoundariesAndIntegrationSections() {
  return (
    <>
      {/* TW-08 WORKSPACE CONCEPTS */}
      <section className="relative w-full overflow-hidden bg-[#150C1B] py-[112px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/trading-and-workflow-technology/workspace-concepts-bg.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.28]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(21, 12, 27, 0.9) 0%, rgba(21, 12, 27, 0.82) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-[28px] px-6 lg:px-[40px]">
          <div className="mx-auto flex max-w-[720px] flex-col items-center gap-[15px] pt-[6.11px] text-center">
            <SectionEyebrow label="Workspace and review concepts" dark centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              Three static concept panels
            </h2>
            <p className="pt-[1.895px] pb-[0.695px] text-[18px] leading-[1.6] text-white/[0.72]">
              <LinesText
                text={
                  "Hypothetical views of a queue, a review and a decision record. Not a product\nscreenshot; there are no working controls."
                }
              />
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] pt-[28px] lg:grid-cols-3">
            {/* Panel 1: Task queue */}
            <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[22px] pb-[48.4px] shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <div className="border-b border-[#E7E1E9] pb-[12px]">
                <h3 className="text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                  Task queue
                </h3>
              </div>
              <ul className="flex flex-col gap-[8px]">
                {WORKSPACE_QUEUE_ITEMS.map((item) => (
                  <li
                    key={item.code}
                    className="flex items-center justify-between rounded-[10px] bg-[#FBF9F5] px-[12px] py-[10px]"
                  >
                    <span className="text-[12.6px] font-bold leading-[20.8px] text-[#34243D]">
                      {item.code}
                    </span>
                    <span
                      className={`rounded-full px-[9px] pt-[2.5px] pb-[2.69px] text-[12px] font-semibold leading-[1.6] ${item.badgeBg} ${item.badgeText}`}
                    >
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Panel 2: Review checkpoint */}
            <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[22px] shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <div className="border-b border-[#E7E1E9] pb-[12px]">
                <h3 className="text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                  Review checkpoint
                </h3>
              </div>
              <ul className="flex flex-col gap-[8px]">
                {WORKSPACE_CHECKPOINTS.map((cp) => (
                  <li
                    key={cp.label}
                    className="relative flex items-center rounded-[10px] bg-[#FBF9F5] py-[7px] pr-[10px] pl-[34px]"
                  >
                    {cp.checked ? (
                      <span
                        aria-hidden
                        className="absolute top-1/2 left-[10px] flex h-[14px] w-[14px] -translate-y-1/2 items-center justify-center rounded-[4px] bg-[#34243D]"
                      >
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path
                            d="M1.5 4L3.8 6.3L8.5 1.5"
                            stroke="#FFFFFF"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    ) : (
                      <span
                        aria-hidden
                        className="absolute top-1/2 left-[10px] h-[14px] w-[14px] -translate-y-1/2 rounded-[4px] border-2 border-[#DDD3E3]"
                      />
                    )}
                    <span className="text-[14px] leading-[22.4px] text-[#1D1722]">{cp.label}</span>
                  </li>
                ))}
              </ul>
              <div className="rounded-[10px] border-l-[3px] border-[#B4965A] bg-[#FFFAF0] px-[12px] py-[10px]">
                <p className="text-[13.5px] leading-[1.6] italic text-[#4B4452]">
                  &ldquo;Please add the amended filing before approval.&rdquo;
                </p>
              </div>
            </div>

            {/* Panel 3: Decision record */}
            <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[22px] pb-[59.59px] shadow-[0px_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <div className="border-b border-[#E7E1E9] pb-[12px]">
                <h3 className="text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                  Decision record
                </h3>
              </div>
              <dl className="flex flex-col gap-[8px]">
                {WORKSPACE_DECISION_ROWS.map((row) => (
                  <div
                    key={row.term}
                    className="flex items-center justify-between rounded-[10px] bg-[#FBF9F5] px-[12px] py-[10px]"
                  >
                    <dt className="text-[14px] leading-[22.4px] text-[#6B6372]">{row.term}</dt>
                    <dd className="text-right text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                      {row.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex items-center justify-center gap-[8px] pb-[1.39px]">
            <InfoCircleGoldIcon className="shrink-0" />
            <p className="text-[14px] leading-[22.4px] text-white/[0.72]">
              Concept illustrations with synthetic data. Not a live workspace, and no order entry exists.
            </p>
          </div>
        </div>
      </section>

      {/* TW-09 TRADE-ADJACENT BOUNDARIES */}
      <section className="w-full bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[72px]">
            <div className="relative h-[400px] w-full overflow-hidden rounded-[18px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[558.34px]">
              <Image
                src="/images/trading-and-workflow-technology/boundaries-hall.webp"
                alt="A grand hall with tall columns and an ornate ceiling"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-[15px] pt-[6.11px]">
              <SectionEyebrow label="Trade-adjacent boundaries" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Close to trading, never trading
              </h2>
              <p className="pt-[1.89px] pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
                <LinesText
                  text={
                    "Workflow technology can sit next to market activity without becoming it.\nIn plain language, Zoiko Markets is not:"
                  }
                />
              </p>

              <ul className="grid grid-cols-1 gap-[10px] pt-[7.01px] sm:grid-cols-2">
                {BOUNDARIES_EXCLUSIONS.map((item) => (
                  <li
                    key={item}
                    className="flex h-[52px] items-center gap-[10px] rounded-[14px] bg-[#FBE9E4] px-[16px]"
                  >
                    <BanCircleMochaIcon className="shrink-0" />
                    <span className="text-[15px] font-semibold leading-[1.6] text-[#7A2E1C]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-[4px] flex items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] border-l-[3px] border-l-[#B4965A] bg-[#FBF9F5] px-[18px] py-[19px]">
                <BoundariesNoteIcon className="mt-[2px] shrink-0" />
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  <span className="xl:whitespace-nowrap">
                    Any regulated activity would require an appropriately authorized operating entity,
                  </span>
                  <br />
                  verified separately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TW-10 INTEGRATION ARCHITECTURE */}
      <section className="w-full bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[28px] px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15.14px] pt-[6.11px]">
              <SectionEyebrow label="Data and integration architecture" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Inbound sources, outbound\nauthorized handoffs"} />
              </h2>
            </div>
            <p className="pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
              <LinesText
                text={
                  "A conceptual diagram with labeled trust boundaries. No API,\nconsole or supported connection is claimed."
                }
              />
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-[16px] pt-[28px] lg:grid-cols-[minmax(0,1fr)_50px_minmax(0,1.30fr)_50px_minmax(0,1fr)] lg:gap-[10px]">
            {/* Inbound */}
            <div className="flex flex-col justify-center gap-[10px]">
              <span className="text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                Inbound
              </span>
              {INBOUND_INTEGRATION_ITEMS.map((item) => (
                <div
                  key={item}
                  className="rounded-[14px] border border-[#E7E1E9] bg-white px-[18px] py-[16px] text-[15px] font-semibold leading-[1.6] text-[#1D1722]"
                >
                  {item}
                </div>
              ))}
            </div>

            <TrustBoundaryDivider />

            {/* Workflow layer center card */}
            <div className="relative flex h-[280px] items-end overflow-hidden rounded-[20px]">
              <Image
                src="/images/trading-and-workflow-technology/integration-workflow-layer.webp"
                alt="Workflow layer diagram background"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(30, 18, 38, 0.35) 0%, rgba(30, 18, 38, 0.92) 100%)",
                }}
              />
              <div className="relative z-10 flex flex-col gap-[3.7px] p-[24px]">
                <span className="text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#D7C08F]">
                  Workflow layer
                </span>
                <p className="text-[20px] font-bold leading-[1.6] text-white">
                  Evidence, review, approval
                </p>
                <p className="text-[14px] leading-[22.4px] text-white/[0.78]">
                  Provenance and audit kept with every case
                </p>
              </div>
            </div>

            <TrustBoundaryDivider />

            {/* Outbound */}
            <div className="flex flex-col justify-center gap-[10px]">
              <span className="text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                Outbound
              </span>
              <div className="rounded-[14px] border border-[#E7E1E9] bg-white px-[18px] py-[16px] text-[15px] font-semibold leading-[1.6] text-[#1D1722]">
                Authorized handoff
              </div>
              <div className="flex flex-col gap-[2.5px] rounded-[14px] border border-[#34243D] bg-[#34243D] px-[18px] py-[16px]">
                <span className="text-[15px] font-semibold leading-[1.6] text-white">
                  Downstream system of record
                </span>
                <span className="text-[12.5px] font-medium leading-[1.6] text-[#D7C08F]">
                  stays authoritative
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-[8px] pb-[1.39px]">
            <InfoCircleGoldIcon className="shrink-0" />
            <p className="text-[14px] leading-[22.4px] text-[#6B6372]">
              Conceptual only. Compatibility would require a signed integration and operating-scope registry.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
