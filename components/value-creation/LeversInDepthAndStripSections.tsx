import Image from "next/image";
import {
  DEPTH_CHAPTERS,
  IMG_BASE,
  PHOTO_STRIP_ITEMS,
  STRATEGIC_OPTIONS_PILLS,
  type DepthChapter,
} from "./data";
import { CreamPill, Eyebrow, SectionContainer, SvgIcon } from "./ui";

function ChapterImages({ chapter }: { chapter: DepthChapter }) {
  const isPhotoLeft = chapter.imageSide === "left";
  return (
    <div className="relative pb-10 sm:pb-[69px]">
      <div className="relative h-[320px] w-full overflow-hidden bg-[#08111F] sm:h-[444.8px]">
        <Image
          src={chapter.mainImage}
          alt=""
          fill
          sizes="(min-width: 1024px) 556px, 100vw"
          className="object-cover opacity-90 grayscale"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(155deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.20) 100%)",
          }}
        />
      </div>

      {/* Square inset image */}
      <div
        className={`absolute bottom-0 h-[170px] w-[170px] overflow-hidden border-[8px] border-[#F7F8F3] bg-[#08111F] sm:h-[233.52px] sm:w-[233.52px] ${
          isPhotoLeft ? "right-4 sm:-right-6" : "left-4 sm:-left-6"
        }`}
      >
        <Image
          src={chapter.insetImage}
          alt=""
          fill
          sizes="234px"
          className="object-cover opacity-90 grayscale"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(150deg, rgba(180, 150, 90, 0.45) 0%, rgba(8, 17, 31, 0.45) 100%)",
          }}
        />
      </div>
    </div>
  );
}

function ChapterContent({
  chapter,
  extra,
}: {
  chapter: DepthChapter;
  extra?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[4px]">
      <div className="flex items-center gap-3">
        <span className="text-[52px] font-extralight leading-[0.8] tracking-[-0.1125em] text-[#B4965A]/55 sm:text-[64px]">
          {chapter.number}
        </span>
        <CreamPill label="How we seek to create value" tone="gold" />
      </div>

      <h3 className="mt-[6px] text-[30px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[40px]">
        {chapter.title}
      </h3>

      <p className="mt-[9px] text-[16px] leading-[27.22px] text-[#5F6863] sm:text-[16.5px]">
        {chapter.description}
      </p>

      {extra}

      <div className="mt-[20px] grid grid-cols-1 items-stretch gap-[18px] sm:grid-cols-2">
        {/* Signals card */}
        <div className="flex h-full flex-col gap-[10px] border border-[#DCDED9] bg-white p-[18px]">
          <div className="flex items-center gap-[8px]">
            <SvgIcon src={`${IMG_BASE}/icon-signal-check.svg`} size={15} />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2F5A3F]">
              Signals (illustrative)
            </span>
          </div>
          <ul className="flex flex-col gap-[6px]">
            {chapter.signals.map((item) => (
              <li
                key={item}
                className="relative pl-[14px] text-[14px] leading-[23.09px] text-[#1F2925]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[10px] h-[1px] w-[6px] bg-[#1F2925]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* We won't claim card */}
        <div className="flex h-full flex-col gap-[10px] border border-[#DCDED9] bg-white p-[18px]">
          <div className="flex items-center gap-[8px]">
            <SvgIcon src={`${IMG_BASE}/icon-claim-cross.svg`} size={15} />
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8A2E2E]">
              We won&apos;t claim
            </span>
          </div>
          <ul className="flex flex-col gap-[6px]">
            {chapter.wontClaim.map((item) => (
              <li
                key={item}
                className="relative pl-[14px] text-[14px] leading-[23.09px] text-[#1F2925]"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[10px] h-[1px] w-[6px] bg-[#1F2925]"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function LeversInDepthSection() {
  return (
    <section className="bg-[#F7F8F3] pt-12 lg:pt-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[45px]">
          {/* Section header */}
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>The levers in depth</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                Five chapters of the
                <br />
                same story
              </h2>
            </div>
            <p className="text-[16.5px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              For each lever: signals we&apos;d look at, and claims we
              won&apos;t make without approved evidence.
            </p>
          </div>

          {/* Chapters */}
          <div className="flex flex-col">
            {DEPTH_CHAPTERS.map((chapter, idx) => {
              const isPhotoLeft = chapter.imageSide === "left";
              return (
                <article
                  key={chapter.number}
                  id={chapter.id}
                  className={`scroll-mt-28 grid grid-cols-1 items-center gap-10 py-14 lg:grid-cols-2 lg:gap-[64px] lg:py-[56px] ${
                    idx > 0 ? "border-t border-[#DCDED9]" : "pt-0"
                  }`}
                >
                  {isPhotoLeft ? (
                    <>
                      <ChapterImages chapter={chapter} />
                      <ChapterContent
                        chapter={chapter}
                        extra={
                          chapter.number === "05" ? (
                            <ul
                              aria-label="Possible ownership decisions"
                              className="mt-[16px] flex flex-wrap gap-[8px]"
                            >
                              {STRATEGIC_OPTIONS_PILLS.map((pill) => (
                                <li
                                  key={pill.label}
                                  className="inline-flex items-center gap-[6px] border border-[#34243D] bg-[#F5F1F6] px-[14px] py-[8px] text-[13.5px] leading-[22.28px] text-[#34243D]"
                                >
                                  <SvgIcon src={pill.icon} size={15} />
                                  <span>{pill.label}</span>
                                </li>
                              ))}
                            </ul>
                          ) : undefined
                        }
                      />
                    </>
                  ) : (
                    <>
                      <ChapterContent chapter={chapter} />
                      <ChapterImages chapter={chapter} />
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function PhotoStripSection() {
  return (
    <section className="pt-12 lg:pt-[51px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)]">
        {PHOTO_STRIP_ITEMS.map((item) => (
          <figure
            key={item.eyebrow}
            className="relative h-[260px] overflow-hidden bg-[#08111F] sm:h-[300px]"
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, 50vw"
              className="object-cover opacity-90 grayscale"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(8, 17, 31, 0) 40%, rgba(8, 17, 31, 0.82) 100%)",
              }}
            />
            <figcaption className="absolute bottom-[20px] left-[22px] right-[22px]">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                {item.eyebrow}
              </p>
              <p className="mt-[3.5px] text-[14px] leading-[1.65] text-white">
                {item.title}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
