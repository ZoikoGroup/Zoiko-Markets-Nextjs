import Image from "next/image";
import Link from "next/link";
import {
  AUDIENCE_CARDS,
  EDITORIAL_LAYERS,
  SECTION_ASSETS,
  SOURCE_CARDS,
} from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function AudiencePathsSection() {
  return (
    <section
      aria-labelledby="audience-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow centered>Find your way in</EyebrowRow>
          <h2
            id="audience-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
          >
            What to look for, by reader
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            Different readers need different things from a perspective. Here’s
            where to start.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_CARDS.map((card) => (
            <li
              key={card.audience}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white"
            >
              <div className="relative h-[190px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 288px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[6px] p-[20px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                  {card.audience}
                </span>
                <h3 className="text-[18px] font-bold leading-[1.6] text-[#1D1722]">
                  {card.title}
                </h3>
                <p className="flex-1 text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  {card.description}
                </p>

                <div className="pt-[8px]">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-[6px] text-[14.5px] font-semibold leading-[1.6] text-[#34243D] transition hover:underline"
                  >
                    {card.linkLabel}
                    <SvgIcon src={card.arrowIcon} size={16} />
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}

export function EditorialStandardsSection() {
  return (
    <section
      id="standards"
      aria-labelledby="standards-heading"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={SECTION_ASSETS.standardsBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.92) 0%, rgba(30, 18, 38, 0.75) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-[64px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow tone="straw">Editorial standards</EyebrowRow>
            <h2
              id="standards-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
            >
              Evidence, interpretation and ideas, kept apart
            </h2>
            <p className="text-[18px] leading-[1.6] text-white/[0.78]">
              We distinguish source evidence, interpretation and
              forward-looking ideas, and correct material errors when
              identified.
            </p>
          </div>

          {/* Cascading 3-Layer Stack */}
          <ol className="flex flex-col items-end">
            {EDITORIAL_LAYERS.map((item, idx) => {
              const widthClass =
                idx === 0
                  ? "w-full"
                  : idx === 1
                    ? "w-full lg:w-[95.5%] -mt-[10px]"
                    : "w-full lg:w-[91%] -mt-[10px]";

              const styleClass =
                item.variant === "white"
                  ? "bg-white text-[#150C1B]"
                  : item.variant === "whisper"
                    ? "bg-[#EFE9F2] text-[#150C1B]"
                    : "bg-[#E9DBB9] border-2 border-dashed border-[#7A6230] text-[#150C1B]";

              const labelColor =
                item.variant === "white"
                  ? "text-[#4B4452]"
                  : item.variant === "whisper"
                    ? "text-[#34243D]"
                    : "text-[#150C1B]";

              return (
                <li
                  key={item.layer}
                  className={`${widthClass} ${styleClass} rounded-[20px] px-[26px] py-[24px] shadow-[0_24px_40px_-24px_rgba(0,0,0,0.8)]`}
                >
                  <div className="flex flex-col gap-[2px]">
                    <span
                      className={`text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] opacity-75 ${labelColor}`}
                    >
                      {item.layer}
                    </span>
                    <strong className="text-[20px] font-bold leading-[1.6] text-[#150C1B]">
                      {item.title}
                    </strong>
                    <em className={`not-italic text-[15px] leading-[24px] ${labelColor}`}>
                      {item.description}
                    </em>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
}

export function SourcesAndAttributionSection() {
  return (
    <section
      id="sources"
      aria-labelledby="sources-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[64px]">
          <div className="relative h-[420px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[568px]">
            <Image
              src={SECTION_ASSETS.sourcesDesk}
              alt="An open notebook, a pencil and a phone on a white desk"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Sources and attribution</EyebrowRow>
            <h2
              id="sources-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Every perspective shows its working
            </h2>

            <ul className="grid grid-cols-1 gap-[12px] pt-[7px] sm:grid-cols-2">
              {SOURCE_CARDS.map((card) => (
                <li
                  key={card.title}
                  className="flex flex-col gap-[10px] rounded-[18px] border border-[#E7E1E9] bg-white p-[20px]"
                >
                  <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#34243D]">
                    <SvgIcon src={card.icon} size={22} />
                  </div>
                  <div className="flex flex-col gap-[1px]">
                    <h3 className="text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
                      {card.title}
                    </h3>
                    <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                      {card.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
