import Image from "next/image";
import Link from "next/link";
import { AUDIENCE_PATHWAYS } from "./data";
import { RdIcon } from "./icons";
import { RdContainer, RdEyebrow } from "./ui";
import { cn } from "@/lib/utils";

export function AudiencePathwaysSection() {
  return (
    <section className="bg-white px-5 py-[96px] sm:px-8 xl:px-[80px]">
      <RdContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15.15px] pt-[6.11px]">
            <RdEyebrow>Choose your path</RdEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Four ways into research and\ndiscovery"}
            </h2>
          </div>

          <p className="pb-[0.69px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {"Each path jumps to the part of the page that answers its main\nquestion."}
          </p>
        </div>

        <div className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_PATHWAYS.map((card) => (
            <Link
              key={card.audience}
              href={card.href}
              className="group relative flex h-[400px] flex-col justify-end gap-[10px] overflow-hidden rounded-[18px] p-[24px]"
            >
              <Image
                src={card.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 288px, (min-width: 640px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(30, 18, 38, 0.1) 25%, rgba(30, 18, 38, 0.94) 80%)",
                }}
              />

              <span className="relative text-[12px] font-bold uppercase leading-[1.6] tracking-[0.14em] text-[#D7C08F]">
                {card.audience}
              </span>
              <strong className="relative text-[19px] font-semibold leading-[25.64px] text-white lg:whitespace-pre-line">
                {card.question}
              </strong>
              <span
                className={cn(
                  "relative mt-[6px] inline-flex items-center gap-[12px] rounded-full border border-white/30 bg-white/14 px-[15px] py-[8px] text-[14px] font-semibold leading-[22.4px] text-white backdrop-blur-sm transition-colors group-hover:border-[#D7C08F]/60 group-hover:bg-white/20",
                  card.multilinePill ? "w-full justify-between" : "w-fit max-w-full"
                )}
              >
                <span className={card.multilinePill ? "whitespace-pre-line text-left" : undefined}>
                  {card.pillLabel}
                </span>
                <RdIcon name="arrowRight" className="h-[16px] w-[16px] shrink-0 text-white" />
              </span>
            </Link>
          ))}
        </div>
      </RdContainer>
    </section>
  );
}
