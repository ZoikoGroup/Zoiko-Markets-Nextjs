"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CAPABILITY_CARDS, LENS_ROLES } from "./data";
import { TlContainer, TlEyebrow, TlStatusPill, TlSvgIcon } from "./ui";

export function TlHeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#150C1B] pt-[36px] pb-[88px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/technology-leverage/hero-grid-bg.svg"
          alt=""
          fill
          className="object-cover opacity-50"
        />
        <Image
          src="/images/technology-leverage/hero-mask-bg.svg"
          alt=""
          fill
          className="object-cover opacity-60"
        />
      </div>

      <TlContainer className="relative z-10 flex flex-col gap-[32px]">
        <div className="grid grid-cols-1 items-center gap-[44px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-[56px]">
          {/* Left Hero Copy */}
          <div className="flex flex-col gap-[11px]">
            <div className="inline-flex w-fit items-center gap-[8px] rounded-full border border-white/18 bg-white/8 px-[14px] py-[6px]">
              <span
                aria-hidden="true"
                className="h-[8px] w-[8px] rounded-full bg-[#B4965A] shadow-[0_0_0_4px_rgba(180,150,90,0.25)]"
              />
              <span className="text-[13px] font-semibold leading-[1.6] text-[#E9DBB9]">
                Value Creation · 03
              </span>
            </div>

            <h1 className="pt-[6px] tracking-[-0.055em]">
              <span className="block text-[52px] font-extrabold leading-[0.94] text-white sm:text-[72px] xl:text-[92.2px]">
                Technology
              </span>
              <span
                className="block bg-clip-text pb-[2px] text-[52px] font-extrabold leading-[0.94] text-transparent sm:text-[72px] xl:text-[92.2px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #E9DBB9 0%, #B4965A 60%, #E9D8B0 100%)",
                }}
              >
                Leverage
              </span>
            </h1>

            <p className="pt-[11px] text-[19px] font-medium leading-[1.5] text-white sm:text-[21px]">
              Shared technology can help specialist market businesses move with
              more focus—when reuse creates measurable value and the right
              controls are in place.
            </p>

            <p className="text-[16px] leading-[1.6] text-white/82">
              Zoiko Markets can draw on wider Zoiko capabilities in cloud, AI,
              cybersecurity, identity, developer infrastructure and enterprise
              software where strategically appropriate. Each use case needs
              independent technical, legal, security and commercial evaluation.
            </p>

            <div className="flex flex-wrap items-center gap-[14px] pt-[15px]">
              <Link
                href="/shared-strategic-infrastructure"
                className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-white px-[28px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#FBF9F5]"
              >
                <span>Explore shared strategic infrastructure</span>
                <TlSvgIcon
                  src="/images/technology-leverage/icon-hero-arrow.svg"
                  size={18}
                />
              </Link>
              <a
                href="#choose-lens"
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-white/50 px-[28px] text-[16.5px] font-semibold leading-[1.2] text-white transition hover:bg-white/10"
              >
                Find your starting point
              </a>
            </div>

            <div className="flex max-w-[560px] items-start gap-[10px] pt-[7px]">
              <span className="pt-[2px]">
                <TlSvgIcon
                  src="/images/technology-leverage/icon-hero-disclaimer.svg"
                  size={18}
                />
              </span>
              <p className="text-[14px] leading-[22.4px] text-white/72">
                This page describes portfolio-level strategic principles. It
                does not establish that any particular integration, technology
                service or capability is deployed or available to every
                portfolio business.
              </p>
            </div>
          </div>

          {/* Right Bento Photo + Claims Legend */}
          <div
            id="hero-claims"
            className="grid grid-cols-1 gap-[12px] sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] sm:grid-rows-[190px_170px_150px]"
          >
            {/* Cloud (Left tall span 2 rows) */}
            <div className="relative min-h-[240px] overflow-hidden rounded-[22px] rounded-tr-[90px] border border-white/14 sm:row-span-2">
              <Image
                src="/images/technology-leverage/hero-cloud.webp"
                alt="Cloud infrastructure working in orbit"
                fill
                sizes="(min-width: 1024px) 320px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21,12,27,0.08) 40%, rgba(21,12,27,0.8) 100%)",
                }}
              />
              <span className="absolute bottom-[15px] left-[15px] rounded-full border border-white/30 bg-white/16 px-[11px] py-[4px] text-[13px] font-bold text-white backdrop-blur-[6px]">
                Cloud
              </span>
            </div>

            {/* AI (Top right) */}
            <div className="relative min-h-[190px] overflow-hidden rounded-[22px] border border-white/14">
              <Image
                src="/images/technology-leverage/hero-ai.webp"
                alt="Governed AI systems"
                fill
                sizes="(min-width: 1024px) 245px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21,12,27,0.08) 40%, rgba(21,12,27,0.8) 100%)",
                }}
              />
              <span className="absolute bottom-[15px] left-[15px] rounded-full border border-white/30 bg-white/16 px-[11px] py-[4px] text-[13px] font-bold text-white backdrop-blur-[6px]">
                AI
              </span>
            </div>

            {/* Developer (Bottom right span 2 rows) */}
            <div className="relative min-h-[240px] overflow-hidden rounded-[22px] border border-white/14 sm:row-span-2">
              <Image
                src="/images/technology-leverage/hero-developer.webp"
                alt="Developer infrastructure workflows"
                fill
                sizes="(min-width: 1024px) 245px, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21,12,27,0.08) 40%, rgba(21,12,27,0.8) 100%)",
                }}
              />
              <span className="absolute bottom-[15px] left-[15px] rounded-full border border-white/30 bg-white/16 px-[11px] py-[4px] text-[13px] font-bold text-white backdrop-blur-[6px]">
                Developer
              </span>
            </div>

            {/* Claims Legend Box (Bottom left) */}
            <div className="flex flex-col gap-[10px] self-end rounded-[20px] border border-white/22 bg-white/10 px-[18px] py-[16px] shadow-[0_20px_40px_rgba(0,0,0,0.3)] backdrop-blur-[14px]">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-[#E9DBB9]">
                How to read claims here
              </p>
              <ul className="flex flex-col gap-[6px]">
                <li>
                  <TlStatusPill tone="published" label="Published principle" />
                </li>
                <li>
                  <TlStatusPill tone="proposed-white" label="Proposed pattern" />
                </li>
                <li className="flex flex-wrap items-center gap-[6px]">
                  <TlStatusPill tone="verified" label="Verified live" />
                  <span className="text-[13px] italic text-white/75">
                    none yet
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </TlContainer>
    </section>
  );
}

export function ChooseYourLensSection() {
  const [activeId, setActiveId] = useState(LENS_ROLES[0].id);
  const current =
    LENS_ROLES.find((role) => role.id === activeId) ?? LENS_ROLES[0];

  return (
    <section
      id="choose-lens"
      className="border-b border-[#E7E1E9] bg-[#FBF9F5] pt-[56px] pb-[64px]"
    >
      <TlContainer className="flex flex-col gap-[18px]">
        <div className="flex flex-col justify-between gap-[10px] lg:flex-row lg:items-baseline">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[32px]">
            Choose your lens
          </h2>
          <p className="text-[16px] leading-[1.6] text-[#4B4452]">
            Six roles, six questions. Pick yours for a short path through this
            page.
          </p>
        </div>

        <div className="flex flex-col gap-[14px]">
          <div
            role="tablist"
            aria-label="Your role"
            className="flex flex-wrap gap-[8px] rounded-[24px] border border-[#E7E1E9] bg-white p-[6px] sm:w-fit sm:rounded-full"
          >
            {LENS_ROLES.map((role) => {
              const isSelected = role.id === current.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(role.id)}
                  className={`rounded-full px-[18px] py-[10px] text-[14px] font-semibold transition ${
                    isSelected
                      ? "bg-[#34243D] text-white shadow-[0_14px_34px_-18px_rgba(21,12,27,0.35)]"
                      : "text-[#1D1722] hover:bg-[#F7F3F8]"
                  }`}
                >
                  {role.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white shadow-[0_14px_34px_-18px_rgba(21,12,27,0.16)] md:grid-cols-[280px_minmax(0,1fr)]"
          >
            <div className="relative h-[220px] w-full md:h-auto">
              <Image
                src={current.image}
                alt={current.alt}
                fill
                sizes="(min-width: 768px) 280px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col justify-center gap-[14px] px-[24px] py-[32px] sm:px-[28px] sm:py-[44px]">
              <p className="text-[20px] font-bold italic leading-[1.6] tracking-[-0.01em] text-[#1D1722] sm:text-[22px]">
                {current.quote}
              </p>
              <ol className="grid grid-cols-1 gap-[10px] sm:grid-cols-3">
                {current.links.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="flex items-center rounded-[14px] bg-[#F7F3F8] p-[14px] text-[14.5px] font-semibold text-[#34243D] transition hover:bg-[#ECE8F6]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </TlContainer>
    </section>
  );
}

export function CapabilitiesGridSection() {
  return (
    <section
      id="capabilities"
      className="scroll-mt-[84px] bg-white py-[96px] lg:py-[112px]"
    >
      <TlContainer className="flex flex-col gap-[36px]">
        <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end lg:gap-[40px]">
          <div className="flex flex-col gap-[16px] pt-[6px]">
            <TlEyebrow>Five capability areas</TlEyebrow>
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.035em] text-[#1D1722] sm:text-[46px]">
              What could be shared
            </h2>
          </div>
          <p className="max-w-[520px] text-[16.5px] leading-[1.6] text-[#4B4452]">
            Categories named on About Us, not a product catalog. No vendor names
            or logos are implied.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[260px_260px]">
          {CAPABILITY_CARDS.map((card) => (
            <li
              key={card.id}
              className={`group relative flex min-h-[260px] flex-col overflow-hidden rounded-[26px] ${card.gridClass}`}
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 420px, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: card.isNoteCard
                    ? "linear-gradient(180deg, rgba(52, 36, 61, 0.55) 0%, rgba(21, 12, 27, 0.94) 100%)"
                    : "linear-gradient(180deg, rgba(21, 12, 27, 0.05) 20%, rgba(21, 12, 27, 0.9) 85%)",
                }}
              />

              {card.href ? (
                <a
                  href={card.href}
                  className="relative z-10 flex h-full flex-col justify-end gap-[8px] p-[22px]"
                >
                  <div className="flex items-center gap-[10px]">
                    <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[11px] border border-white/30 bg-white/16 backdrop-blur-[6px]">
                      <TlSvgIcon src={card.icon} size={18} />
                    </span>
                    <strong className="whitespace-pre-line text-[21px] font-extrabold leading-[1.3] tracking-[-0.02em] text-white">
                      {card.title}
                    </strong>
                  </div>
                  <p className="text-[14.5px] leading-[23.2px] text-white/85">
                    {card.description}
                  </p>
                  {card.pill && (
                    <TlStatusPill tone="published" label={card.pill} />
                  )}
                </a>
              ) : (
                <div className="relative z-10 flex h-full flex-col justify-end gap-[8px] p-[22px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[11px] border border-white/30 bg-white/16 backdrop-blur-[6px]">
                      <TlSvgIcon src={card.icon} size={18} />
                    </span>
                    <strong className="whitespace-pre-line text-[18px] font-extrabold leading-[1.35] tracking-[-0.02em] text-white">
                      {card.title}
                    </strong>
                  </div>
                  <p className="text-[14.5px] leading-[23.2px] text-white/85">
                    {card.description}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </TlContainer>
    </section>
  );
}
