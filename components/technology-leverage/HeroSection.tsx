"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HERO_STACK_LAYERS, IMG_BASE } from "./data";
import { Eyebrow, SectionContainer, StatusPill, SvgIcon } from "./ui";

const LAYER_COLORS = [
  { fill: "rgba(52, 36, 61, 0.72)", stroke: "rgba(180, 150, 90, 0.45)" },
  { fill: "rgba(38, 28, 49, 0.74)", stroke: "rgba(180, 150, 90, 0.52)" },
  { fill: "rgba(28, 27, 45, 0.78)", stroke: "rgba(180, 150, 90, 0.6)" },
  { fill: "rgba(20, 29, 46, 0.82)", stroke: "rgba(180, 150, 90, 0.7)" },
  { fill: "rgba(17, 28, 46, 0.90)", stroke: "#B4965A" },
];

const CUBES = [
  { label: "A", x: 167.47, y: 69.22, beamH: 62.13 },
  { label: "B", x: 230.48, y: 125.14, beamH: 78.1 },
  { label: "C", x: 119.81, y: 130.46, beamH: 94.07 },
];

function HeroStackDiagram() {
  const [hoveredLayerId, setHoveredLayerId] = useState<string | null>(null);

  return (
    <div className="relative mx-auto w-full max-w-[568px] lg:h-[532.5px]">
      {/* Desktop layered isometric illustration */}
      <div className="relative hidden h-[532.5px] w-[568px] lg:block">
        {/* Top-left floating card: Shared base */}
        <div
          className="absolute left-[-4px] top-[10.79px] z-20 h-[150px] w-[120px] overflow-hidden border border-[#B4965A]/50 bg-[#08111F]"
          style={{
            background: "linear-gradient(144deg, #34243D 0%, #08111F 100%)",
            boxShadow: "0px 24px 50px -20px #000000",
          }}
        >
          <Image
            src={`${IMG_BASE}/hero-shared-base.webp`}
            alt="Close-up of a circuit board"
            fill
            sizes="120px"
            className="object-cover opacity-90 grayscale"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(144deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
            }}
          />
          <div
            className="absolute inset-x-[1px] bottom-[1px] px-[10px] pb-[7.64px] pt-[21.5px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(8, 17, 31, 0) 0%, rgba(8, 17, 31, 0.9) 100%)",
            }}
          >
            <span className="text-[11px] uppercase leading-[1.65] tracking-[0.14em] text-white">
              Shared base
            </span>
          </div>
        </div>

        {/* Bottom-left floating card: Local teams */}
        <div
          className="absolute left-[-10px] top-[353.29px] z-20 h-[165px] w-[132px] overflow-hidden border border-[#B4965A]/50 bg-[#08111F]"
          style={{
            background: "linear-gradient(144deg, #34243D 0%, #08111F 100%)",
            boxShadow: "0px 24px 50px -20px #000000",
          }}
        >
          <Image
            src={`${IMG_BASE}/hero-local-teams.webp`}
            alt="Engineer working at a laptop"
            fill
            sizes="132px"
            className="object-cover opacity-90 grayscale"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(144deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
            }}
          />
          <div
            className="absolute inset-x-[1px] bottom-[1px] px-[10px] pb-[7.64px] pt-[21.5px]"
            style={{
              background:
                "linear-gradient(180deg, rgba(8, 17, 31, 0) 0%, rgba(8, 17, 31, 0.9) 100%)",
            }}
          >
            <span className="text-[11px] uppercase leading-[1.65] tracking-[0.14em] text-white">
              Local teams
            </span>
          </div>
        </div>

        {/* Isometric stack SVG */}
        <svg
          viewBox="0 0 568 532.5"
          fill="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="cubeBeam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B4965A" stopOpacity="0" />
              <stop offset="50%" stopColor="#B4965A" stopOpacity="1" />
              <stop offset="100%" stopColor="#B4965A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Dashed base diamond */}
          <polygon
            points="205.9,301.75 382.69,403.81 205.9,505.88 29.11,403.81"
            fill="rgba(180, 150, 90, 0.06)"
            stroke="rgba(180, 150, 90, 0.25)"
            strokeWidth="0.9"
            strokeDasharray="2.66 4.44"
          />

          {/* 5 Stacked Isometric Planes (bottom to top) */}
          {[...HERO_STACK_LAYERS].reverse().map((layer, revIdx) => {
            const idx = HERO_STACK_LAYERS.length - 1 - revIdx;
            const style = LAYER_COLORS[idx];
            const isHovered = hoveredLayerId === layer.id;
            const cx = 205.9;
            const topY = layer.yOffset;
            const midY = topY + 84.3;
            const botY = topY + 168.6;
            const thickness = 19.5;
            const leftX = 59.91;
            const rightX = 351.9;

            return (
              <g
                key={layer.id}
                onMouseEnter={() => setHoveredLayerId(layer.id)}
                onMouseLeave={() => setHoveredLayerId(null)}
                className="cursor-default transition-opacity duration-200"
                opacity={hoveredLayerId && !isHovered ? 0.55 : 1}
              >
                {/* Left extruded face */}
                <polygon
                  points={`${leftX},${midY} ${cx},${botY} ${cx},${botY + thickness} ${leftX},${midY + thickness}`}
                  fill="#0D1727"
                  stroke={isHovered ? "#E7D6AE" : style.stroke}
                  strokeWidth={isHovered ? 1.4 : 0.9}
                />
                {/* Right extruded face */}
                <polygon
                  points={`${cx},${botY} ${rightX},${midY} ${rightX},${midY + thickness} ${cx},${botY + thickness}`}
                  fill="#152236"
                  stroke={isHovered ? "#E7D6AE" : style.stroke}
                  strokeWidth={isHovered ? 1.4 : 0.9}
                />
                {/* Top diamond face */}
                <polygon
                  points={`${cx},${topY} ${rightX},${midY} ${cx},${botY} ${leftX},${midY}`}
                  fill={style.fill}
                  stroke={isHovered ? "#E7D6AE" : style.stroke}
                  strokeWidth={isHovered ? 1.6 : 1.05}
                />
              </g>
            );
          })}

          {/* 3 Floating Portfolio Business Cubes A, B, C + vertical beams */}
          {CUBES.map((cube) => {
            const w = 70.73;
            const halfW = 35.36;
            const topH = 40.83;
            const bodyH = 27.5;
            const cx = cube.x + halfW;
            const midY = cube.y + topH / 2;
            const botY = cube.y + topH;

            return (
              <g key={cube.label}>
                {/* Vertical connector beam */}
                <line
                  x1={cx}
                  y1={botY}
                  x2={cx}
                  y2={botY + cube.beamH}
                  stroke="url(#cubeBeam)"
                  strokeWidth="1.775"
                />
                {/* Left face */}
                <polygon
                  points={`${cube.x},${midY} ${cx},${botY} ${cx},${botY + bodyH} ${cube.x},${midY + bodyH}`}
                  fill="#C9B07A"
                />
                {/* Right face */}
                <polygon
                  points={`${cx},${botY} ${cube.x + w},${midY} ${cube.x + w},${midY + bodyH} ${cx},${botY + bodyH}`}
                  fill="#8A6E35"
                />
                {/* Top diamond */}
                <polygon
                  points={`${cx},${cube.y} ${cube.x + w},${midY} ${cx},${botY} ${cube.x},${midY}`}
                  fill="#E7D6AE"
                />
                {/* Letter inside cube top */}
                <text
                  x={cx}
                  y={midY + 4}
                  textAnchor="middle"
                  fill="#5B4520"
                  fontSize="10.65"
                  fontWeight="700"
                >
                  {cube.label}
                </text>
              </g>
            );
          })}

          {/* Top dashed leader to PORTFOLIO BUSINESSES */}
          <line
            x1="337.25"
            y1="40.82"
            x2="401.15"
            y2="40.82"
            stroke="rgba(180, 150, 90, 0.5)"
            strokeWidth="0.89"
            strokeDasharray="1.77 3.55"
          />

          {/* 5 Layer leader lines & gold dots */}
          {HERO_STACK_LAYERS.map((layer) => (
            <g key={`${layer.id}-leader`}>
              <circle
                cx="355.44"
                cy={layer.leaderY}
                r="2.66"
                fill="#B4965A"
              />
              <line
                x1="357.22"
                y1={layer.leaderY}
                x2="401.15"
                y2={layer.leaderY}
                stroke="rgba(180, 150, 90, 0.5)"
                strokeWidth="0.89"
                strokeDasharray="1.77 3.55"
              />
            </g>
          ))}
        </svg>

        {/* Right labels matching exact Figma positions */}
        <div className="pointer-events-none absolute left-[410.02px] top-[27.51px]">
          <p className="text-[9.76px] font-bold uppercase leading-[1.25] tracking-[0.06em] text-[#B4965A]">
            PORTFOLIO
            <br />
            BUSINESSES
          </p>
          <p className="mt-[2.5px] text-[10.21px] leading-[1.3] text-[#9AA3B2]">
            Each chooses what
            <br />
            to reuse
          </p>
        </div>

        {HERO_STACK_LAYERS.map((layer) => {
          const isHovered = hoveredLayerId === layer.id;
          return (
            <div
              key={layer.id}
              onMouseEnter={() => setHoveredLayerId(layer.id)}
              onMouseLeave={() => setHoveredLayerId(null)}
              style={{ top: `${layer.labelTop}px` }}
              className={`absolute left-[410.02px] cursor-default transition-colors ${
                isHovered ? "text-[#E7D6AE]" : ""
              }`}
            >
              <p className="text-[12.42px] font-normal leading-tight text-white">
                {layer.title}
              </p>
              <p className="mt-[2px] text-[10.21px] leading-tight text-[#9AA3B2]">
                {layer.subtitle}
              </p>
            </div>
          );
        })}

        {/* Bottom-right glass callout note */}
        <div className="absolute left-[288px] top-[473.6px] z-20 flex h-[87.88px] w-[280px] items-center gap-[10px] border border-white/[0.12] bg-[#111C2E]/90 px-[15px] py-[12px] backdrop-blur-[8px]">
          <SvgIcon src={`${IMG_BASE}/icon-hero-note-info.svg`} size={20} />
          <p className="text-[12.5px] leading-[1.65] text-[#C9CFD8]">
            Illustrative capability map — not a product catalog, deployment map
            or list of live services.
          </p>
        </div>
      </div>

      {/* Mobile / tablet compact visual fallback */}
      <div className="flex flex-col gap-4 rounded-[2px] border border-white/10 bg-[#111C2E]/80 p-5 lg:hidden">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
          Portfolio businesses · Shared capabilities
        </p>
        <div className="flex flex-col gap-2">
          {HERO_STACK_LAYERS.map((layer) => (
            <div
              key={layer.id}
              className="flex items-center justify-between border border-[#B4965A]/30 bg-[#08111F]/70 px-3 py-2"
            >
              <span className="text-[13px] font-medium text-white">
                {layer.title}
              </span>
              <span className="text-[11px] text-[#9AA3B2]">{layer.subtitle}</span>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-2.5 border border-white/[0.12] bg-[#08111F]/80 p-3">
          <SvgIcon src={`${IMG_BASE}/icon-hero-note-info.svg`} size={18} />
          <p className="text-[12px] leading-[1.6] text-[#C9CFD8]">
            Illustrative capability map — not a product catalog, deployment map
            or list of live services.
          </p>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#08111F]">
      {/* Dark server rack photo */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={`${IMG_BASE}/hero-bg-servers.webp`}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.18] grayscale"
        />
      </div>

      {/* Figma multi-stop radial + linear gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 40%, rgba(52, 36, 61, 0.85) 0%, rgba(52, 36, 61, 0) 70%), linear-gradient(90deg, rgba(8, 17, 31, 1) 30%, rgba(8, 17, 31, 0.55) 100%)",
        }}
      />

      {/* Subtle gold architectural grid overlay */}
      <Image
        src={`${IMG_BASE}/hero-grid-pattern.svg`}
        alt=""
        fill
        aria-hidden="true"
        className="pointer-events-none object-cover opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(180,150,90,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(180,150,90,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 40%, black 80%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 40%, black 80%, transparent 100%)",
        }}
      />

      <SectionContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 pb-12 pt-11 lg:grid-cols-[minmax(0,1fr)_568px] lg:gap-[40px] lg:pb-[56px] lg:pt-[44px]">
          {/* Left copy column */}
          <div className="flex flex-col items-start gap-[16px]">
            <Eyebrow>Value creation · 03</Eyebrow>

            <h1 className="pt-[2px] text-[48px] font-bold leading-[1.12] tracking-[-0.04em] text-white sm:text-[64px] lg:text-[78px]">
              <span className="block">Technology</span>
              <span className="block text-[#B4965A]">Leverage</span>
            </h1>

            <p className="max-w-[560px] pt-[6px] text-[19px] leading-[1.5] text-[#E5E8EE] sm:text-[21px]">
              Shared technology can help specialist market businesses move with
              more focus — when reuse creates measurable value and the right
              controls are in place.
            </p>

            <p className="max-w-[560px] text-[16px] leading-[26.39px] text-[#AEB6C2]">
              Zoiko Markets can draw on wider Zoiko capabilities in cloud, AI,
              cybersecurity, identity, developer infrastructure and enterprise
              software where strategically appropriate. Each use case needs
              independent technical, legal, security and commercial evaluation.
            </p>

            {/* Stacked CTAs matching Figma layout */}
            <div className="flex flex-col items-start gap-[12px] pt-[16px]">
              <Link
                href="#shared-capabilities"
                className="inline-flex h-[46px] items-center gap-[10px] rounded-[2px] border border-white bg-white px-[22px] text-[14.5px] font-medium text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
              >
                <span>Explore shared strategic infrastructure</span>
                <SvgIcon
                  src={`${IMG_BASE}/icon-arrow-right-plum.svg`}
                  size={16}
                />
              </Link>

              <Link
                href="/our-approach-overview#operating-autonomy"
                className="inline-flex h-[46px] items-center rounded-[2px] border border-white/[0.35] px-[22px] text-[14.5px] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Learn how operating autonomy works
              </Link>
            </div>
          </div>

          {/* Right stack illustration */}
          <div className="pb-[7.4px]">
            <HeroStackDiagram />
          </div>
        </div>
      </SectionContainer>

      {/* Bottom Status Key Bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#08111F]/60">
        <SectionContainer className="py-[18px]">
          <div className="flex flex-wrap items-center justify-between gap-[16px] lg:gap-[22px]">
            <div className="flex flex-wrap items-center gap-x-[22px] gap-y-[12px]">
              <span className="pr-[4px] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white">
                Status key
              </span>
              <StatusPill status="published" />
              <StatusPill status="proposed" />
              <StatusPill status="verified" />
              <StatusPill status="withdrawn" />
            </div>

            <p className="text-[13px] leading-[1.65] text-[#AEB6C2]">
              Nothing on this page is marked verified live.
            </p>
          </div>
        </SectionContainer>
      </div>
    </section>
  );
}
