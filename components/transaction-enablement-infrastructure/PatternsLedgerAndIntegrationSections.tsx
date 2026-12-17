import Image from "next/image";
import { INTEGRATION_ITEMS, LEDGER_ROWS, PATTERNS } from "./data";
import { IntegrationFeatureIcon, LedgerNoteIcon, PatternDiagram } from "./icons";
import { SectionHeader } from "./ui";

export function PatternsSection() {
  return (
    <section className="bg-[#F7F8F3] border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="06"
          label="Control and orchestration patterns"
          dots={["#34243D", "#B4965A"]}
          title="Four patterns that keep workflows governed"
          lead="Architecture principles — not verified deployed features."
        />

        <div className="pt-[42px]">
          <div className="border-t-[0.8px] border-[#1F2925] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {PATTERNS.map((pattern, idx) => (
              <div
                key={pattern.id}
                className={`pt-[26px] pb-[8px] ${
                  idx === 0 ? "pr-[24px]" : "px-[24px] lg:border-l-[0.8px] lg:border-[#DCDED9]"
                } ${idx > 1 ? "border-t-[0.8px] border-[#DCDED9] lg:border-t-0 mt-[20px] lg:mt-0" : ""}`}
              >
                <PatternDiagram id={pattern.id} />
                <h3 className="pt-[14px] text-[19px] font-medium leading-[31.35px] text-[#1F2925]">
                  {pattern.title}
                </h3>
                <p className="pt-[4px] text-[14.5px] leading-[26.4px] text-[#5F6863]">
                  {pattern.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EvidenceLedgerSection() {
  return (
    <section className="bg-white border-b-[0.8px] border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="07"
          label="Evidence and provenance ledger"
          dots={["#8FA597"]}
          title="What a good evidence record contains"
          lead="A sanitized specimen showing the fields an evidence trail could capture."
        />

        <div className="pt-[42px]">
          <div className="relative bg-white border-[0.8px] border-[#1F2925] overflow-hidden">
            {/* Large Specimen watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none select-none absolute -top-[7px] right-[24px] lg:left-[528.3px] text-[84px] lg:text-[120px] font-extrabold tracking-[0.04em] leading-none text-[#B4965A]/[0.09]"
            >
              SPECIMEN
            </div>

            {/* Header strip */}
            <div className="relative z-10 px-[20px] py-[14px] border-b-[0.8px] border-[#1F2925] flex flex-wrap items-center justify-between gap-[12px]">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#1F2925]">
                Evidence ledger
              </p>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8A6E35]">
                Specimen · synthetic data
              </p>
            </div>

            {/* Specimen table */}
            <div className="relative z-10 overflow-x-auto">
              <table className="w-full min-w-[920px] border-collapse text-left">
                <thead>
                  <tr className="bg-[#F7F8F3] border-b-[0.8px] border-[#DCDED9]">
                    <th className="w-[165.49px] px-[16px] py-[10px] text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#5F6863]">
                      Source ID
                    </th>
                    <th className="w-[236.49px] px-[16px] py-[10px] text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#5F6863]">
                      Event time (UTC)
                    </th>
                    <th className="w-[236.49px] px-[16px] py-[10px] text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#5F6863]">
                      Actor
                    </th>
                    <th className="w-[226.35px] px-[16px] py-[10px] text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#5F6863]">
                      Decision version
                    </th>
                    <th className="w-[154.23px] px-[16px] py-[10px] text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#5F6863]">
                      Status
                    </th>
                    <th className="w-[155.36px] px-[16px] py-[10px] text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#5F6863]">
                      Audit ref
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {LEDGER_ROWS.map((row) => (
                    <tr
                      key={row.auditRef}
                      className="border-b-[0.8px] border-[#DCDED9] h-[49.65px]"
                    >
                      <td className="px-[16px] py-[13px] font-mono text-[13.5px] leading-[20.25px] text-[#1F2925]">
                        {row.sourceId}
                      </td>
                      <td className="px-[16px] py-[13px] font-mono text-[13.5px] leading-[20.25px] text-[#1F2925]">
                        {row.eventTime}
                      </td>
                      <td className="px-[16px] py-[13px] font-mono text-[13.5px] leading-[20.25px] text-[#1F2925]">
                        {row.actor}
                      </td>
                      <td className="px-[16px] py-[13px] font-mono text-[13.5px] leading-[20.25px] text-[#1F2925]">
                        {row.decisionVersion}
                      </td>
                      <td className="px-[16px] py-[13px]">
                        {row.status === "Held" ? (
                          <span className="inline-block px-[8.8px] py-[2.4px] font-mono text-[11.5px] leading-[17.25px] text-[#8A6E35] border-[0.8px] border-[#8A6E35] bg-[#F7F8F3]/[0.94] backdrop-blur-[10px]">
                            Held
                          </span>
                        ) : row.status === "Rejected" ? (
                          <span className="inline-block px-[8.8px] py-[2.4px] font-mono text-[11.5px] leading-[17.25px] text-[#9A3E1C] border-[0.8px] border-[#9A3E1C]">
                            Rejected
                          </span>
                        ) : (
                          <span className="inline-block px-[8.8px] py-[2.4px] font-mono text-[11.5px] leading-[17.25px] text-[#2F5A3F] border-[0.8px] border-[#2F5A3F]">
                            {row.status}
                          </span>
                        )}
                      </td>
                      <td className="px-[16px] py-[13px] font-mono text-[13.5px] leading-[20.25px] text-[#1F2925]">
                        {row.auditRef}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer note */}
            <div className="relative z-10 px-[20px] py-[14px] flex items-center gap-[8px]">
              <LedgerNoteIcon />
              <p className="text-[13px] leading-[21.45px] text-[#8A6E35]">
                Synthetic specimen values. Not real transactions, actors or
                systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IntegrationSection() {
  return (
    <section className="relative overflow-hidden bg-[#08111F] border-b-[0.8px] border-[#08111F] py-[50px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/transaction-enablement-infrastructure/dark-topo-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <SectionHeader
          index="08"
          label="Integration and interoperability"
          theme="dark"
          dots={["#08111F"]}
          title="How systems could connect"
          lead="A gateway concept with format mapping and a fallback path. No deployed APIs are claimed."
        />

        <div className="pt-[42px] grid grid-cols-1 lg:grid-cols-[620.4px_1fr] gap-[40px] lg:gap-[48px] items-center">
          {/* Left architectural diagram */}
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 620.4 453.36"
              fill="none"
              className="w-full max-w-[620.4px] h-auto"
              role="img"
              aria-label="Illustrative integration concept: institutional systems connect through a candidate API gateway concept with format mapping to candidate connectors and a fallback path. Nothing shown is deployed."
            >
              <text
                x="23.87"
                y="24"
                fill="#8F99A6"
                fontSize="11.33"
                fontFamily="Inter, sans-serif"
              >
                CONCEPT ONLY — NO DEPLOYED APIS OR CONNECTORS
              </text>

              {/* Institution system A, B, C */}
              {[
                { label: "Institution system A", y: 59.65 },
                { label: "Institution system B", y: 202.82 },
                { label: "Institution system C", y: 345.99 },
              ].map((item) => (
                <g key={item.label}>
                  <rect
                    x="23.87"
                    y={item.y}
                    width="155.1"
                    height="47.72"
                    stroke="rgba(201, 208, 216, 0.6)"
                    strokeWidth="1.19"
                  />
                  <text
                    x="101.4"
                    y={item.y + 28}
                    textAnchor="middle"
                    fill="#C9D0D8"
                    fontSize="12.53"
                    fontFamily="Inter, sans-serif"
                  >
                    {item.label}
                  </text>
                </g>
              ))}

              {/* Solid routing lines from A, B, C into Gateway */}
              <polyline
                points="178.96,83.51 202.82,83.51 202.82,226.68 226.69,226.68"
                stroke="rgba(201, 208, 216, 0.5)"
                strokeWidth="1.19"
              />
              <line
                x1="178.96"
                y1="226.68"
                x2="226.69"
                y2="226.68"
                stroke="rgba(201, 208, 216, 0.5)"
                strokeWidth="1.19"
              />
              <polyline
                points="178.96,369.85 202.82,369.85 202.82,226.68 226.69,226.68"
                stroke="rgba(201, 208, 216, 0.5)"
                strokeWidth="1.19"
              />

              {/* Central Gateway box */}
              <rect
                x="226.69"
                y="155.1"
                width="167.03"
                height="143.17"
                fill="#111C2E"
                stroke="#B4965A"
                strokeWidth="1.19"
              />
              <text
                x="310.2"
                y="210"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="14.32"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                Gateway
              </text>
              <text
                x="310.2"
                y="231"
                textAnchor="middle"
                fill="#E8D9B5"
                fontSize="12.53"
                fontFamily="Inter, sans-serif"
              >
                concept
              </text>
              <rect
                x="245.78"
                y="252.93"
                width="128.85"
                height="28.63"
                stroke="#B4965A"
                strokeWidth="1.19"
                strokeDasharray="3.58 3.58"
              />
              <text
                x="310.2"
                y="271"
                textAnchor="middle"
                fill="#C9D0D8"
                fontSize="11.93"
                fontFamily="Inter, sans-serif"
              >
                format mapping
              </text>

              {/* Dashed lines from Gateway to Candidate connectors */}
              <polyline
                points="393.71,226.68 417.57,226.68 417.57,83.51 441.44,83.51"
                stroke="#B4965A"
                strokeWidth="1.19"
                strokeDasharray="4.77 4.77"
              />
              <line
                x1="393.71"
                y1="226.68"
                x2="441.44"
                y2="226.68"
                stroke="#B4965A"
                strokeWidth="1.19"
                strokeDasharray="4.77 4.77"
              />
              <polyline
                points="393.71,226.68 417.57,226.68 417.57,369.85 441.44,369.85"
                stroke="#B4965A"
                strokeWidth="1.19"
                strokeDasharray="4.77 4.77"
              />

              {/* Candidate connectors */}
              {[59.65, 202.82, 345.99].map((y, idx) => (
                <g key={idx}>
                  <rect
                    x="441.44"
                    y={y}
                    width="155.1"
                    height="47.72"
                    stroke="#B4965A"
                    strokeWidth="1.19"
                    strokeDasharray="5.97 4.77"
                  />
                  <text
                    x="518.99"
                    y={y + 28}
                    textAnchor="middle"
                    fill="#E8D9B5"
                    fontSize="12.53"
                    fontFamily="Inter, sans-serif"
                  >
                    Candidate connector
                  </text>
                </g>
              ))}

              {/* Fallback path */}
              <line
                x1="310.2"
                y1="298.26"
                x2="310.2"
                y2="398.48"
                stroke="#9A3E1C"
                strokeWidth="1.19"
                strokeDasharray="4.77 4.77"
              />
              <rect
                x="238.62"
                y="398.48"
                width="143.17"
                height="26.25"
                stroke="#9A3E1C"
                strokeWidth="1.19"
                strokeDasharray="4.77 3.58"
              />
              <text
                x="310.2"
                y="416"
                textAnchor="middle"
                fill="#F2B9A0"
                fontSize="12.53"
                fontFamily="Inter, sans-serif"
              >
                fallback: hold &amp; review
              </text>
            </svg>
          </div>

          {/* Right 4-item list */}
          <div className="border-t-[0.8px] border-white/20">
            {INTEGRATION_ITEMS.map((item) => (
              <div
                key={item.id}
                className="py-[16px] border-b-[0.8px] border-white/[0.12] grid grid-cols-[30px_1fr] gap-[12px] items-start"
              >
                <IntegrationFeatureIcon id={item.id} />
                <div>
                  <h3 className="text-[14.5px] font-medium leading-[23.92px] text-white">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[23.92px] text-[#C9D0D8]">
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
