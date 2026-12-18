import Image from "next/image";
import { AI_GOVERNANCE_RULES, IMAGES } from "./data";
import { RdIcon } from "./icons";
import { RdContainer, RdEyebrow } from "./ui";

export function AiGovernanceSection() {
  return (
    <section className="bg-[#150C1B] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[72px]">
        <div className="flex flex-col gap-[15px] pt-[6.11px]">
          <RdEyebrow tone="dark">AI-assisted research governance</RdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
            AI can assist. It can&apos;t conclude.
          </h2>
          <p className="pt-[1.79px] text-[17px] font-normal leading-[1.6] text-white/72 sm:text-[18px] lg:whitespace-pre-line">
            {
              "Any AI assistance in research should be grounded in sources, reviewed\nby people and fully logged. No generative chat feature is offered or\nimplied here."
            }
          </p>

          <ol className="flex flex-col gap-[10px] pt-[13px]">
            {AI_GOVERNANCE_RULES.map((rule) => (
              <li
                key={rule.number}
                className="flex items-center gap-[16px] rounded-[14px] border border-white/10 bg-white/5 px-[18px] py-[14px]"
              >
                <span className="w-[36px] shrink-0 text-[22px] font-extrabold leading-[1.6] tracking-[-0.03em] text-[#D7C08F]">
                  {rule.number}
                </span>
                <div className="min-w-0">
                  <strong className="block text-[16px] font-bold leading-[1.6] text-white">
                    {rule.title}
                  </strong>
                  <p className="text-[14px] font-normal leading-[22.4px] text-white/75">
                    {rule.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative h-[460px] w-full overflow-hidden rounded-[18px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:h-[670.03px]">
          <Image
            src={`${IMAGES}/ai-analyst.webp`}
            alt="An analyst typing on a laptop at a white desk"
            fill
            sizes="(min-width: 1024px) 508px, 100vw"
            className="object-cover"
          />

          <div className="absolute bottom-[20px] left-[20px] inline-flex items-center gap-[10px] rounded-full bg-[#B4965A] px-[18px] py-[12px] shadow-[0_12px_24px_-10px_rgba(0,0,0,0.5)]">
            <RdIcon name="users" className="h-[18px] w-[18px] shrink-0 text-[#150C1B]" />
            <span className="text-[15px] font-bold leading-[1.6] text-[#150C1B]">
              A person signs off
            </span>
          </div>
        </div>
      </RdContainer>
    </section>
  );
}
