import Image from "next/image";
import { IMAGES, SCOPE_STATES } from "./data";
import { RdContainer, RdEyebrow, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

export function ScopeStatesSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#150C1B] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <Image
        src={`${IMAGES}/scope-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-35"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.9) 0%, rgba(21, 12, 27, 0.82) 100%)",
        }}
      />

      <RdContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <RdEyebrow tone="dark" centered>
            Scope and availability
          </RdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
            Every state has an honest message
          </h2>
          <p className="max-w-[720px] pt-[1.9px] text-[17px] font-normal leading-[1.6] text-white/72 sm:text-[18px] lg:whitespace-pre-line">
            {
              "How the page will speak about capabilities as they change. Only the first state\napplies today."
            }
          </p>
        </div>

        <div className="grid gap-[16px] md:grid-cols-2 lg:grid-cols-3">
          {SCOPE_STATES.map((state) => (
            <article
              key={state.pill}
              className={cn(
                "relative flex min-h-[138.25px] flex-col gap-[12px] rounded-[18px] border p-[24px] backdrop-blur-[8px]",
                state.isCurrent
                  ? "border-[#B4965A] bg-[#B4965A]/14"
                  : "border-white/14 bg-[#150C1B]/55"
              )}
            >
              {state.isCurrent ? (
                <span className="absolute -top-[10px] right-[20px] rounded-full bg-[#B4965A] px-[10px] py-[3px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#150C1B]">
                  Current state
                </span>
              ) : null}

              <StatusPill label={state.pill} variant={state.variant} />

              <p className="text-[15px] font-normal leading-[24px] text-white/75 lg:whitespace-pre-line">
                {state.description}
              </p>
            </article>
          ))}
        </div>
      </RdContainer>
    </section>
  );
}
