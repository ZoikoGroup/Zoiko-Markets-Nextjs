import Image from "next/image";
import {
  CONNECTIVITY_PROBLEMS,
  ECOSYSTEM_ROLES,
  TAXONOMY_FAMILIES,
} from "./data";
import { SectionBandHeader } from "./ui";

function EcosystemNodeIcon({ name, x, y }: { name: string; x: number; y: number }) {
  switch (name) {
    case "Participants":
      return (
        <g transform={`translate(${x - 13}, ${y - 10.5})`}>
          <path d="M13.6016 5.17615C13.6016 7.50271 11.7155 9.38876 9.38896 9.38876C7.0624 9.38876 5.17635 7.50271 5.17635 5.17615C5.17635 2.84959 7.0624 0.963547 9.38896 0.963547C11.7155 0.963547 13.6016 2.84959 13.6016 5.17615Z" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M0.963547 19.6193C0.963547 17.3848 1.8512 15.2418 3.43123 13.6618C5.01127 12.0817 7.15425 11.1941 9.38876 11.1941C11.6233 11.1941 13.7662 12.0817 15.3463 13.6618C16.9263 15.2418 17.814 17.3848 17.814 19.6193" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M17.8148 0.963547C18.932 0.963547 20.0035 1.40737 20.7935 2.19739C21.5836 2.98741 22.0274 4.0589 22.0274 5.17615C22.0274 6.29341 21.5836 7.3649 20.7935 8.15491C20.0035 8.94493 18.932 9.38876 17.8148 9.38876M25.0364 19.6194C25.0343 17.8067 24.4476 16.043 23.3634 14.5903C22.2793 13.1375 20.7555 12.0732 19.0184 11.5552" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </g>
      );
    case "Venues":
      return (
        <g transform={`translate(${x - 12}, ${y - 12})`}>
          <path d="M0.980205 23.0196H23.0196M3.42903 23.0196V7.10226L11.9999 0.980205L20.5708 7.10226V23.0196" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M8.32674 23.0204V15.6739H15.6732V23.0204M8.32674 10.7762H8.33898M15.6732 10.7762H15.6854" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </g>
      );
    case "Market data":
      return (
        <g transform={`translate(${x - 10.5}, ${y - 13})`}>
          <path d="M20.0453 4.53457C20.0453 6.51142 15.7718 8.11397 10.5002 8.11397C5.22864 8.11397 0.955167 6.51142 0.955167 4.53457C0.955167 2.55772 5.22864 0.955167 10.5002 0.955167C15.7718 0.955167 20.0453 2.55772 20.0453 4.53457Z" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M0.955167 4.53362V21.2375C0.955167 23.2658 5.25045 24.8169 10.5002 24.8169C15.75 24.8169 20.0453 23.2658 20.0453 21.2375V4.53362M0.955167 12.8856C0.955167 14.9139 5.25045 16.465 10.5002 16.465C15.75 16.465 20.0453 14.9139 20.0453 12.8856" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </g>
      );
    case "Technology providers":
      return (
        <g transform={`translate(${x - 12}, ${y - 10.5})`}>
          <path d="M3.34175 0.955256H20.0472C21.3652 0.955256 22.4337 2.02372 22.4337 3.34175V6.92148C22.4337 8.2395 21.3652 9.30797 20.0472 9.30797H3.34175C2.02372 9.30797 0.955256 8.2395 0.955256 6.92148V3.34175C0.955256 2.02372 2.02372 0.955256 3.34175 0.955256Z" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M3.34175 11.6936H20.0472C21.3652 11.6936 22.4337 12.762 22.4337 14.0801V17.6598C22.4337 18.9778 21.3652 20.0463 20.0472 20.0463H3.34175C2.02372 20.0463 0.955256 18.9778 0.955256 17.6598V14.0801C0.955256 12.762 2.02372 11.6936 3.34175 11.6936Z" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M5.72763 5.13181H5.73956M5.72763 15.871H5.73956" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </g>
      );
    case "Control functions":
    default:
      return (
        <g transform={`translate(${x - 10.5}, ${y - 12})`}>
          <path d="M10.5002 0.955167L0.955167 4.53457V11.6934C0.955167 17.659 5.13114 21.2384 10.5002 22.4316C15.8693 21.2384 20.0453 17.659 20.0453 11.6934V4.53457L10.5002 0.955167Z" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </g>
      );
  }
}

function EcosystemListIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 shrink-0" aria-hidden="true">
      {name === "Participants" && (
        <>
          <path d="M12.5 8C12.5 9.933 10.933 11.5 9 11.5C7.067 11.5 5.5 9.933 5.5 8C5.5 6.067 7.067 4.5 9 4.5C10.933 4.5 12.5 6.067 12.5 8Z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M2 20C2 18.1435 2.7375 16.363 4.05025 15.0503C5.36301 13.7375 7.14348 13 9 13C10.8565 13 12.637 13.7375 13.9497 15.0503C15.2625 16.363 16 18.1435 16 20" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M16 4.5C16.9283 4.5 17.8185 4.86875 18.4749 5.52513C19.1313 6.1815 19.5 7.07174 19.5 8C19.5 8.92826 19.1313 9.8185 18.4749 10.4749C17.8185 11.1313 16.9283 11.5 16 11.5M22 20C21.9982 18.4939 21.5108 17.0286 20.61 15.8216C19.7093 14.6146 18.4433 13.7303 17 13.3" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </>
      )}
      {name === "Venues" && (
        <>
          <path d="M3 21H21M5 21V8L12 3L19 8V21" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M9 21V15H15V21M9 11H9.01M15 11H15.01" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </>
      )}
      {name === "Market data" && (
        <>
          <path d="M20 5C20 6.65685 16.4183 8 12 8C7.58172 8 4 6.65685 4 5C4 3.34315 7.58172 2 12 2C16.4183 2 20 3.34315 20 5Z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M4 5V19C4 20.7 7.6 22 12 22C16.4 22 20 20.7 20 19V5M4 12C4 13.7 7.6 15 12 15C16.4 15 20 13.7 20 12" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </>
      )}
      {name === "Technology providers" && (
        <>
          <path d="M5 4H19C20.1046 4 21 4.89543 21 6V9C21 10.1046 20.1046 11 19 11H5C3.89543 11 3 10.1046 3 9V6C3 4.89543 3.89543 4 5 4Z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M5 13H19C20.1046 13 21 13.8954 21 15V18C21 19.1046 20.1046 20 19 20H5C3.89543 20 3 19.1046 3 18V15C3 13.8954 3.89543 13 5 13Z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M7 7.5H7.01M7 16.5H7.01" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </>
      )}
      {name === "Control functions" && (
        <path d="M12 3L4 6V12C4 17 7.5 20 12 21C16.5 20 20 17 20 12V6L12 3Z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      )}
    </svg>
  );
}

export function EcosystemSection() {
  return (
    <section
      className="border-b border-[#DCDED9] py-[50px]"
      style={{
        background:
          "linear-gradient(90deg, rgba(31, 41, 37, 0.04) 3%, rgba(31, 41, 37, 0) 3%), #F7F8F3",
      }}
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="04"
          title="The market infrastructure ecosystem"
          subtitle="Who and what infrastructure has to serve."
          tag="Illustrative"
        />

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-[40px] lg:gap-[48px] items-center">
          {/* Left ecosystem hub diagram */}
          <div className="flex justify-center">
            <svg
              viewBox="0 0 620 513"
              fill="none"
              className="w-full max-w-[620px] h-auto"
              role="img"
              aria-label="Illustrative ecosystem: participants, venues, market data, technology providers and control functions connected through a central infrastructure layer."
            >
              <circle
                cx="310"
                cy="262"
                r="179"
                stroke="rgba(31, 41, 37, 0.25)"
                strokeWidth="1.2"
                strokeDasharray="3.6 7.2"
              />

              {/* Gold spokes */}
              <line x1="310" y1="72" x2="310" y2="262" stroke="#B4965A" strokeWidth="1.4" />
              <line x1="525" y1="203" x2="310" y2="262" stroke="#B4965A" strokeWidth="1.4" />
              <line x1="453" y1="429" x2="310" y2="262" stroke="#B4965A" strokeWidth="1.4" />
              <line x1="167" y1="429" x2="310" y2="262" stroke="#B4965A" strokeWidth="1.4" />
              <line x1="95" y1="203" x2="310" y2="262" stroke="#B4965A" strokeWidth="1.4" />

              {/* Central hub */}
              <rect x="238.6" y="214.7" width="143.2" height="95.4" fill="#34243D" />
              <text
                x="310.2"
                y="256"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="14.3"
                fontWeight="700"
                fontFamily="Inter, sans-serif"
              >
                Infrastructure
              </text>
              <text
                x="310.2"
                y="278"
                textAnchor="middle"
                fill="#E8D9B5"
                fontSize="12.5"
                fontFamily="Inter, sans-serif"
              >
                connective layer
              </text>

              {/* 5 perimeter nodes with Figma icons */}
              {[
                { label: "Participants", cx: 310, cy: 71.6 },
                { label: "Venues", cx: 525, cy: 202.8 },
                { label: "Market data", cx: 453, cy: 429.5 },
                { label: "Technology providers", cx: 167, cy: 429.5 },
                { label: "Control functions", cx: 95, cy: 202.8 },
              ].map((node) => (
                <g key={node.label}>
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r="35.8"
                    fill="#FFFFFF"
                    stroke="#1F2925"
                    strokeWidth="1.2"
                  />
                  <EcosystemNodeIcon name={node.label} x={node.cx} y={node.cy} />
                  <text
                    x={node.cx}
                    y={node.cy + 52}
                    textAnchor="middle"
                    fill="#1F2925"
                    fontSize="13"
                    fontFamily="Inter, sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* Right ordered list with Figma icons */}
          <ol className="border-t border-[#1F2925]">
            {ECOSYSTEM_ROLES.map((role) => (
              <li
                key={role.title}
                className="py-[16px] border-b border-[#DCDED9] flex items-center gap-[22px]"
              >
                <EcosystemListIcon name={role.title} />
                <div>
                  <h3 className="text-[14.5px] font-medium text-[#5F6863]">
                    {role.title}
                  </h3>
                  <p className="text-[14.5px] leading-[23.93px] text-[#5F6863]">
                    {role.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ConnectivityProblemGraphic({ id }: { id: string }) {
  switch (id) {
    case "fragmented":
      return (
        <svg viewBox="0 0 237 70" fill="none" className="w-[237px] max-w-full h-[70px]" aria-hidden="true">
          <path d="M28.2793 35H50.3026" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M66.3203 35H80.3351" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M104.359 35H126.383" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M142.4 35H156.415" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M180.439 35H202.463" strokeWidth="1.4" stroke="#B4965A" />
          <path
            d="M48.3008 20V21.5M48.3008 50V48.5M124.381 18V19.4167M124.381 52V50.5833M48.3008 24.5V27.5M48.3008 30.5V33.5M48.3008 36.5V39.5M48.3008 42.5V45.5M124.381 22.25V25.0833M124.381 27.9167V30.75M124.381 33.5833V36.4167M124.381 39.25V42.0833M124.381 44.9167V47.75"
            strokeWidth="1.4"
            stroke="#B4965A"
          />
        </svg>
      );
    case "identifiers":
      return (
        <svg viewBox="0 0 237 70" fill="none" className="w-[237px] max-w-full h-[70px]" aria-hidden="true">
          <path d="M28.2793 15H98.3533V55H28.2793V15Z" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M138.396 15H208.47V55H138.396V15Z" strokeWidth="1.4" stroke="#B4965A" />
          <text x="63.3" y="39" textAnchor="middle" fill="#B4965A" fontSize="11" fontFamily="Inter, sans-serif">
            ID-7A
          </text>
          <text x="173.4" y="39" textAnchor="middle" fill="#B4965A" fontSize="11" fontFamily="Inter, sans-serif">
            7a_ref
          </text>
          <path d="M102.357 35H134.391" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M113.369 28L125.382 42M125.382 28L113.369 42" strokeWidth="1.4" stroke="#9A3E1C" />
        </svg>
      );
    case "provenance":
      return (
        <svg viewBox="0 0 237 70" fill="none" className="w-[237px] max-w-full h-[70px]" aria-hidden="true">
          <path d="M46.2982 35C46.2982 39.4183 42.7127 43 38.2897 43C33.8668 43 30.2812 39.4183 30.2812 35C30.2812 30.5817 33.8668 27 38.2897 27C42.7127 27 46.2982 30.5817 46.2982 35Z" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M126.382 35C126.382 39.4183 122.797 43 118.374 43C113.951 43 110.365 39.4183 110.365 35C110.365 30.5817 113.951 27 118.374 27C122.797 27 126.382 30.5817 126.382 35Z" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M206.468 35C206.468 39.4183 202.883 43 198.46 43C194.037 43 190.451 39.4183 190.451 35C190.451 30.5817 194.037 27 198.46 27C202.883 27 206.468 30.5817 206.468 35Z" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M46.2988 35H74.3284M162.421 35H190.451" strokeWidth="1.4" stroke="#B4965A" />
          <path d="M78.332 35H79.3331M118.374 35H117.373M85.3394 35H87.3415M93.3479 35H95.35M101.356 35H103.358M109.365 35H111.367" strokeWidth="1.4" stroke="#B4965A" />
          <circle cx="118.374" cy="35" r="1.5" fill="#B4965A" />
          <text x="118.374" y="62" textAnchor="middle" fill="#8A6E35" fontSize="9.5" fontFamily="Inter, sans-serif">
            ?
          </text>
        </svg>
      );
    case "rework":
    default:
      return (
        <svg viewBox="0 0 237 70" fill="none" className="w-[237px] max-w-full h-[70px]" aria-hidden="true">
          <path
            d="M58.5645 35C58.5645 30.2261 61.1901 25.6477 65.8637 22.2721C70.5373 18.8964 76.876 17 83.4855 17C90.095 17 96.4338 18.8964 101.107 22.2721C105.781 25.6477 108.407 30.2261 108.407 35C108.407 39.7739 105.781 44.3523 101.107 47.7279C96.4338 51.1036 90.095 53 83.4855 53C76.876 53 70.5373 51.1036 65.8637 47.7279C61.1901 44.3523 58.5645 39.7739 58.5645 35Z"
            strokeWidth="1.4"
            stroke="#B4965A"
          />
          <path
            d="M128.344 35C128.344 30.2261 130.969 25.6477 135.643 22.2721C140.317 18.8964 146.655 17 153.265 17C159.874 17 166.213 18.8964 170.887 22.2721C175.56 25.6477 178.186 30.2261 178.186 35C178.186 39.7739 175.56 44.3523 170.887 47.7279C166.213 51.1036 159.874 53 153.265 53C146.655 53 140.317 51.1036 135.643 47.7279C130.969 44.3523 128.344 39.7739 128.344 35Z"
            strokeWidth="1.4"
            stroke="#B4965A"
          />
          <path d="M104.42 28L110.401 35L116.382 28" strokeWidth="1.4" stroke="#B4965A" />
        </svg>
      );
  }
}

export function ConnectivityMattersSection() {
  return (
    <section className="bg-[#08111F] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="05"
          title="Why connectivity matters"
          subtitle="Four problems infrastructure is meant to reduce."
          tag="Educational"
          theme="dark"
        />

        <div className="border border-[#DCDED9]/30 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {CONNECTIVITY_PROBLEMS.map((problem, idx) => (
            <div
              key={problem.id}
              className={`p-[28px] flex flex-col gap-[8px] ${
                idx < CONNECTIVITY_PROBLEMS.length - 1
                  ? "border-b sm:border-b-0 sm:border-r border-[#DCDED9]/30"
                  : ""
              }`}
            >
              <div className="h-[70px] flex items-center">
                <ConnectivityProblemGraphic id={problem.id} />
              </div>

              <h3 className="text-[18px] font-medium text-[#FAF6EE]">
                {problem.title}
              </h3>
              <p className="text-[14.5px] leading-[23px] text-[#AEB7C2] whitespace-pre-line">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilityTaxonomySection() {
  const featured = TAXONOMY_FAMILIES[0];
  const rest = TAXONOMY_FAMILIES.slice(1);

  return (
    <section className="bg-[#F7F8F3] border-b border-[#DCDED9] py-[50px]">
      <div className="max-w-[1240px] mx-auto px-6 lg:px-[32px] flex flex-col gap-[24px]">
        <SectionBandHeader
          num="06"
          title="Infrastructure capability taxonomy"
          subtitle="Five capability families used to describe the focus area — not a list of live products."
          tag="Taxonomy"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-[16px]">
          {/* Featured card spanning 2 columns */}
          <article className="lg:col-span-2 bg-white border border-[#DCDED9] grid grid-cols-1 sm:grid-cols-2">
            <div className="relative min-h-[240px] sm:h-[340px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 365px"
                className="object-cover"
              />
            </div>
            <div className="p-[24px] lg:pt-[31px] flex flex-col gap-[6px]">
              <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6E35]">
                {featured.num}
              </span>
              <h3 className="text-[20px] font-medium text-[#1F2925]">
                {featured.title}
              </h3>
              <p className="text-[14.5px] leading-[23.5px] text-[#5F6863] whitespace-pre-line">
                {featured.description}
              </p>
            </div>
          </article>

          {/* Remaining 4 cards */}
          {rest.map((item) => (
            <article key={item.num} className="bg-white border border-[#DCDED9] flex flex-col">
              <div className="relative h-[180px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
              <div className="p-[20px] flex flex-col gap-[6px]">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8A6E35]">
                  {item.num}
                </span>
                <h3 className="text-[19px] font-medium text-[#1F2925]">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[23.5px] text-[#5F6863] whitespace-pre-line">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
