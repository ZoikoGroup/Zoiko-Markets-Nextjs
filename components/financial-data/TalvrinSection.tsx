import Image from "next/image";
import { ANCHORS, IMAGES } from "./data";
import { FdEyebrow, StatusPill } from "./ui";

const TALVRIN_STEPS = [
  { label: "Source", hasArrow: false, highlight: false },
  { label: "Structured observation", hasArrow: true, highlight: false },
  { label: "Traceable calculation", hasArrow: true, highlight: false },
  { label: "Insight", hasArrow: true, highlight: true },
] as const;

export function TalvrinSection() {
  return (
    <section id={ANCHORS.talvrin} className="bg-white px-5 pb-[112px] sm:px-8 xl:px-[80px]">
      <div className="relative mx-auto flex min-h-[620.92px] w-full max-w-[1200px] items-center overflow-hidden rounded-[28px] shadow-[0_40px_80px_-40px_rgba(30,18,38,0.7)]">
        <Image
          src={`${IMAGES}/talvrin-city.webp`}
          alt="Black-and-white aerial view of a dense city at night"
          fill
          sizes="(min-width: 1200px) 1200px, 100vw"
          className="object-cover"
        />
        <span
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(30, 18, 38, 0.97) 35%, rgba(30, 18, 38, 0.55) 70%, rgba(30, 18, 38, 0.3) 100%)",
          }}
        />

        <div className="relative z-10 flex max-w-[650px] flex-col gap-[15.1px] px-7 py-12 sm:px-[56px] sm:py-[62px]">
          <FdEyebrow tone="dark" size="lg">
            Talvrin
          </FdEyebrow>

          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] lg:whitespace-pre-line">
            {"How the flagship concept\nuses these ideas"}
          </h2>

          <p className="text-[16px] font-normal leading-[27.2px] text-white/80 sm:text-[17px] lg:whitespace-pre-line">
            {
              "Talvrin is the confirmed flagship concept within Zoiko Markets,\nbeing built around source-linked evidence, traceable calculations\nand monitoring."
            }
          </p>

          <ol className="flex max-w-[540px] flex-wrap items-center gap-x-[18px] gap-y-[10px] py-[12.9px]">
            {TALVRIN_STEPS.map((step) => (
              <li key={step.label} className="relative flex items-center">
                {step.hasArrow ? (
                  <span
                    aria-hidden
                    className="mr-[6px] text-[14px] font-semibold leading-[1.6] text-[#D7C08F]"
                  >
                    →
                  </span>
                ) : null}
                <span
                  className={
                    step.highlight
                      ? "rounded-full border border-[#B4965A] bg-[#B4965A] px-[14px] py-[8.7px] text-[14px] font-semibold leading-[22.4px] text-[#150C1B]"
                      : "rounded-full border border-white/25 bg-white/10 px-[14px] py-[8.7px] text-[14px] font-semibold leading-[22.4px] text-white"
                  }
                >
                  {step.label}
                </span>
              </li>
            ))}
          </ol>

          <div className="flex flex-col gap-[9.1px] border-t border-white/14 pt-[20px]">
            <StatusPill label="Being developed" variant="blue" />
            <p className="text-[16px] font-normal leading-[27.2px] text-white/68 sm:text-[17px] lg:whitespace-pre-line">
              {
                "A trading name, not a separate subsidiary. Not proof of a live\nZoiko Markets data business; no dataset is released."
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
