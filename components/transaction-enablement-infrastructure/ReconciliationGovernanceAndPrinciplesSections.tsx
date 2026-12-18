import Image from "next/image";
import { DESIGN_PRINCIPLES, GOVERNANCE_ITEMS, RECONCILIATION_LEGEND } from "./data";
import { GovernanceMainIcon, GovernanceRowIcon, PrincipleIcon } from "./icons";
import { SectionHeader } from "./ui";

export function ReconciliationAndRecordsSection() {
  return (
    <section className="bg-white border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 12"
          label="Reconciliation and records"
          dots={["#8FA597"]}
          title="Matching what was confirmed with what was recorded"
          lead="An illustrative view of matching, adjustment and unresolved cases."
        />

        <div className="pt-[42px] grid grid-cols-1 lg:grid-cols-[676.8px_1fr] gap-[36px] lg:gap-[48px] items-center">
          {/* Left reconciliation diagram */}
          <div className="bg-white border-[0.8px] border-[#DCDED9] w-full overflow-x-auto">
            <svg
              viewBox="0 0 676.8 391.14"
              fill="none"
              className="w-full max-w-[676.8px] h-auto"
              role="img"
              aria-label="Illustrative reconciliation: two confirmations match evidence records, one matches after an adjustment, and one remains unresolved for review."
            >
              <text x="39.75" y="44" fill="#5F6863" fontSize="12.98" fontFamily="Inter, sans-serif">
                SOURCE CONFIRMATIONS
              </text>
              <text
                x="637.04"
                y="44"
                textAnchor="end"
                fill="#5F6863"
                fontSize="12.98"
                fontFamily="Inter, sans-serif"
              >
                INTERNAL EVIDENCE
              </text>

              {/* Row 1: Matched */}
              <rect x="39.75" y="68.32" width="207.75" height="46.74" fill="#F7F8F3" stroke="rgba(31,41,37,0.5)" strokeWidth="1.3" />
              <text x="57.93" y="96.5" fill="#1F2925" fontSize="14.28" fontFamily="Inter, sans-serif">
                Confirmation 01
              </text>
              <line x1="247.51" y1="91.69" x2="429.29" y2="91.69" stroke="#2F5A3F" strokeWidth="2.08" />
              <rect x="429.29" y="68.32" width="207.75" height="46.74" fill="#F7F8F3" stroke="#2F5A3F" strokeWidth="1.3" />
              <text x="447.47" y="96.5" fill="#1F2925" fontSize="14.28" fontFamily="Inter, sans-serif">
                Evidence record 01
              </text>

              {/* Row 2: Matched */}
              <rect x="39.75" y="141.03" width="207.75" height="46.74" fill="#F7F8F3" stroke="rgba(31,41,37,0.5)" strokeWidth="1.3" />
              <text x="57.93" y="169.2" fill="#1F2925" fontSize="14.28" fontFamily="Inter, sans-serif">
                Confirmation 02
              </text>
              <line x1="247.51" y1="164.41" x2="429.29" y2="164.41" stroke="#2F5A3F" strokeWidth="2.08" />
              <rect x="429.29" y="141.03" width="207.75" height="46.74" fill="#F7F8F3" stroke="#2F5A3F" strokeWidth="1.3" />
              <text x="447.47" y="169.2" fill="#1F2925" fontSize="14.28" fontFamily="Inter, sans-serif">
                Evidence record 02
              </text>

              {/* Row 3: Adjusted */}
              <rect x="39.75" y="213.75" width="207.75" height="46.74" fill="#F7F8F3" stroke="rgba(31,41,37,0.5)" strokeWidth="1.3" />
              <text x="57.93" y="241.9" fill="#1F2925" fontSize="14.28" fontFamily="Inter, sans-serif">
                Confirmation 03
              </text>
              <line
                x1="247.51"
                y1="237.12"
                x2="429.29"
                y2="237.12"
                stroke="#B4965A"
                strokeWidth="2.08"
                strokeDasharray="7.79 5.19"
              />
              <rect x="429.29" y="213.75" width="207.75" height="46.74" fill="#F7F8F3" stroke="#B4965A" strokeWidth="1.3" />
              <text x="447.47" y="241.9" fill="#1F2925" fontSize="14.28" fontFamily="Inter, sans-serif">
                Adjustment 03
              </text>

              {/* Row 4: Unresolved */}
              <rect x="39.75" y="286.46" width="207.75" height="46.74" fill="#F7F8F3" stroke="rgba(31,41,37,0.5)" strokeWidth="1.3" />
              <text x="57.93" y="314.6" fill="#1F2925" fontSize="14.28" fontFamily="Inter, sans-serif">
                Confirmation 04
              </text>
              <line x1="247.51" y1="309.83" x2="318.93" y2="309.83" stroke="#9A3E1C" strokeWidth="2.08" />
              <text
                x="338.36"
                y="315"
                textAnchor="middle"
                fill="#9A3E1C"
                fontSize="16.88"
                fontFamily="Inter, sans-serif"
              >
                ?
              </text>
              <rect
                x="429.29"
                y="286.46"
                width="207.75"
                height="46.74"
                fill="#FFF8F4"
                stroke="#9A3E1C"
                strokeWidth="1.3"
                strokeDasharray="5.19 3.9"
              />
              <text x="447.47" y="314.6" fill="#1F2925" fontSize="14.28" fontFamily="Inter, sans-serif">
                Unmatched
              </text>

              <text x="39.75" y="376" fill="#8A6E35" fontSize="12.34" fontFamily="Inter, sans-serif">
                SPECIMEN — ILLUSTRATIVE MATCHING ONLY
              </text>
            </svg>
          </div>

          {/* Right legend */}
          <div className="grid grid-cols-1 gap-[12px]">
            {RECONCILIATION_LEGEND.map((item) => (
              <div key={item.label} className="flex items-start gap-[12px]">
                <span
                  className="mt-[5px] w-[14px] h-[14px] shrink-0 border-[1.6px]"
                  style={{ backgroundColor: item.bg, borderColor: item.border }}
                  aria-hidden="true"
                />
                <p className="text-[15px] leading-[24.75px] text-[#1F2925]">
                  <strong className="font-bold">{item.label}</strong>{" "}
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GovernanceBoundariesSection() {
  return (
    <section className="bg-[#08111F] border-b-[0.8px] border-[#34243D] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 13"
          label="Governance and regulated boundaries"
          theme="dark"
          dots={["#34243D"]}
          title="Clear legal-entity accountability"
          lead={
            <span className="text-[#CFC3D3]">
              Controlled product language and licensing review before anything is
              offered.
            </span>
          }
        />

        <div className="pt-[42px] grid grid-cols-1 lg:grid-cols-2 gap-[36px] lg:gap-[40px] items-start">
          {/* Left statement box */}
          <div className="p-[30px] border-[0.8px] border-[#B4965A]/55">
            <div className="pb-[14px]">
              <GovernanceMainIcon />
            </div>
            <p className="text-[22px] leading-[31.9px] font-normal text-white">
              No execution, settlement, clearing, custody, trading or licensed
              service is asserted on this page. Regulated activity sits with an
              appropriately authorized legal entity, and is disclosed only after
              licensing review.
            </p>
          </div>

          {/* Right 4-row accountability list */}
          <div className="border-t-[0.8px] border-white/25">
            {GOVERNANCE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="py-[16px] border-b-[0.8px] border-white/[0.14] grid grid-cols-[20px_1fr] gap-[12px] items-start"
              >
                <GovernanceRowIcon id={item.id} className="w-5 h-5 mt-[2px]" />
                <div>
                  <h3 className="text-[15px] font-medium leading-[24.75px] text-white">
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

export function DesignPrinciplesSection() {
  return (
    <section className="bg-[#F7F8F3] border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="§ 14"
          label="Security, privacy and resilience"
          dots={["#34243D", "#B4965A", "#08111F"]}
          title="Design principles"
          lead="How a transaction-enablement layer should be built to be trusted."
        />

        <div className="pt-[42px] grid grid-cols-1 lg:grid-cols-[511.2px_1fr] gap-[32px] lg:gap-[40px] items-stretch">
          {/* Left security visual */}
          <div className="relative min-h-[340px] lg:h-[472.8px] overflow-hidden">
            <Image
              src="/images/transaction-enablement-infrastructure/principles-security.webp"
              alt="Abstract digital security visual"
              fill
              sizes="(max-width: 1024px) 100vw, 512px"
              className="object-cover"
            />
          </div>

          {/* Right 2x3 hairline white grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-[#DCDED9] border-[0.8px] border-[#DCDED9]">
            {DESIGN_PRINCIPLES.map((item) => (
              <div key={item.id} className="bg-white p-[22px] flex flex-col">
                <PrincipleIcon id={item.id} />
                <h3 className="pt-[10px] text-[16px] font-medium leading-[26.4px] text-[#1F2925]">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[26.4px] text-[#5F6863]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
