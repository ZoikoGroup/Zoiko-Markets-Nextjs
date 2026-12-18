import Image from "next/image";
import { DESIGN_OBJECTIVES, INTERCHANGE_ACTORS, MANDATE_CARDS } from "./data";
import {
  ArrowDownCedarIcon,
  EcoDataIcon,
  EcoHandoffsIcon,
  EcoParticipantsIcon,
  EcoSystemsIcon,
  InfoCircleGoldIcon,
  InterchangeLinesSvg,
  InterchangeNodeIcon,
  LayerAuditIcon,
  LayerEntitlementsIcon,
  LayerIdentityIcon,
  LayerSchemaIcon,
  ShieldCheckGoldIcon,
} from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

const UPSTREAM_ITEMS = INTERCHANGE_ACTORS.slice(0, 3);
const DOWNSTREAM_ITEMS = INTERCHANGE_ACTORS.slice(3, 6);

const LAYER_PILLS = [
  { label: "Identity and\nscope", icon: LayerIdentityIcon, tall: true },
  { label: "Entitlements", icon: LayerEntitlementsIcon, tall: false },
  { label: "Schema and\nversion", icon: LayerSchemaIcon, tall: true },
  { label: "Status and\naudit", icon: LayerAuditIcon, tall: true },
];

const ECO_CARDS = [
  {
    title: "Participants",
    body: "Teams and organizations\nworking apart",
    icon: EcoParticipantsIcon,
    posClass: "lg:left-[60px] lg:top-[52px] lg:w-[230px] lg:h-[159.97px]",
  },
  {
    title: "Systems",
    body: "Platforms that don't share a\nlanguage",
    icon: EcoSystemsIcon,
    posClass: "lg:left-[456px] lg:top-[31.19px] lg:w-[230px] lg:h-[159.97px]",
  },
  {
    title: "Fragmented data",
    body: "The same facts in several\nversions",
    icon: EcoDataIcon,
    posClass: "lg:left-[910px] lg:top-[114.39px] lg:w-[230px] lg:h-[159.97px]",
  },
  {
    title: "Manual handoffs",
    body: "Context lost between steps",
    icon: EcoHandoffsIcon,
    posClass: "lg:left-[288px] lg:top-[340.83px] lg:w-[230px] lg:h-[137.58px]",
  },
];

export function HeroAndOverviewSections() {
  return (
    <>
      {/* MC-02 HERO: connection interchange */}
      <section className="relative overflow-hidden bg-[#150C1B] pt-[52px] pb-[100px]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-white/[0.01]" />
          <Image
            src="/images/market-connectivity/hero-bg.webp"
            alt="Architectural geometric market connectivity backdrop"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 30%, rgba(180, 150, 90, 0.25) 0%, rgba(180, 150, 90, 0) 70%), linear-gradient(115deg, rgba(21, 12, 27, 0.97) 0%, rgba(30, 18, 38, 0.9) 41%, rgba(52, 36, 61, 0.62) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[56px] lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:min-h-[672.55px]">
            {/* Left Copy */}
            <div className="flex flex-col gap-[13.1px]">
              <div className="pt-[25px]">
                <SectionEyebrow label="Focus Areas / Technology" dark />
              </div>

              <h1 className="pt-[2.9px] text-[48px] font-extrabold leading-[0.96] tracking-[-0.045em] sm:text-[68px] xl:text-[86px]">
                <span className="block text-white">Market</span>
                <span className="block text-[#D7C08F]">Connectivity</span>
              </h1>

              <p className="pt-[10.1px] text-[19px] font-medium leading-[31.23px] text-white sm:text-[22px]">
                Connecting market participants, systems and
                <br className="hidden sm:inline" /> information is a strategic infrastructure priority
                <br className="hidden sm:inline" /> for Zoiko Markets.
              </p>

              <p className="pb-[0.7px] text-[16px] font-normal leading-[1.6] text-white/80">
                We evaluate technology that could link permissioned users,
                <br className="hidden sm:inline" /> enterprise systems, data providers, venues and related
                workflows
                <br className="hidden sm:inline" /> with clear ownership and traceability.
              </p>

              <div className="flex flex-wrap items-stretch gap-[12px] pt-[16.9px]">
                <a
                  href="#interface-principles"
                  className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[20px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F7F3F8]"
                >
                  <span>Explore connectivity principles</span>
                  <ArrowDownCedarIcon className="h-[18px] w-[18px] shrink-0" />
                </a>
                <a
                  href="#related"
                  className="inline-flex items-center justify-center rounded-full border border-white/50 px-[20px] py-[16px] text-[16.5px] font-semibold leading-[1.2] text-white transition-colors hover:bg-white/10"
                >
                  Related focus areas
                </a>
              </div>

              <div className="mt-1 flex w-full max-w-[476px] items-start gap-[10px] rounded-[12px] border border-white/[0.16] bg-white/[0.07] px-[16px] pt-[20.9px] pb-[14px]">
                <span className="mt-[2px] shrink-0">
                  <ShieldCheckGoldIcon />
                </span>
                <p className="text-[14px] font-normal leading-[22.4px] text-white/80">
                  This page describes a strategic focus area, not an active
                  <br className="hidden sm:inline" /> connectivity service, exchange access or trade-execution
                  <br className="hidden sm:inline" /> product.
                </p>
              </div>
            </div>

            {/* Right Interactive-style Connection Interchange Card */}
            <div className="flex flex-col gap-[12px] rounded-[26px] border border-[#D7C08F]/30 bg-[#150C1B]/[0.62] p-[20px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] backdrop-blur-[10px]">
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-[8px]">
                  <InterchangeNodeIcon className="h-[18px] w-[18px] shrink-0" />
                  <span className="text-[15.5px] font-bold leading-[1.6] text-white">
                    Connection interchange
                  </span>
                </div>
                <span className="inline-flex items-center rounded-full bg-[#B4965A] px-[10px] py-[3.5px] text-[11.5px] font-bold leading-[1.6] tracking-[0.08em] uppercase text-[#150C1B]">
                  Illustrative
                </span>
              </div>

              {/* Desktop Exact-Coordinate Interchange Diagram */}
              <div className="relative hidden min-h-[462.6px] w-full sm:block">
                <InterchangeLinesSvg className="pointer-events-none absolute top-[2px] left-0 h-[460.61px] w-full max-w-[575.77px]" />

                {/* Upstream Participants (Left Column) */}
                {[
                  { top: 47.77, item: UPSTREAM_ITEMS[0] },
                  { top: 188.11, item: UPSTREAM_ITEMS[1] },
                  { top: 341.64, item: UPSTREAM_ITEMS[2] },
                ].map(({ top, item }) => (
                  <div
                    key={item.id}
                    style={{ top: `${top + 2}px` }}
                    className="absolute left-0 flex w-[155.45px] items-center gap-[9px] rounded-[14px] border border-white/[0.16] bg-white/[0.08] py-[8px] pr-[10px] pl-[8px]"
                  >
                    <Image
                      src={item.avatar}
                      alt={item.tabLabel}
                      width={40}
                      height={40}
                      className="h-[40px] w-[40px] shrink-0 rounded-full border-2 border-[#E9DBB9] object-cover"
                    />
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold leading-[15.59px] text-white">
                        <LinesText text={item.label} />
                      </div>
                      <div className="text-[11px] font-normal leading-[17.59px] text-white/[0.66]">
                        <LinesText text={item.sublabel} />
                      </div>
                    </div>
                  </div>
                ))}

                {/* Center Governed Connection Layer */}
                <div
                  className="absolute left-1/2 top-[43.45px] flex h-[377.69px] w-[132.42px] -translate-x-1/2 flex-col items-stretch justify-center gap-[8px] rounded-[18px] border border-[#D7C08F] px-[10px]"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(180, 150, 90, 0.22) 0%, rgba(52, 36, 61, 0.75) 100%)",
                    boxShadow:
                      "0px 0px 40px 0px rgba(215, 192, 143, 0.2), inset 0px 0px 20px 1px rgba(215, 192, 143, 0.08)",
                  }}
                >
                  <div className="text-center text-[11.5px] font-bold leading-[14.94px] tracking-[0.08em] uppercase text-[#E9DBB9]">
                    Governed
                    <br />
                    connection
                    <br />
                    layer
                  </div>
                  <div className="flex flex-col gap-[6px]">
                    {LAYER_PILLS.map((pill) => {
                      const Icon = pill.icon;
                      return (
                        <div
                          key={pill.label}
                          className={`flex items-center gap-[7px] rounded-[9px] bg-white/[0.95] px-[8px] ${
                            pill.tall ? "h-[42.78px]" : "h-[29px]"
                          }`}
                        >
                          <Icon className="h-[15px] w-[15px] shrink-0" />
                          <span className="text-[12px] font-semibold leading-[14.39px] text-[#34243D]">
                            <LinesText text={pill.label} />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Downstream Participants (Right Column) */}
                {[
                  { top: 47.77, item: DOWNSTREAM_ITEMS[0] },
                  { top: 195.91, item: DOWNSTREAM_ITEMS[1] },
                  { top: 341.64, item: DOWNSTREAM_ITEMS[2] },
                ].map(({ top, item }) => (
                  <div
                    key={item.id}
                    style={{ top: `${top + 2}px` }}
                    className="absolute right-0 flex w-[165.28px] items-center gap-[9px] rounded-[14px] border border-white/[0.16] bg-white/[0.08] py-[8px] pr-[10px] pl-[8px]"
                  >
                    <Image
                      src={item.avatar}
                      alt={item.tabLabel}
                      width={40}
                      height={40}
                      className="h-[40px] w-[40px] shrink-0 rounded-full border-2 border-[#E9DBB9] object-cover"
                    />
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold leading-[15.59px] text-white">
                        <LinesText text={item.label} />
                      </div>
                      <div className="text-[11px] font-normal leading-[17.59px] text-white/[0.66]">
                        <LinesText text={item.sublabel} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Compact Stack Fallback */}
              <div className="flex flex-col gap-3 sm:hidden">
                <div className="grid grid-cols-1 gap-2">
                  {UPSTREAM_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-[9px] rounded-[14px] border border-white/[0.16] bg-white/[0.08] p-2"
                    >
                      <Image
                        src={item.avatar}
                        alt={item.tabLabel}
                        width={40}
                        height={40}
                        className="h-[40px] w-[40px] shrink-0 rounded-full border-2 border-[#E9DBB9] object-cover"
                      />
                      <div>
                        <div className="text-[13px] font-bold text-white">
                          {item.tabLabel}
                        </div>
                        <div className="text-[11px] text-white/[0.66]">
                          <LinesText text={item.sublabel} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="rounded-[18px] border border-[#D7C08F] p-3"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(180, 150, 90, 0.22) 0%, rgba(52, 36, 61, 0.75) 100%)",
                  }}
                >
                  <div className="mb-2 text-center text-[11.5px] font-bold tracking-[0.08em] uppercase text-[#E9DBB9]">
                    Governed connection layer
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {LAYER_PILLS.map((pill) => {
                      const Icon = pill.icon;
                      return (
                        <div
                          key={pill.label}
                          className="flex items-center gap-2 rounded-[9px] bg-white/[0.95] p-2"
                        >
                          <Icon className="h-[15px] w-[15px] shrink-0" />
                          <span className="text-[12px] font-semibold leading-[14.39px] text-[#34243D]">
                            <LinesText text={pill.label} />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {DOWNSTREAM_ITEMS.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-[9px] rounded-[14px] border border-white/[0.16] bg-white/[0.08] p-2"
                    >
                      <Image
                        src={item.avatar}
                        alt={item.tabLabel}
                        width={40}
                        height={40}
                        className="h-[40px] w-[40px] shrink-0 rounded-full border-2 border-[#E9DBB9] object-cover"
                      />
                      <div>
                        <div className="text-[13px] font-bold text-white">
                          {item.tabLabel}
                        </div>
                        <div className="text-[11px] text-white/[0.66]">
                          <LinesText text={item.sublabel} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Four separate delivery states bar */}
              <div className="flex flex-wrap items-center gap-[6px] rounded-[12px] border border-white/[0.12] bg-white/[0.06] px-[12px] py-[11px]">
                {["Sent", "Received", "Accepted", "Completed"].map((state, idx) => (
                  <div key={state} className="contents">
                    {idx > 0 && (
                      <span className="text-[16px] font-bold leading-[1.6] text-[#D7C08F]">
                        ≠
                      </span>
                    )}
                    <div className="flex-1 rounded-[8px] border border-white/[0.22] px-[4px] py-[6px] text-center text-[12.5px] font-bold leading-[1.6] text-white">
                      {state}
                    </div>
                  </div>
                ))}
              </div>

              {/* Figcaption */}
              <div className="flex items-start gap-[8px]">
                <span className="mt-[2px] shrink-0">
                  <InfoCircleGoldIcon />
                </span>
                <p className="text-[13px] font-normal leading-[1.6] text-white/[0.72]">
                  Illustrative connection flow, not a deployed integration. No named venues,
                  providers,
                  <br className="hidden sm:inline" /> protocols or live connections are shown.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MC-03 MANDATE VS AVAILABILITY */}
      <section className="border-b border-[#E7E1E9] bg-white py-[48px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[40px] lg:grid-cols-[minmax(0,0.70fr)_minmax(0,2.30fr)]">
            <div className="flex flex-col gap-[6px]">
              <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
                Mandate is not
                <br />
                availability
              </h2>
              <p className="text-[15px] font-normal leading-[24px] text-[#6B6372]">
                Each statement on this page carries
                <br className="hidden sm:inline" /> one of three labels, always written
                <br className="hidden sm:inline" /> out.
              </p>
            </div>

            <div className="grid gap-[14px] md:grid-cols-3">
              {MANDATE_CARDS.map((card) => (
                <div
                  key={card.pill}
                  className={`flex flex-col items-start gap-[8px] rounded-[16px] px-[20px] py-[18px] ${card.cardBg} ${card.cardBorder}`}
                >
                  <StatusPill label={card.pill} tone={card.pillTone} />
                  <p className="text-[14.5px] font-normal leading-[23.2px] text-[#1D1722]">
                    <LinesText text={card.body} />
                  </p>
                  <span className="text-[12.5px] font-normal leading-[1.6] text-[#6B6372]">
                    {card.evidence}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MC-04 DISCONNECTED ECOSYSTEM */}
      <section id="ecosystem" className="bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15px] pt-[6px]">
              <SectionEyebrow label="The disconnected ecosystem" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Islands of activity, with few
                <br className="hidden sm:inline" /> bridges between them
              </h2>
            </div>
            <p className="pb-[0.7px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
              Market participants, their systems and their information often sit
              <br className="hidden sm:inline" /> apart. Work crosses the gaps by hand.
            </p>
          </div>

          <div className="relative mt-[56px] overflow-hidden rounded-[26px] lg:h-[520px]">
            <Image
              src="/images/market-connectivity/ecosystem-lagoon.webp"
              alt="Islands and boats on a lagoon at dusk"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(21, 12, 27, 0.25) 0%, rgba(21, 12, 27, 0.55) 100%)",
              }}
            />

            {/* Dashed red break connectors (desktop coordinates) */}
            <div className="pointer-events-none relative hidden h-full w-full lg:block">
              <div
                style={{ left: "290px", top: "114.39px", width: "166px" }}
                className="absolute h-0 border-t-2 border-dashed border-white/70"
              >
                <span
                  style={{ left: "71px", top: "-12px" }}
                  className="absolute inline-flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#A1402A] text-[15px] font-bold leading-[15px] text-white"
                >
                  ×
                </span>
              </div>
              <div
                style={{ left: "686px", top: "135.19px", width: "224px" }}
                className="absolute h-0 border-t-2 border-dashed border-white/70"
              >
                <span
                  style={{ left: "100px", top: "-12px" }}
                  className="absolute inline-flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#A1402A] text-[15px] font-bold leading-[15px] text-white"
                >
                  ×
                </span>
              </div>
            </div>

            {/* Cards */}
            <div className="relative z-10 grid gap-4 p-6 sm:grid-cols-2 lg:absolute lg:inset-0 lg:block lg:p-0">
              {ECO_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`flex flex-col gap-[3px] rounded-[18px] bg-white/[0.94] p-[18px] shadow-[0_24px_40px_-20px_rgba(0,0,0,0.6)] lg:absolute ${card.posClass}`}
                  >
                    <div className="pb-[6px]">
                      <div className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#34243D]">
                        <Icon className="h-[20px] w-[20px]" />
                      </div>
                    </div>
                    <h3 className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                      {card.title}
                    </h3>
                    <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                      <LinesText text={card.body} />
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-[14px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
            We don&apos;t publish market-size or efficiency figures for this problem.
          </p>
        </div>
      </section>

      {/* MC-05 VALUE HYPOTHESIS */}
      <section className="bg-[#F7F3F8] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
            <SectionEyebrow label="Value and outcomes hypothesis" centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Four design objectives
            </h2>
            <p className="max-w-[720px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
              What good connectivity should aim for. These are objectives, not measured results.
            </p>
          </div>

          <div className="mt-[56px] grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {DESIGN_OBJECTIVES.map((obj) => (
              <div
                key={obj.title}
                className="relative flex h-[380px] items-end overflow-hidden rounded-[18px]"
              >
                <Image
                  src={obj.image}
                  alt={obj.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 288px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0) 30%, rgba(21, 12, 27, 0.9) 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-col items-start gap-[5.6px] p-[22px]">
                  <span className="rounded-full bg-white/[0.92] px-[10px] py-[4px] text-[11px] font-bold leading-[1.6] tracking-[0.08em] uppercase text-[#34243D]">
                    Design objective
                  </span>
                  <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                    {obj.title}
                  </h3>
                  <p className="text-[14.5px] font-normal leading-[23.2px] text-white/[0.82]">
                    <LinesText text={obj.description} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
