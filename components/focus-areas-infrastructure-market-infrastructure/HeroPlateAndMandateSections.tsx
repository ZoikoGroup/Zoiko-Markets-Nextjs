import Image from "next/image";
import Link from "next/link";
import { MANDATE_ITEMS } from "./data";
import { SectionBandHeader } from "./ui";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#F7F8F3] border-b border-[#DCDED9] py-[56px]">
      {/* Subtle topographic contour lines matching Figma #F7F8F3 canvas */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
        viewBox="0 0 1440 601"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#E2E5DC" strokeWidth="1">
          <path d="M-80 120C140 40 310 190 520 110C730 30 920 210 1180 120C1340 65 1440 130 1540 90" />
          <path d="M-80 190C160 100 330 260 560 170C790 80 940 270 1210 175C1370 118 1450 190 1540 150" />
          <path d="M-80 270C170 175 340 340 590 245C820 155 980 345 1250 245C1400 190 1460 260 1540 220" />
          <path d="M-80 355C180 255 360 420 620 325C860 235 1020 420 1280 320C1420 265 1480 330 1540 295" />
          <path d="M-80 445C200 345 390 510 660 410C900 320 1060 500 1320 400C1450 350 1490 410 1540 380" />
          <path d="M-80 540C220 440 420 595 690 500C930 415 1100 580 1360 485C1470 445 1510 500 1540 475" />
          <ellipse cx="260" cy="430" rx="190" ry="110" />
          <ellipse cx="260" cy="430" rx="135" ry="74" />
          <ellipse cx="260" cy="430" rx="82" ry="44" />
          <ellipse cx="1090" cy="145" rx="220" ry="125" />
          <ellipse cx="1090" cy="145" rx="160" ry="88" />
          <ellipse cx="1090" cy="145" rx="100" ry="52" />
          <ellipse cx="1210" cy="470" rx="175" ry="98" />
          <ellipse cx="1210" cy="470" rx="115" ry="62" />
        </g>
      </svg>
      <div className="relative z-10 max-w-[1240px] mx-auto px-6 lg:px-[32px]">
        <div className="grid grid-cols-1 lg:grid-cols-[7fr_5fr] gap-[40px] lg:gap-[48px] items-center">
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.18em] uppercase text-[#8A6E35]">
              Focus areas / Infrastructure · 01
            </p>
            <h1 className="pt-[12px] text-[44px] sm:text-[58px] lg:text-[76px] font-bold leading-[1.02] lg:leading-[74.47px] tracking-[-0.045em] text-[#1F2925]">
              Market
              <br />
              Infrastructure
            </h1>
            <p className="pt-[10px] text-[24px] sm:text-[30px] leading-[1.2] tracking-[-0.025em] text-[#34243D]">
              The connective layer beneath markets.
            </p>
            <p className="pt-[14px] text-[17px] leading-[28.05px] text-[#5F6863]">
              Zoiko Markets focuses on the infrastructure that helps market
              <br className="hidden lg:inline" /> participants, systems, venues
              and data work together with clearer
              <br className="hidden lg:inline" /> accountability and traceability.
            </p>

            <div className="pt-[24px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="#architecture"
                className="inline-flex items-center gap-[10px] bg-[#34243D] border border-[#34243D] rounded-[2px] px-[22px] py-[13px] text-[14.5px] font-medium text-white hover:bg-[#2a1d31] transition-colors"
              >
                <span>Explore our approach</span>
                <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4" aria-hidden="true">
                  <path
                    d="M3.33301 8H12.6663M8.66634 4L12.6663 8L8.66634 12"
                    stroke="currentColor"
                    strokeWidth="1.33333"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link
                href="#mandate-availability"
                className="inline-flex items-center border border-[#1F2925]/35 rounded-[2px] px-[22px] py-[13px] text-[14.5px] font-medium text-[#1F2925] hover:border-[#1F2925] transition-colors"
              >
                What’s live today
              </Link>
            </div>

            <div className="pt-[20px] flex items-start gap-[10px]">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="w-4 h-4 mt-[3px] shrink-0"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="6" stroke="#8A6E35" strokeWidth="1.2" />
                <path
                  d="M8 7.2V10.8M8 5.2H8.006"
                  stroke="#8A6E35"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              <p className="text-[13px] leading-[21.44px] text-[#8A6E35]">
                <span className="lg:whitespace-nowrap">
                  Examples on this page illustrate strategic focus and proposed design
                  principles; they do not confirm
                </span>
                <br className="hidden lg:inline" /> live connections or regulated
                services.
              </p>
            </div>
          </div>

          {/* Right isometric cut-away diagram */}
          <div className="flex justify-center">
            <svg
              viewBox="0 0 470 398"
              fill="none"
              className="w-full max-w-[470px] h-auto"
              role="img"
              aria-label="Illustrative cut-away: market participants, venues and data sit on top of a connective layer, which rests on foundations of controls, data rights and governance."
            >
              {/* Foundations layer */}
              <polygon points="36,271 235,217 434,271 235,325" fill="#E8EEE7" stroke="#1F2925" strokeWidth="0.9" />
              <polygon points="36,271 199,315 199,370 36,326" fill="#DCE3DB" stroke="#1F2925" strokeWidth="0.9" />
              <polygon points="199,315 434,271 434,326 199,370" fill="#CFD8CE" stroke="#1F2925" strokeWidth="0.9" />
              <text x="68" y="325" fill="#1F2925" opacity="0.75" fontSize="9.5" fontFamily="Inter, sans-serif">
                FOUNDATIONS
              </text>
              <text x="226" y="324" fill="#1F2925" fontSize="11" fontFamily="Inter, sans-serif">
                Controls · data rights · governance
              </text>

              {/* Connective layer */}
              <polygon points="36,208 235,154 434,208 235,262" fill="#4A3557" stroke="#1F2925" strokeWidth="0.9" />
              <polygon points="36,208 199,252 199,312 36,268" fill="#34243D" stroke="#1F2925" strokeWidth="0.9" />
              <polygon points="199,252 434,208 434,268 199,312" fill="#2A1D31" stroke="#1F2925" strokeWidth="0.9" />
              <text x="63" y="262" fill="#F7F8F3" opacity="0.8" fontSize="9.5" fontFamily="Inter, sans-serif">
                CONNECTIVE LAYER
              </text>

              {/* Top dashed plane */}
              <polygon
                points="36,154 235,100 434,154 235,208"
                fill="#FFFFFF"
                stroke="#1F2925"
                strokeWidth="0.9"
                strokeDasharray="3.6 3.6"
              />

              {/* Connectors + Pills */}
              {[
                { label: "Participants", x: 126.5, y: 94, lineEnd: 153 },
                { label: "Venues", x: 226, y: 67, lineEnd: 126 },
                { label: "Market data", x: 325.4, y: 89.5, lineEnd: 149 },
                { label: "Technology", x: 226, y: 121, lineEnd: 180 },
              ].map((pill) => (
                <g key={pill.label}>
                  <line
                    x1={pill.x}
                    y1={pill.y + 21}
                    x2={pill.x}
                    y2={pill.lineEnd}
                    stroke="#B4965A"
                    strokeWidth="0.9"
                    strokeDasharray="2.7 2.7"
                  />
                  <circle cx={pill.x} cy={pill.lineEnd} r="4.5" fill="#B4965A" />
                  <rect
                    x={pill.x - 41.5}
                    y={pill.y}
                    width="83"
                    height="21.7"
                    fill="#FFFFFF"
                    stroke="#1F2925"
                    strokeWidth="0.9"
                  />
                  <text
                    x={pill.x}
                    y={pill.y + 14.5}
                    textAnchor="middle"
                    fill="#1F2925"
                    fontSize="10.5"
                    fontFamily="Inter, sans-serif"
                  >
                    {pill.label}
                  </text>
                </g>
              ))}

              <text x="36" y="390" fill="#8A6E35" fontSize="9.5" fontFamily="Inter, sans-serif">
                ILLUSTRATIVE MODEL — NOT A DEPLOYED ZOIKO MARKETS SERVICE
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PlateASection() {
  return (
    <section className="relative h-[364px] border-b border-[#08111F] overflow-hidden">
      <Image
        src="/images/focus-areas-infrastructure-market-infrastructure/plate-a.webp"
        alt="Rows of server racks in a data center"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="relative z-10 max-w-[1240px] mx-auto h-full px-6 lg:px-[32px] pb-[28px] flex items-end">
        <div className="flex flex-col gap-[7px] max-w-[660px]">
          <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#B4965A]">
            PLATE A
          </p>
          <p className="text-[19px] leading-[27.55px] tracking-[-0.01em] text-white">
            Infrastructure is mostly invisible — until it fails. This page
            explains how
            <br className="hidden lg:inline" /> Zoiko Markets thinks about the
            layer beneath markets.
          </p>
        </div>
      </div>
    </section>
  );
}

export function MandateVsAvailabilitySection() {
  return (
    <section
      id="mandate-availability"
      className="bg-[#F7F8F3] border-b border-[#DCDED9] py-[50px]"
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[20px]">
        <SectionBandHeader
          num="03"
          title="Mandate vs. availability"
          subtitle="Two different things — kept visibly apart."
          tag="Status"
        />

        <div className="border border-[#1F2925] grid grid-cols-1 lg:grid-cols-2">
          {/* Left: Strategic focus */}
          <div className="bg-white p-[32px] lg:py-[40px] flex flex-col gap-[7px]">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#34243D]">
              Strategic focus
            </p>
            <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#1F2925]">
              What Zoiko Markets focuses on
            </h3>
            <p className="text-[15.5px] leading-[24.8px] text-[#5F6863]">
              Building, owning, governing and scaling connective market
              infrastructure
              <br className="hidden lg:inline" /> as part of a specialist
              markets holding company.
            </p>

            <ul className="pt-[10px] flex flex-col gap-[8px]">
              {MANDATE_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-[10px]">
                  <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path
                      d="M3 8.5L6.2 11.7L13 4.8"
                      stroke="#34243D"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-[15px] text-[#1F2925]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Verified available operations */}
          <div
            className="p-[32px] lg:py-[40px] border-t lg:border-t-0 lg:border-l border-[#1F2925] flex flex-col gap-[7px]"
            style={{
              background:
                "repeating-linear-gradient(154deg, #FFFFFF 0px, #FFFFFF 12px, #F3F4EF 12px, #F3F4EF 24px)",
            }}
          >
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8A6E35]">
              Verified available operations
            </p>
            <h3 className="text-[22px] font-medium tracking-[-0.02em] text-[#1F2925]">
              What is live today
            </h3>
            <p className="text-[15.5px] leading-[24.8px] text-[#5F6863] pb-[8px]">
              Operational services appear here only with signed, current evidence.
            </p>

            <div className="bg-white border border-dashed border-[#A9AEA9] p-[16px]">
              <p className="text-[14px] leading-[23.09px] text-[#5F6863]">
                <strong className="font-bold text-[#1F2925]">
                  None published.
                </strong>{" "}
                No exchange membership, venue access, execution,
                <br className="hidden lg:inline" /> custody, clearing,
                settlement or named integration is shown as available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
