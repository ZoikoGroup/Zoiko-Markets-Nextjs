import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  ADOPTION_STEPS,
  COMMERCIAL_DATA_BOUNDARIES,
  EXAMPLE_SCENARIOS,
  RIGHTS_MATRIX_ROWS,
  SSI_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function CentralizedDecentralizedRightsSection() {
  return (
    <section
      id="who-decides"
      aria-labelledby="rt-h"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[13px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow centered>
              Centralized and decentralized rights
            </EyebrowRow>
            <h2
              id="rt-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Who decides what
            </h2>
            <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
              Shared capabilities are optional and fit-reviewed. They never
              quietly move product, customer or data ownership.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[14px] pt-[30px] md:grid-cols-2">
            <div className="relative flex h-[190px] items-end overflow-hidden rounded-[22px]">
              <Image
                src={SSI_ASSETS.rightsHolding}
                alt="Holding company"
                fill
                sizes="(max-width: 768px) 100vw, 593px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(52, 36, 61, 0.95) 0%, rgba(52, 36, 61, 0.45) 100%)",
                }}
              />
              <div className="relative z-10 flex flex-col gap-[2px] px-[28px] py-[24px]">
                <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#E9DBB9]">
                  Holding company
                </span>
                <strong className="text-[26px] font-bold leading-[1.3] tracking-[-0.02em] text-white sm:text-[28px]">
                  Centralize leverage
                </strong>
                <span className="text-[15px] leading-[24px] text-white/85">
                  Standards, guardrails and common risks
                </span>
              </div>
            </div>

            <div className="relative flex h-[190px] items-end justify-end overflow-hidden rounded-[22px]">
              <Image
                src={SSI_ASSETS.rightsOperating}
                alt="Operating company"
                fill
                sizes="(max-width: 768px) 100vw, 593px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(270deg, rgba(122, 98, 48, 0.92) 0%, rgba(180, 150, 90, 0.35) 100%)",
                }}
              />
              <div className="relative z-10 flex flex-col items-end gap-[2px] px-[28px] py-[24px] text-right">
                <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-white/85">
                  Operating company
                </span>
                <strong className="text-[26px] font-bold leading-[1.3] tracking-[-0.02em] text-white sm:text-[28px]">
                  Decentralize speed
                </strong>
                <em className="text-[15px] not-italic leading-[24px] text-white/85">
                  Customers, products and execution
                </em>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-[20px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E7E1E9] bg-white">
                  <th className="w-[20%] px-[18px] py-[14px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Capability
                  </th>
                  <th className="w-[25%] px-[18px] py-[14px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#34243D]">
                    Holding company
                  </th>
                  <th className="w-[31%] px-[18px] py-[14px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                    Operating company
                  </th>
                  <th className="w-[24%] px-[18px] py-[14px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Evidence needed
                  </th>
                </tr>
              </thead>
              <tbody>
                {RIGHTS_MATRIX_ROWS.map((row) => (
                  <tr
                    key={row.capability}
                    className="border-t border-[#E7E1E9]"
                  >
                    <th className="whitespace-pre-line px-[18px] py-[18px] text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                      {row.capability}
                    </th>
                    <td className="bg-[#34243D]/4 px-[18px] py-[16px] text-[15px] leading-[24px] text-[#1D1722]">
                      {row.holding}
                    </td>
                    <td className="bg-[#B4965A]/7 px-[18px] py-[16px] text-[15px] leading-[24px] text-[#1D1722]">
                      {row.operating}
                    </td>
                    <td className="px-[18px] py-[16px] text-[14px] leading-[22.4px] text-[#6B6372]">
                      {row.evidence}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pt-[4px] text-center text-[14px] italic leading-[1.6] text-[#6B6372]">
            Operating Autonomy has its own page, which is in preparation.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}

export function AdoptionPathSection() {
  return (
    <section
      aria-labelledby="pt-h"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={SSI_ASSETS.adoptionBg}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.85) 0%, rgba(30, 18, 38, 0.70) 100%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[22px]">
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow tone="straw" centered>
            Shared adoption decision path
          </EyebrowRow>
          <h2
            id="pt-h"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            Opt in, step by step
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/75">
            A proposed sequence, not a live onboarding programme. There&apos;s
            no self-service workflow or timeline.
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-[12px] pt-[12px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {ADOPTION_STEPS.map((item, index) => (
            <li
              key={item.step}
              className={cn(
                "relative flex flex-col gap-[3px] rounded-[18px] border bg-white/7 px-[18px] py-[22px] backdrop-blur-[6px]",
                item.highlighted ? "border-[#D7C08F]" : "border-white/15"
              )}
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden h-[2px] w-[12px] bg-[#D7C08F] lg:absolute lg:-left-[12px] lg:top-[39px] lg:block"
                />
              )}
              <span className="mb-[5px] flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#B4965A] text-[16px] font-extrabold text-[#150C1B]">
                {item.step}
              </span>
              <strong className="text-[17px] font-bold leading-[1.6] text-white">
                {item.title}
              </strong>
              <em className="text-[14px] not-italic leading-[22.4px] text-white/72">
                {item.description}
              </em>
            </li>
          ))}
        </ol>

        <div className="flex items-center justify-center gap-[10px] pt-[4px] text-center">
          <SvgIcon src={SSI_ASSETS.adoptionExit} size={20} />
          <p className="text-[15px] font-medium leading-[1.6] text-white">
            Any step can end with “not a fit”. Discontinuing always has a
            responsible fallback.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}

export function CommercialBoundariesSection() {
  return (
    <section aria-labelledby="bd-h" className="bg-white py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.2fr_0.8fr] lg:gap-[64px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Commercial and data boundaries</EyebrowRow>
            <h2
              id="bd-h"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Five questions asked before anything is shared
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              No economic or legal terms are published. These are the questions
              any arrangement would need to answer.
            </p>

            <ul className="grid grid-cols-1 gap-[12px] pt-[7px] sm:grid-cols-2">
              {COMMERCIAL_DATA_BOUNDARIES.map((item) => (
                <li
                  key={item.title}
                  className={cn(
                    "flex items-start gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-white p-[18px]",
                    item.spanTwo && "sm:col-span-2"
                  )}
                >
                  <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#F7F3F8]">
                    <SvgIcon src={item.icon} size={22} />
                  </span>
                  <div className="flex flex-col gap-[1px]">
                    <strong className="text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
                      {item.title}
                    </strong>
                    <span className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex min-h-[380px] items-end overflow-hidden rounded-[18px] p-[18px] lg:min-h-[582px]">
            <Image
              src={SSI_ASSETS.boundariesPhoto}
              alt="Data separation and access governance"
              fill
              sizes="(max-width: 1024px) 100vw, 454px"
              className="object-cover"
            />
            <div className="relative z-10 flex w-full items-start gap-[12px] rounded-[16px] bg-white/95 p-[18px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
              <span className="mt-[2px] shrink-0">
                <SvgIcon src={SSI_ASSETS.boundaryLock} size={24} />
              </span>
              <p className="text-[15.5px] font-semibold leading-[24.8px] text-[#1D1722]">
                Shared infrastructure doesn’t automatically grant access to
                another business’s or customer’s data.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function ExampleScenariosSection() {
  return (
    <section aria-labelledby="ex-h" className="bg-[#F7F3F8] py-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Example scenarios</EyebrowRow>
              <h2
                id="ex-h"
                className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
              >
                What reuse could look like
              </h2>
            </div>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Three made-up scenarios. No real company, customer or metric is
              shown.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-[16px] lg:grid-cols-3">
            {EXAMPLE_SCENARIOS.map((item) => (
              <li
                key={item.title}
                className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[200px] w-full">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 389px"
                    className="object-cover"
                  />
                  <span className="absolute left-[14px] top-[14px] z-10 inline-flex items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px] text-[12.5px] font-bold tracking-[0.02em] text-[#150C1B]">
                    <span
                      aria-hidden="true"
                      className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold text-[#E9DBB9]"
                    >
                      !
                    </span>
                    <span>Synthetic example</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-[12px] p-[22px]">
                  <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                    {item.title}
                  </h3>

                  <dl className="flex flex-col gap-[10px]">
                    <div className="flex flex-col gap-[2px] rounded-[12px] bg-[#FBF9F5] px-[14px] py-[12px]">
                      <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#34243D]">
                        Shared
                      </dt>
                      <dd className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                        {item.shared}
                      </dd>
                    </div>

                    <div className="flex flex-col gap-[2px] rounded-[12px] bg-[#B4965A]/12 px-[14px] py-[12px]">
                      <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                        Stays local
                      </dt>
                      <dd className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                        {item.staysLocal}
                      </dd>
                    </div>
                  </dl>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}
