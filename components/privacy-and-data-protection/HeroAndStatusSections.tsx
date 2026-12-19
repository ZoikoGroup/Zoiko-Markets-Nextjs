import Image from "next/image";
import Link from "next/link";
import {
  HERO_ASSETS,
  HERO_PILLS,
  QUICK_STATUS_ITEMS,
  TRUTH_LEGEND_ITEMS,
} from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function HeroSection() {
  return (
    <section
      aria-labelledby="privacy-hero-title"
      className="relative overflow-hidden bg-[#150C1B] pt-[40px] pb-[84px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 78% 50%, rgba(180, 150, 90, 0.26) 0%, rgba(180, 150, 90, 0) 70%), radial-gradient(circle at 0% 0%, rgba(107, 74, 125, 0.55) 0%, rgba(107, 74, 125, 0) 70%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.06fr_1fr]">
          {/* Left Copy Column */}
          <div className="flex flex-col gap-[12px]">
            <div className="pt-[12px] lg:pt-[26px]">
              <EyebrowRow tone="straw">Governance / Trust</EyebrowRow>
            </div>

            <h1
              id="privacy-hero-title"
              className="pt-[4px] text-[48px] font-extrabold leading-[0.98] tracking-[-0.045em] sm:text-[64px] lg:text-[77.8px]"
            >
              <span className="block text-white">Privacy &amp;</span>
              <span className="block bg-gradient-to-r from-[#E9DBB9] via-[#B4965A] to-[#E9C98A] bg-clip-text pb-[4.67px] text-transparent">
                Data Protection
              </span>
            </h1>

            <p className="max-w-[540px] pt-[10px] text-[18px] font-medium leading-[1.5] text-white sm:text-[20px]">
              Explore how privacy responsibilities should be defined across
              corporate interactions, operating companies and approved services.
            </p>

            <div className="mt-[2px] max-w-[512px] border-l-[3px] border-[#B4965A] pl-[17px]">
              <p className="text-[15.5px] leading-[1.6] text-white/80">
                Zoiko Markets describes privacy and responsible data handling as
                part of its governance approach. Detailed processing terms and
                rights depend on the applicable, approved privacy notice.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[12px] pt-[16px] pb-[8px]">
              <Link
                href="#who-is-responsible"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[20px] py-[16px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#FBF9F5]"
              >
                See who is responsible
                <SvgIcon src={HERO_ASSETS.arrow} size={18} />
              </Link>
              <Link
                href="#data-lifecycle"
                className="inline-flex items-center justify-center rounded-full border border-white/50 px-[20px] py-[16px] text-[16.5px] font-semibold leading-[1.2] text-white transition hover:border-white hover:bg-white/10"
              >
                Follow the data lifecycle
              </Link>
            </div>

            <div className="flex max-w-[476px] items-start gap-[10px] rounded-[12px] border border-white/[0.16] bg-white/[0.07] px-[16px] py-[12px]">
              <span className="pt-[2px]">
                <SvgIcon src={HERO_ASSETS.info} size={18} />
              </span>
              <p className="text-[14px] leading-[22.4px] text-white/80">
                This page is informational. It doesn’t replace the applicable
                Privacy Notice or legal rights information.
              </p>
            </div>
          </div>

          {/* Right Collage Column */}
          <div className="relative mx-auto h-[500px] w-full max-w-[576px] sm:h-[560px]">
            <Image
              src={HERO_ASSETS.rings}
              alt=""
              width={560}
              height={560}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 h-auto w-[420px] -translate-x-1/2 sm:left-[8px] sm:w-[560px] sm:translate-x-0"
            />

            {/* Central Arch Image */}
            <div className="absolute top-[20px] left-1/2 h-[440px] w-[280px] -translate-x-1/2 overflow-hidden rounded-t-[170px] rounded-b-[28px] border-[6px] border-white/[0.08] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] sm:left-[123px] sm:h-[500px] sm:w-[330px] sm:translate-x-0">
              <Image
                src={HERO_ASSETS.main}
                alt="Zoiko Markets workspace and privacy governance review"
                fill
                priority
                sizes="(max-width: 640px) 280px, 330px"
                className="object-cover"
              />
            </div>

            {/* Top Left Circle */}
            <div className="absolute top-[28px] left-[4px] h-[108px] w-[108px] overflow-hidden rounded-full border-4 border-[#150C1B] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7),0_0_0_2px_rgba(215,192,143,1)] sm:top-[42px] sm:left-[11.52px] sm:h-[132px] sm:w-[132px]">
              <Image
                src={HERO_ASSETS.topCircle}
                alt="Privacy architecture planning"
                fill
                sizes="132px"
                className="object-cover"
              />
            </div>

            {/* Bottom Right Circle */}
            <div className="absolute right-[4px] bottom-[34px] h-[116px] w-[116px] overflow-hidden rounded-full border-4 border-[#150C1B] shadow-[0_20px_40px_-16px_rgba(0,0,0,0.7),0_0_0_2px_rgba(215,192,143,1)] sm:top-[340px] sm:right-auto sm:bottom-auto sm:left-[426px] sm:h-[150px] sm:w-[150px]">
              <Image
                src={HERO_ASSETS.bottomCircle}
                alt="Privacy operations workspace"
                fill
                sizes="150px"
                className="object-cover"
              />
            </div>

            {/* Floating Principle Pills */}
            {HERO_PILLS.map((pill) => (
              <div
                key={pill.label}
                className={`absolute hidden h-[46px] items-center gap-[10px] rounded-[14px] bg-white/[0.94] pr-[14px] pl-[10px] shadow-[0_18px_30px_-14px_rgba(0,0,0,0.6)] sm:inline-flex ${pill.posClass}`}
              >
                <span className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-[8px] bg-[#34243D]">
                  <SvgIcon src={pill.icon} size={16} />
                </span>
                <span className="whitespace-nowrap text-[13.5px] font-semibold text-[#150C1B]">
                  {pill.label}
                </span>
              </div>
            ))}

            {/* Bottom Center Gold Shield */}
            <div className="absolute bottom-[6px] left-1/2 flex h-[68px] w-[68px] -translate-x-1/2 items-center justify-center rounded-full bg-[#B4965A] shadow-[0_20px_30px_-12px_rgba(0,0,0,0.6),0_0_0_8px_rgba(180,150,90,0.25)] sm:top-[476px] sm:bottom-auto sm:left-[250px] sm:h-[76px] sm:w-[76px] sm:translate-x-0">
              <SvgIcon src={HERO_ASSETS.shield} size={34} />
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function QuickStatusSection() {
  return (
    <section
      aria-labelledby="quick-status-heading"
      className="relative z-20 -mt-[12px] pb-[41px]"
    >
      <PageContainer>
        <div className="rounded-[24px] bg-white px-[24px] py-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:px-[40px]">
          <div className="flex flex-wrap items-baseline justify-between gap-[12px]">
            <h2
              id="quick-status-heading"
              className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
            >
              Where things stand today
            </h2>
            <p className="text-[14.5px] leading-[23.2px] text-[#6B6372]">
              Links appear only when the destination is published, working and
              approved.
            </p>
          </div>

          <div className="mt-[16px] grid grid-cols-1 gap-[12px] lg:grid-cols-3">
            {QUICK_STATUS_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-[14px] rounded-[18px] border border-[#E7E1E9] bg-[#FBF9F5] p-[18px]"
              >
                <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px] bg-[#34243D]">
                  <SvgIcon src={item.icon} size={22} />
                </div>
                <div className="flex flex-col gap-[6px]">
                  <h3 className="text-[16.5px] font-bold leading-[1.4] text-[#1D1722]">
                    {item.title}
                  </h3>
                  <StatusBadge label={item.badge} tone="gray" hollowDot />
                  <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function TruthCoverageSection() {
  return (
    <section
      aria-labelledby="how-to-read-heading"
      className="bg-white pt-[12px] pb-[72px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[14px]">
          <h2
            id="how-to-read-heading"
            className="text-[13px] font-bold uppercase leading-[1.15] tracking-[0.12em] text-[#7A6230]"
          >
            How to read this page
          </h2>
          <div className="grid grid-cols-1 gap-[12px] md:grid-cols-3">
            {TRUTH_LEGEND_ITEMS.map((item) => (
              <div
                key={item.badge}
                className="flex flex-col gap-[8px] rounded-[16px] border border-dashed border-[#DDD3E3] px-[18px] py-[16px]"
              >
                <StatusBadge
                  label={item.badge}
                  tone={item.tone}
                  hollowDot={item.hollowDot}
                />
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
