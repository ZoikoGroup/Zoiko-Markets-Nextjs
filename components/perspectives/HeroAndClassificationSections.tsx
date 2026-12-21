import Image from "next/image";
import Link from "next/link";
import {
  CLASSIFICATION_CARDS,
  FAN_TOPICS,
  HERO_ASSETS,
  SECTION_ASSETS,
} from "./data";
import {
  EyebrowRow,
  HollowStatePill,
  PageContainer,
  SvgIcon,
} from "./ui";

export function HeroAndFanSection() {
  return (
    <section
      aria-labelledby="perspectives-hero-title"
      className="relative overflow-hidden pt-[40px]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(251, 249, 245, 1) 0%, rgba(255, 255, 255, 1) 64%, rgba(21, 12, 27, 1) 64%, rgba(21, 12, 27, 1) 100%)",
      }}
    >
      {/* Top Hero Split */}
      <PageContainer>
        <div className="grid grid-cols-1 items-end gap-[32px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[48px]">
          <div className="flex flex-col gap-[15px] pt-[6px]">
            <EyebrowRow>Zoiko Markets / Insights</EyebrowRow>
            <div className="flex flex-col gap-[18.5px]">
              <h1
                id="perspectives-hero-title"
                className="text-[54px] font-extrabold leading-[0.95] tracking-[-0.055em] text-[#150C1B] sm:text-[80px] lg:text-[103.7px]"
              >
                Perspectives<span className="text-[#B4965A]">.</span>
              </h1>
              <span
                aria-hidden="true"
                className="h-[6px] w-[120px] rounded-[6px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(180, 150, 90, 1) 0%, rgba(233, 219, 185, 1) 100%)",
                }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-[14px]">
            <p className="text-[18px] font-medium leading-[1.5] text-[#1D1722] sm:text-[20px]">
              Explore Zoiko Markets’ viewpoints on market intelligence,
              financial data, infrastructure and the practices that help make
              information more traceable.
            </p>

            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#E7E1E9] border-l-[3px] border-l-[#B4965A] bg-white px-[16px] py-[12px]">
              <span className="pt-[2px]">
                <SvgIcon src={HERO_ASSETS.info} size={18} />
              </span>
              <p className="text-[14px] leading-[22.4px] text-[#1D1722]">
                These are corporate perspectives on markets-related systems and
                ideas, not personalized investment advice or a representation of
                live services.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[12px] pt-[8px]">
              <Link
                href="#topics"
                className="inline-flex items-center gap-[10px] rounded-full bg-[#34243D] px-[20px] py-[16.5px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition hover:bg-[#1E1226]"
              >
                Start from a topic
                <SvgIcon src={HERO_ASSETS.arrow} size={18} />
              </Link>
              <Link
                href="#standards"
                className="inline-flex items-center justify-center rounded-full border border-[#34243D] bg-white px-[20px] py-[15.5px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#F7F3F8]"
              >
                How we write them
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>

      {/* Fanned Viewpoints Gallery */}
      <div className="mt-[48px] flex flex-col items-center gap-[48px] pb-[44px]">
        <ul
          aria-label="Seven topics we write about"
          className="mx-auto flex w-full max-w-[1440px] flex-wrap items-end justify-center gap-[16px] px-5 pt-[24px] lg:flex-nowrap lg:gap-0 lg:px-4"
        >
          {FAN_TOPICS.map((topic) => (
            <li
              key={topic.number}
              className={`relative shrink-0 transition duration-300 hover:z-50 hover:-translate-y-[8px] lg:-mx-[12px] ${topic.rotateClass}`}
            >
              <Link
                href={topic.href}
                className="relative block h-[260px] w-[168px] overflow-hidden rounded-[20px] border-4 border-white shadow-[0_30px_50px_-20px_rgba(21,12,27,0.55)] sm:h-[280px] sm:w-[184px]"
              >
                <Image
                  src={topic.image}
                  alt={topic.title}
                  fill
                  sizes="184px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0) 40%, rgba(21, 12, 27, 0.88) 100%)",
                  }}
                />
                <div className="absolute right-[16px] bottom-[18px] left-[16px] flex flex-col gap-[3px]">
                  <span className="w-fit rounded-full bg-[#B4965A] px-[8px] py-[1.5px] text-[11px] font-black leading-[1.2] tracking-[0.1em] text-[#150C1B]">
                    {topic.number}
                  </span>
                  <span className="text-[16px] font-bold leading-[1.2] text-white">
                    {topic.title}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-center gap-[10px] px-[20px]">
          <HollowStatePill
            label="0 perspectives published"
            className="bg-white/95"
          />
          <p className="text-center text-[14.5px] leading-[23.2px] text-white/80">
            Topic pages explain our thinking while the first perspectives are
            prepared.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ClassificationSection() {
  return (
    <section
      aria-labelledby="classification-heading"
      className="border-b border-[#E7E1E9] bg-white py-[56px]"
    >
      <PageContainer className="flex flex-col gap-[16px]">
        <div className="flex flex-wrap items-baseline justify-between gap-[12px]">
          <h2
            id="classification-heading"
            className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
          >
            Know what you’re reading
          </h2>
          <p className="text-[15px] leading-[24px] text-[#6B6372]">
            Perspectives are one of three kinds of Insights content. Each is
            labelled.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[14px] pt-[4px] lg:grid-cols-3">
          {CLASSIFICATION_CARDS.map((card) => (
            <li
              key={card.eyebrow}
              className={
                card.active
                  ? "flex overflow-hidden rounded-[20px] border border-[#34243D] bg-[#34243D]"
                  : "flex overflow-hidden rounded-[20px] border border-[#E7E1E9] bg-[#FBF9F5]"
              }
            >
              <div className="relative min-h-[150px] w-[120px] shrink-0">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[2.8px] p-[18px]">
                <span
                  className={
                    card.active
                      ? "text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#D7C08F]"
                      : "text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]"
                  }
                >
                  {card.eyebrow}
                </span>
                <h3
                  className={
                    card.active
                      ? "text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-white"
                      : "text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]"
                  }
                >
                  {card.title}
                </h3>
                <p
                  className={
                    card.active
                      ? "text-[14px] leading-[22.4px] text-white/80"
                      : "text-[14px] leading-[22.4px] text-[#4B4452]"
                  }
                >
                  {card.description}
                </p>

                {card.ctaHref && card.ctaLabel && (
                  <Link
                    href={card.ctaHref}
                    className="mt-[5px] inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[22.4px] text-[#34243D] transition hover:underline"
                  >
                    {card.ctaLabel}
                    <SvgIcon src={SECTION_ASSETS.classArrow} size={16} />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-[12px] rounded-[14px] bg-[#F7F3F8] px-[18px] py-[14px]">
          <SvgIcon src={SECTION_ASSETS.classAdvice} size={22} />
          <p className="text-[15px] leading-[24px] text-[#1D1722]">
            <strong className="font-bold">Not investment advice.</strong>{" "}
            Perspectives never recommend securities, trades or strategies, and
            Zoiko Markets isn’t a broker, exchange or adviser.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}
