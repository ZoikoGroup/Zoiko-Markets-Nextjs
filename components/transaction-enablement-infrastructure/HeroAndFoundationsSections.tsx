import React from "react";
import Image from "next/image";
import { HERO_QUAD_TILES, ON_THIS_PAGE_ITEMS } from "./data";
import { HeroNoticeIcon, HeroQuadIcon, JumpArrowIcon } from "./icons";

function getBadgePositionClass(
  pos: "top-left" | "top-right" | "bottom-left" | "bottom-right"
): string {
  switch (pos) {
    case "top-left":
      return "top-0 left-0";
    case "top-right":
      return "top-0 right-0";
    case "bottom-left":
      return "bottom-0 left-0";
    case "bottom-right":
      return "bottom-0 right-0";
  }
}

export function HeroSection() {
  return (
    <section className="flex w-full flex-col bg-[#F7F8F3] lg:min-h-[760px] lg:flex-row">
      {/* Left Narrative Column (7fr) */}
      <div className="flex w-full flex-col justify-center px-[20px] py-[48px] sm:px-[40px] lg:w-[53.85%] lg:pt-[30px] lg:pr-[56px] lg:pb-[56px] lg:pl-[60px]">
        <div className="flex flex-col gap-[17.4px] pt-[12px] lg:pt-[35px]">
          <p className="text-[14px] font-semibold leading-[1.6] tracking-[0.12em] text-[#7A602C] uppercase">
            FOCUS AREAS / INFRASTRUCTURE
          </p>

          <h1 className="text-[48px] font-semibold leading-[1.02] tracking-[-0.035em] text-[#34243D] whitespace-pre-line sm:text-[62px] xl:text-[72px] xl:leading-[73.44px]">
            {"Transaction-\nEnablement\nInfrastructure"}
          </h1>

          <p className="max-w-[670px] pt-[6.6px] text-[18px] font-normal leading-[1.5] text-[#1F2925] sm:text-[18.5px] lg:whitespace-pre-line xl:text-[21px]">
            {
              "Explore how governed controls, orchestration, integration and\nevidence can support complex financial workflows."
            }
          </p>

          <div className="flex flex-wrap items-center gap-[12px] pt-[8.6px]">
            <a
              href="#the-model"
              className="inline-flex items-center justify-center rounded-[2px] bg-[#34243D] px-[28px] pt-[12.2px] pb-[13.8px] text-[16px] font-semibold leading-[1.6] text-white transition-colors hover:bg-[#412E4C]"
            >
              Explore the transaction-enablement model
            </a>
            <a
              href="#boundaries"
              className="inline-flex items-center justify-center rounded-[2px] border border-[#34243D] px-[28px] pt-[11.2px] pb-[12.8px] text-[16px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:bg-[#34243D]/5"
            >
              See what we do not do
            </a>
          </div>

          <div className="mt-[4px] flex max-w-[645px] items-start gap-[16px] bg-[#34243D] px-[22px] py-[22px]">
            <span className="mt-[1px] shrink-0">
              <HeroNoticeIcon />
            </span>
            <p className="text-[15px] font-bold leading-[1.5] text-white lg:whitespace-pre-line xl:text-[17px]">
              {
                "This is a Zoiko Markets strategic portfolio focus, not a public\nexecution or settlement service."
              }
            </p>
          </div>
        </div>
      </div>

      {/* Right 2x2 Quad Grid + Center Box (6fr) */}
      <div className="relative grid w-full grid-cols-1 gap-[6px] bg-[#F7F8F3] sm:grid-cols-2 lg:min-h-[760px] lg:w-[46.15%] lg:grid-rows-2">
        {HERO_QUAD_TILES.map((tile) => (
          <div
            key={tile.key}
            className="relative h-[280px] w-full overflow-hidden bg-[#241729] sm:h-[377px] lg:h-full lg:min-h-[377px]"
          >
            <Image
              src={tile.image}
              alt={tile.alt}
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 330px"
              className="object-cover"
            />
            <div
              className={`absolute z-10 w-[220px] bg-[#F7F8F3] px-[20px] pt-[16px] pb-[18px] min-[1140px]:w-[256.88px] ${getBadgePositionClass(
                tile.badgePosition
              )}`}
            >
              <div className="flex items-center gap-[10px]">
                <HeroQuadIcon type={tile.key} />
                <h2 className="text-[22px] font-semibold leading-[1.12] tracking-[-0.01em] text-[#34243D]">
                  {tile.title}
                </h2>
              </div>
              <p className="pt-[4px] text-[15px] font-normal leading-[1.45] text-[#4E5854] lg:whitespace-pre-line">
                {tile.subtitle}
              </p>
            </div>
          </div>
        ))}

        {/* Center Highlight Overlay Card */}
        <div className="z-20 border-[5px] border-[#B4965A] bg-[#34243D] px-[22px] py-[20px] text-center sm:absolute sm:top-1/2 sm:left-1/2 sm:w-[296px] sm:-translate-x-1/2 sm:-translate-y-1/2">
          <p className="text-[19px] font-semibold leading-[1.25] text-white">
            The transaction itself
          </p>
          <p className="pt-[5.4px] text-[15px] font-normal leading-[1.45] text-[#E9E5EC] sm:whitespace-pre-line">
            {"Carried out by an authorized\ninstitution, not by Zoiko Markets"}
          </p>
        </div>
      </div>
    </section>
  );
}

export function OnThisPageNavSection() {
  return (
    <nav
      aria-label="On this page"
      className="w-full border-b border-[#D5D9D0] bg-white"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-[6px] gap-y-[2px] overflow-x-auto px-[20px] lg:pr-[60px] lg:pl-[44px]">
        {ON_THIS_PAGE_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="inline-flex shrink-0 items-center gap-[9px] px-[16px] pt-[13.5px] pb-[14.5px] text-[15px] font-medium leading-[1.6] text-[#1F2925] transition-colors hover:text-[#34243D]"
          >
            <JumpArrowIcon />
            <span>{item.label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
