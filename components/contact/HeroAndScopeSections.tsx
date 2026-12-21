import Image from "next/image";
import Link from "next/link";
import { CONTACT_ASSETS, ENQUIRY_CATEGORIES, SCOPE_EXCLUSIONS } from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function ContactHeroSection() {
  return (
    <section
      aria-labelledby="cth-h"
      className="relative overflow-hidden bg-white pt-[40px] pb-[96px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] bg-[#FBF9F5] lg:block"
      />
      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-[48px] lg:min-h-[638.61px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-[64px]">
          <div className="flex flex-col gap-[8.8px] pt-[12px] lg:pt-[29.3px]">
            <EyebrowRow>Contact</EyebrowRow>

            <h1
              id="cth-h"
              className="pt-[6.2px] text-[48px] font-extrabold leading-[0.98] tracking-[-0.05em] sm:text-[64px] lg:text-[80px]"
            >
              <span className="block text-[#150C1B]">Contact</span>
              <span
                className="block pb-[4.8px] text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #7A6230 0%, #B4965A 55%, #CFAE6C 100%)",
                }}
              >
                Zoiko Markets
              </span>
            </h1>

            <p className="pt-[12.4px] pb-[0.67px] text-[19px] font-medium leading-[1.45] text-[#1D1722] sm:text-[21px]">
              Discuss a strategic opportunity, corporate question, or other
              enquiry with the appropriate Zoiko Markets team.
            </p>

            <p className="max-w-[511.5px] pb-[15.8px] text-[15.5px] leading-[1.6] text-[#4B4452]">
              Zoiko Markets is a specialist markets holding company within Zoiko
              Financial Group. Select an enquiry category to understand the
              appropriate next step.
            </p>

            <div className="flex max-w-[544px] items-start gap-[14px] rounded-[16px] bg-[#F7F3F8] px-[18px] py-[16px]">
              <span className="mt-[2px] shrink-0">
                <SvgIcon src={CONTACT_ASSETS.readyDot} size={20} />
              </span>
              <div className="flex flex-col gap-[2px]">
                <strong className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                  Information only, for now
                </strong>
                <span className="text-[14.5px] leading-[1.6] text-[#4B4452]">
                  Submission channels are being verified. Nothing on this page
                  sends a message yet.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-[12px] pt-[17.2px]">
              <a
                href="#enquiry-router"
                className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[20px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition hover:bg-[#271B2E]"
              >
                <span>Choose your enquiry</span>
                <SvgIcon src={CONTACT_ASSETS.heroArrow} size={18} />
              </a>
              <Link
                href="/about-us"
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-[#34243D] px-[20px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#F7F3F8]"
              >
                Explore Zoiko Markets
              </Link>
            </div>
          </div>

          <div className="relative mx-auto h-[460px] w-full max-w-[540px] sm:h-[600px]">
            <figure className="relative ml-auto h-full w-[78%] overflow-hidden rounded-tl-[200px] rounded-tr-[28px] rounded-br-[28px] rounded-bl-[28px] shadow-[0_40px_80px_-40px_rgba(52,36,61,0.55)]">
              <Image
                src={CONTACT_ASSETS.heroMain}
                alt="Architectural corporate workspace"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 421px"
                className="object-cover"
              />
            </figure>

            <figure className="absolute bottom-[40px] left-0 h-[160px] w-[160px] overflow-hidden rounded-full border-[8px] border-white shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:bottom-[60px] sm:h-[210px] sm:w-[210px]">
              <Image
                src={CONTACT_ASSETS.heroInset}
                alt="Collaborative team meeting"
                fill
                sizes="210px"
                className="object-cover"
              />
            </figure>

            <div className="absolute left-[10px] top-[32px] w-[220px] rounded-[18px] bg-[#150C1B] p-[18px] shadow-[0_30px_50px_-20px_rgba(21,12,27,0.6)] sm:left-[21.5px] sm:top-[60px]">
              <p className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
                Six ways in
              </p>
              <ul className="mt-[10px] flex flex-wrap gap-[6px]">
                {ENQUIRY_CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <a
                      href={`#${category.anchorId}`}
                      className="inline-flex h-[28px] items-center rounded-full bg-white/10 px-[10px] text-[12.5px] font-medium leading-[1.6] text-white transition hover:bg-white/20"
                    >
                      {category.pillLabel}
                    </a>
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

export function ScopeExclusionsSection() {
  return (
    <section
      aria-labelledby="sc-h"
      className="relative overflow-hidden py-[56px]"
    >
      <Image
        src={CONTACT_ASSETS.scopeBg}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.92) 0%, rgba(52, 36, 61, 0.75) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="flex flex-col items-start justify-between gap-[28px] lg:flex-row lg:items-center lg:gap-[40px]">
          <h2
            id="sc-h"
            className="shrink-0 text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[28px] lg:w-[340px]"
          >
            This page doesn’t provide
          </h2>

          <ul className="grid w-full flex-1 grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
            {SCOPE_EXCLUSIONS.map((item) => (
              <li
                key={item.label}
                className="relative flex items-center gap-[10px] rounded-[14px] border border-white/18 bg-white/8 px-[16px] py-[13.6px]"
              >
                <span className="relative flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-white/12">
                  <SvgIcon src={item.icon} size={18} />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[1.5px] w-[28px] -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[#B4965A]"
                  />
                </span>
                <span className="whitespace-pre-line text-[14.5px] font-semibold leading-[1.6] text-white">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}
