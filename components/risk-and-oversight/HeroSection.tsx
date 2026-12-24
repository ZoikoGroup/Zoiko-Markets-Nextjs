import Image from "next/image";
import { ORBIT_NODES } from "./data";
import { HeroArrowIcon, HeroBoundInfoIcon } from "./icons";

export function HeroSection() {
  return (
    <section
      aria-labelledby="roh-h"
      className="px-[20px] pt-[36px] pb-[88px] lg:px-[80px]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 85% 30%, rgba(180, 150, 90, 0.16) 0%, rgba(180, 150, 90, 0) 70%), linear-gradient(180deg, #FBF9F5 0%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col items-center justify-center gap-[48px] px-0 lg:flex-row lg:px-[40px]">
        {/* Left Copy Column */}
        <div className="flex min-w-0 flex-1 flex-col gap-[12px]">
          <p className="inline-flex items-center gap-[10px] pt-[26px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
              Governance / Risk &amp; Oversight
            </span>
          </p>

          <h1
            id="roh-h"
            className="flex flex-col items-start gap-[0.6px] pt-[3px] font-extrabold tracking-[-0.05em]"
          >
            <span className="text-[52px] leading-[1.02] text-[#150C1B] sm:text-[72px] xl:text-[92.2px] xl:leading-[86.63px]">
              Risk &amp;
            </span>
            <span className="relative inline-block w-fit text-[52px] leading-[1.02] text-[#34243D] sm:text-[72px] xl:text-[92.2px] xl:leading-[86.63px]">
              Oversight
              <span
                aria-hidden="true"
                className="mt-[4px] ml-[4px] block h-[6px] w-[calc(100%-4px)] rounded-[6px]"
                style={{
                  background:
                    "linear-gradient(90deg, #B4965A 0%, #E9DBB9 100%)",
                }}
              />
            </span>
          </h1>

          <p className="pt-[18px] text-[18.5px] font-medium leading-[1.5] text-[#1D1722] xl:text-[21px]">
            <span className="xl:block xl:whitespace-nowrap">
              Zoiko Markets applies a governance-led approach to the
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              risks that come with building, owning and scaling
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              specialist markets businesses.
            </span>
          </p>

          <p className="max-w-[561px] text-[16.5px] leading-[1.6] text-[#4B4452]">
            <span className="xl:block xl:whitespace-nowrap">
              We describe common principles for legal and regulatory fit, security,
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              data quality, model risk, product claims and major portfolio decisions.
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              Specific operating controls are approved and evidenced at the
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              appropriate entity level.
            </span>
          </p>

          {/* Holding Company Boundary Callout */}
          <p className="flex max-w-[540px] items-start gap-[12px] rounded-[14px] border border-[#E7E1E9] border-l-[4px] border-l-[#B4965A] bg-white px-[16px] pt-[22px] pb-[14px]">
            <HeroBoundInfoIcon className="mt-[1px] shrink-0" />
            <span className="text-[15px] leading-[24px] text-[#1D1722]">
              <strong className="font-bold">
                Zoiko Markets Inc. is a specialist holding company,
              </strong>{" "}
              not a broker-
              <br className="hidden xl:inline" />
              dealer, investment adviser, exchange, bank, custodian, asset
              <br className="hidden xl:inline" />
              manager or trade-execution service.
            </span>
          </p>

          {/* Primary CTA */}
          <div className="flex flex-wrap items-center gap-[14px] pt-[12px]">
            <a
              href="#principles"
              className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[28px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0px_12px_28px_-14px_rgba(52,36,61,0.75)] transition-colors hover:bg-[#150C1B]"
            >
              <span>Explore governance principles</span>
              <HeroArrowIcon />
            </a>
          </div>

          {/* Assurance Caveat */}
          <div className="flex flex-col gap-[9.5px] pt-[4px]">
            <span className="inline-flex h-[28.25px] w-fit items-center gap-[7px] rounded-full border border-[#DCDBE0] bg-[#ECECEE] px-[13px] text-[12.5px] font-semibold leading-[1.3] tracking-[0.01em] text-[#4F4C55]">
              <span
                aria-hidden="true"
                className="inline-block h-[8px] w-[8px] rounded-full border-[2px] border-[#4F4C55]"
              />
              No certification or audit opinion
            </span>
            <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
              This page doesn’t promise risk-free operation or active monitoring.
            </p>
          </div>
        </div>

        {/* Right Orbit Diagram */}
        <div className="flex w-full shrink-0 items-center justify-center py-[36px] lg:w-[576px] lg:py-0">
          {/* Desktop / Tablet Orbital Wheel */}
          <div className="relative hidden h-[576px] w-[576px] sm:block">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[23.03px] left-[23.03px] h-[529.94px] w-[529.94px] rounded-full border border-dashed border-[#B4965A]/55"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-[109.43px] left-[109.44px] h-[357.13px] w-[357.13px] rounded-full border border-[#34243D]/[0.16]"
            />

            {/* Center Orbit Core */}
            <figure className="absolute top-[132.46px] left-[132.47px] h-[311.06px] w-[311.06px] overflow-hidden rounded-full shadow-[0px_0px_0px_10px_#FFFFFF,0px_30px_60px_0px_rgba(52,36,61,0.28)]">
              <Image
                src="/images/risk-and-oversight/orbit-core.webp"
                alt="Looking up through the columns and arched ceiling of a grand hall"
                fill
                priority
                sizes="312px"
                className="object-cover"
              />
              <figcaption
                className="absolute right-0 bottom-0 left-0 flex flex-col items-center justify-end px-[16px] pt-[69px] pb-[28px] text-center"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0) 0%, rgba(21, 12, 27, 0.72) 40%, rgba(21, 12, 27, 0.94) 100%)",
                }}
              >
                <span className="text-[11px] font-bold uppercase leading-[1.6] tracking-[0.14em] text-[#E9DBB9]">
                  Portfolio-level
                </span>
                <strong className="text-[20px] font-extrabold leading-[1.6] tracking-[-0.01em] text-white">
                  oversight
                </strong>
              </figcaption>
            </figure>

            {/* 5 Orbit Domain Bubbles */}
            {ORBIT_NODES.map((node) => (
              <a
                key={node.href}
                href={node.href}
                style={{ left: `${node.left}px`, top: `${node.top}px` }}
                className="group absolute flex w-[128px] flex-col items-center gap-[6px] rounded-[16px]"
              >
                <span className="relative h-[84px] w-[84px] overflow-hidden rounded-full border-[4px] border-white shadow-[0px_12px_26px_0px_rgba(52,36,61,0.25)] transition-transform group-hover:scale-105">
                  <Image
                    src={node.image}
                    alt={node.lines.join(" ")}
                    fill
                    sizes="84px"
                    className="object-cover"
                  />
                </span>
                <span className="rounded-full bg-[#34243D] px-[12px] py-[5px] text-center text-[12.5px] font-semibold leading-[1.3] text-white transition-colors group-hover:bg-[#150C1B]">
                  {node.lines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </span>
              </a>
            ))}
          </div>

          {/* Mobile Compact View */}
          <div className="flex w-full flex-col items-center gap-[20px] sm:hidden">
            <div className="relative h-[220px] w-[220px] overflow-hidden rounded-full shadow-[0px_0px_0px_8px_#FFFFFF,0px_20px_40px_0px_rgba(52,36,61,0.25)]">
              <Image
                src="/images/risk-and-oversight/orbit-core.webp"
                alt="Looking up through the columns and arched ceiling of a grand hall"
                fill
                priority
                sizes="220px"
                className="object-cover"
              />
              <div
                className="absolute inset-0 flex flex-col items-center justify-end pb-[20px] text-center"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0) 20%, rgba(21, 12, 27, 0.9) 100%)",
                }}
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9DBB9]">
                  Portfolio-level
                </span>
                <strong className="text-[18px] font-extrabold text-white">
                  oversight
                </strong>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-[12px]">
              {ORBIT_NODES.map((node) => (
                <a
                  key={node.href}
                  href={node.href}
                  className="inline-flex items-center gap-[8px] rounded-full bg-[#34243D] py-[6px] pr-[14px] pl-[6px] text-[12.5px] font-semibold text-white"
                >
                  <span className="relative h-[28px] w-[28px] overflow-hidden rounded-full border border-white">
                    <Image
                      src={node.image}
                      alt=""
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </span>
                  <span>{node.lines.join(" ")}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
