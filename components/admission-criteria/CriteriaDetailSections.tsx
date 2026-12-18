import Image from "next/image";
import {
  CRITERIA,
  ECONOMICS_BAR_HEIGHTS,
  IMG_BASE,
  MANDATE_AREA_TAGS,
  OWNERSHIP_ROUTES,
  SYNERGY_PILLS,
  type CriterionItem,
} from "./data";
import { CriterionNoteBox, Eyebrow, SectionContainer, SvgIcon } from "./ui";

function CriterionPhotoCard({
  image,
  alt,
  number,
  numberSide,
}: {
  image: string;
  alt: string;
  number: string;
  numberSide: "left" | "right";
}) {
  return (
    <div className="relative">
      <div className="relative h-[380px] w-full overflow-hidden rounded-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[460px] lg:h-[545.67px]">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 520px, 100vw"
          className="object-cover"
        />
      </div>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-3 select-none text-[88px] font-extrabold leading-none tracking-[-0.06em] sm:text-[120px] ${
          numberSide === "left" ? "left-2 sm:-left-[18px]" : "right-2 sm:-right-[18px]"
        }`}
        style={{
          color: "transparent",
          WebkitTextStroke: "2px #B4965A",
        }}
      >
        {number}
      </span>
    </div>
  );
}

function LightCriterionContent({
  criterion,
  extra,
}: {
  criterion: CriterionItem;
  extra?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[14px]">
      <Eyebrow>Criterion {criterion.number}</Eyebrow>
      <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
        {criterion.title}
      </h2>

      {/* Blockquote */}
      <blockquote className="relative rounded-[16px] bg-[#34243D] py-[18px] pl-[54px] pr-[20px]">
        <span
          aria-hidden="true"
          className="absolute left-[16px] top-[4px] select-none text-[56px] font-bold leading-[56px] text-[#D7C08F]"
        >
          “
        </span>
        <p className="text-[18px] font-semibold leading-[1.4] text-white sm:text-[20px]">
          {criterion.question}
        </p>
      </blockquote>

      {extra}

      {/* Two side-by-side cards */}
      <div className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2">
        <div className="rounded-[16px] border border-[#E7E1E9] bg-white p-[18px]">
          <h3 className="text-[12px] font-bold uppercase leading-[1.3] tracking-[0.1em] text-[#7A6230]">
            What we&apos;d look at
          </h3>
          <p className="mt-[8px] text-[14.5px] leading-[23.2px] text-[#1D1722]">
            {criterion.whatWeLookAt}
          </p>
        </div>

        <div className="rounded-[16px] border border-[#E7E1E9] bg-white p-[18px]">
          <h3 className="text-[12px] font-bold uppercase leading-[1.3] tracking-[0.1em] text-[#7A6230]">
            Questions we&apos;d ask
          </h3>
          <ul className="mt-[8px] flex flex-col gap-[6px]">
            {criterion.questionsWeAsk.map((q) => (
              <li
                key={q}
                className="relative pl-[16px] text-[14.5px] leading-[23.2px] text-[#1D1722]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[8.5px] h-[7px] w-[7px] rounded-full bg-[#B4965A]"
                />
                {q}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CriterionNoteBox iconSrc={criterion.noteIcon} text={criterion.note} variant="light" />
    </div>
  );
}

function DarkCriterionContent({ criterion }: { criterion: CriterionItem }) {
  return (
    <div className="flex flex-col gap-[14px]">
      <Eyebrow tone="dark">Criterion {criterion.number}</Eyebrow>
      <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]">
        {criterion.title}
      </h2>

      {/* Light blockquote on dark bg */}
      <blockquote className="relative rounded-[16px] bg-white/95 py-[18px] pl-[54px] pr-[20px]">
        <span
          aria-hidden="true"
          className="absolute left-[16px] top-[4px] select-none text-[56px] font-bold leading-[56px] text-[#B4965A]"
        >
          “
        </span>
        <p className="text-[18px] font-semibold leading-[1.4] text-[#34243D] sm:text-[20px]">
          {criterion.question}
        </p>
      </blockquote>

      {/* Translucent cards */}
      <div className="grid grid-cols-1 gap-[12px] pt-[6px] sm:grid-cols-2">
        <div className="rounded-[16px] border border-white/15 bg-white/[0.07] p-[18px]">
          <h3 className="text-[12px] font-bold uppercase leading-[1.3] tracking-[0.1em] text-[#D7C08F]">
            What we&apos;d look at
          </h3>
          <p className="mt-[8px] text-[14.5px] leading-[23.2px] text-white/85">
            {criterion.whatWeLookAt}
          </p>
        </div>

        <div className="rounded-[16px] border border-white/15 bg-white/[0.07] p-[18px]">
          <h3 className="text-[12px] font-bold uppercase leading-[1.3] tracking-[0.1em] text-[#D7C08F]">
            Questions we&apos;d ask
          </h3>
          <ul className="mt-[8px] flex flex-col gap-[6px]">
            {criterion.questionsWeAsk.map((q) => (
              <li
                key={q}
                className="relative pl-[16px] text-[14.5px] leading-[23.2px] text-white/85"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[8.5px] h-[7px] w-[7px] rounded-full bg-[#B4965A]"
                />
                {q}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CriterionNoteBox iconSrc={criterion.noteIcon} text={criterion.note} variant="dark" />
    </div>
  );
}

export function CriteriaDetailSections() {
  const [c1, c2, c3, c4, c5, c6, c7, c8] = CRITERIA;

  return (
    <>
      {/* 01 · Strategic fit (Photo Left) */}
      <section id={c1.id} className="scroll-mt-36 bg-[#FBF9F5] py-20 lg:py-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[72px]">
            <CriterionPhotoCard
              image={c1.photoImage!}
              alt={c1.photoAlt!}
              number={c1.number}
              numberSide="left"
            />
            <LightCriterionContent
              criterion={c1}
              extra={
                <ul
                  aria-label="Published mandate areas"
                  className="flex flex-wrap gap-2 pt-1"
                >
                  {MANDATE_AREA_TAGS.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-[#DDD3E3] bg-white px-[12px] py-[6px] text-[13px] font-semibold leading-[1.6] text-[#34243D]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              }
            />
          </div>
        </SectionContainer>
      </section>

      {/* 02 · Regulatory fit (Photo Right) */}
      <section id={c2.id} className="scroll-mt-36 bg-[#FBF9F5] py-20 lg:py-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[72px]">
            <LightCriterionContent criterion={c2} />
            <CriterionPhotoCard
              image={c2.photoImage!}
              alt={c2.photoAlt!}
              number={c2.number}
              numberSide="right"
            />
          </div>
        </SectionContainer>
      </section>

      {/* 03 · Scalable economics (Dark) */}
      <section
        id={c3.id}
        className="relative scroll-mt-36 overflow-hidden bg-[#150C1B] py-20 lg:py-[112px]"
      >
        <Image
          src={`${IMG_BASE}/criterion-03-scalable-economics-bg.webp`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.38]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 0%, rgba(21, 12, 27, 0.72) 100%)",
          }}
        />
        <SectionContainer className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[72px]">
            <DarkCriterionContent criterion={c3} />

            {/* Bar visual card */}
            <div className="rounded-[24px] border border-white/15 bg-white/[0.06] p-[28px] backdrop-blur-[6px]">
              <div className="flex h-[220px] items-end gap-[14px] border-b-2 border-white/30 px-[8px]">
                {ECONOMICS_BAR_HEIGHTS.map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-b-[4px] rounded-t-[10px]"
                    style={{
                      height: `${height}px`,
                      background:
                        "linear-gradient(180deg, rgba(233, 219, 185, 1) 0%, rgba(180, 150, 90, 1) 100%)",
                    }}
                  />
                ))}
              </div>
              <p className="mt-[14px] text-center text-[13px] leading-[1.6] text-white/65">
                Illustrative shape of repeatability. No figures.
              </p>
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* 04 · Defensible IP / data advantage (Photo Left) */}
      <section id={c4.id} className="scroll-mt-36 bg-[#FBF9F5] py-20 lg:py-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[72px]">
            <CriterionPhotoCard
              image={c4.photoImage!}
              alt={c4.photoAlt!}
              number={c4.number}
              numberSide="left"
            />
            <LightCriterionContent criterion={c4} />
          </div>
        </SectionContainer>
      </section>

      {/* 05 · Technology leverage (Whisper #F7F3F8, Photo Right) */}
      <section id={c5.id} className="scroll-mt-36 bg-[#F7F3F8] py-20 lg:py-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[72px]">
            <LightCriterionContent
              criterion={c5}
              extra={
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1.5 sm:flex-nowrap">
                  <span className="shrink-0 rounded-full border border-[#DDD3E3] bg-white px-[14px] py-[8px] text-[13px] font-bold leading-[1.6] text-[#34243D]">
                    Business
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-[2px] flex-1 sm:block"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(52,36,61,1) 0%, rgba(52,36,61,1) 55%, rgba(52,36,61,0) 55%, rgba(52,36,61,0) 100%)",
                    }}
                  />
                  <span className="shrink-0 rounded-full bg-[#B4965A] px-[14px] py-[8px] text-[13px] font-bold leading-[1.6] text-[#150C1B]">
                    Shared capability
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden h-[2px] flex-1 sm:block"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(52,36,61,1) 0%, rgba(52,36,61,1) 55%, rgba(52,36,61,0) 55%, rgba(52,36,61,0) 100%)",
                    }}
                  />
                  <span className="shrink-0 rounded-full border border-[#DDD3E3] bg-white px-[14px] py-[8px] text-[13px] font-bold leading-[1.6] text-[#34243D]">
                    Wider portfolio
                  </span>
                </div>
              }
            />
            <CriterionPhotoCard
              image={c5.photoImage!}
              alt={c5.photoAlt!}
              number={c5.number}
              numberSide="right"
            />
          </div>
        </SectionContainer>
      </section>

      {/* 06 · Portfolio synergy (Photo Left) */}
      <section id={c6.id} className="scroll-mt-36 bg-[#FBF9F5] py-20 lg:py-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[72px]">
            <CriterionPhotoCard
              image={c6.photoImage!}
              alt={c6.photoAlt!}
              number={c6.number}
              numberSide="left"
            />
            <LightCriterionContent
              criterion={c6}
              extra={
                <ul
                  aria-label="Synergy types"
                  className="flex flex-wrap gap-2 pt-1.5"
                >
                  {SYNERGY_PILLS.map((pill) => (
                    <li
                      key={pill.label}
                      className="inline-flex items-center gap-[7px] rounded-full bg-[#F7F3F8] px-[13px] py-[8px] text-[13.5px] font-semibold leading-[1.6] text-[#34243D]"
                    >
                      <SvgIcon src={pill.icon} size={16} />
                      <span>{pill.label}</span>
                    </li>
                  ))}
                </ul>
              }
            />
          </div>
        </SectionContainer>
      </section>

      {/* 07 · Risk-adjusted return (Dark, Balance visual Left) */}
      <section
        id={c7.id}
        className="relative scroll-mt-36 overflow-hidden bg-[#150C1B] py-20 lg:py-[112px]"
      >
        <Image
          src={`${IMG_BASE}/criterion-07-risk-adjusted-return-bg.webp`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.38]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(270deg, rgba(21, 12, 27, 0.94) 0%, rgba(21, 12, 27, 0.72) 100%)",
          }}
        />
        <SectionContainer className="relative z-10">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[72px]">
            {/* Balance scale glass card */}
            <div className="order-2 rounded-[24px] border border-white/15 bg-white/[0.06] p-[28px] backdrop-blur-[6px] lg:order-1">
              <div className="relative flex h-[220px] flex-col items-center justify-end">
                {/* Balance beam & suspended cards */}
                <div className="relative mb-auto mt-[54px] w-full max-w-[388px]">
                  <div className="h-[6px] w-full rounded-[3px] bg-[#E9DBB9]" />
                  <div className="mt-[6px] grid grid-cols-2 gap-6 sm:gap-8">
                    <div className="flex items-center justify-center rounded-[12px] bg-white p-[12px] text-center text-[13px] font-bold leading-[16.89px] text-[#34243D]">
                      Potential enterprise value
                    </div>
                    <div className="flex items-center justify-center rounded-[12px] bg-[#B4965A] p-[12px] text-center text-[13px] font-bold leading-[16.89px] text-[#150C1B]">
                      Execution · Regulatory · Capital risk
                    </div>
                  </div>
                </div>

                {/* Fulcrum vertical post & base */}
                <div className="flex flex-col items-center">
                  <div className="h-[110px] w-[6px] rounded-[3px] bg-white/40" />
                  <div className="h-[8px] w-[90px] rounded-[4px] bg-white/40" />
                </div>
              </div>
              <p className="mt-[14px] text-center text-[13px] leading-[1.6] text-white/65">
                Proportion, not a formula.
              </p>
            </div>

            <div className="order-1 lg:order-2">
              <DarkCriterionContent criterion={c7} />
            </div>
          </div>
        </SectionContainer>
      </section>

      {/* 08 · Ownership clarity (Photo Left) */}
      <section id={c8.id} className="scroll-mt-36 bg-[#FBF9F5] py-20 lg:py-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[72px]">
            <CriterionPhotoCard
              image={c8.photoImage!}
              alt={c8.photoAlt!}
              number={c8.number}
              numberSide="left"
            />
            <LightCriterionContent
              criterion={c8}
              extra={
                <ul className="grid grid-cols-2 gap-[8px] pt-[6px] sm:grid-cols-4">
                  {OWNERSHIP_ROUTES.map((route) => (
                    <li
                      key={route.title}
                      className="flex flex-col items-center gap-[3px] rounded-[14px] border border-[#E7E1E9] bg-white px-[8px] py-[14px] text-center"
                    >
                      <div className="mb-[4px] flex h-[36px] w-[36px] items-center justify-center rounded-[10px] bg-[#34243D]">
                        <SvgIcon src={route.icon} size={20} />
                      </div>
                      <strong className="text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                        {route.title}
                      </strong>
                      <span className="text-[12.5px] leading-[1.3] text-[#6B6372]">
                        {route.subtitle}
                      </span>
                    </li>
                  ))}
                </ul>
              }
            />
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
