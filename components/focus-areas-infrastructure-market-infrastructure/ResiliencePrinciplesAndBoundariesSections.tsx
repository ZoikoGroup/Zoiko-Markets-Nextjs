import Image from "next/image";
import {
  CONTROL_GOVERNANCE_ITEMS,
  DATA_RIGHTS_ITEMS,
  OPERATING_PRINCIPLE_ITEMS,
  RESILIENCE_MODES,
} from "./data";
import {
  DataRightIcon,
  PrincipleSmallIcon,
  ResilienceIcon,
} from "./icons";
import { SectionBandHeader } from "./ui";

export function ResilienceSection() {
  return (
    <section className="bg-[#08111F] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="10"
          title="Resilience and exception model"
          subtitle="What could go wrong, and how a well-designed layer should respond."
          tag="Illustrative"
          theme="dark"
        />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#B4965A]">
                <th className="w-[258.72px] px-[18px] py-[16px] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B4965A]">
                  Failure mode
                </th>
                <th className="w-[371.56px] px-[18px] py-[16px] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B4965A]">
                  What it looks like
                </th>
                <th className="px-[18px] py-[16px] text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B4965A]">
                  Design response
                </th>
              </tr>
            </thead>
            <tbody>
              {RESILIENCE_MODES.map((row) => (
                <tr key={row.mode} className="border-b border-white/[0.12]">
                  <td className="px-[18px] py-[15px] text-[15px] font-medium text-white">
                    <div className="flex items-center gap-[10px]">
                      <ResilienceIcon mode={row.mode} />
                      <span>{row.mode}</span>
                    </div>
                  </td>
                  <td className="px-[18px] py-[15px] text-[15px] leading-[24px] text-[#C9D0D8]">
                    {row.looksLike}
                  </td>
                  <td className="px-[18px] py-[15px] text-[15px] leading-[24px] text-[#C9D0D8]">
                    {row.response}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

export function ControlAndOperatingPrinciplesSection() {
  return (
    <section className="bg-[#F7F8F3] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="11"
          title="Control, governance and operating principles"
          subtitle="How infrastructure stays accountable — and how it should behave."
          tag="Principles"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px] lg:gap-[48px]">
          {/* Left: Control and governance */}
          <div>
            <h3 className="text-[20px] font-medium text-[#1F2925] pb-[14px] border-b border-[#1F2925]">
              Control and governance
            </h3>
            <ul>
              {CONTROL_GOVERNANCE_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="py-[14px] border-b border-[#DCDED9] flex items-start gap-[12px]"
                >
                  <div className="pt-[2px]">
                    <PrincipleSmallIcon title={item.title} />
                  </div>
                  <div>
                    <p className="text-[15px] font-medium text-[#1F2925]">
                      {item.title}
                    </p>
                    <p className="text-[14.5px] text-[#5F6863]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Operating principles */}
          <div>
            <h3 className="text-[20px] font-medium text-[#1F2925] pb-[14px] border-b border-[#1F2925]">
              Operating principles
            </h3>
            <ul>
              {OPERATING_PRINCIPLE_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="py-[14px] border-b border-[#DCDED9] flex items-start gap-[12px]"
                >
                  <div className="pt-[2px]">
                    <PrincipleSmallIcon title={item.title} />
                  </div>
                  <div>
                    <p className="text-[15px] font-medium text-[#1F2925]">
                      {item.title}
                    </p>
                    <p className="text-[14.5px] text-[#5F6863]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function RegulatoryBoundariesAndDataRightsSection() {
  return (
    <section className="bg-[#08111F] border-b border-[#34243D] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="12"
          title="Regulatory boundaries and data rights"
          subtitle="Infrastructure isn’t automatically a regulated exchange or broker service — and data comes with rights."
          tag="Boundary"
          theme="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px] lg:gap-[40px] items-start">
          {/* Left: Statement + Law books photo */}
          <div className="flex flex-col gap-[20px]">
            <div className="p-[30px] border border-[#B4965A]/55 flex flex-col gap-[12px]">
              <svg viewBox="0 0 28 28" fill="none" className="w-7 h-7" aria-hidden="true">
                <path
                  d="M14 4.66602V8.16602M14 8.16602V23.3327M14 8.16602H8.16667M14 8.16602H19.8333M14 23.3327H5.83333M14 23.3327H22.1667M8.16667 8.16602L4.66667 16.3327H11.6667L8.16667 8.16602ZM19.8333 8.16602L16.3333 16.3327H23.3333L19.8333 8.16602Z"
                  stroke="#B4965A"
                  strokeWidth="1.86667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="text-[22px] leading-[31.89px] tracking-[-0.015em] text-white">
                Market infrastructure as a portfolio focus is not,
                <br className="hidden lg:inline" /> by itself, a regulated
                exchange, broker, custody,
                <br className="hidden lg:inline" /> clearing or settlement
                service. Any regulated
                <br className="hidden lg:inline" /> activity would sit with an
                appropriately authorized
                <br className="hidden lg:inline" /> entity and be separately
                disclosed.
              </p>
            </div>

            <div className="relative h-[200px] overflow-hidden">
              <Image
                src="/images/focus-areas-infrastructure-market-infrastructure/reg-books.webp"
                alt="Law books on a shelf"
                fill
                sizes="(max-width: 1024px) 100vw, 568px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: 5 data rights rows */}
          <div className="border-t border-white/25">
            {DATA_RIGHTS_ITEMS.map((item) => (
              <div
                key={item.title}
                className="py-[16px] border-b border-white/[0.14] flex items-start gap-[12px]"
              >
                <div className="pt-[2px]">
                  <DataRightIcon title={item.title} />
                </div>
                <div>
                  <h3 className="text-[15px] font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[24.75px] text-[#D9CFDC]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
