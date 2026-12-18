import Image from "next/image";
import { IMAGES } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow, StatusPill } from "./ui";

const SOURCE_IDENTIFIERS = [
  { code: "EX-ID 000123", meta: "Scheme v1", dashed: false },
  { code: "EXH", meta: "Venue code", dashed: false },
  { code: "Example Hldgs Ltd", meta: "Name only", dashed: true },
] as const;

export function IdentityResolutionSection() {
  return (
    <section className="bg-[#1E1226] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="grid items-center gap-12 lg:min-h-[601.25px] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-[64px]">
        <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
          <FdEyebrow tone="dark">Identity mapping</FdEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px] lg:whitespace-pre-line">
            {"Same name, same entity? Not\nalways."}
          </h2>
          <p className="pt-[1.7px] text-[17px] font-normal leading-[1.6] text-white/72 sm:text-[18px] lg:whitespace-pre-line">
            {
              "Issuer, instrument and venue identifiers differ by scheme, jurisdiction and\nrevision. When a match is uncertain, the safe answer is to stop and ask a\nperson."
            }
          </p>

          {/* Synthetic identity mapping example */}
          <div className="grid items-center gap-[12px] pt-[16.9px] md:grid-cols-[minmax(0,1fr)_60px_minmax(0,1.2fr)]">
            <ul className="flex flex-col gap-[10px]">
              {SOURCE_IDENTIFIERS.map((id) => (
                <li
                  key={id.code}
                  className={
                    id.dashed
                      ? "flex items-center justify-between gap-2 rounded-[12px] border border-dashed border-[#D7C08F]/60 bg-white/7 px-[14px] py-[12px]"
                      : "flex items-center justify-between gap-2 rounded-[12px] border border-white/15 bg-white/7 px-[14px] py-[12px]"
                  }
                >
                  <code className="font-sans text-[14px] font-bold leading-[1.6] text-white">
                    {id.code}
                  </code>
                  <span className="text-[12px] font-normal leading-[1.6] text-white/60">
                    {id.meta}
                  </span>
                </li>
              ))}
            </ul>

            {/* Crossing gold lines */}
            <div
              aria-hidden
              className="mx-auto hidden h-[120px] w-full opacity-80 md:block"
              style={{
                backgroundImage:
                  "linear-gradient(117deg, rgba(180, 150, 90, 0) 47%, rgba(180, 150, 90, 1) 48%, rgba(180, 150, 90, 1) 52%, rgba(180, 150, 90, 0) 53%), linear-gradient(63deg, rgba(215, 192, 143, 0) 47%, rgba(215, 192, 143, 1) 48%, rgba(215, 192, 143, 1) 52%, rgba(215, 192, 143, 0) 53%)",
              }}
            />

            <div className="flex flex-col gap-[12px]">
              <div className="flex flex-col gap-[5.6px] rounded-[14px] bg-white p-[16px]">
                <StatusPill label="Linked" variant="green" />
                <strong className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                  Example Holdings
                </strong>
                <p className="text-[13.5px] font-normal leading-[1.6] text-[#4B4452]">
                  2 identifiers, scheme and revision recorded
                </p>
              </div>

              <div className="flex flex-col gap-[4.6px] rounded-[14px] border border-dashed border-[#B4965A] bg-[#B4965A]/14 p-[16px]">
                <StatusPill label="Do not merge" variant="amber" />
                <strong className="text-[16px] font-bold leading-[1.6] text-white">
                  Possible match
                </strong>
                <p className="text-[13.5px] font-normal leading-[1.6] text-white/75 lg:whitespace-pre-line">
                  {"Name only, different jurisdiction: sent for\nhuman resolution"}
                </p>
              </div>
            </div>
          </div>

          <p className="flex items-center gap-[8px] pt-[12.9px] text-[14px] font-normal leading-[22.4px] text-white/72">
            <FdIcon name="info" className="h-[16px] w-[16px] shrink-0 text-[#D7C08F]" />
            <span>Synthetic identifiers. No real securities are shown.</span>
          </p>
        </div>

        <div className="relative h-[420px] w-full overflow-hidden rounded-[18px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] lg:h-[601.25px]">
          <Image
            src={`${IMAGES}/identity-map.webp`}
            alt="Several hands pointing at places on a large paper map"
            fill
            sizes="(min-width: 1024px) 454px, 100vw"
            className="object-cover"
          />
        </div>
      </FdContainer>
    </section>
  );
}
