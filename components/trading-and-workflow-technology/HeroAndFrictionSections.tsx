import Image from "next/image";
import {
  HERO_RELAY_COLUMNS,
  HERO_RELAY_LANES,
  HERO_RELAY_PILLS,
  TRUTH_CARDS,
  WORKFLOW_FRICTION_ITEMS,
} from "./data";
import { ArrowDownDarkIcon, HeroDisclaimerShieldIcon, InfoCircleGoldIcon, RelayConnectorsSvg } from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

export function HeroAndFrictionSections() {
  return (
    <>
      {/* TW-02 HERO: workflow relay board */}
      <section className="relative w-full overflow-hidden bg-[#150C1B] py-[56px] lg:pb-[96px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/trading-and-workflow-technology/hero-bg.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-[0.55]"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 85% 20%, rgba(180, 150, 90, 0.22) 0%, rgba(180, 150, 90, 0) 70%), linear-gradient(105deg, rgba(21, 12, 27, 0.97) 0%, rgba(21, 12, 27, 0.88) 45%, rgba(30, 18, 38, 0.6) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[56px] lg:min-h-[768.31px] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
            {/* Left column */}
            <div className="flex flex-col gap-[12.9px]">
              <div className="pt-[25.21px]">
                <SectionEyebrow label="Focus Areas / Technology" dark />
              </div>

              <h1 className="pt-[1.865px] pb-[0.535px] text-[48px] font-extrabold leading-[1.02] tracking-[-0.04em] text-white sm:text-[64px] xl:text-[77.8px] xl:leading-[77.77px]">
                Trading <span className="font-medium text-[#D7C08F]">&amp;</span>
                <br />
                Workflow
                <br />
                Technology
              </h1>

              <p className="pt-[9.985px] pb-[0.775px] text-[20px] font-medium leading-[1.45] text-white sm:text-[22px] sm:leading-[31.89px]">
                <LinesText
                  text={
                    "A strategic focus on systems that help market teams\nresearch, review, collaborate and coordinate complex\nworkflows with clearer evidence and control."
                  }
                />
              </p>

              <p className="max-w-[576px] text-[16px] leading-[1.6] text-white/80">
                <LinesText
                  text={
                    "Zoiko Markets is a specialist holding company that builds and scales\nmarket-focused businesses. Trading and workflow technology is one of its\nportfolio priorities; this page describes the design mandate, not a live\nexecution service."
                  }
                />
              </p>

              <div className="flex flex-wrap items-center gap-[12px] pt-[17.09px]">
                <a
                  href="#workflow-model"
                  className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[22px] pt-[17.09px] pb-[18.91px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-transform hover:-translate-y-0.5"
                >
                  <span>Explore the workflow model</span>
                  <ArrowDownDarkIcon className="shrink-0" />
                </a>

                <a
                  href="#related-focus-areas"
                  className="inline-flex items-center justify-center rounded-full border border-white/50 px-[22px] pt-[16.09px] pb-[17.91px] text-[16.5px] font-semibold leading-[1.2] text-white transition-colors hover:border-white"
                >
                  Related focus areas
                </a>
              </div>

              <div className="mt-[4px] flex max-w-[504px] items-start gap-[10px] rounded-[12px] border border-white/[0.14] bg-white/[0.06] px-[16px] pt-[21.1px] pb-[12px]">
                <span className="mt-[1px] shrink-0">
                  <HeroDisclaimerShieldIcon />
                </span>
                <p className="text-[14px] leading-[22.4px] text-white/80">
                  <LinesText
                    text={
                      "This page does not offer securities trading, investment\nrecommendations, brokerage, client asset management, exchange\nservices or order execution."
                    }
                  />
                </p>
              </div>
            </div>

            {/* Right column: Case relay board */}
            <figure className="flex flex-col gap-[14px] rounded-[26px] border border-[#D7C08F]/30 bg-[#150C1B]/60 p-[22px] shadow-[0px_40px_80px_-30px_rgba(0,0,0,0.65)] backdrop-blur-[10px]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-[8px]">
                  <span className="h-[8px] w-[8px] rounded-[4px] bg-[#B4965A] shadow-[0px_0px_0px_4px_rgba(180,150,90,0.25)]" />
                  <span className="text-[16px] font-bold leading-[1.6] text-white">Case relay</span>
                </div>
                <span className="rounded-full bg-[#B4965A] px-[10px] pt-[3.5px] pb-[3.89px] text-[11.5px] font-bold leading-[1.6] tracking-[0.08em] uppercase text-[#150C1B]">
                  Synthetic · conceptual
                </span>
              </div>

              <div className="w-full overflow-x-auto lg:overflow-visible">
                <div className="relative h-[442.52px] w-[514.56px]">
                  {/* Column headers */}
                  {HERO_RELAY_COLUMNS.map((col) => (
                    <span
                      key={col.label}
                      style={{ left: `${col.x}px` }}
                      className="absolute top-[21.96px] text-[11px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#D7C08F]"
                    >
                      {col.label}
                    </span>
                  ))}

                  {/* Four horizontal swimlane bands + avatars */}
                  {HERO_RELAY_LANES.map((lane, idx) => {
                    const rowTop = 61.94 + idx * 95.14;
                    const avatarTop = 90.5 + idx * 95.14;
                    const isEven = idx % 2 === 1;
                    return (
                      <div key={lane.role}>
                        <div
                          style={{ top: `${rowTop + 3}px` }}
                          className={`absolute left-0 h-[89.14px] w-[514.53px] rounded-[12px] border border-white/[0.07] ${
                            isEven ? "bg-white/[0.07]" : "bg-white/[0.04]"
                          }`}
                        />
                        <div
                          style={{ top: `${avatarTop}px` }}
                          className="absolute left-0 flex w-[113.2px] items-center gap-[8px] pl-[10px]"
                        >
                          <div className="relative h-[38px] w-[38px] shrink-0 overflow-hidden rounded-[19px] border-2 border-[#E9DBB9]">
                            <Image
                              src={lane.avatar}
                              alt={lane.role.replace("\n", " ")}
                              fill
                              sizes="38px"
                              className="object-cover"
                            />
                          </div>
                          <span className="text-[12.5px] font-semibold leading-[1.2] text-white">
                            <LinesText text={lane.role} />
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {/* Figma dashed connecting path */}
                  <RelayConnectorsSvg className="pointer-events-none absolute top-0 left-0 h-[442.51px] w-[514.56px]" />

                  {/* Node state pills */}
                  {HERO_RELAY_PILLS.map((pill) => (
                    <div
                      key={pill.label}
                      style={{
                        left: `${pill.x}px`,
                        top: `${pill.y}px`,
                        width: pill.width ? `${pill.width}px` : undefined,
                        height: pill.height ? `${pill.height}px` : undefined,
                      }}
                      className={`absolute flex items-center justify-center rounded-[10px] text-center text-[11.5px] font-bold shadow-[0px_10px_20px_-10px_rgba(0,0,0,0.6)] ${
                        pill.multiline ? "leading-[13.8px]" : "leading-[1.2]"
                      } ${
                        pill.gold ? "bg-[#B4965A] text-[#150C1B]" : "bg-white text-[#34243D]"
                      }`}
                    >
                      <LinesText text={pill.label} />
                    </div>
                  ))}
                </div>
              </div>

              <figcaption className="flex items-start gap-[8px]">
                <span className="mt-[2px] shrink-0">
                  <InfoCircleGoldIcon />
                </span>
                <p className="text-[13px] leading-[1.6] text-white/[0.72]">
                  <LinesText
                    text={
                      "A case moves between four roles: drafted, reviewed, approved, then handed\noff. \"Acknowledged\" means received, not executed. Synthetic and illustrative;\nno order entry."
                    }
                  />
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* TW-03 VERIFIED VS DESIGNED */}
      <section className="w-full border-b border-[#E7E1E9] bg-white py-[32px]">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-[120px]">
          <ol className="grid grid-cols-1 gap-[14px] md:grid-cols-3">
            {TRUTH_CARDS.map((card) => (
              <li
                key={card.pill}
                className={`relative flex flex-col gap-[10px] rounded-[16px] border px-[20px] py-[18px] ${
                  card.highlighted
                    ? "border-[#B4965A] bg-[#FFFAF0]"
                    : "border-[#E7E1E9] bg-[#FBF9F5]"
                }`}
              >
                {card.badge && (
                  <span className="absolute -top-[10px] right-[14px] rounded-full bg-[#34243D] px-[10px] py-[2px] text-[11px] font-bold leading-[1.6] tracking-[0.06em] uppercase text-[#E9DBB9]">
                    {card.badge}
                  </span>
                )}
                <StatusPill label={card.pill} tone={card.tone} />
                <div className="flex flex-col gap-[3.775px]">
                  <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                    <LinesText text={card.body} />
                  </p>
                  <p className="text-[13px] leading-[1.6] text-[#6B6372]">{card.evidence}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TW-04 MARKET WORKFLOW FRICTION */}
      <section className="w-full bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15.145px]">
              <SectionEyebrow label="Market workflow friction" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Five places where market\nwork slows down"} />
              </h2>
            </div>
            <p className="pb-[0.695px] text-[18px] leading-[1.6] text-[#6B6372]">
              <LinesText
                text={
                  "Structural problems, with the design response we focus on.\nResponses describe direction, not promised results."
                }
              />
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
            {WORKFLOW_FRICTION_ITEMS.map((item) => (
              <li
                key={item.number}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[160px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 240px"
                    className="object-cover"
                  />
                  <span className="absolute top-[12px] left-[12px] rounded-full bg-[#34243D] px-[10px] py-[4px] text-[12.5px] font-bold leading-[1.6] text-[#D7C08F]">
                    {item.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-[6px] p-[18px]">
                  <h3 className="text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    <LinesText text={item.title} />
                  </h3>
                  <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                    <LinesText text={item.description} />
                  </p>
                  <div className="mt-auto pt-[14px]">
                    <a
                      href={item.href}
                      className="inline-block border-b-2 border-[#B4965A] pb-[1px] text-[13.5px] font-semibold leading-[1.6] text-[#34243D] transition-opacity hover:opacity-80"
                    >
                      <LinesText text={item.responseLabel} />
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
