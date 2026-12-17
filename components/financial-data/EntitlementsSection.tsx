import Image from "next/image";
import { ANCHORS, ENTITLEMENT_ROWS, IMAGES } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow } from "./ui";

export function EntitlementsSection() {
  return (
    <section
      id={ANCHORS.entitlements}
      className="relative isolate overflow-hidden bg-[#150C1B] px-5 py-[112px] sm:px-8 xl:px-[80px]"
    >
      <Image
        src={`${IMAGES}/entitlements-bg.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover opacity-30"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.85) 0%, rgba(21, 12, 27, 0.95) 100%)",
        }}
      />

      <FdContainer className="flex flex-col items-center gap-[28px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <FdEyebrow tone="dark" centered>
            Data rights
          </FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
            Licensing, rights and entitlements
          </h2>
          <p className="max-w-[760px] pt-[1.89px] text-[17px] font-normal leading-[1.6] text-white/75 sm:text-[18px] lg:whitespace-pre-line">
            {
              "Availability of an example does not grant access, commercial redistribution rights or\na feed subscription."
            }
          </p>
        </div>

        <div className="w-full max-w-[960px] overflow-hidden rounded-[20px] border border-white/15 bg-white/5 pt-[28px] backdrop-blur-[8px]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="bg-white/5">
                  <th className="w-[19.5%] px-[20px] py-[15.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#D7C08F]">
                    Use
                  </th>
                  <th className="w-[43.6%] px-[20px] py-[15.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#D7C08F]">
                    Depends on
                  </th>
                  <th className="w-[36.9%] px-[20px] py-[15.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#D7C08F]">
                    Default without an agreement
                  </th>
                </tr>
              </thead>
              <tbody>
                {ENTITLEMENT_ROWS.map((row) => (
                  <tr key={row.use} className="border-t border-white/10">
                    <td className="px-[20px] py-[21.5px] text-[15px] font-semibold leading-[1.6] text-white">
                      {row.use}
                    </td>
                    <td className="px-[20px] py-[21.5px] text-[15px] font-normal leading-[24px] text-white/75">
                      {row.dependsOn}
                    </td>
                    <td className="px-[20px] py-[18.5px]">
                      <span className="inline-flex items-center gap-[7px] rounded-full border border-dashed border-white/50 px-[11px] py-[4px] text-[13px] font-semibold leading-[1.6] text-white">
                        <span
                          aria-hidden
                          className="h-[8px] w-[8px] shrink-0 rounded-[4px] border-2 border-white"
                        />
                        <span>{row.defaultState}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="flex items-start justify-center gap-[8px] text-center text-[14px] font-normal leading-[22.4px] text-white/72">
          <FdIcon name="info" className="mt-[3px] h-[16px] w-[16px] shrink-0 text-[#D7C08F]" />
          <span>
            Licenses aren&apos;t automatically transferable. Entitlements are enforced server-side; choosing a market in an interface never grants access.
          </span>
        </p>
      </FdContainer>
    </section>
  );
}
