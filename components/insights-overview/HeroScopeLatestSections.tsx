import Image from "next/image";
import Link from "next/link";
import {
  HERO_ASSETS,
  HERO_DOORWAYS,
  LATEST_LINKS,
  LATEST_LIST_FIELDS,
  MARQUEE_ITEMS,
  SCOPE_COVERS,
  SCOPE_DOESNT_COVER,
  SECTION_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function HeroThreeDoorwaysSection() {
  return (
    <section
      aria-labelledby="insights-hero-title"
      className="relative overflow-hidden bg-[#150C1B] pt-[40px]"
    >
      <Image
        src={HERO_ASSETS.bg}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.96) 0%, rgba(30, 18, 38, 0.86) 45%, rgba(52, 36, 61, 0.55) 100%), radial-gradient(circle at 80% 40%, rgba(180, 150, 90, 0.25) 0%, rgba(180, 150, 90, 0) 70%)",
        }}
      />

      <PageContainer className="relative z-10 pb-[56px]">
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1fr_1.05fr]">
          {/* Left Copy Column */}
          <div className="flex flex-col gap-[10.8px]">
            <div className="pt-[12px] lg:pt-[27px]">
              <EyebrowRow tone="straw">Zoiko Markets / Insights</EyebrowRow>
            </div>

            <h1
              id="insights-hero-title"
              className="pt-[4px] text-[52px] font-extrabold leading-[0.94] tracking-[-0.05em] sm:text-[72px] lg:text-[89.3px]"
            >
              <span className="block text-white">Insights</span>
              <span
                className="block bg-clip-text pb-[6.3px] text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(233, 219, 185, 1) 0%, rgba(180, 150, 90, 1) 55%, rgba(233, 201, 138, 1) 100%)",
                }}
              >
                Overview
              </span>
            </h1>

            <p className="pt-[10.4px] text-[20px] font-semibold leading-[1.35] tracking-[-0.01em] text-white sm:text-[24px] sm:leading-[32.39px]">
              Perspectives on the information, systems and governance behind
              better-functioning markets.
            </p>

            <p className="max-w-[512px] text-[16px] leading-[1.6] text-white/80">
              Explore approved corporate viewpoints on market intelligence,
              financial data, traceable evidence, technology and
              infrastructure.
            </p>

            <div className="flex flex-wrap items-center gap-[12px] pt-[17px] pb-[9px]">
              <Link
                href="/perspectives"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[20px] py-[16.5px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#FBF9F5]"
              >
                Explore Perspectives
                <SvgIcon src={HERO_ASSETS.arrow} size={18} />
              </Link>
              <Link
                href="#topics"
                className="inline-flex items-center justify-center rounded-full border border-white/50 px-[20px] py-[15.5px] text-[16.5px] font-semibold leading-[1.2] text-white transition hover:border-white hover:bg-white/10"
              >
                Start with a topic
              </Link>
            </div>

            <div className="flex max-w-[459px] items-start gap-[10px] rounded-[12px] border border-white/[0.16] bg-white/[0.07] px-[16px] py-[12px]">
              <span className="pt-[2px]">
                <SvgIcon src={HERO_ASSETS.trust} size={18} />
              </span>
              <p className="text-[13.5px] leading-[1.6] text-white/80">
                General corporate information, not personalized investment
                advice, investment recommendations or an offer of regulated
                financial services.
              </p>
            </div>
          </div>

          {/* Right Three Doorways Arches */}
          <ul
            aria-label="Explore Insights"
            className="grid grid-cols-1 gap-[16px] pt-[16px] sm:grid-cols-3 lg:pt-[20px]"
          >
            {HERO_DOORWAYS.map((door) => {
              const cardContent = (
                <>
                  <div
                    className={
                      door.active
                        ? "relative h-[280px] w-full overflow-hidden rounded-t-[120px] rounded-b-[18px] border-[3px] border-[#B4965A] shadow-[0_40px_70px_-30px_rgba(0,0,0,0.8),0_0_0_8px_rgba(180,150,90,0.18)] sm:h-[340px]"
                        : "relative h-[280px] w-full overflow-hidden rounded-t-[120px] rounded-b-[18px] border-2 border-white/[0.22] shadow-[0_40px_70px_-30px_rgba(0,0,0,0.8)] transition duration-300 group-hover:border-[#D7C08F] sm:h-[340px]"
                    }
                  >
                    <Image
                      src={door.image}
                      alt={door.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 186px"
                      className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        backgroundImage:
                          "linear-gradient(180deg, rgba(21, 12, 27, 0) 50%, rgba(21, 12, 27, 0.6) 100%)",
                      }}
                    />
                  </div>

                  <div className="flex flex-col gap-[2px] px-[4px]">
                    {door.active ? (
                      <span className="w-fit rounded-full bg-[#B4965A] px-[9px] py-[3px] text-[11px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#150C1B]">
                        {door.badge}
                      </span>
                    ) : (
                      <span className="text-[11px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
                        {door.badge}
                      </span>
                    )}
                    <strong className="text-[17px] font-bold leading-[1.25] text-white">
                      {door.title}
                    </strong>
                    <span className="text-[13.5px] leading-[1.6] text-white/[0.72]">
                      {door.subtitle}
                    </span>
                  </div>
                </>
              );

              return (
                <li
                  key={door.title}
                  className={`flex flex-col gap-[14px] ${door.offsetClass}`}
                >
                  {door.href ? (
                    <Link
                      href={door.href}
                      className="group flex flex-col gap-[14px]"
                    >
                      {cardContent}
                    </Link>
                  ) : (
                    <div className="flex flex-col gap-[14px]">{cardContent}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </PageContainer>

      {/* Bottom Gold Marquee Band */}
      <div className="relative z-10 overflow-hidden border-t border-white/20 bg-[#B4965A] py-[16px]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-[26px] gap-y-[8px] px-5">
          {MARQUEE_ITEMS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-[26px] text-[18px] font-extrabold leading-[1.6] tracking-[-0.01em] text-[#150C1B]"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="text-[12px] opacity-60">
                ◆
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ScopeSection() {
  return (
    <section
      id="editorial-scope"
      aria-labelledby="scope-heading"
      className="bg-white pt-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Editorial scope</EyebrowRow>
            <h2
              id="scope-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              What this hub covers, and what it doesn’t
            </h2>
          </div>
          <p className="text-[18px] leading-[1.6] text-[#6B6372]">
            Zoiko Markets is a specialist markets holding company within Zoiko
            Financial Group Inc. It doesn’t provide trading or advisory
            services.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
          {/* Covers */}
          <div className="flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white sm:flex-row">
            <div className="relative min-h-[200px] w-full shrink-0 sm:w-[220px]">
              <Image
                src={SECTION_ASSETS.scopeCovers}
                alt="A modern office with people working at desks"
                fill
                sizes="(max-width: 640px) 100vw, 220px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[13px] p-[26px]">
              <div className="flex items-center gap-[10px]">
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full bg-[#34243D]">
                  <SvgIcon src={SECTION_ASSETS.scopeCoversIcon} size={18} />
                </span>
                <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  Covers
                </h3>
              </div>

              <ul className="flex flex-col gap-[9px]">
                {SCOPE_COVERS.map((item) => (
                  <li key={item} className="relative pl-[20px]">
                    <span
                      aria-hidden="true"
                      className="absolute top-[9px] left-0 h-[9px] w-[9px] rounded-full bg-[#B4965A]"
                    />
                    <span className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Doesn't cover */}
          <div className="flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-[#FBF9F5] sm:flex-row">
            <div className="relative min-h-[200px] w-full shrink-0 sm:w-[220px]">
              <Image
                src={SECTION_ASSETS.scopeDoesnt}
                alt="A snow-capped mountain under heavy storm clouds"
                fill
                sizes="(max-width: 640px) 100vw, 220px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[13px] p-[26px]">
              <div className="flex items-center gap-[10px]">
                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border border-[#E7E1E9] bg-white">
                  <SvgIcon src={SECTION_ASSETS.scopeDoesntIcon} size={16} />
                </span>
                <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  Doesn’t cover
                </h3>
              </div>

              <ul className="flex flex-col gap-[9px]">
                {SCOPE_DOESNT_COVER.map((item) => (
                  <li key={item} className="relative pl-[20px]">
                    <span
                      aria-hidden="true"
                      className="absolute top-0 left-[2px] font-bold text-[#6B6372]"
                    >
                      –
                    </span>
                    <span className="text-[15.5px] leading-[1.6] text-[#1D1722]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function LatestInsightsEmptySection() {
  return (
    <section
      aria-labelledby="latest-insights-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-[#F7F3F8] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[280px] w-full lg:min-h-[441px]">
            <Image
              src={SECTION_ASSETS.latestEmpty}
              alt="A cup of coffee and glasses on a café table"
              fill
              sizes="(max-width: 1024px) 100vw, 540px"
              className="object-cover"
            />
            <span className="absolute top-[20px] left-[20px] rounded-full bg-white px-[14px] py-[7px] text-[13px] font-bold leading-[1.6] text-[#34243D] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
              0 published insights
            </span>
          </div>

          <div className="flex flex-col justify-center gap-[13px] p-[28px] sm:p-[44px]">
            <EyebrowRow className="pb-[8px]">Latest insights</EyebrowRow>

            <h2
              id="latest-insights-heading"
              className="text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#1D1722] sm:text-[32px]"
            >
              Insights and publications will appear here when released.
            </h2>

            <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
              Explore our published corporate overview in the meantime. Only
              approved, published items will ever be listed, newest first.
            </p>

            {/* Metadata Tags */}
            <div
              aria-label="What each listed item will show"
              className="flex flex-wrap gap-[8px] pt-[2px]"
            >
              {LATEST_LIST_FIELDS.map((field) => (
                <span
                  key={field}
                  className="rounded-[8px] border border-dashed border-[#DDD3E3] bg-white px-[10px] py-[4.5px] font-mono text-[12px] leading-[1.6] text-[#34243D]"
                >
                  {field}
                </span>
              ))}
            </div>

            {/* Destination Links */}
            <ul className="grid grid-cols-1 gap-[8px] pt-[4px] sm:grid-cols-3">
              {LATEST_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex h-full items-center gap-[10px] rounded-[14px] border border-[#E7E1E9] bg-white px-[14px] py-[11px] transition hover:border-[#B4965A]"
                  >
                    <SvgIcon src={item.icon} size={20} />
                    <span className="text-[14.5px] font-semibold leading-[1.35] text-[#1D1722]">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
