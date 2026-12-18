import Image from "next/image";
import { BENTO_USE_CASES } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow } from "./ui";
import { cn } from "@/lib/utils";

export function UseCasesSection() {
  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="flex flex-col gap-[28px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.1px] text-center">
          <FdEyebrow centered>Representative use cases</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            Where governed financial data could help
          </h2>
        </div>

        <div className="grid gap-[16px] pt-[28px] sm:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-4">
          {BENTO_USE_CASES.map((item) => (
            <article
              key={item.eyebrow}
              className={cn(
                "relative flex items-end overflow-hidden rounded-[18px]",
                item.variant === "featured" && "min-h-[320px] sm:col-span-2 lg:row-span-2",
                item.variant === "compact" && "min-h-[230px]",
                item.variant === "wide" && "min-h-[230px] sm:col-span-2 lg:col-span-4"
              )}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes={
                  item.variant === "wide"
                    ? "(min-width: 1200px) 1200px, 100vw"
                    : item.variant === "featured"
                      ? "(min-width: 1024px) 592px, 100vw"
                      : "(min-width: 1024px) 288px, 50vw"
                }
                className="object-cover"
              />
              <span
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(30, 18, 38, 0.05) 30%, rgba(30, 18, 38, 0.9) 100%)",
                }}
              />

              <div className="relative z-10 flex flex-col gap-[5.2px] p-[22px]">
                <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
                  {item.eyebrow}
                </span>
                <h3
                  className={cn(
                    "font-semibold tracking-[-0.02em] text-white lg:whitespace-pre-line",
                    item.variant === "featured" && "text-[22px] leading-[1.35] sm:text-[24px] sm:leading-[32.39px]",
                    item.variant === "compact" && "text-[17px] leading-[22.94px]",
                    item.variant === "wide" && "text-[20px] leading-[1.35] sm:text-[22px]"
                  )}
                >
                  {item.title}
                </h3>
              </div>
            </article>
          ))}
        </div>

        <p className="flex items-center justify-center gap-[8px] text-center text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
          <FdIcon name="info" className="h-[16px] w-[16px] shrink-0 text-[#D7C08F]" />
          <span>
            Illustrative uses of the approach. No customers, deployments or results are claimed.
          </span>
        </p>
      </FdContainer>
    </section>
  );
}
