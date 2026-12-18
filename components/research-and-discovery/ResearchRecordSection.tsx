import Image from "next/image";
import { IMAGES } from "./data";
import { RdContainer, RdEyebrow, SpecimenBadge, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

const EVIDENCE_REFS = [
  { id: "EV-014", text: "Example Holdings report, v2" },
  { id: "EV-015", text: "Sample Industries report, v1" },
  { id: "EV-016", text: "Demo Corp. report, v3" },
] as const;

const CHANGE_LOG = [
  { version: "v1.0", note: "First draft by analyst", approved: false },
  { version: "v1.1", note: "Method updated: time zones normalized to UTC", approved: false },
  { version: "v1.1", note: "Reviewed and approved by reviewer", approved: true },
] as const;

export function ResearchRecordSection() {
  return (
    <section className="bg-[#F7F3F8] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <RdContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15.15px] pt-[6.11px]">
            <RdEyebrow>Research record and reproducibility</RdEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"A research note you can\nrerun"}
            </h2>
          </div>

          <p className="pb-[0.69px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "An illustrative research record. Everything on it is specimen data,\nbut the structure shows what makes research reproducible."
            }
          </p>
        </div>

        <div className="relative grid overflow-hidden rounded-[20px] bg-white shadow-[0_40px_80px_-40px_rgba(30,18,38,0.55)] lg:grid-cols-2">
          {/* Center book spine shadow */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 hidden w-[40px] -translate-x-1/2 lg:block"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(52, 36, 61, 0) 0%, rgba(52, 36, 61, 0.09) 45%, rgba(52, 36, 61, 0.14) 50%, rgba(52, 36, 61, 0.09) 55%, rgba(52, 36, 61, 0) 100%)",
            }}
          />

          {/* Left notebook page */}
          <div className="flex flex-col gap-[14px] bg-[#FFFDF8] p-7 sm:px-[44px] sm:py-[40px]">
            <SpecimenBadge label="Specimen record" />

            <h3 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#34243D]">
              Filing timeliness across five fictional issuers
            </h3>

            <dl className="grid gap-[12px] pt-[6px] sm:grid-cols-2">
              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[14px] py-[12px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                  Methodology
                </dt>
                <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  Calendar-day lag, v1.1
                </dd>
              </div>

              <div className="flex flex-col gap-[3.5px] rounded-[12px] border border-[#E7E1E9] bg-white px-[14px] py-[12px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                  Analyst
                </dt>
                <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  Research analyst{" "}
                  <span className="text-[13px] font-medium text-[#6B6372]">(role)</span>
                </dd>
              </div>

              <div className="flex flex-col gap-[3.5px] rounded-[12px] border border-[#E7E1E9] bg-white px-[14px] py-[12px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                  Reviewer
                </dt>
                <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  Senior reviewer{" "}
                  <span className="text-[13px] font-medium text-[#6B6372]">(role)</span>
                </dd>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[14px] py-[12px]">
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                  Status
                </dt>
                <dd>
                  <StatusPill label="Reviewed" variant="green" />
                </dd>
              </div>
            </dl>

            <div className="relative mt-auto h-[156px] w-full overflow-hidden rounded-[12px]">
              <Image
                src={`${IMAGES}/record-banner.webp`}
                alt=""
                fill
                sizes="(min-width: 1024px) 512px, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right notebook page */}
          <div className="flex flex-col gap-[12px] bg-white p-7 sm:px-[44px] sm:py-[40px]">
            <h4 className="text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
              Supporting evidence
            </h4>

            <ul className="flex flex-col gap-[8px]">
              {EVIDENCE_REFS.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center gap-[8px] rounded-[10px] border border-[#E7E1E9] bg-[#FBF9F5] px-[15px] py-[13.5px]"
                >
                  <span className="text-[14.5px] font-bold leading-[1.6] text-[#34243D]">{item.id}</span>
                  <span className="text-[14.5px] font-normal leading-[23.2px] text-[#1D1722]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <h4 className="pt-[14px] text-[13px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
              Change log
            </h4>

            <ol className="relative flex flex-col gap-[12px] pb-[14px] pl-[22px]">
              <span
                aria-hidden
                className="absolute left-[6px] top-[6px] h-[81.57px] w-[2px] bg-[#DDD3E3]"
              />
              {CHANGE_LOG.map((entry, idx) => (
                <li key={idx} className="relative flex items-start gap-[18px]">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-[21px] top-[5px] h-[12px] w-[12px] rounded-[6px] border-2",
                      entry.approved
                        ? "border-[#B4965A] bg-[#B4965A]"
                        : "border-[#34243D] bg-white"
                    )}
                  />
                  <span className="w-[28px] shrink-0 text-[13px] font-bold leading-[1.6] text-[#34243D]">
                    {entry.version}
                  </span>
                  <span className="text-[14.5px] font-normal leading-[23.2px] text-[#1D1722]">
                    {entry.note}
                  </span>
                </li>
              ))}
            </ol>

            <div className="rounded-[12px] bg-[#34243D] px-[16px] py-[13.7px] text-[14.5px] font-normal leading-[23.2px] text-white/85 lg:whitespace-pre-line">
              {
                "Rerunning v1.1 on the same evidence should give the same result. If it\ndoesn't, the log shows why."
              }
            </div>
          </div>
        </div>
      </RdContainer>
    </section>
  );
}
