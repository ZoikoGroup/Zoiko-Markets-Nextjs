import Image from "next/image";
import Link from "next/link";
import {
  EVIDENCE_RECORD_ITEMS,
  LIFECYCLE_STAGES,
  SHARED_CATALOG_ITEMS,
  TRADEOFF_CARDS,
} from "./data";
import { EvContainer, EvEyebrow, EvStatusPill, EvSvgIcon } from "./ui";

export function LifecycleSection() {
  return (
    <section className="bg-[#F7F3F8] py-[96px] lg:py-[112px]">
      <EvContainer className="flex flex-col gap-[44px]">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-[12px] text-center">
          <EvEyebrow centered>Portfolio lifecycle</EvEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[40px]">
            Assess, prioritize, support, review, decide
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-[10px]">
            <EvStatusPill tone="lavender" label="Illustrative" />
            <span className="text-[16px] leading-[1.6] text-[#6B6570]">
              Owner approval pending. Each step has its own approval boundary.
            </span>
          </div>
        </div>

        <ol className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
          {LIFECYCLE_STAGES.map((stage) => (
            <li
              key={stage.num}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_14px_34px_-20px_rgba(21,12,27,0.2)]"
            >
              <div className="relative h-[160px] w-full">
                <Image
                  src={stage.image}
                  alt={stage.alt}
                  fill
                  sizes="(min-width: 1024px) 230px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="relative flex flex-1 flex-col gap-[6px] px-[20px] pt-[30px] pb-[24px]">
                <span
                  className={`absolute -top-[21px] left-[20px] flex h-[42px] w-[42px] items-center justify-center rounded-full border-[5px] border-white text-[15px] font-bold shadow-[0_8px_20px_-8px_rgba(21,12,27,0.3)] ${
                    stage.goldBadge
                      ? "bg-[#B4965A] text-[#150C1B]"
                      : "bg-[#34243D] text-[#E9DBB9]"
                  }`}
                >
                  {stage.num}
                </span>

                <h3 className="text-[19px] font-bold leading-[1.25] text-[#1D1722]">
                  {stage.title}
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#4B4452]">
                  {stage.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </EvContainer>
    </section>
  );
}

export function SharedLeverageCatalogSection() {
  return (
    <section className="relative overflow-hidden py-[96px] lg:py-[100px]">
      <Image
        src="/images/enterprise-value-creation/shared-leverage-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.92) 35%, rgba(21, 12, 27, 0.55) 100%)",
        }}
      />

      <EvContainer className="relative z-10 grid grid-cols-1 items-center gap-[44px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[56px]">
        <div className="flex flex-col gap-[14px] pt-[6px]">
          <EvEyebrow tone="straw">Shared leverage catalog</EvEyebrow>
          <h2 className="pt-[2px] text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-white sm:text-[40px]">
            Capabilities a business can draw on
          </h2>
          <p className="text-[16.5px] leading-[1.6] text-white/80">
            Governed use, adopted business by business. Nothing here is
            mandatory, and availability varies.
          </p>
          <Link
            href="/shared-strategic-infrastructure"
            className="inline-flex w-fit items-center gap-[8px] pt-[8px] text-[15.5px] font-semibold text-[#E9DBB9] underline underline-offset-4 transition hover:text-white"
          >
            <span>Read Shared Strategic Infrastructure</span>
            <EvSvgIcon
              src="/images/enterprise-value-creation/icon-shared-link-arrow.svg"
              size={18}
            />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-[10px] sm:grid-cols-3">
          {SHARED_CATALOG_ITEMS.map((item) =>
            item.spanFull ? (
              <li
                key={item.title}
                className="flex flex-wrap items-center justify-between gap-[14px] rounded-[18px] border border-white/20 bg-white/8 px-[19px] py-[19px] sm:col-span-3"
              >
                <div className="flex items-center gap-[14px]">
                  <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#B4965A]">
                    <EvSvgIcon src={item.icon} size={22} />
                  </div>
                  <strong className="text-[16px] font-bold text-white">
                    {item.title}
                  </strong>
                </div>
                <EvStatusPill tone="lavender-white" label={item.badge} />
              </li>
            ) : (
              <li
                key={item.title}
                className="flex flex-col justify-between gap-[14px] rounded-[18px] border border-white/20 bg-white/8 p-[19px]"
              >
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#B4965A]">
                  <EvSvgIcon src={item.icon} size={22} />
                </div>
                <div className="flex flex-col gap-[8px]">
                  <strong className="text-[16px] font-bold text-white">
                    {item.title}
                  </strong>
                  <EvStatusPill tone="lavender-white" label={item.badge} />
                </div>
              </li>
            )
          )}
        </ul>
      </EvContainer>
    </section>
  );
}

export function EvidenceRecordSection() {
  return (
    <section className="bg-white py-[96px] lg:py-[112px]">
      <EvContainer className="grid grid-cols-1 items-center gap-[44px] lg:grid-cols-2 lg:gap-[64px]">
        <div className="flex flex-col gap-[14px] pt-[6px]">
          <EvEyebrow>Value evidence and reporting integrity</EvEyebrow>
          <h2 className="pt-[2px] text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[40px]">
            No number without its paperwork
          </h2>
          <p className="text-[16.5px] leading-[1.6] text-[#4B4452]">
            Any measurable claim must carry seven things. Until then, it isn’t
            published.
          </p>
          <div className="relative mt-[6px] h-[314px] w-full overflow-hidden rounded-[22px]">
            <Image
              src="/images/enterprise-value-creation/evidence-library.webp"
              alt="A long library hall lined with bookshelves"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="rounded-[24px] border border-[#E7E1E9] bg-white p-[26px] shadow-[0_20px_50px_-24px_rgba(21,12,27,0.2)]">
          <div className="flex flex-wrap items-center justify-between gap-[10px]">
            <span className="text-[13px] font-bold uppercase tracking-[0.12em] text-[#7A6230]">
              Evidence record
            </span>
            <EvStatusPill tone="gray" label="No metrics published" />
          </div>

          <ol className="mt-[16px] flex flex-col gap-[8px]">
            {EVIDENCE_RECORD_ITEMS.map((entry, idx) => (
              <li
                key={entry.label}
                className="flex flex-col justify-between gap-[8px] rounded-[14px] bg-[#FBF9F5] px-[14px] py-[13px] sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-[12px]">
                  <span className="flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#34243D] text-[12.5px] font-bold text-[#E9DBB9]">
                    {idx + 1}
                  </span>
                  <strong className="text-[15px] font-bold text-[#1D1722]">
                    {entry.label}
                  </strong>
                </div>
                <span className="pl-[40px] text-[14px] text-[#4B4452] sm:pl-0 sm:text-right">
                  {entry.description}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </EvContainer>
    </section>
  );
}

export function TradeoffsSection() {
  return (
    <section className="bg-[#FBF9F5] py-[96px] lg:py-[112px]">
      <EvContainer className="flex flex-col gap-[40px]">
        <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end lg:gap-[40px]">
          <div className="flex flex-col gap-[15px] pt-[6px] lg:max-w-[520px]">
            <EvEyebrow>Risks, limits and tradeoffs</EvEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[38px]">
              Value creation has tensions
            </h2>
          </div>
          <p className="max-w-[540px] text-[16px] leading-[1.6] text-[#6B6570]">
            Stated plainly, because pretending they don’t exist would be the
            bigger risk.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {TRADEOFF_CARDS.map((card) => (
            <li
              key={card.leftLabel}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_14px_34px_-20px_rgba(21,12,27,0.16)]"
            >
              <div className="relative h-[170px] w-full">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(min-width: 1024px) 280px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[14px] p-[20px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <span className="rounded-full bg-[#34243D] px-[12px] py-[5px] text-[13px] font-bold text-white">
                    {card.leftLabel}
                  </span>
                  <span className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#7A6230]">
                    vs
                  </span>
                  <span className="rounded-full bg-[#E9DBB9] px-[12px] py-[5px] text-[13px] font-bold text-[#150C1B]">
                    {card.rightLabel}
                  </span>
                </div>

                <p className="text-[15px] leading-[1.55] text-[#1D1722]">
                  {card.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </EvContainer>
    </section>
  );
}
