import Image from "next/image";
import { EXCEPTION_ROWS, INTERFACE_PRINCIPLES } from "./data";
import {
  BanRedIcon,
  ControlsAutomationIcon,
  EcoParticipantsIcon,
  InfoCirclePestoIcon,
  RefreshPestoIcon,
  RightsEntitlementsIcon,
  RightsRedistributionIcon,
  RightsRetentionIcon,
  RightsRevocationIcon,
} from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

const DATA_RIGHTS_CARDS = [
  {
    title: "Source entitlements",
    description: "Who may receive this data, under\nwhich agreement?",
    icon: RightsEntitlementsIcon,
  },
  {
    title: "Permitted redistribution",
    description: "May it be passed on, to whom, and\nin what form?",
    icon: RightsRedistributionIcon,
  },
  {
    title: "Retention",
    description: "How long may it be kept, and\nwhere?",
    icon: RightsRetentionIcon,
  },
  {
    title: "Revocation",
    description: "What happens, immediately, when\nrights end?",
    icon: RightsRevocationIcon,
  },
];

export function RightsIdentityAndPrinciplesSections() {
  return (
    <>
      {/* MC-09 DATA RIGHTS AND LICENSING */}
      <section id="data-rights" className="relative overflow-hidden bg-[#150C1B] py-[112px]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src="/images/market-connectivity/data-rights-bg.webp"
            alt="Architectural glass backdrop"
            fill
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgba(21, 12, 27, 0.8) 0%, rgba(21, 12, 27, 0.7) 50%, rgba(21, 12, 27, 0.92) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto flex max-w-[1280px] flex-col items-center gap-[28px] px-5 sm:px-8 lg:px-[40px]">
          <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
            <SectionEyebrow label="Data rights and licensing" dark centered />
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
              Rights travel with the data
            </h2>
            <p className="max-w-[720px] text-[18px] font-normal leading-[1.6] text-white/[0.74]">
              Four questions any connected data would need answered before it moves.
            </p>
          </div>

          <div className="grid w-full gap-[14px] pt-[28px] sm:grid-cols-2 lg:grid-cols-4">
            {DATA_RIGHTS_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col items-start gap-[15.6px] rounded-[18px] border border-white/[0.15] bg-white/[0.07] px-[22px] py-[26px] backdrop-blur-[6px]"
                >
                  <span className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-[23px] bg-[#B4965A]">
                    <Icon className="h-[22px] w-[22px]" />
                  </span>
                  <div className="flex flex-col gap-[6px]">
                    <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
                      {card.title}
                    </h3>
                    <p className="text-[14.5px] font-normal leading-[23.2px] text-white/[0.76]">
                      <LinesText text={card.description} />
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="inline-flex items-center gap-[10px] rounded-full bg-white px-[18px] py-[12px]">
            <BanRedIcon size={20} color="#A1402A" className="shrink-0" />
            <span className="text-[14.5px] font-semibold leading-[1.5] text-[#34243D] sm:text-[15px]">
              No market-data license, feed or provider relationship is implied by this page.
            </span>
          </div>
        </div>
      </section>

      {/* MC-10 IDENTITY, ACCESS AND CONSENT */}
      <section id="identity-access" className="bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[64px]">
            {/* Left Copy + Desk Photo */}
            <div className="flex flex-col gap-[15.2px] pt-[6px]">
              <SectionEyebrow label="Identity, access and consent" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Access is earned in
                <br />
                layers, and it expires
              </h2>
              <p className="pb-[0.6px] pt-[1.6px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                A proposed model: each layer narrows what a connection
                <br className="hidden sm:inline" /> may do. Nothing is granted because of where
                someone
                <br className="hidden sm:inline" /> says they are.
              </p>

              <div className="pt-[12.8px]">
                <div className="relative h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[332.29px]">
                  <Image
                    src="/images/market-connectivity/identity-desk.webp"
                    alt="Hands typing on a laptop on a white desk beside a plant"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Nested Concentric Layers Figure */}
            <div className="flex flex-col gap-[14px]">
              <div className="relative rounded-[22px] bg-[#150C1B] px-[18px] pt-[40px] pb-[18px]">
                <span className="absolute top-[13px] left-[18px] text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#D7C08F]">
                  Organization
                </span>
                <div className="relative rounded-[22px] bg-[#1E1226] px-[18px] pt-[40px] pb-[18px]">
                  <span className="absolute top-[13px] left-[18px] text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#D7C08F]">
                    Tenant
                  </span>
                  <div className="relative rounded-[22px] bg-[#34243D] px-[18px] pt-[40px] pb-[18px]">
                    <span className="absolute top-[13px] left-[18px] text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#E9DBB9]">
                      Principal
                    </span>
                    <div className="relative rounded-[22px] bg-[#4B3757] px-[18px] pt-[40px] pb-[18px]">
                      <span className="absolute top-[13px] left-[18px] text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#E9DBB9]">
                        Role
                      </span>
                      <div className="relative rounded-[22px] bg-[#F5ECD9] px-[18px] pt-[40px] pb-[18px]">
                        <span className="absolute top-[13px] left-[18px] text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#6E5524]">
                          Scoped authorization
                        </span>
                        <div className="flex h-[65.59px] items-center justify-center gap-[8px] rounded-[22px] border-2 border-dashed border-[#B4965A] bg-white">
                          <RefreshPestoIcon className="h-[18px] w-[18px] shrink-0" />
                          <span className="text-[16px] font-bold leading-[1.6] text-[#34243D]">
                            Expiry
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-[8px]">
                <span className="mt-[2px] shrink-0">
                  <InfoCirclePestoIcon size={16} />
                </span>
                <p className="text-[13.5px] font-normal leading-[1.6] text-[#6B6372]">
                  Illustrative model. Implemented controls would need separate verification. No
                  permission is
                  <br className="hidden sm:inline" /> based on location selection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MC-11 TECHNICAL INTERFACE PRINCIPLES */}
      <section id="interface-principles" className="bg-[#FBF9F5] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid overflow-hidden rounded-[26px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
            {/* Left Image Panel */}
            <div className="relative flex min-h-[380px] items-end lg:min-h-[515.91px]">
              <Image
                src="/images/market-connectivity/interface-principles.webp"
                alt="Technical infrastructure cables and optical links"
                fill
                sizes="(max-width: 1024px) 100vw, 570px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0.25) 0%, rgba(21, 12, 27, 0.9) 100%)",
                }}
              />
              <div className="relative z-10 flex w-full flex-col gap-[15.2px] p-[32px] pt-[46px] sm:p-[40px]">
                <SectionEyebrow label="Technical interface principles" dark />
                <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                  Five rules for any
                  <br />
                  interface
                </h2>
                <div className="inline-flex w-fit max-w-full items-center gap-[8px] rounded-[12px] bg-white/[0.95] px-[14px] py-[10.2px]">
                  <BanRedIcon size={18} color="#A1402A" className="shrink-0" />
                  <span className="text-[14px] font-semibold leading-[22.4px] text-[#34243D]">
                    No protocols, SDKs, endpoints or APIs are published
                  </span>
                </div>
              </div>
            </div>

            {/* Right 5 Principles List */}
            <ol className="flex flex-col justify-center gap-[4px] p-[28px] sm:p-[36px]">
              {INTERFACE_PRINCIPLES.map((rule, idx) => (
                <li
                  key={rule.num}
                  className={`flex items-start gap-[18px] px-[4px] py-[16px] ${
                    idx > 0 ? "border-t border-[#E7E1E9]" : ""
                  }`}
                >
                  <span className="w-[38px] shrink-0 text-[28px] font-extrabold leading-none tracking-[-0.03em] text-[#B4965A]">
                    {rule.num}
                  </span>
                  <div className="flex flex-col gap-[2px]">
                    <span className="text-[17px] font-bold leading-[1.6] text-[#1D1722]">
                      {rule.title}
                    </span>
                    <span className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                      {rule.description}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* MC-12 RESILIENCE AND EXCEPTIONS */}
      <section id="exceptions" className="bg-white py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="pb-[20px]">
            <div className="relative flex min-h-[282.36px] items-end overflow-hidden rounded-[24px]">
              <Image
                src="/images/market-connectivity/resilience-forest.webp"
                alt="Fog drifting over a dark pine forest"
                fill
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(21, 12, 27, 0.92) 0%, rgba(21, 12, 27, 0.65) 50%, rgba(21, 12, 27, 0.2) 100%)",
                }}
              />
              <div className="relative z-10 flex flex-col gap-[9.1px] px-[28px] pt-[46px] pb-[40px] sm:px-[40px]">
                <SectionEyebrow label="Operational resilience and exceptions" dark />
                <h2 className="pt-[6px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
                  When the connection goes
                  <br />
                  quiet
                </h2>
                <p className="text-[17px] font-normal leading-[27.2px] text-white/80">
                  Six exceptions, each with a safe response and an owner. No uptime
                  <br className="hidden sm:inline" /> or recovery objectives are promised.
                </p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-[#E7E1E9]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#F7F3F8] text-[12px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#34243D]">
                    <th className="w-[266.33px] px-[20px] py-[14px]">Exception</th>
                    <th className="w-[645.69px] px-[20px] py-[14px]">Safe response</th>
                    <th className="w-[285.98px] px-[20px] py-[14px]">Owner (role)</th>
                  </tr>
                </thead>
                <tbody>
                  {EXCEPTION_ROWS.map((row) => (
                    <tr key={row.label} className="border-t border-[#E7E1E9]">
                      <td className="px-[20px] py-[14.5px]">
                        <StatusPill label={row.label} tone={row.tone} />
                      </td>
                      <td className="px-[20px] py-[16.4px] text-[15px] font-normal leading-[24px] text-[#1D1722]">
                        {row.response}
                      </td>
                      <td className="px-[20px] py-[16.4px] text-[15px] font-semibold leading-[1.6] text-[#6B6372]">
                        {row.owner}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* MC-13 HUMAN AND AUTOMATED CONTROLS */}
      <section className="bg-[#F7F3F8] py-[112px]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-[40px]">
          <div className="grid items-center gap-[48px] lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[64px]">
            {/* Left Hand-Writing Notes Image with Overlay Pill */}
            <div className="relative h-[420px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[536.73px]">
              <Image
                src="/images/market-connectivity/controls-notes.webp"
                alt="A hand writing notes on paper at a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 512px"
                className="object-cover"
              />
              <div className="absolute right-[18px] bottom-[18px] left-[18px] flex items-center gap-[8px] rounded-[12px] bg-[#1E1226]/90 px-[16px] py-[11.6px]">
                <BanRedIcon size={18} color="#F0B9A8" className="shrink-0" />
                <span className="text-[14.5px] font-semibold leading-[1.6] text-white">
                  Not an autonomous trading decision engine
                </span>
              </div>
            </div>

            {/* Right People vs Automation Cards */}
            <div className="flex flex-col gap-[15.1px] pt-[6px]">
              <SectionEyebrow label="Human and automated controls" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Automation flags. People
                <br />
                decide.
              </h2>
              <p className="pb-[0.7px] pt-[1.8px] text-[18px] font-normal leading-[1.6] text-[#6B6372]">
                A proposed split of responsibilities between people and automated
                <br className="hidden sm:inline" /> checks.
              </p>

              <div className="grid gap-[14px] pt-[8.9px] sm:grid-cols-2">
                {/* People Card */}
                <div className="flex flex-col gap-[14px] rounded-[18px] border border-[#E7E1E9] bg-white p-[22px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
                      <EcoParticipantsIcon className="h-[20px] w-[20px]" />
                    </span>
                    <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                      People
                    </h3>
                  </div>
                  <div className="flex flex-col gap-[12px]">
                    <div className="border-l-2 border-[#DDD3E3] pl-[14px]">
                      <div className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                        Approval separation
                      </div>
                      <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                        The person who requests a change
                        <br />
                        doesn&apos;t approve it.
                      </p>
                    </div>
                    <div className="border-l-2 border-[#DDD3E3] pl-[14px]">
                      <div className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                        Exception review
                      </div>
                      <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                        A named owner resolves every
                        <br />
                        exception.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Automation Card */}
                <div className="flex flex-col gap-[14px] rounded-[18px] border border-[#E7E1E9] bg-white p-[22px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="inline-flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] bg-[#B4965A]">
                      <ControlsAutomationIcon className="h-[20px] w-[20px]" />
                    </span>
                    <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                      Automation
                    </h3>
                  </div>
                  <div className="flex flex-col gap-[12px]">
                    <div className="border-l-2 border-[#DDD3E3] pl-[14px]">
                      <div className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                        Reconciliation
                      </div>
                      <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                        Mismatches are flagged for a person
                        <br />
                        to resolve.
                      </p>
                    </div>
                    <div className="border-l-2 border-[#DDD3E3] pl-[14px]">
                      <div className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                        Audit retention
                      </div>
                      <p className="text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                        Events are recorded and kept for
                        <br />
                        review.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
