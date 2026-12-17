import Image from "next/image";
import { IMAGES, MONITORING_STAGES } from "./data";
import { RdIcon } from "./icons";
import { RdContainer, RdEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

export function ChangeMonitoringSection() {
  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[72px]">
        <div className="relative h-[440px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[558.34px]">
          <Image
            src={`${IMAGES}/monitoring-coastline.webp`}
            alt="A coastline and calm sea stretching to the horizon"
            fill
            sizes="(min-width: 1024px) 508px, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(30, 18, 38, 0) 50%, rgba(30, 18, 38, 0.85) 100%)",
            }}
          />
          <p className="absolute inset-x-[24px] bottom-[24px] text-[19px] font-semibold leading-[25.64px] text-white lg:whitespace-pre-line">
            {
              "Watching sources means knowing what changed,\nnot just that something did."
            }
          </p>
        </div>

        <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
          <RdEyebrow>Change monitoring</RdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"From detected change to\nnotification, step by step"}
          </h2>

          <ol className="flex flex-col pt-[12.9px]">
            {MONITORING_STAGES.map((stage, i) => (
              <li
                key={stage.pill}
                className={cn(
                  "grid items-center gap-4 border-b border-[#E7E1E9] py-[20px] sm:min-h-[90.59px] sm:grid-cols-[236px_1fr] sm:gap-0",
                  i === 0 && "border-t"
                )}
              >
                <div>
                  <StatusPill label={stage.pill} variant={stage.variant} size="md" />
                </div>
                <p className="text-[15.5px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-[2px] flex items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] border-l-[3px] border-l-[#B4965A] bg-[#FBF9F5] px-[19px] py-[21px]">
            <RdIcon name="warning" className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#7A6230]" />
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
              {
                "What can be monitored depends on source coverage and rights, which aren't\nconfirmed. There's no alert subscription on this page."
              }
            </p>
          </div>
        </div>
      </RdContainer>
    </section>
  );
}
