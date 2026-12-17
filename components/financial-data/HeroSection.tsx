import Image from "next/image";
import Link from "next/link";
import { ANCHORS, CLAIM_LEGEND_ITEMS, IMAGES } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

const ISO_MATRIX = "matrix(0.916664, -0.400481, 0.813443, 0.58221, 0, 0)";

const LAYER_2_ROWS = [
  { field: "period_end", value: "2026-03-12", rule: "ISO 8601" },
  { field: "currency_unit", value: "USD, thousands", rule: "unit map v2" },
  { field: "issuer_ref", value: "EX-ID 000123", rule: "scheme v1" },
  { field: "missing_value", value: "null", rule: "kept distinct" },
] as const;

const LAYER_BADGES = [
  { step: "1", label: "Source records", left: 342.22, top: 81.56 },
  { step: "2", label: "Normalized fields", left: 327.47, top: 239.62 },
  { step: "3", label: "Lineage and rights", left: 321.11, top: 397.65 },
] as const;

export function HeroSection() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#FBF9F5] px-5 pt-[56px] pb-[96px] sm:px-8 xl:px-[80px]">
        {/* Right dark refinery panel on desktop */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-0 top-0 -z-10 hidden overflow-hidden rounded-bl-[64px] bg-[#1E1226] lg:block lg:left-[calc(50%+44px)] xl:left-[calc(50%+86.41px)]"
        >
          <Image
            src={`${IMAGES}/hero-bg.webp`}
            alt=""
            fill
            priority
            sizes="634px"
            className="object-cover opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 60% 50%, rgba(180, 150, 90, 0.18) 0%, rgba(180, 150, 90, 0) 70%), linear-gradient(156deg, rgba(30, 18, 38, 0.55) 0%, rgba(21, 12, 27, 0.9) 100%)",
            }}
          />
        </div>

        <RdHeroInner />
      </section>

      {/* FD-03 Claim Legend */}
      <section className="border-b border-[#E7E1E9] bg-white px-5 py-[28px] sm:px-8 xl:px-[80px]">
        <FdContainer className="flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-[28px]">
          <div className="flex shrink-0 flex-col gap-[1.35px] lg:w-[220px]">
            <h2 className="text-[19px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
              Claim status
            </h2>
            <p className="text-[13.5px] font-medium leading-[15.53px] text-[#6B6372]">
              How to read this page
            </p>
          </div>

          <ol className="grid flex-1 gap-[12px] md:grid-cols-3">
            {CLAIM_LEGEND_ITEMS.map((item) => (
              <li
                key={item.pill}
                className={cn(
                  "relative flex flex-col gap-[6.8px] rounded-[14px] border px-[16px] py-[14px]",
                  item.isThisPage
                    ? "border-[#B4965A] bg-[#FFFAF0]"
                    : "border-[#E7E1E9] bg-[#FBF9F5]"
                )}
              >
                {item.isThisPage ? (
                  <span className="absolute -top-[9px] right-[14px] rounded-full bg-[#34243D] px-[9px] py-[2px] text-[11px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#E9DBB9]">
                    This page
                  </span>
                ) : null}

                <StatusPill label={item.pill} variant={item.variant} />

                <p className="text-[13.5px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </FdContainer>
      </section>
    </>
  );
}

function RdHeroInner() {
  return (
    <FdContainer className="grid items-center gap-12 lg:min-h-[610.95px] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:gap-[64px]">
      <div className="flex flex-col gap-[16px]">
        <div className="pt-[22.11px]">
          <FdEyebrow>Focus Areas / Intelligence &amp; Data</FdEyebrow>
        </div>

        <h1 className="text-[52px] font-extrabold leading-none tracking-[-0.04em] text-[#34243D] sm:text-[72px] lg:text-[88px]">
          Financial{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(180, 150, 90, 1) 0%, rgba(52, 36, 61, 1) 100%)",
            }}
          >
            Data
          </span>
        </h1>

        <p className="pt-[8px] text-[18px] font-normal leading-[1.6] text-[#1D1722] sm:text-[20px] lg:whitespace-pre-line">
          {
            "Financial data infrastructure makes market information easier to\nuse by organizing source records, normalizing formats, retaining\nprovenance and enabling governed analytics. Zoiko Markets\nidentifies financial data as a strategic portfolio focus; availability\ndepends on a verified operating-brand offering."
          }
        </p>

        <div
          className="flex max-w-[576px] flex-wrap items-center gap-x-[14px] gap-y-[10px] rounded-[14px] border border-[#E7E1E9] bg-white px-[16px] pt-[18px] pb-[12px]"
          style={{
            borderLeft: "3px solid #B4965A",
          }}
        >
          <StatusPill label="Strategic focus" variant="amber" />
          <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
            {
              "No claim of a live Zoiko Markets dataset, commercial\nAPI, specific data provider, coverage or refresh SLA."
            }
          </p>
        </div>

        <div className="flex flex-wrap items-stretch gap-[12px] pt-[12px]">
          <Link
            href={`#${ANCHORS.normalization}`}
            className="inline-flex min-h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[22px] py-[16px] text-[15.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition-transform hover:scale-[1.01] sm:text-[16.5px]"
          >
            <span>Explore how data becomes usable</span>
            <FdIcon name="arrowDown" className="h-[18px] w-[18px] shrink-0 text-white" />
          </Link>

          <Link
            href="/our-approach#market-intelligence"
            className="inline-flex min-h-[56px] items-center justify-center rounded-full border border-[#34243D] px-[24px] py-[16px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#34243D]/5"
          >
            Related: Market Intelligence
          </Link>
        </div>

        <p className="flex max-w-[504px] items-start gap-[8px] pt-[2px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
          <FdIcon name="shieldCheck" className="mt-[4px] h-[16px] w-[16px] shrink-0 text-[#7A6230]" />
          <span className="lg:whitespace-pre-line">
            {
              "Corporate and educational information only. Zoiko Markets is not a\nbroker, execution platform or investment adviser."
            }
          </span>
        </p>
      </div>

      {/* Right isometric refinery stack */}
      <figure className="relative flex flex-col gap-[4px] overflow-hidden rounded-[24px] bg-[#1E1226] p-6 lg:overflow-visible lg:rounded-none lg:bg-transparent lg:p-0">
        <div className="relative mx-auto h-[509.82px] w-full max-w-[499px] overflow-x-auto overflow-y-hidden sm:overflow-visible">
          <div className="relative h-[509.82px] w-[499px]">
            {/* Layer 3 (bottom): Lineage & rights gold card */}
            <div className="absolute left-[50.24px] top-[275.74px] h-[201.65px] w-[374.64px]">
              <div
                aria-hidden
                className="absolute left-0 top-[102px] h-[168px] w-[254px] origin-top-left rounded-[18px] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)]"
                style={{
                  transform: ISO_MATRIX,
                  backgroundImage:
                    "linear-gradient(147deg, rgba(180, 150, 90, 1) 0%, rgba(142, 116, 66, 1) 100%)",
                }}
              />
              <Image
                src={`${IMAGES}/hero-refinery-lineage.svg`}
                alt=""
                width={342}
                height={184}
                className="pointer-events-none relative left-[13px] top-[8px] z-10 h-[184px] w-[342px]"
              />
            </div>

            {/* Layer 2 (middle): Normalized fields table */}
            <div className="absolute left-[39.71px] top-[153.61px] h-[205.92px] w-[383.82px]">
              <div
                className="absolute left-0 top-[105px] h-[176px] w-[262px] origin-top-left overflow-hidden rounded-[18px] bg-white/94 px-[12px] py-[10px] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)]"
                style={{ transform: ISO_MATRIX }}
              >
                <div className="grid grid-cols-[1.1fr_1.2fr_0.9fr] text-[10px]">
                  <div className="border-b border-[#E7E1E9] px-[6px] py-[4px] text-[9px] font-bold uppercase tracking-[0.1em] text-[#7A6230]">
                    field
                  </div>
                  <div className="border-b border-[#E7E1E9] px-[6px] py-[4px] text-[9px] font-bold uppercase tracking-[0.1em] text-[#7A6230]">
                    value
                  </div>
                  <div className="border-b border-[#E7E1E9] px-[6px] py-[4px] text-[9px] font-bold uppercase tracking-[0.1em] text-[#7A6230]">
                    rule
                  </div>
                  {LAYER_2_ROWS.map((row) => (
                    <div key={row.field} className="contents">
                      <div className="border-b border-[#E7E1E9] px-[6px] py-[5px] text-[10px] font-bold leading-[16px] text-[#34243D]">
                        {row.field}
                      </div>
                      <div className="border-b border-[#E7E1E9] px-[6px] py-[5px] text-[10px] font-normal leading-[16px] text-[#1D1722]">
                        {row.value}
                      </div>
                      <div className="border-b border-[#E7E1E9] px-[6px] py-[5px] text-[10px] font-normal leading-[16px] text-[#1F6A43]">
                        {row.rule}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Layer 1 (top): Source records image + floating tags */}
            <div className="absolute left-[27.82px] top-[17.39px] h-[211.87px] w-[395.78px]">
              <div
                className="absolute left-0 top-[107px] h-[180px] w-[268px] origin-top-left overflow-hidden rounded-[18px] border-2 border-white/70 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.6)]"
                style={{ transform: ISO_MATRIX }}
              >
                <Image
                  src={`${IMAGES}/hero-layer1-source.webp`}
                  alt=""
                  fill
                  sizes="268px"
                  className="object-cover"
                />
                <span aria-hidden className="absolute inset-0 bg-[#1E1226]/35" />
                <span className="absolute left-[24px] top-[88px] rounded-[6px] bg-white px-[8px] py-[2px] text-[10.5px] font-bold text-[#7A2E1C] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.5)]">
                  12/03/26
                </span>
                <span className="absolute left-[98px] top-[48px] rounded-[6px] bg-white px-[8px] py-[2px] text-[10.5px] font-bold text-[#7A2E1C] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.5)]">
                  2026-03-12
                </span>
                <span className="absolute left-[180px] top-[28px] rounded-[6px] bg-white px-[8px] py-[2px] text-[10.5px] font-bold text-[#7A2E1C] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.5)]">
                  USD k
                </span>
                <span className="absolute left-[94px] top-[96px] rounded-[6px] bg-white px-[8px] py-[2px] text-[10.5px] font-bold text-[#7A2E1C] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.5)]">
                  Example Hldgs
                </span>
                <span className="absolute left-[202px] top-[88px] rounded-[6px] bg-white px-[8px] py-[2px] text-[10.5px] font-bold text-[#7A2E1C] shadow-[0_6px_12px_-6px_rgba(0,0,0,0.5)]">
                  —
                </span>
              </div>
            </div>

            {/* Right callout pills */}
            {LAYER_BADGES.map((badge) => (
              <div
                key={badge.step}
                style={{ left: `${badge.left}px`, top: `${badge.top}px` }}
                className="absolute z-20 flex h-[42px] items-center gap-[10px] rounded-full border border-white/25 bg-[#150C1B]/75 py-[8px] pl-[8px] pr-[14px] backdrop-blur-[6px]"
              >
                <span
                  aria-hidden
                  className="absolute -left-[47px] top-[21px] h-px w-[48px] border-t border-dashed border-[#D7C08F]"
                />
                <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[12px] bg-[#B4965A] text-[12px] font-extrabold leading-[1.6] text-[#150C1B]">
                  {badge.step}
                </span>
                <span className="whitespace-nowrap text-[13.5px] font-semibold leading-[1.6] text-white">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <figcaption className="flex items-start gap-[8px]">
          <FdIcon name="info" className="mt-[2px] h-[16px] w-[16px] shrink-0 text-[#D7C08F]" />
          <span className="text-[13.5px] font-normal leading-[1.6] text-white/75 lg:whitespace-pre-line">
            {
              "Three layers of usable financial data: source records, normalized fields\nand lineage. Synthetic values for illustration, not live data."
            }
          </span>
        </figcaption>
      </figure>
    </FdContainer>
  );
}
