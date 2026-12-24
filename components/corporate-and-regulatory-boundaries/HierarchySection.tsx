import Image from "next/image";
import { HIERARCHY_LEVELS } from "./data";
import { HierNoteIcon } from "./icons";

export function HierarchySection() {
  return (
    <section
      id="hierarchy"
      aria-labelledby="hi-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col gap-[22px] px-[20px] pt-[40px] lg:px-[40px]"
    >
      {/* Split Head */}
      <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
        <div className="flex flex-1 flex-col gap-[15px] pt-[6px]">
          <p className="inline-flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
              Entity hierarchy
            </span>
          </p>
          <h2
            id="hi-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Four names, four different
            <br />
            roles
          </h2>
        </div>

        <p className="flex-1 pb-[1px] text-[18px] leading-[1.6] text-[#6B6372]">
          <span className="xl:block xl:whitespace-nowrap">
            Read from the widest context down to the brand you may see on a
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            product. A brand doesn’t tell you who the legal counterparty is.
          </span>
        </p>
      </div>

      {/* Stepped Hierarchy Stack */}
      <ol className="relative flex flex-col gap-[14px] pt-[22px]">
        {/* Dashed gold vertical connector line */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-[62px] bottom-[80px] left-[39px] hidden w-[2px] border-l-[2px] border-dashed border-[#B4965A] lg:block"
        />

        {HIERARCHY_LEVELS.map((level) => {
          const indentClass =
            level.indentPx === 0
              ? ""
              : level.indentPx === 48
                ? "lg:pl-[48px]"
                : level.indentPx === 96
                  ? "lg:pl-[96px]"
                  : "lg:pl-[144px]";

          const badgeStyles =
            level.badgeVariant === "lilac"
              ? "bg-[#ECE8F6] border-[#D9D1EF] text-[#4A3A78] [&>span]:bg-[#4A3A78]"
              : level.badgeVariant === "white-green"
                ? "bg-white border-[#C5E5D2] text-[#1F6A43] [&>span]:bg-[#1F6A43]"
                : "bg-[#E3F3EA] border-[#C5E5D2] text-[#1F6A43] [&>span]:bg-[#1F6A43]";

          return (
            <li key={level.id} className={`relative z-10 ${indentClass}`}>
              <div
                className={`flex flex-col overflow-hidden rounded-[22px] border sm:flex-row ${
                  level.isActive
                    ? "border-[#34243D] bg-[#34243D] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]"
                    : "border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
                }`}
              >
                {/* Left Photo + Logo Panel */}
                <div className="relative flex h-[160px] w-full shrink-0 items-center justify-center overflow-hidden sm:w-[240px]">
                  <Image
                    src={level.bgImage}
                    alt={level.bgAlt}
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-white/80"
                  />
                  <Image
                    src={level.logoImage}
                    alt={level.entityName}
                    width={level.logoWidth}
                    height={level.logoHeight}
                    className="relative z-10 object-contain"
                  />
                </div>

                {/* Right Details + Status Badge */}
                <div className="flex flex-1 flex-col justify-between gap-[16px] px-[22px] py-[22px] sm:flex-row sm:items-center sm:px-[26px] lg:gap-[20px]">
                  <div className="flex flex-1 flex-col gap-[4px]">
                    <span
                      className={`text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] ${
                        level.isActive ? "text-[#D7C08F]" : "text-[#7A6230]"
                      }`}
                    >
                      {level.levelLabel}
                    </span>

                    <h3
                      className={`flex flex-wrap items-center gap-[10px] text-[22px] font-semibold leading-[1.3] tracking-[-0.015em] ${
                        level.isActive ? "text-white" : "text-[#1D1722]"
                      }`}
                    >
                      <span>{level.entityName}</span>
                      {level.tradingBadge && (
                        <em className="inline-flex items-center rounded-full bg-[#E9DBB9] px-[9px] py-[2.5px] text-[12px] font-bold not-italic uppercase leading-[1.3] tracking-[0.06em] text-[#150C1B]">
                          {level.tradingBadge}
                        </em>
                      )}
                    </h3>

                    <p
                      className={`text-[15px] leading-[24px] ${
                        level.isActive ? "text-white/85" : "text-[#1D1722]"
                      }`}
                    >
                      {level.descriptionLines.map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br className="hidden xl:inline" />}
                          {i > 0 ? ` ${line}` : line}
                        </span>
                      ))}
                    </p>
                  </div>

                  <p className="shrink-0">
                    <span
                      className={`inline-flex h-[28.25px] items-center gap-[7px] rounded-full border px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] whitespace-nowrap ${badgeStyles}`}
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block h-[7px] w-[7px] rounded-full"
                      />
                      {level.badgeText}
                    </span>
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Bottom Note */}
      <div className="flex items-start gap-[12px] rounded-[14px] border border-[#E7E1E9] bg-[#FBF9F5] px-[19px] py-[15px]">
        <HierNoteIcon className="mt-[1px] shrink-0" />
        <p className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
          <span className="xl:block xl:whitespace-nowrap">
            Future operating businesses require formal approval and will be added here only once approved. No ownership percentages, directors, registration numbers or
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            registered office are shown until they’re verified.
          </span>
        </p>
      </div>
    </section>
  );
}
