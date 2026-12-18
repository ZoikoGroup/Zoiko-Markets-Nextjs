import React from 'react';
import Image from 'next/image';
import {
  ArrowRightPlumIcon,
  HeroBadgeIcon,
  InfoCircleGoldIcon,
  RegulatoryScaleIcon,
} from './icons';
import { ON_PAGE_ANCHORS, SHORT_ANSWER_CALLOUTS } from './data';
import { ResponsiveLines } from './ui';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#08111F] px-5 sm:px-8 lg:px-[100px]">
      <div className="pointer-events-none absolute inset-0 opacity-[0.22]">
        <Image
          src="/images/focus-areas-infrastructure-adjacent-market-services/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(8, 17, 31, 1) 35%, rgba(8, 17, 31, 0.4) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1240px] pb-14 pt-10 lg:px-[32px] lg:pb-[64px] lg:pt-[28px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-[32px]">
          <div className="flex flex-col gap-[16px] lg:pt-[24px]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
              Focus areas / Infrastructure · 03
            </p>
            <h1 className="text-[46px] font-bold leading-none tracking-[-0.045em] text-white sm:text-[62px] lg:text-[72px]">
              Adjacent Market
              <br />
              Services
            </h1>
            <p className="max-w-[620px] pb-[8px] pt-[3.3px] text-[18px] leading-[27px] tracking-[-0.01em] text-[#E4E8EE] lg:text-[19px] lg:leading-[28px] xl:text-[22px] xl:leading-[30.8px]">
              <span className="lg:whitespace-nowrap">Selective services that strengthen the markets portfolio by</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              <span className="lg:whitespace-nowrap">connecting specialist information, workflows and</span>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              operating infrastructure.
            </p>

            <div>
              <div className="inline-flex items-center gap-[10px] border border-[#B4965A]/45 px-[14px] py-[9.6px]">
                <HeroBadgeIcon />
                <span className="text-[13.5px] leading-[22.28px] text-[#E8D9B5]">
                  Strategic focus area — not a catalog of live products
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-[12px] pt-[14px]">
              <a
                href="#inclusion-test"
                className="inline-flex h-[46px] items-center gap-[10px] rounded-[2px] border border-white bg-white px-[22px] text-[14.5px] font-medium text-[#34243D] transition-colors hover:bg-[#F7F8F3]"
              >
                <span>See the inclusion test</span>
                <ArrowRightPlumIcon />
              </a>
              <a
                href="#candidate-areas"
                className="inline-flex h-[46px] items-center rounded-[2px] border border-white/40 px-[22px] text-[14.5px] font-medium text-white transition-colors hover:bg-white/10"
              >
                Candidate areas
              </a>
            </div>
          </div>

          <div className="relative flex w-full items-center justify-center lg:justify-end">
            <Image
              src="/images/focus-areas-infrastructure-adjacent-market-services/hero-illustration.webp"
              alt="Illustration: a core markets platform of three stacked layers at the center, with five smaller adjacent service modules linked to it by dashed lines, and faint outlines beyond the portfolio boundary."
              width={646}
              height={474}
              priority
              sizes="(min-width: 1280px) 646px, (min-width: 1024px) 520px, 100vw"
              className="h-auto w-full max-w-[646px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function OnPageNavBar() {
  return (
    <div className="border-b border-[#DCDED9] bg-[#F7F8F3] px-4 sm:px-6 lg:px-[24px]">
      <nav
        aria-label="On this page"
        className="mx-auto flex h-[60px] max-w-[1260px] flex-nowrap items-center justify-between gap-1 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {ON_PAGE_ANCHORS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 whitespace-nowrap px-[5px] py-[8px] text-[12px] leading-[20px] text-[#5F6863] transition-colors hover:text-[#1F2925] xl:px-[7px] xl:text-[12.5px]"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}

export function ShortAnswerSection() {
  return (
    <section className="border-b border-[#DCDED9] bg-[#E8EEE7] px-5 sm:px-8 lg:px-[100px]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 py-[44px] lg:grid-cols-2 lg:gap-[48px] lg:px-[32px]">
        <p className="text-[18px] leading-[27px] tracking-[-0.01em] text-[#1F2925] xl:text-[21px] xl:leading-[30.44px]">
          <span className="lg:whitespace-nowrap">Zoiko Markets may evaluate adjacent market services</span>
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          <span className="lg:whitespace-nowrap">where they improve portfolio fit, market relevance and</span>
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          <span className="lg:whitespace-nowrap">shared technology leverage. Additional mandate areas</span>
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          require formal approval.
        </p>

        <div className="flex flex-col gap-[12px]">
          {SHORT_ANSWER_CALLOUTS.map((callout, index) => (
            <div
              key={callout.prefix}
              className="flex items-start gap-[12px] border-l-2 border-[#B4965A] bg-white px-[16px] py-[14px]"
            >
              <span className="pt-[2px]">
                {index === 0 ? <InfoCircleGoldIcon /> : <RegulatoryScaleIcon />}
              </span>
              <p className="text-[13px] leading-[21px] text-[#3C4641] xl:text-[14.5px] xl:leading-[23.92px]">
                <strong className="font-bold text-[#1F2925]">{callout.prefix}</strong>
                <ResponsiveLines lines={callout.lines} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
