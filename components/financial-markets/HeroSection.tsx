import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { HERO_MINI_CARDS, HERO_NETWORK_NODES } from './data';
import { ArrowDownIcon, ArrowRightIcon, InfoCircleGoldIcon } from './icons';
import { EyebrowLabel, SectionContainer, StatusPill } from './ui';

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden py-[56px] pb-[88px] lg:pt-[56px] lg:pb-[104px]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 88% 10%, rgba(180, 150, 90, 0.22) 0%, rgba(180, 150, 90, 0) 60%), radial-gradient(circle at -10% 110%, rgba(94, 72, 112, 0.55) 0%, rgba(94, 72, 112, 0) 60%), linear-gradient(167deg, rgba(30, 18, 38, 1) 0%, rgba(21, 12, 27, 1) 100%)',
      }}
    >
      {/* Subtle geometric background overlay exported from Figma */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-100">
        <Image
          src="/images/financial-markets/hero-mask-bg.svg"
          alt=""
          fill
          priority
          className="object-cover object-top"
        />
      </div>

      <SectionContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[64px]">
          {/* Left Column */}
          <div className="flex flex-col gap-[15.2px]">
            <div className="pt-[22.91px]">
              <EyebrowLabel text="Focus Areas / Intelligence & Data" tone="dark" />
            </div>

            <div className="flex flex-col gap-[25.6px] pt-[0.8px]">
              <h1 className="whitespace-pre-line text-[52px] font-extrabold leading-[0.98] tracking-[-0.04em] text-white sm:text-[72px] lg:text-[96px] lg:leading-[94.08px]">
                {'Financial\nMarkets'}
              </h1>
              <div
                className="h-[4px] w-[96px] rounded-[4px]"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(180, 150, 90, 1) 0%, rgba(180, 150, 90, 0) 100%)',
                }}
              />
            </div>

            <div className="pt-[9.98px] pb-[0.53px]">
              <p className="whitespace-pre-line text-[19px] font-medium leading-[1.45] tracking-[-0.01em] text-white lg:text-[23px] lg:leading-[33.34px]">
                {
                  'Financial markets depend on trustworthy information,\nrepeatable research and infrastructure that connects people,\nsystems and decisions. Zoiko Markets builds and owns\nspecialist businesses focused on those underlying\ncapabilities.'
                }
              </p>
            </div>

            <div className="max-w-[612px]">
              <p className="whitespace-pre-line text-[16px] font-normal leading-[26px] text-[rgba(255,255,255,0.78)] lg:text-[17px] lg:leading-[27.2px]">
                {
                  'We focus on improving how market information is organized, traced,\nreviewed and made operationally useful, through a governed portfolio of\nspecialist businesses.'
                }
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-stretch gap-[14px] pt-[20.8px]">
              <Link
                href="#intelligence-data-pathways"
                className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] py-[17.5px] text-[16.5px] font-semibold leading-[1.2em] text-[#34243D] transition-colors hover:bg-[#F5ECD9]"
              >
                <span>Explore the focus areas</span>
                <ArrowDownIcon className="h-[18px] w-[18px] text-[#34243D]" />
              </Link>
              <Link
                href="#scope"
                className="inline-flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.5)] px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2em] text-white transition-colors hover:border-white hover:bg-[rgba(255,255,255,0.08)]"
              >
                Read our scope first
              </Link>
            </div>

            {/* Disclaimer badge */}
            <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[10px] pt-[12.8px]">
              <StatusPill label="Strategic focus" variant="strategic" />
              <p className="text-[14.5px] font-normal leading-[23.2px] text-[rgba(255,255,255,0.7)]">
                A focus area, not a trading service, broker or investment product.
              </p>
            </div>
          </div>

          {/* Right Column: Network Diagram Card */}
          <div className="mx-auto w-full max-w-[473.33px]">
            <figure className="relative">
              <div
                className="relative h-[470px] w-full overflow-visible sm:h-[511.19px]"
              >
                {/* Rounded Main Image Card */}
                <div
                  className="relative h-full w-full overflow-hidden rounded-[28px] border border-[rgba(215,192,143,0.25)] bg-[#150C1B]"
                  style={{
                    boxShadow: '0px 40px 80px -30px rgba(0, 0, 0, 0.6)',
                  }}
                >
                  <Image
                    src="/images/financial-markets/hero-backdrop.webp"
                    alt="City lights at night seen from a hillside, with roads tracing paths between districts"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 474px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(30, 18, 38, 0.38) 0%, rgba(30, 18, 38, 0.12) 40%, rgba(30, 18, 38, 0.7) 100%)',
                    }}
                  />
                </div>

                {/* Network Lines SVG Overlay */}
                <div className="pointer-events-none absolute inset-0">
                  <Image
                    src="/images/financial-markets/hero-network-lines.svg"
                    alt=""
                    fill
                    priority
                    className="object-contain"
                  />
                </div>

                {/* Floating Node Pills */}
                <div className="pointer-events-none absolute inset-0 hidden sm:block">
                  {HERO_NETWORK_NODES.map((node) => (
                    <div
                      key={node.label}
                      className="absolute flex h-[38.8px] items-center gap-[8px] rounded-full border border-[rgba(255,255,255,0.22)] bg-[rgba(21,12,27,0.72)] px-[13px] text-[13px] font-semibold leading-[1.6em] text-white backdrop-blur-[6px]"
                      style={{
                        left: `${(node.x / 473.33) * 100}%`,
                        top: `${(node.y / 511.19) * 100}%`,
                      }}
                    >
                      <span
                        className="h-[8px] w-[8px] shrink-0 rounded-full bg-[#D7C08F]"
                        style={{
                          boxShadow: '0 0 0 4px rgba(180, 150, 90, 0.25)',
                        }}
                      />
                      <span className="whitespace-nowrap">{node.label}</span>
                    </div>
                  ))}

                  {/* Highlighted Center Pill: Evidence record */}
                  <div
                    className="absolute flex h-[49.19px] items-center gap-[8px] rounded-full border border-[#E9DBB9] bg-[#B4965A] px-[18px] text-[14.5px] font-semibold leading-[1.6em] text-[#150C1B] backdrop-blur-[6px]"
                    style={{
                      left: `${(147.64 / 473.33) * 100}%`,
                      top: `${(231 / 511.19) * 100}%`,
                      boxShadow:
                        '0px 20px 40px -12px rgba(0, 0, 0, 0.5), 0px 0px 0px 10px rgba(180, 150, 90, 0.18)',
                    }}
                  >
                    <ArrowRightIcon className="h-[18px] w-[18px] text-[#150C1B]" />
                    <span className="whitespace-nowrap">Evidence record</span>
                  </div>
                </div>

                {/* Bottom Overlapping 3 Mini Photo Cards */}
                <div className="absolute -bottom-[59.3px] left-[18px] right-[18px] grid grid-cols-3 gap-[12px]">
                  {HERO_MINI_CARDS.map((card) => (
                    <div
                      key={card.label}
                      className="relative h-[103.31px] overflow-hidden rounded-[14px] border-4 border-[#1E1226] bg-[#1E1226]"
                      style={{
                        boxShadow: '0px 16px 30px -14px rgba(0, 0, 0, 0.6)',
                      }}
                    >
                      <Image
                        src={card.image}
                        alt={card.alt}
                        fill
                        sizes="140px"
                        className="object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(21, 12, 27, 0) 35%, rgba(21, 12, 27, 0.85) 100%)',
                        }}
                      />
                      <span className="absolute bottom-[10px] left-[12px] text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-[#E9DBB9]">
                        {card.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Caption */}
              <figcaption className="mt-[75.32px] flex items-start gap-[8px]">
                <InfoCircleGoldIcon className="mt-[2px] h-[15px] w-[15px] shrink-0" />
                <span className="whitespace-pre-line text-[13px] font-normal leading-[1.6em] text-[rgba(255,255,255,0.66)]">
                  {
                    'Illustrative concept. Lines show how information can flow, not live\nconnections or named participants.'
                  }
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
