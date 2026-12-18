"use client";

import Link from "next/link";
import { useState } from "react";
import { CRITERIA, IMG_BASE, type CriterionItem } from "./data";
import { Eyebrow, SectionContainer, SvgIcon } from "./ui";

const CX = 250;
const CY = 250;
const INNER_R = 74;
const OUTER_R = 213.5;
const BADGE_R = 165.1;

function polarPoint(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function octantPath(index: number): string {
  const startAngle = index * 45 - 22.5;
  const endAngle = startAngle + 45;

  const p1 = polarPoint(CX, CY, OUTER_R, startAngle);
  const p2 = polarPoint(CX, CY, OUTER_R, endAngle);
  const p3 = polarPoint(CX, CY, INNER_R, endAngle);
  const p4 = polarPoint(CX, CY, INNER_R, startAngle);

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${OUTER_R} ${OUTER_R} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${INNER_R} ${INNER_R} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function octantImageBox(index: number) {
  // Position each segment thumbnail nicely over its octant bounding area
  const midAngle = index * 45;
  const center = polarPoint(CX, CY, (INNER_R + OUTER_R) * 0.5, midAngle);
  const size = 213.54;
  return {
    x: center.x - size / 2,
    y: center.y - size / 2,
    size,
  };
}

export function HeroSection() {
  const [activeCriterion, setActiveCriterion] = useState<CriterionItem | null>(null);

  return (
    <section
      className="relative overflow-hidden py-11 pb-20 lg:pb-[90px] lg:pt-[44px]"
      style={{
        background:
          "radial-gradient(circle at 82% 40%, #EFE5F1 0%, #FBF9F5 60%)",
      }}
    >
      {/* Decorative dashed background ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[55%] top-[37px] hidden h-[760px] w-[760px] rounded-full border border-dashed border-[#B4965A]/45 lg:block"
      />

      <SectionContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          {/* Left column */}
          <div className="flex flex-col gap-[13.8px]">
            <div className="pt-[12px] lg:pt-[24px]">
              <Eyebrow>Our Approach / Admission &amp; Growth</Eyebrow>
            </div>

            <h1 className="pt-[1px] text-[48px] font-extrabold leading-none tracking-[-0.045em] text-[#1D1722] sm:text-[62px] lg:text-[74.9px] lg:leading-[74.88px]">
              <span className="block">Portfolio</span>
              <span className="block">Admission</span>
              <span className="relative inline-block py-[4px] text-[#34243D]">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[6px] h-[12px] rounded-[4px] bg-[#E9DBB9]"
                />
                <span className="relative">Criteria</span>
              </span>
            </h1>

            <p className="max-w-[580px] text-[19px] font-medium leading-[1.45] text-[#1D1722] sm:text-[22px] sm:leading-[31.89px]">
              How we assess whether a specialist market business strengthens our
              focused portfolio mandate.
            </p>

            <div className="max-w-[561px] border-l-[3px] border-[#B4965A] pl-[16px]">
              <p className="text-[16.5px] leading-[26.39px] text-[#4B4452]">
                <strong className="font-bold text-[#34243D]">
                  Eight factors shape disciplined portfolio choices.
                </strong>{" "}
                They are not an automatic scoring system or a guarantee of
                investment, partnership or admission.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-[12px] pt-[14px]">
              <Link
                href="#criteria-index"
                className="inline-flex items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[20px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0px_12px_28px_-14px_rgba(52,36,61,0.75)] transition-colors hover:bg-[#1E1226]"
              >
                <span>See the eight criteria</span>
                <SvgIcon src={`${IMG_BASE}/icon-arrow-down.svg`} size={18} />
              </Link>
              <Link
                href="/portfolio-mandate"
                className="inline-flex items-center justify-center rounded-full border border-[#34243D] px-[20px] py-[16px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#34243D]/5"
              >
                Explore portfolio mandate
              </Link>
            </div>

            {/* Disclaimer box */}
            <div className="mt-[4px] flex max-w-[504px] items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
              <div className="mt-[2px] shrink-0">
                <SvgIcon src={`${IMG_BASE}/icon-info-circle.svg`} size={18} />
              </div>
              <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                Any potential ownership or partnership arrangement is considered
                individually and subject to applicable legal, regulatory and
                corporate approvals. There is no open application.
              </p>
            </div>
          </div>

          {/* Right column: Eight-lens aperture wheel */}
          <figure className="flex flex-col items-center gap-[12px]">
            <div className="relative w-full max-w-[500px]">
              {/* Top-right floating pill */}
              <div className="absolute right-[10px] top-[20px] z-20 rounded-full bg-[#B4965A] px-[12px] py-[6px] text-[12px] font-bold leading-[1.6] text-[#150C1B] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
                Eight lenses · no scores
              </div>

              <div
                className="relative aspect-square w-full"
                style={{
                  filter: "drop-shadow(0px 30px 80px rgba(30, 18, 38, 0.30))",
                }}
              >
                <svg
                  viewBox="0 0 500 500"
                  className="h-full w-full select-none"
                  role="img"
                  aria-label="Interactive eight-lens aperture around human judgment"
                >
                  <defs>
                    {CRITERIA.map((c, idx) => (
                      <clipPath key={c.id} id={`aperture-clip-${c.number}`}>
                        <path d={octantPath(idx)} />
                      </clipPath>
                    ))}
                  </defs>

                  {/* Outer dashed gold ring */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={224.44}
                    fill="none"
                    stroke="#B4965A"
                    strokeWidth={1.89}
                    strokeDasharray="7.08 7.08"
                  />

                  {/* Eight clickable octant segments */}
                  {CRITERIA.map((c, idx) => {
                    const box = octantImageBox(idx);
                    const badgePt = polarPoint(CX, CY, BADGE_R, idx * 45);
                    const isActive = activeCriterion?.number === c.number;

                    return (
                      <a
                        key={c.id}
                        href={`#${c.id}`}
                        aria-label={`${c.number} ${c.title}: ${c.shortQuestion}`}
                        onMouseEnter={() => setActiveCriterion(c)}
                        onMouseLeave={() => setActiveCriterion(null)}
                        onFocus={() => setActiveCriterion(c)}
                        onBlur={() => setActiveCriterion(null)}
                        className="cursor-pointer outline-none"
                      >
                        <g clipPath={`url(#aperture-clip-${c.number})`}>
                          <image
                            href={c.thumbImage}
                            x={box.x}
                            y={box.y}
                            width={box.size}
                            height={box.size}
                            preserveAspectRatio="xMidYMid slice"
                          />
                          <path
                            d={octantPath(idx)}
                            fill={
                              isActive
                                ? "rgba(30, 18, 38, 0.16)"
                                : "rgba(30, 18, 38, 0.42)"
                            }
                            style={{ transition: "fill 180ms ease" }}
                          />
                        </g>

                        {/* Crisp white separator stroke */}
                        <path
                          d={octantPath(idx)}
                          fill="none"
                          stroke={isActive ? "#E9DBB9" : "#FFFFFF"}
                          strokeWidth={3.3}
                          style={{ transition: "stroke 180ms ease" }}
                        />

                        {/* Number badge */}
                        <circle
                          cx={badgePt.x}
                          cy={badgePt.y}
                          r={21.23}
                          fill={isActive ? "#34243D" : "#FFFFFF"}
                          stroke="#B4965A"
                          strokeWidth={2.36}
                          style={{ transition: "fill 180ms ease" }}
                        />
                        <text
                          x={badgePt.x}
                          y={badgePt.y + 7.5}
                          textAnchor="middle"
                          fill={isActive ? "#FFFFFF" : "#34243D"}
                          fontSize="21.2"
                          fontWeight="700"
                          fontFamily="var(--font-inter), sans-serif"
                        >
                          {Number(c.number)}
                        </text>
                      </a>
                    );
                  })}

                  {/* Center circle: Human judgment */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={73.12}
                    fill="#34243D"
                    stroke="#E9DBB9"
                    strokeWidth={4.72}
                  />
                  <text
                    x={CX}
                    y={CY - 4}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="21.2"
                    fontWeight="700"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    Human
                  </text>
                  <text
                    x={CX}
                    y={CY + 22}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="21.2"
                    fontWeight="700"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    judgment
                  </text>
                </svg>
              </div>
            </div>

            {/* Interactive readout card */}
            <div className="w-full max-w-[460px] rounded-[14px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
              <p className="text-[14.5px] font-bold leading-[1.6] text-[#34243D]">
                {activeCriterion
                  ? `${activeCriterion.number} · ${activeCriterion.title}`
                  : "Hover or focus a lens"}
              </p>
              <p className="mt-[1px] text-[13.5px] leading-[1.6] text-[#6B6372]">
                {activeCriterion
                  ? activeCriterion.shortQuestion
                  : "Each segment links to its criterion below."}
              </p>
            </div>

            {/* Caption */}
            <figcaption className="flex w-full max-w-[460px] items-start gap-[8px]">
              <div className="mt-[2px] shrink-0">
                <SvgIcon src={`${IMG_BASE}/icon-aperture-hint.svg`} size={16} />
              </div>
              <p className="text-[12.5px] leading-[1.6] text-[#6B6372]">
                Eight lenses around one human judgment. Select a segment to jump
                to that criterion.
              </p>
            </figcaption>
          </figure>
        </div>
      </SectionContainer>
    </section>
  );
}
