import Image from "next/image";
import { IMAGES, WORKFLOW_HANDOFFS } from "./data";
import { RdContainer, RdEyebrow } from "./ui";
import { cn } from "@/lib/utils";

export function WorkflowHandoffSection() {
  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15.15px] pt-[6.11px]">
            <RdEyebrow>Workflow and handoff</RdEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Three roles, three clear\nresponsibilities"}
            </h2>
          </div>

          <p className="pb-[0.69px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "An illustrative approval flow, not a production portal. Each handoff\nnames who is accountable."
            }
          </p>
        </div>

        <div className="grid items-stretch gap-[24px] lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className="relative min-h-[280px] w-full overflow-hidden rounded-[18px] lg:h-[374.69px]">
            <Image
              src={`${IMAGES}/workflow-team.webp`}
              alt="A team talking around desks in an open office"
              fill
              sizes="(min-width: 1024px) 470px, 100vw"
              className="object-cover"
            />
          </div>

          <ol className="flex flex-col gap-[14px]">
            {WORKFLOW_HANDOFFS.map((item, idx) => (
              <li
                key={item.role}
                className="relative flex flex-col items-start gap-4 rounded-[16px] border border-[#E7E1E9] bg-white px-[22px] py-[19.5px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] sm:flex-row sm:items-center sm:gap-[18px]"
              >
                {idx > 0 ? (
                  <span
                    aria-hidden
                    className="absolute -top-[14px] left-[87px] hidden h-[14px] w-[2px] bg-[#B4965A] sm:block"
                  />
                ) : null}

                <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#34243D] px-[14px] py-[7.5px] text-[14px] font-bold leading-[1.6] text-[#E9DBB9]">
                  {item.role}
                </span>

                <div className={cn("min-w-0 flex-1", item.contentPaddingClass)}>
                  <strong className="block text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                    {item.title}
                  </strong>
                  <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
                    {item.description}
                  </p>
                </div>

                <span
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-full px-[10px] py-[6px] text-[12.5px] font-semibold leading-[1.6]",
                    item.badgeStyle === "green"
                      ? "border border-[#C5E5D2] bg-[#E3F3EA] text-[#1F6A43]"
                      : "border border-dashed border-[#B4965A] text-[#7A6230]"
                  )}
                >
                  {item.badge}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </RdContainer>
    </section>
  );
}
