import Image from "next/image";
import { ANCHORS, LIFECYCLE_STEPS } from "./data";
import { RdContainer, RdEyebrow } from "./ui";
import { cn } from "@/lib/utils";

export function LifecycleSection() {
  return (
    <section id={ANCHORS.lifecycle} className="bg-[#FBF9F5] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="flex flex-col items-center gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <RdEyebrow centered>Research lifecycle</RdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            Seven steps from question to conclusion
          </h2>
          <p className="max-w-[720px] pt-[1.89px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Each step leaves a record, so the conclusion can be traced back to the question that\nstarted it."
            }
          </p>
        </div>

        <ol className="relative flex w-full max-w-[1040px] flex-col gap-[28px]">
          <span
            aria-hidden
            className="absolute bottom-[20px] left-1/2 top-[20px] hidden w-[3px] -translate-x-1/2 border-l-[3px] border-dashed border-[#B4965A] lg:block"
          />

          {LIFECYCLE_STEPS.map((step) => {
            const mediaBlock = (
              <div className="relative h-[240px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[270px]">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
            );

            const copyBlock = (
              <div className="flex flex-col gap-[6.8px]">
                <span
                  aria-hidden
                  className="select-none text-[56px] font-extrabold leading-none tracking-[-0.04em] text-transparent"
                  style={{ WebkitTextStroke: "1.5px #B4965A" }}
                >
                  {step.number}
                </span>
                <h3
                  className={cn(
                    "pt-[1.2px] text-[24px] font-semibold leading-[1.3] tracking-[-0.02em]",
                    step.isFinal ? "text-[#7A6230]" : "text-[#34243D]"
                  )}
                >
                  {step.title}
                </h3>
                <p className="max-w-[416px] text-[16px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
                  {step.description}
                </p>
              </div>
            );

            return (
              <li
                key={step.number}
                className="relative grid items-center gap-6 lg:grid-cols-2 lg:gap-[80px]"
              >
                <span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 z-10 hidden h-[22px] w-[22px] -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-[#E9DBB9] bg-[#34243D] lg:block"
                />

                {step.imageFirst ? (
                  <>
                    <div>{mediaBlock}</div>
                    <div>{copyBlock}</div>
                  </>
                ) : (
                  <>
                    <div className="order-2 lg:order-1">{copyBlock}</div>
                    <div className="order-1 lg:order-2">{mediaBlock}</div>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </RdContainer>
    </section>
  );
}
