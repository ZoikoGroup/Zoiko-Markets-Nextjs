import Image from "next/image";
import { ANCHORS, IMAGES, PROVENANCE_STEPS } from "./data";
import { FdContainer, FdEyebrow } from "./ui";
import { cn } from "@/lib/utils";

export function ProvenanceSection() {
  return (
    <section id={ANCHORS.provenance} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="grid items-start gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-[15.3px] pt-[6.11px]">
          <FdEyebrow>Provenance and reproducibility</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"Know where a data point\ncame from, and what\nchanged"}
          </h2>
          <p className="pt-[1.6px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Provenance is a verifiable lineage from an observation back to\nits source, through every transformation, version and review."
            }
          </p>

          <div className="relative mt-[12.7px] h-[300px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[368.36px]">
            <Image
              src={`${IMAGES}/provenance-table.webp`}
              alt="Several people writing notes on paper around a table"
              fill
              sizes="(min-width: 1024px) 546px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="relative flex flex-col gap-[18px] pl-[34px]">
          <span
            aria-hidden
            className="absolute bottom-[50px] left-[11px] top-[14px] w-[3px] rounded-[3px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(221, 211, 227, 1) 0%, rgba(180, 150, 90, 1) 100%)",
            }}
          />

          {PROVENANCE_STEPS.map((step) => (
            <li key={step.eyebrow} className="relative">
              <span
                aria-hidden
                className={cn(
                  "absolute rounded-full border-[3px]",
                  step.isDark
                    ? "-left-[37px] top-[19px] h-[31px] w-[31px] border-[#B4965A] bg-[#B4965A] shadow-[0_0_0_6px_rgba(180,150,90,0.22)]"
                    : "-left-[34px] top-[22px] h-[25px] w-[25px] border-[#34243D] bg-white"
                )}
              />

              <div
                className={cn(
                  "flex flex-col gap-[4px] rounded-[16px] border px-[22px] pt-[24.5px] pb-[20px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]",
                  step.isDark
                    ? "border-[#34243D] bg-[#34243D]"
                    : "border-[#E7E1E9] bg-white"
                )}
              >
                <span
                  className={cn(
                    "text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em]",
                    step.isDark ? "text-[#D7C08F]" : "text-[#7A6230]"
                  )}
                >
                  {step.eyebrow}
                </span>

                <h3
                  className={cn(
                    "pt-[2.09px] text-[18px] font-semibold leading-[1.3] tracking-[-0.02em]",
                    step.isDark ? "text-white" : "text-[#1D1722]"
                  )}
                >
                  {step.title}
                </h3>

                <p
                  className={cn(
                    "text-[14.5px] font-normal leading-[23.2px]",
                    step.isDark ? "text-white/80" : "text-[#4B4452]"
                  )}
                >
                  {step.descriptionPrefix}
                  {step.descriptionAccent ? (
                    <span className="text-[#7A6230]">{step.descriptionAccent}</span>
                  ) : null}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </FdContainer>
    </section>
  );
}
