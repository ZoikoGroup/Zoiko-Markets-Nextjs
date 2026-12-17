import Image from "next/image";
import { IMAGES, SCREENING_FUNNEL_TIERS, SCREENING_PRINCIPLES } from "./data";
import { RdContainer, RdEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

export function ScreeningSection() {
  return (
    <section className="bg-[#1E1226] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-[15.2px] pt-[6.11px]">
          <RdEyebrow tone="dark">Screening and discovery</RdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] lg:whitespace-pre-line">
            {"Screening is a method, not a\nshortcut"}
          </h2>
          <p className="pt-[1.7px] text-[17px] font-normal leading-[1.6] text-white/72 sm:text-[18px] lg:whitespace-pre-line">
            {
              "Good screening narrows a large set of possibilities using criteria\nfixed in advance, then hands the shortlist to evidence review."
            }
          </p>

          <div className="grid gap-[14px] pt-[12.81px] sm:grid-cols-2">
            {SCREENING_PRINCIPLES.map((item) => (
              <div
                key={item.letter}
                className="flex min-h-[110.38px] items-start gap-[14px] rounded-[16px] border border-white/12 bg-white/6 p-[18px]"
              >
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#B4965A] text-[16px] font-extrabold leading-[1.6] text-[#150C1B]">
                  {item.letter}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[16px] font-bold leading-[1.6] text-white">{item.title}</h3>
                  <p className="text-[14px] font-normal leading-[22.4px] text-white/75 lg:whitespace-pre-line">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <figure className="relative flex flex-col gap-[18px] overflow-hidden rounded-[24px] px-[24px] pt-[30px] pb-[24px] sm:px-[30px]">
          <Image
            src={`${IMAGES}/screening-funnel-bg.webp`}
            alt=""
            fill
            sizes="(min-width: 1024px) 594px, 100vw"
            className="-z-20 object-cover"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(30, 18, 38, 0.72) 0%, rgba(30, 18, 38, 0.9) 100%)",
            }}
          />

          <ol className="flex w-full flex-col items-center gap-[10px]">
            {SCREENING_FUNNEL_TIERS.map((tier) => (
              <li
                key={tier.title}
                className={cn(
                  "flex flex-col items-center gap-[2px] rounded-[14px] px-[18px] py-[15px] text-center shadow-[0_12px_24px_-14px_rgba(0,0,0,0.6)]",
                  tier.widthClass,
                  tier.highlight ? "bg-[#B4965A]" : "bg-white/94"
                )}
              >
                <strong
                  className={cn(
                    "text-[16px] font-bold leading-[1.6]",
                    tier.highlight ? "text-[#150C1B]" : "text-[#34243D]"
                  )}
                >
                  {tier.title}
                </strong>
                <span
                  className={cn(
                    "text-[13.5px] font-normal leading-[1.6]",
                    tier.highlight ? "text-[#150C1B]" : "text-[#4B4452]"
                  )}
                >
                  {tier.subtitle}
                </span>
              </li>
            ))}
          </ol>

          <figcaption className="flex flex-col items-center justify-center gap-[9px] text-center">
            <StatusPill label="Not a live screener" variant="neutral" className="bg-white/92" />
            <p className="text-[13.5px] font-normal leading-[1.6] text-white/80">
              An illustration of method. There&apos;s no search or filter here.
            </p>
          </figcaption>
        </figure>
      </RdContainer>
    </section>
  );
}
