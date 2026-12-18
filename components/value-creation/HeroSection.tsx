"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IMG_BASE } from "./data";
import { Eyebrow, SectionContainer, SvgIcon } from "./ui";

type PetalDef = {
  id: string;
  number: string;
  label: string;
  fill: string;
  startAngle: number;
  endAngle: number;
};

const CX = 274;
const CY = 264;
const OUTER_R = 208;
const INNER_R = 122;

const PETALS: PetalDef[] = [
  {
    id: "lever-01",
    number: "01",
    label: "Product quality",
    fill: "#34243D",
    startAngle: -34,
    endAngle: 34,
  },
  {
    id: "lever-02",
    number: "02",
    label: "Distribution",
    fill: "#111C2E",
    startAngle: 38,
    endAngle: 106,
  },
  {
    id: "lever-03",
    number: "03",
    label: "Economics",
    fill: "#8A6E35",
    startAngle: 110,
    endAngle: 178,
  },
  {
    id: "lever-04",
    number: "04",
    label: "Defensibility",
    fill: "#241729",
    startAngle: 182,
    endAngle: 250,
  },
  {
    id: "lever-05",
    number: "05",
    label: "Strategic options",
    fill: "#1F3340",
    startAngle: 254,
    endAngle: 322,
  },
];

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function wedgePath(startDeg: number, endDeg: number): string {
  const p1 = polar(CX, CY, OUTER_R, startDeg);
  const p2 = polar(CX, CY, OUTER_R, endDeg);
  const p3 = polar(CX, CY, INNER_R, endDeg);
  const p4 = polar(CX, CY, INNER_R, startDeg);

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${OUTER_R} ${OUTER_R} 0 0 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${INNER_R} ${INNER_R} 0 0 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

function arcPath(r: number, startDeg: number, endDeg: number, sweep: 0 | 1): string {
  const p1 = polar(CX, CY, r, startDeg);
  const p2 = polar(CX, CY, r, endDeg);
  return `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} A ${r} ${r} 0 0 ${sweep} ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
}

const DOT_ANGLES = [0, 36, 108, 180, 252, 324];

export function HeroSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-[#F7F8F3] pt-10 lg:pt-[49px]">
      {/* Subtle sage radial background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[-15%] h-[900px] w-[900px] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(232, 238, 231, 1) 0%, rgba(232, 238, 231, 0) 100%)",
        }}
      />

      <SectionContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 pb-16 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-[40px] lg:pb-[64px] lg:pt-[36px]">
          {/* Left Column */}
          <div className="flex flex-col gap-[17px]">
            <Eyebrow>Value creation · 04</Eyebrow>

            <h1 className="text-[48px] font-bold leading-[1.02] tracking-[-0.045em] text-[#1F2925] sm:text-[62px] lg:text-[76px]">
              <span className="block">Enterprise</span>
              <span className="block text-[#8A6E35]">Value Creation</span>
            </h1>

            <p className="max-w-[560px] pt-[5px] text-[18px] leading-[1.5] text-[#1F2925] sm:text-[21px]">
              We aim to build stronger markets-focused operating businesses by
              improving product quality, distribution, economics, defensibility
              and long-term strategic options.
            </p>

            {/* In short callout */}
            <div className="border border-[#DCDED9] border-l-4 border-l-[#34243D] bg-white px-[24px] py-[22px] pt-[28px]">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#34243D]">
                In short
              </p>
              <p className="mt-[7px] text-[15.5px] leading-[25.56px] text-[#1F2925]">
                Zoiko Markets combines capital discipline, strategic governance
                and shared capabilities with category-specific operating teams.
                Value creation is pursued through accountable execution and
                evidence —not promised returns.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-stretch gap-[12px] pt-[11px]">
              <Link
                href="/our-approach-overview"
                className="inline-flex items-center justify-center gap-[10px] rounded-[2px] border border-[#34243D] bg-[#34243D] px-[22px] py-[13px] text-[14.5px] font-medium text-white transition-colors hover:bg-[#241729]"
              >
                <span>Explore our approach</span>
                <SvgIcon src={`${IMG_BASE}/icon-arrow-right-white.svg`} size={16} />
              </Link>
              <Link
                href="/contact#portfolio-opportunities"
                className="inline-flex items-center justify-center rounded-[2px] border border-[#B9BDB8] px-[22px] py-[13px] text-[14.5px] font-medium text-[#1F2925] transition-colors hover:border-[#34243D] hover:bg-white"
              >
                Discuss a strategic opportunity
              </Link>
            </div>
          </div>

          {/* Right Column: Pentagon Model + Floating Photo Cards */}
          <div className="flex flex-col items-center gap-[14px]">
            <div className="relative mx-auto w-full max-w-[548px]">
              {/* Top-left floating card */}
              <div className="absolute -left-2 -top-2 z-20 hidden h-[210px] w-[165px] overflow-hidden border-[6px] border-white bg-[#1F2925] shadow-[0px_20px_40px_-20px_rgba(8,17,31,0.5)] sm:block xl:-left-8 xl:h-[246.93px] xl:w-[192.37px]">
                <Image
                  src={`${IMG_BASE}/hero-operating-team.webp`}
                  alt="Operating team at work"
                  fill
                  sizes="192px"
                  className="object-cover opacity-90 grayscale"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(142deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
                  }}
                />
              </div>

              {/* Top-right floating card */}
              <div className="absolute -right-2 -top-3 z-20 hidden h-[112px] w-[116px] overflow-hidden border-[6px] border-white bg-[#1F2925] shadow-[0px_20px_40px_-20px_rgba(8,17,31,0.5)] sm:block xl:-right-4 xl:h-[123.07px] xl:w-[127.39px]">
                <Image
                  src={`${IMG_BASE}/hero-colleagues-review.webp`}
                  alt="Colleagues reviewing work"
                  fill
                  sizes="128px"
                  className="object-cover opacity-90 grayscale"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
                  }}
                />
              </div>

              {/* Bottom-right floating card */}
              <div className="absolute -bottom-2 right-0 z-20 hidden h-[132px] w-[175px] overflow-hidden border-[6px] border-white bg-[#1F2925] shadow-[0px_20px_40px_-20px_rgba(8,17,31,0.5)] sm:block xl:-right-6 xl:h-[145.64px] xl:w-[195.28px]">
                <Image
                  src={`${IMG_BASE}/hero-market-data.webp`}
                  alt="Market data on screens"
                  fill
                  sizes="195px"
                  className="object-cover opacity-90 grayscale"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(157deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
                  }}
                />
              </div>

              {/* Pentagon Wheel SVG */}
              <div
                className="relative z-10 w-full"
                style={{
                  filter: "drop-shadow(0px 30px 80px rgba(8, 17, 31, 0.22))",
                }}
              >
                <svg
                  viewBox="0 0 548 528"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Value creation model: five levers around a durable business"
                >
                  <defs>
                    <clipPath id="vc-center-clip">
                      <circle cx={CX} cy={CY} r={112} />
                    </clipPath>
                    <radialGradient id="vc-center-grad" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#34243D" />
                      <stop offset="100%" stopColor="#08111F" />
                    </radialGradient>
                    <path id="vc-partnerships-arc" d={arcPath(232, -55, 55, 1)} />
                    {PETALS.map((petal) => {
                      const mid = (petal.startAngle + petal.endAngle) / 2;
                      const isBottom = mid > 100 && mid < 260;
                      const rLabel = isBottom ? 174 : 162;
                      return (
                        <path
                          key={`arc-${petal.id}`}
                          id={`vc-label-arc-${petal.id}`}
                          d={
                            isBottom
                              ? arcPath(rLabel, petal.endAngle - 5, petal.startAngle + 5, 0)
                              : arcPath(rLabel, petal.startAngle + 5, petal.endAngle - 5, 1)
                          }
                        />
                      );
                    })}
                  </defs>

                  {/* Outer dashed ring */}
                  <circle
                    cx={CX}
                    cy={CY}
                    r={250}
                    fill="none"
                    stroke="#B4965A"
                    strokeWidth={0.9}
                    strokeDasharray="1.8 5.3"
                  />

                  {/* Gold perimeter dots */}
                  {DOT_ANGLES.map((angle, i) => {
                    const pt = polar(CX, CY, 250, angle);
                    return (
                      <circle
                        key={angle}
                        cx={pt.x}
                        cy={pt.y}
                        r={i === 0 ? 4.4 : 2.7}
                        fill="#B4965A"
                      />
                    );
                  })}

                  {/* Outer partnerships arc label */}
                  <text
                    fill="#8A6E35"
                    fontSize="9.68"
                    fontWeight="600"
                    letterSpacing="2.6"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    <textPath
                      href="#vc-partnerships-arc"
                      startOffset="50%"
                      textAnchor="middle"
                    >
                      PARTNERSHIPS · CROSS-CUTTING
                    </textPath>
                  </text>

                  {/* Five curved lever petals */}
                  {PETALS.map((petal) => {
                    const mid = (petal.startAngle + petal.endAngle) / 2;
                    const isBottom = mid > 100 && mid < 260;
                    const numPt = polar(CX, CY, isBottom ? 140 : 190, mid);
                    const isHovered = hoveredId === petal.id;

                    return (
                      <a
                        key={petal.id}
                        href={`#${petal.id}`}
                        aria-label={`${petal.number} ${petal.label}`}
                        onMouseEnter={() => setHoveredId(petal.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        className="cursor-pointer outline-none"
                      >
                        <path
                          d={wedgePath(petal.startAngle, petal.endAngle)}
                          fill={petal.fill}
                          stroke={isHovered ? "#E6D8BC" : "#F7F8F3"}
                          strokeWidth={isHovered ? 2.5 : 1.5}
                          opacity={hoveredId && !isHovered ? 0.88 : 1}
                          style={{ transition: "opacity 160ms ease, stroke 160ms ease" }}
                        />
                        <text
                          fill="#FFFFFF"
                          fontSize="13.2"
                          fontWeight="500"
                          fontFamily="var(--font-inter), sans-serif"
                        >
                          <textPath
                            href={`#vc-label-arc-${petal.id}`}
                            startOffset="50%"
                            textAnchor="middle"
                          >
                            {petal.label}
                          </textPath>
                        </text>
                        <text
                          x={numPt.x}
                          y={numPt.y + 3.5}
                          textAnchor="middle"
                          fill="#D9C38F"
                          fontSize="9.68"
                          fontWeight="700"
                          fontFamily="var(--font-inter), sans-serif"
                        >
                          {petal.number}
                        </text>
                      </a>
                    );
                  })}

                  {/* Center circle */}
                  <circle cx={CX} cy={CY} r={116} fill="url(#vc-center-grad)" />
                  <g clipPath="url(#vc-center-clip)">
                    <image
                      href={`${IMG_BASE}/hero-durable-business.webp`}
                      x={CX - 116}
                      y={CY - 116}
                      width={232}
                      height={232}
                      preserveAspectRatio="xMidYMid slice"
                      style={{ filter: "grayscale(100%)" }}
                    />
                    <circle
                      cx={CX}
                      cy={CY}
                      r={112}
                      fill="rgba(36, 23, 41, 0.55)"
                    />
                  </g>
                  <circle
                    cx={CX}
                    cy={CY}
                    r={112}
                    fill="none"
                    stroke="#B4965A"
                    strokeWidth={1.32}
                  />
                  <text
                    x={CX}
                    y={CY - 18}
                    textAnchor="middle"
                    fill="#D9C38F"
                    fontSize="9.68"
                    fontWeight="700"
                    letterSpacing="1.6"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    AIM
                  </text>
                  <text
                    x={CX}
                    y={CY + 7}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="21.12"
                    fontWeight="400"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    Durable
                  </text>
                  <text
                    x={CX}
                    y={CY + 31}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="21.12"
                    fontWeight="400"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    business
                  </text>
                </svg>
              </div>
            </div>

            {/* Bottom caption strip */}
            <div className="flex w-full max-w-[420px] items-center gap-[10px] bg-[#08111F] px-[14px] py-[11px]">
              <SvgIcon src={`${IMG_BASE}/icon-caption-info.svg`} size={16} />
              <p className="text-[12.5px] leading-[1.65] text-[#C9CFD8]">
                Illustrative model — methods we aim to apply, not achieved
                outcomes.
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
