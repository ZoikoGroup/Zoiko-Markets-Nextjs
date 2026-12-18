import Image from "next/image";
import {
  GROUP_SUPPORT_POINTS,
  IMG_BASE,
  LIFECYCLE_STAGES,
  OPERATING_SPEED_POINTS,
} from "./data";
import { EyebrowRow, PageContainer } from "./ui";

export function OwnershipModelSplitSection() {
  return (
    <section className="bg-white py-16 lg:py-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow centered>Ownership-to-operating model</EyebrowRow>
            <h2 className="max-w-[900px] text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Centralize what creates leverage. Decentralize what creates speed.
            </h2>
          </div>

          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_120px_minmax(0,1fr)] lg:gap-0">
            {/* Left Split Card: Group-level support */}
            <div
              className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
              style={{
                boxShadow: "0px 10px 30px -18px rgba(52, 36, 61, 0.35)",
              }}
            >
              <div className="relative min-h-[220px] w-full sm:min-h-[322px]">
                <Image
                  src={`${IMG_BASE}/model-group-support.webp`}
                  alt="A bright open-plan office with a grey office chair"
                  fill
                  sizes="(min-width: 1024px) 224px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center gap-[10px] p-[26px]">
                <span className="w-fit rounded-full bg-[#34243D] px-[10px] py-[3.5px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                  Group-level support
                </span>
                <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  Leverage at the center
                </h3>
                <ul className="flex flex-col gap-[7.5px]">
                  {GROUP_SUPPORT_POINTS.map((item) => (
                    <li key={item} className="flex items-center gap-[8px]">
                      <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#F7F3F8] text-[11px] font-extrabold text-[#34243D]">
                        ✓
                      </span>
                      <span className="text-[15px] leading-[24px] text-[#1D1722]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Center dashed bridge */}
            <div className="relative flex items-center justify-center py-2">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 border-t-2 border-dashed border-[#B4965A] lg:block"
              />
              <div className="relative z-10 rounded-[14px] border border-[#E7E1E9] bg-white px-[12px] py-[10px] text-center">
                <span className="text-[11.5px] font-bold uppercase leading-[1.4] tracking-[0.06em] text-[#34243D]">
                  Clear
                  <br />
                  boundary
                </span>
              </div>
            </div>

            {/* Right Split Card: Operating company */}
            <div
              className="grid grid-cols-1 overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
              style={{
                boxShadow: "0px 10px 30px -18px rgba(52, 36, 61, 0.35)",
              }}
            >
              <div className="relative min-h-[220px] w-full sm:min-h-[322px]">
                <Image
                  src={`${IMG_BASE}/model-operating-company.webp`}
                  alt="Two people talking on sofas in a bright lounge"
                  fill
                  sizes="(min-width: 1024px) 224px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center gap-[10px] p-[26px]">
                <span className="w-fit rounded-full bg-[#B4965A] px-[10px] py-[3.5px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#150C1B]">
                  Operating company
                </span>
                <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  Speed in the business
                </h3>
                <ul className="flex flex-col gap-[7.5px]">
                  {OPERATING_SPEED_POINTS.map((item) => (
                    <li key={item} className="flex items-center gap-[8px]">
                      <span className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#F7F3F8] text-[11px] font-extrabold text-[#34243D]">
                        ✓
                      </span>
                      <span className="text-[15px] leading-[24px] text-[#1D1722]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function StageLifecycleSection() {
  return (
    <section className="relative overflow-hidden bg-[#150C1B] py-16 text-white lg:py-[112px]">
      <Image
        src={`${IMG_BASE}/lifecycle-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-[0.4]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.86) 0%, rgba(30, 18, 38, 0.8) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow tone="straw">Stage-aware lifecycle</EyebrowRow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                Six stages, no fixed timetable
              </h2>
            </div>

            <p className="text-[17px] leading-[1.6] text-white/75 sm:text-[18px]">
              An explanatory lifecycle, not a formal pipeline. There’s no
              calendar, guaranteed onboarding length or instant approval.
            </p>
          </div>

          <ol className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {LIFECYCLE_STAGES.map((stage) => (
              <li
                key={stage.number}
                className="flex flex-col items-center rounded-[18px] border border-white/15 bg-white/[0.07] px-[18px] py-[22px] text-center backdrop-blur-[6px]"
              >
                <div className="mb-[10px] flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#B4965A] text-[16px] font-extrabold text-[#150C1B]">
                  {stage.number}
                </div>
                <strong className="whitespace-pre-line text-[16.5px] font-bold leading-[1.4] text-white">
                  {stage.title}
                </strong>
                <span className="mt-[4px] whitespace-pre-line text-[14px] leading-[22.4px] text-white/[0.78]">
                  {stage.description}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
}
