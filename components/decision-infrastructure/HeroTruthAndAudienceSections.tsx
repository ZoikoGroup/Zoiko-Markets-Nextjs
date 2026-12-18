import Image from "next/image";
import { AUDIENCE_CARDS, HERO_RECORD_FIELDS, MANDATE_CARDS, ON_THIS_PAGE_LINKS } from "./data";
import {
  AudienceArrowWhiteIcon,
  HeroCtaArrowIcon,
  HeroShieldIcon,
  PillHumanReviewedIcon,
  PillSourceLinkedIcon,
} from "./icons";
import { LinesText, SectionEyebrow, StatusPill } from "./ui";

export function HeroTruthAndAudienceSections() {
  return (
    <>
      {/* DI-02 HERO / DIRECT ANSWER */}
      <section
        className="w-full pt-[56px] pb-[72px]"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(251, 249, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto max-w-[1280px] px-6 lg:px-[40px]">
          <div className="grid grid-cols-1 items-center gap-[48px] lg:min-h-[613px] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[72px]">
            {/* Left copy */}
            <div className="flex flex-col gap-[16px]">
              <div className="pt-[22.11px]">
                <SectionEyebrow label="Focus Areas / Intelligence & Data" />
              </div>

              <h1 className="text-[48px] font-extrabold leading-none tracking-[-0.04em] text-[#34243D] sm:text-[64px] xl:text-[82px]">
                <LinesText text={"Decision\nInfrastructure"} />
              </h1>

              <div className="flex items-center gap-[12px]">
                <span className="h-[2px] w-[36px] shrink-0 bg-[#B4965A]" />
                <p className="text-[20px] font-semibold leading-[1.6] text-[#7A6230] sm:text-[22px] xl:whitespace-nowrap">
                  Systems that support market decisions
                </p>
              </div>

              <p className="max-w-[640px] pt-[2px] text-[18px] leading-[1.6] text-[#1D1722] sm:text-[20px]">
                <LinesText
                  text={
                    "Explore the evidence, review processes and decision records that\ncan make market decisions easier to trace, challenge and revisit."
                  }
                />
              </p>

              <div className="flex flex-wrap gap-[14px] pt-[14px]">
                <a
                  href="#decision-lifecycle"
                  className="inline-flex items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[28px] pt-[17.09px] pb-[18.91px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0px_12px_28px_-14px_rgba(52,36,61,0.75)] transition-colors hover:bg-[#1E1226]"
                >
                  <span>Explore the decision lifecycle</span>
                  <HeroCtaArrowIcon className="shrink-0" />
                </a>
              </div>

              <div className="flex max-w-[476px] items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[16px] pb-[12px]">
                <span className="mt-[1px] shrink-0">
                  <HeroShieldIcon />
                </span>
                <p className="text-[14px] leading-[22.4px] text-[#4B4452]">
                  <LinesText
                    text={
                      "Information about a strategic business mandate. Not\ninvestment advice, a trading service or an automated\ninvestment decision."
                    }
                  />
                </p>
              </div>
            </div>

            {/* Right visual composition */}
            <figure className="relative flex flex-col gap-4 lg:pb-[96px]">
              <div className="relative h-[380px] w-full overflow-hidden rounded-[28px] shadow-[0px_40px_80px_-40px_rgba(52,36,61,0.45)] sm:h-[517px]">
                <Image
                  src="/images/decision-infrastructure/hero-desk.webp"
                  alt="A person writing in a notebook beside a laptop and a cup of coffee on a white table"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>

              {/* Top-right floating pill */}
              <div className="hidden items-center gap-[8px] rounded-full border border-[#E7E1E9] bg-white px-[15px] py-[9.5px] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)] sm:absolute sm:top-[28px] sm:-right-[20px] sm:inline-flex lg:-right-[32px]">
                <PillSourceLinkedIcon className="shrink-0" />
                <span className="text-[13.5px] font-semibold leading-[1.6] text-[#34243D]">
                  Source-linked
                </span>
              </div>

              {/* Middle-right floating pill */}
              <div className="hidden items-center gap-[8px] rounded-full border border-[#E7E1E9] bg-white px-[15px] py-[9.5px] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)] sm:absolute sm:top-[269.72px] sm:-right-[20px] sm:inline-flex lg:-right-[40px]">
                <PillHumanReviewedIcon className="shrink-0" />
                <span className="text-[13.5px] font-semibold leading-[1.6] text-[#34243D]">
                  Human-reviewed
                </span>
              </div>

              {/* Floating bottom-left synthetic record card */}
              <div className="flex flex-col rounded-[18px] border border-[#E7E1E9] bg-white px-[20px] py-[18px] shadow-[0px_30px_60px_-24px_rgba(30,18,38,0.4)] sm:absolute sm:top-[285.8px] sm:-left-[32px] sm:w-[330px] xl:-left-[56px]">
                <div className="flex items-baseline justify-between border-b border-[#E7E1E9] pb-[12px]">
                  <span className="text-[15px] font-bold leading-[1.6] text-[#34243D]">
                    Decision record
                  </span>
                  <span className="text-[12px] leading-[1.6] text-[#6B6372]">
                    DR-0042 · synthetic
                  </span>
                </div>

                <ul className="flex flex-col gap-[9px] py-[11px]">
                  {HERO_RECORD_FIELDS.map((field) => (
                    <li key={field.label} className="flex flex-col">
                      <span className="text-[11px] font-bold leading-[1.6] tracking-[0.1em] uppercase text-[#7A6230]">
                        {field.label}
                      </span>
                      <span className="text-[14px] leading-[22.4px] text-[#1D1722]">
                        {field.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between border-t border-[#E7E1E9] pt-[12px]">
                  <StatusPill label="Recorded" tone="green" />
                  <span className="text-[12.5px] font-semibold leading-[1.6] text-[#6B6372]">
                    Revision 2
                  </span>
                </div>
              </div>

              <figcaption className="text-right text-[12.5px] leading-[1.6] text-[#6B6372] lg:absolute lg:right-0 lg:bottom-0">
                <LinesText
                  text={"Illustration with a synthetic record. No live\ndecision product is shown."}
                />
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* DI-03 MANDATE TRUTH PANEL & STICKY IN-PAGE NAV */}
      <section className="w-full bg-[#FBF9F5]">
        <div className="mx-auto max-w-[1440px] px-6 pb-[8px] lg:px-[120px]">
          <div className="grid grid-cols-1 items-center gap-[32px] rounded-[22px] border border-[#E7E1E9] bg-white px-[24px] py-[26px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.60fr)] lg:px-[30px]">
            <div className="flex flex-col gap-[6px]">
              <h2 className="text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
                Where this page stands
              </h2>
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                <LinesText
                  text={
                    "Zoiko Markets focuses on building and governing specialist\nbusinesses. This page describes a strategic area, not a live\ndecision product."
                  }
                />
              </p>
            </div>

            <ol className="grid grid-cols-1 gap-[10px] sm:grid-cols-3">
              {MANDATE_CARDS.map((card) => (
                <li
                  key={card.pill}
                  className={`flex flex-col gap-[7px] rounded-[14px] border px-[16px] py-[14.38px] ${
                    card.highlighted
                      ? "border-[#B4965A] bg-[#FFFAF0]"
                      : "border-[#E7E1E9] bg-[#FBF9F5]"
                  }`}
                >
                  <StatusPill label={card.pill} tone={card.tone} />
                  <p className="text-[13.5px] leading-[1.6] text-[#4B4452]">
                    <LinesText text={card.description} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Nav - On this page */}
        <nav aria-label="On this page" className="pt-[32px]">
          <div className="border-b border-[#E7E1E9] bg-[#FBF9F5]/[0.94] backdrop-blur-[10px]">
            <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-[16px] px-6 py-[10px] lg:px-[40px]">
              <span className="shrink-0 text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#7A6230]">
                On this page
              </span>
              <ul className="flex flex-wrap items-center gap-[6px]">
                {ON_THIS_PAGE_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className={`inline-flex items-center rounded-full px-[14px] pt-[5.8px] pb-[7.2px] text-[14px] font-medium leading-[1.6] transition-colors ${
                        link.primary
                          ? "bg-[#34243D] text-white hover:bg-[#1E1226]"
                          : "text-[#4B4452] hover:bg-white hover:text-[#1D1722]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      </section>

      {/* DI-04 WHO THIS SERVES */}
      <section id="who-it-serves" className="scroll-mt-[120px] w-full bg-white py-[112px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] px-6 lg:px-[40px]">
          <div className="flex flex-col justify-between gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15.15px] pt-[6.11px]">
              <SectionEyebrow label="Who this serves" />
              <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                <LinesText text={"Built around the people who\nmake and check decisions"} />
              </h2>
            </div>
            <p className="pb-[0.69px] text-[18px] leading-[1.6] text-[#6B6372]">
              <LinesText
                text={
                  "Find your role and the question it usually starts with. Each card\njumps to the part of the page that answers it."
                }
              />
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-[280px_280px]">
            {AUDIENCE_CARDS.map((card) => (
              <li
                key={card.eyebrow}
                className={
                  card.featured
                    ? "h-[360px] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:h-[576px]"
                    : "h-[280px]"
                }
              >
                <a
                  href={card.href}
                  className="group relative flex h-full w-full flex-col justify-end gap-[7px] overflow-hidden rounded-[18px] p-[24px]"
                >
                  <Image
                    src={card.image}
                    alt={card.eyebrow}
                    fill
                    sizes="(max-width: 1024px) 100vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, rgba(30, 18, 38, 0.05) 30%, rgba(30, 18, 38, 0.9) 100%)",
                    }}
                  />
                  <div className="relative z-10 flex flex-col gap-[7px]">
                    <span className="text-[12px] font-bold leading-[1.6] tracking-[0.12em] uppercase text-[#D7C08F]">
                      {card.eyebrow}
                    </span>
                    <strong
                      className={`font-semibold text-white ${
                        card.featured
                          ? "text-[22px] leading-[1.35] sm:text-[24px]"
                          : "text-[18px] leading-[1.35]"
                      }`}
                    >
                      <LinesText text={card.quote} />
                    </strong>
                    <div className="pt-[4px]">
                      <span className="inline-flex items-center gap-[8px] border-b-2 border-[#B4965A] pb-[4px] text-[14px] font-semibold leading-[22.4px] text-white">
                        <span>{card.ctaLabel}</span>
                        <AudienceArrowWhiteIcon className="shrink-0" />
                      </span>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
