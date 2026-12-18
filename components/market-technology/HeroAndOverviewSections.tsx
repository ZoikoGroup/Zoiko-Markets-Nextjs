import Image from "next/image";
import {
  CAPABILITY_LABELS,
  HERO_TILES,
  PROBLEM_MAP_ITEMS,
  VALUE_HYPOTHESIS_CARDS,
} from "./data";
import {
  ArrowDownWhiteIcon,
  HeroLayersIcon,
  HeroParticipantIcon,
  HeroPillIcon,
  InfoCircleGold16,
  ShieldCheckDarkIcon,
  ValueIcon,
} from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

export function HeroAndOverviewSections() {
  return (
    <>
      {/* MT-02 HERO: blueprint of reference layers */}
      <section
        className="relative overflow-hidden bg-[#FBF9F5] pt-[48px] pb-[104px]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(52, 36, 61, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(52, 36, 61, 0.05) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 78% 40%, rgba(180, 150, 90, 0.22) 0%, rgba(180, 150, 90, 0) 70%), linear-gradient(180deg, rgba(251, 249, 245, 0) 70%, rgba(251, 249, 245, 1) 100%)",
          }}
        />

        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[56px] lg:min-h-[752.41px] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)]">
            {/* Left Copy */}
            <div className="flex flex-col gap-[12.9px]">
              <div className="pt-[25.2px]">
                <SectionEyebrow label="Focus Areas / Technology" />
              </div>

              <h1 className="pt-[3.1px] text-[52px] font-extrabold leading-[0.95] tracking-[-0.045em] sm:text-[72px] xl:text-[92px]">
                <span className="block text-[#1D1722]">Market</span>
                <span
                  className="inline-block w-fit bg-clip-text pb-[5.5px] text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, rgba(52, 36, 61, 1) 0%, rgba(107, 74, 125, 1) 55%, rgba(180, 150, 90, 1) 100%)",
                  }}
                >
                  Technology
                </span>
              </h1>

              <p className="pt-[13px] text-[19px] font-medium leading-[32.66px] text-[#1D1722] sm:text-[23px]">
                Explore how specialist market technology can help
                <br className="hidden sm:inline" /> participants work with evidence, information and
                <br className="hidden sm:inline" /> governed workflows.
              </p>

              <p className="max-w-[544px] text-[16px] font-normal leading-[1.6] text-[#4B4452]">
                Zoiko Markets builds and governs businesses focused on the
                <br className="hidden sm:inline" /> technology and infrastructure behind better
                markets. Market
                <br className="hidden sm:inline" /> technology, meaning technology built for market
                participants, is one of
                <br className="hidden sm:inline" /> its strategic focus areas.
              </p>

              <div className="flex flex-wrap items-stretch gap-[12px] pt-[17.1px] pb-[13.1px]">
                <a
                  href="#approach"
                  className="inline-flex items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[20px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition-colors hover:bg-[#1E1226]"
                >
                  <span>Explore our technology approach</span>
                  <ArrowDownWhiteIcon className="h-[18px] w-[18px] shrink-0" />
                </a>
                <a
                  href="#related"
                  className="inline-flex items-center justify-center rounded-full border border-[#34243D] px-[20px] py-[16px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#34243D]/5"
                >
                  See related focus areas
                </a>
              </div>

              <div className="flex w-full max-w-[576px] items-start gap-[12px] rounded-[14px] border border-[#E7E1E9] border-l-[3px] border-l-[#B4965A] bg-white px-[18px] py-[14px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
                <span className="mt-[2px] shrink-0">
                  <ShieldCheckDarkIcon />
                </span>
                <div className="flex flex-col gap-[3px]">
                  <p className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                    This page describes a portfolio focus area, not an offer to trade or access
                    <br className="hidden sm:inline" /> an operating platform.
                  </p>
                  <p className="text-[13.5px] font-normal leading-[1.6] text-[#6B6372]">
                    Availability, coverage and contractual terms vary by operating business and
                    <br className="hidden sm:inline" /> are not asserted here.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Blueprint Figure */}
            <div
              className="relative flex flex-col gap-[12px] rounded-[26px] bg-[#150C1B] p-[20px]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
                boxShadow:
                  "0px 0px 0px 1px rgba(180, 150, 90, 0.25), 0px 50px 90px -40px rgba(30, 18, 38, 0.75)",
              }}
            >
              {/* Floating Top White Pill */}
              <div className="mx-auto mb-1 inline-flex w-fit items-center gap-[8px] rounded-full bg-white px-[16px] py-[9.5px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:absolute sm:-top-[21px] sm:left-1/2 sm:mb-0 sm:-translate-x-1/2">
                <HeroPillIcon className="h-[18px] w-[18px] shrink-0" />
                <span className="whitespace-nowrap text-[13.5px] font-bold leading-[1.6] text-[#34243D]">
                  Human accountability at every layer
                </span>
              </div>

              {/* Header Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-[8px]">
                  <HeroLayersIcon className="h-[18px] w-[18px] shrink-0" />
                  <span className="text-[15.5px] font-bold leading-[1.6] text-white">
                    Reference technology layers
                  </span>
                </div>
                <span className="rounded-full border border-[#D7C08F] px-[10px] py-[3.5px] text-[11.5px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#E9DBB9]">
                  Illustrative
                </span>
              </div>

              {/* Market Participant Dashed Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-dashed border-[#D7C08F]/50 bg-white/[0.08] px-[14px] py-[10px]">
                <div className="flex items-center gap-[10px]">
                  <HeroParticipantIcon className="h-[18px] w-[18px] shrink-0" />
                  <span className="text-[14px] font-semibold leading-[22.4px] text-white">
                    Market participant
                  </span>
                </div>
                <span className="rounded-full bg-[#E9DBB9] px-[10px] py-[2.5px] text-[12px] font-semibold leading-[1.6] text-[#150C1B]">
                  Human-supervised
                </span>
              </div>

              {/* 3x3 Asymmetric Tile Grid */}
              <div className="relative grid min-h-[399.79px] grid-cols-2 gap-[14px] sm:grid-cols-3 sm:grid-rows-3">
                {/* Intersection gold nodes on desktop */}
                <span className="pointer-events-none absolute left-[32.2%] top-[31.5%] z-20 hidden h-[12px] w-[12px] rounded-full border-2 border-[#150C1B] bg-[#B4965A] sm:block" />
                <span className="pointer-events-none absolute left-[65.6%] top-[31.5%] z-20 hidden h-[12px] w-[12px] rounded-full border-2 border-[#150C1B] bg-[#B4965A] sm:block" />
                <span className="pointer-events-none absolute left-[32.2%] top-[65.8%] z-20 hidden h-[12px] w-[12px] rounded-full border-2 border-[#150C1B] bg-[#B4965A] sm:block" />
                <span className="pointer-events-none absolute left-[65.6%] top-[65.8%] z-20 hidden h-[12px] w-[12px] rounded-full border-2 border-[#150C1B] bg-[#B4965A] sm:block" />

                {/* Floating badge "Not a deployment diagram" */}
                <span className="pointer-events-none absolute top-[5px] left-1/2 z-20 -translate-x-1/2 rounded-[6px] border-2 border-[#D7C08F]/85 bg-[#150C1B]/55 px-[10px] py-[4px] whitespace-nowrap text-[10.5px] font-extrabold leading-[1.6] tracking-[0.12em] uppercase text-[#E9DBB9]">
                  Not a deployment diagram
                </span>

                {HERO_TILES.map((tile) => (
                  <div
                    key={tile.code}
                    className={`relative flex min-h-[121px] items-end overflow-hidden rounded-[14px] border border-white/[0.14] ${tile.gridClass}`}
                  >
                    <Image
                      src={tile.image}
                      alt={tile.title}
                      fill
                      sizes="(max-width: 1024px) 50vw, 340px"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          "linear-gradient(180deg, rgba(21, 12, 27, 0.15) 0%, rgba(21, 12, 27, 0.35) 40%, rgba(21, 12, 27, 0.9) 100%)",
                      }}
                    />
                    <div className="relative z-10 px-[14px] py-[12px]">
                      <div className="text-[11px] font-bold leading-[1.6] tracking-[0.08em] text-[#D7C08F]">
                        {tile.code}
                      </div>
                      <div className="text-[15.5px] font-bold leading-[1.2] text-white">
                        {tile.title}
                      </div>
                      <div className="text-[12px] font-normal leading-[15.6px] text-white/[0.78]">
                        <LinesText text={tile.subtitle} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Blueprint Title-Block Metadata Strip */}
              <div className="grid grid-cols-2 rounded-[10px] border border-white/[0.18] sm:grid-cols-4">
                {[
                  { term: "Drawing", val: "ZM-FA-TECH-02" },
                  { term: "Sheet", val: "Reference\nlayers" },
                  { term: "Revision", val: "1.0 draft" },
                  { term: "Status", val: "Conceptual" },
                ].map((cell, idx) => (
                  <div
                    key={cell.term}
                    className={`flex flex-col px-[10px] py-[7px] ${
                      idx > 0 ? "border-t border-white/[0.18] sm:border-t-0 sm:border-l" : ""
                    }`}
                  >
                    <span className="text-[9.5px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#D7C08F]">
                      {cell.term}
                    </span>
                    <span className="text-[11.5px] font-normal leading-[18.4px] text-white">
                      <LinesText text={cell.val} />
                    </span>
                  </div>
                ))}
              </div>

              {/* Figcaption */}
              <div className="flex items-start gap-[8px]">
                <span className="mt-[2px] shrink-0">
                  <InfoCircleGold16 />
                </span>
                <p className="text-[13px] font-normal leading-[1.6] text-white/[0.72]">
                  Six proposed layers that sit between a market participant and the systems they
                  <br className="hidden sm:inline" /> rely on. Illustrative only: no endpoints,
                  tenants, APIs or live services are shown.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MT-03 CAPABILITY TRUTH LABELS */}
      <section className="border-y border-[#E7E1E9] bg-white py-[56px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[24px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-baseline">
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
              Three labels, never blurred
            </h2>
            <p className="text-[16px] font-normal leading-[1.6] text-[#6B6372]">
              Every claim on this page carries one of these labels, always as text.
            </p>
          </div>

          <div className="grid gap-[24px] lg:grid-cols-3 lg:gap-[36px]">
            {CAPABILITY_LABELS.map((item, idx) => (
              <div
                key={item.pill}
                className={`relative flex flex-col items-start gap-[7.2px] rounded-[18px] border p-[22px] ${item.bg} ${item.border}`}
              >
                <StatusPill label={item.pill} tone={item.tone} />
                <h3 className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                  <LinesText text={item.title} />
                </h3>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                  <LinesText text={item.description} />
                </p>
                <span className="mt-auto pt-1 text-[13px] font-normal leading-[1.6] text-[#6B6372]">
                  {item.evidence}
                </span>

                {idx < 2 && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-[45%] -right-[25px] hidden h-[22px] w-[22px] rotate-45 border-t-2 border-r-2 border-[#B4965A] lg:block"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MT-04 PROBLEM MAP */}
      <section className="bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[72px]">
            {/* Left Annotated Photo */}
            <div className="relative h-[460px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[621.8px]">
              <Image
                src="/images/market-technology/problem-map.webp"
                alt="Several people working over sheets of handwritten notes spread across a table"
                fill
                sizes="(max-width: 1024px) 100vw, 592px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(30, 18, 38, 0.05) 0%, rgba(30, 18, 38, 0.35) 100%)",
                }}
              />

              {/* 5 Map Pins */}
              {PROBLEM_MAP_ITEMS.map((item) => (
                <div
                  key={item.num}
                  style={{ left: item.pinLeft, top: item.pinTop }}
                  className="absolute z-10 flex h-[44px] w-[44px] items-center justify-center"
                >
                  <span
                    className="absolute inset-0 -rotate-45 rounded-[22px_22px_22px_0] bg-[#34243D]"
                    style={{
                      boxShadow:
                        "0px 0px 0px 5px rgba(255, 255, 255, 0.55), 0px 10px 20px rgba(0, 0, 0, 0.6)",
                    }}
                  />
                  <span className="relative text-[16px] font-extrabold text-[#E9DBB9]">
                    {item.num}
                  </span>
                </div>
              ))}

              <div className="absolute bottom-[18px] left-[18px] z-10 rounded-full bg-white px-[16px] py-[9.5px] text-[14px] font-bold leading-[1.6] text-[#34243D] shadow-[0_10px_24px_-12px_rgba(21,12,27,0.45)]">
                Where market work gets stuck
              </div>
            </div>

            {/* Right 5 Frictions List */}
            <div className="flex flex-col gap-[15.1px] pt-[6px]">
              <SectionEyebrow label="Market participant problem map" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Five frictions market
                <br />
                participants know well
              </h2>
              <p className="pb-[0.7px] pt-[1.8px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                The problems Zoiko Markets describes as the reason better
                <br className="hidden sm:inline" /> market technology matters.
              </p>

              <ol className="flex flex-col gap-[10px] pt-[10.9px]">
                {PROBLEM_MAP_ITEMS.map((item) => (
                  <li
                    key={item.num}
                    className="flex items-start gap-[16px] rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[16px]"
                  >
                    <span className="mt-[2px] inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#34243D] text-[14px] font-extrabold text-[#E9DBB9]">
                      {item.num}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                        {item.title}
                      </span>
                      <span className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                        <LinesText text={item.description} />
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* MT-05 VALUE HYPOTHESIS */}
      <section className="bg-[#F7F3F8] py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15px] pt-[6px]">
              <SectionEyebrow label="Value hypothesis" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                What good market
                <br />
                technology could make
                <br />
                possible
              </h2>
            </div>
            <p className="pb-[0.7px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
              Four outcomes we believe are worth building toward. They&apos;re
              <br className="hidden sm:inline" /> hypotheses, so no savings or returns are claimed.
            </p>
          </div>

          <div className="grid items-start gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_HYPOTHESIS_CARDS.map((card) => (
              <div
                key={card.key}
                className={`overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white ${
                  card.staggered ? "lg:mt-[28px]" : ""
                }`}
              >
                <div className="relative h-[200px] w-full">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 288px"
                    className="object-cover"
                  />
                  <span className="absolute top-[12px] left-[12px] rounded-full bg-white/[0.92] px-[10px] py-[3.5px] text-[11.5px] font-bold leading-[1.6] tracking-[0.06em] uppercase text-[#34243D]">
                    Hypothesis
                  </span>
                </div>

                <div className="relative flex flex-col gap-[4px] px-[20px] pt-[29px] pb-[22px]">
                  <span className="absolute -top-[22px] left-[20px] inline-flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#34243D] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
                    <ValueIcon name={card.key} />
                  </span>
                  <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                    <LinesText text={card.description} />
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
