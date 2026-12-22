import Image from "next/image";
import Link from "next/link";
import {
  LIBRARY_LINKS,
  RECORD_ANATOMY_STEPS,
  SECTION_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function LibrarySection() {
  return (
    <section
      id="library"
      aria-labelledby="library-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[14px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow centered>Publication library</EyebrowRow>
          <h2
            id="library-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
          >
            The library
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            Only approved, published records appear here, newest first by
            original publication date.
          </p>
        </div>

        {/* Main Empty-State Split Card */}
        <div className="mt-[28px] grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#E7E1E9] bg-white shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:grid-cols-[0.94fr_1.06fr]">
          <div className="relative min-h-[280px] w-full lg:min-h-[489px]">
            <Image
              src={SECTION_ASSETS.libraryEmpty}
              alt="An empty café table with a cup of coffee and a phone"
              fill
              sizes="(max-width: 1024px) 100vw, 555px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center gap-[10.8px] p-[28px] sm:p-[44px]">
            <span className="w-fit rounded-full bg-[#F7F3F8] px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#34243D]">
              0 approved publications
            </span>

            <h3 className="max-w-[480px] text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722] sm:text-[30px]">
              No approved reports are available here yet.
            </h3>

            <p className="max-w-[520px] text-[15.5px] leading-[1.6] text-[#4B4452]">
              When a publication passes editorial, legal, rights and
              accessibility review, it will appear here with its full record.
              Nothing has been held back or hidden.
            </p>

            <ul className="mt-[9px] flex flex-col gap-[8px]">
              {LIBRARY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between gap-[12px] rounded-[14px] border border-[#E7E1E9] px-[16px] py-[12.5px] transition hover:border-[#B4965A] hover:bg-[#FBF9F5]"
                  >
                    <span className="flex items-center gap-[12px]">
                      <SvgIcon src={item.icon} size={20} />
                      <span className="text-[15px] font-semibold leading-[1.6] text-[#1D1722]">
                        {item.label}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-[15px] font-bold text-[#B4965A]"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Two Dashed Bottom Placeholders */}
        <div className="grid grid-cols-1 gap-[14px] lg:grid-cols-2">
          <div className="flex items-start gap-[14px] rounded-[18px] border-2 border-dashed border-[#DDD3E3] bg-gradient-to-br from-[#F3EEF6]/60 via-white to-[#F3EEF6]/60 px-[20px] py-[18px]">
            <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] border border-[#E7E1E9] bg-white">
              <SvgIcon src={SECTION_ASSETS.libraryFeatured} size={20} />
            </div>
            <div className="flex flex-col gap-[2px]">
              <h3 className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                Featured slot
              </h3>
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                Reserved for one verified, current publication. Withdrawn items
                are never featured.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-[14px] rounded-[18px] border-2 border-dashed border-[#DDD3E3] bg-gradient-to-br from-[#F3EEF6]/60 via-white to-[#F3EEF6]/60 px-[20px] py-[18px]">
            <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] border border-[#E7E1E9] bg-white">
              <SvgIcon src={SECTION_ASSETS.librarySearch} size={20} />
            </div>
            <div className="flex flex-col gap-[2px]">
              <h3 className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                Search, filters and sorting
              </h3>
              <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                Added once there are enough approved items to make them useful.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function RecordAnatomySection() {
  return (
    <section
      id="record-anatomy"
      aria-labelledby="record-anatomy-heading"
      className="bg-[#F7F3F8] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>What every record will include</EyebrowRow>
            <h2
              id="record-anatomy-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Anatomy of a publication record
            </h2>
          </div>
          <p className="text-[18px] leading-[1.6] text-[#6B6372]">
            A specimen layout so you know what to expect. Every field in
            brackets is a placeholder, not a real value.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left Specimen Card */}
          <article
            aria-label="Specimen publication record, not a real publication"
            className="relative flex flex-col gap-[15.5px] overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white p-[24px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:p-[30px]"
          >
            {/* Corner Specimen Ribbon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[22px] -right-[56px] w-[200px] rotate-45 bg-[#E9DBB9] py-[5.5px] text-center text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#150C1B]"
            >
              Specimen
            </div>

            {/* 1: Type and Status */}
            <div className="flex flex-wrap items-center gap-[10px] pr-[60px]">
              <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                1
              </span>
              <span className="text-[12.5px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A6230]">
                [Publication type]
              </span>
              <StatusPill label="[Status]" tone="green" hollowDot={false} />
            </div>

            {/* 2: Title */}
            <div className="flex items-center gap-[10px] pr-[48px]">
              <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                2
              </span>
              <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#150C1B] sm:text-[28px]">
                [Approved publication title]
              </h3>
            </div>

            {/* 3: Publisher / First published / Version */}
            <div className="grid grid-cols-1 border-y border-[#E7E1E9] sm:grid-cols-3">
              <div className="flex flex-col gap-[2px] py-[12px] pr-[14px]">
                <div className="flex items-center gap-[8px]">
                  <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                    3
                  </span>
                  <span className="text-[12px] leading-[1.6] text-[#6B6372]">
                    Publisher
                  </span>
                </div>
                <span className="text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                  [Verified corporate author]
                </span>
              </div>

              <div className="flex flex-col gap-[2px] border-t border-[#E7E1E9] py-[12px] sm:border-t-0 sm:border-l sm:px-[14px]">
                <span className="text-[12px] leading-[1.6] text-[#6B6372]">
                  First published
                </span>
                <span className="text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                  [Verified date]
                </span>
              </div>

              <div className="flex flex-col gap-[2px] border-t border-[#E7E1E9] py-[12px] sm:border-t-0 sm:border-l sm:px-[14px]">
                <span className="text-[12px] leading-[1.6] text-[#6B6372]">
                  Version
                </span>
                <p className="text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                  [Revision]{" "}
                  <span className="font-medium text-[#34243D] underline">
                    What changed
                  </span>
                </p>
              </div>
            </div>

            {/* 4: Summary */}
            <div className="flex items-start gap-[10px]">
              <span className="mt-[2px] flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                4
              </span>
              <p className="text-[15px] leading-[24px] text-[#4B4452]">
                [Approved summary: what the publication covers, its scope,
                geography and timeframe.]
              </p>
            </div>

            {/* 5 & 6: Methods & Formats */}
            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
              <div className="flex flex-col gap-[3.8px] rounded-[14px] bg-[#FBF9F5] p-[14px]">
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                  5
                </span>
                <p className="text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                  Methodology and limitations
                </p>
                <p className="text-[13.5px] leading-[1.6] text-[#4B4452]">
                  [Methods, sources, as-of date]
                </p>
              </div>

              <div className="flex flex-col gap-[3.8px] rounded-[14px] bg-[#FBF9F5] p-[14px]">
                <span className="flex h-[24px] w-[24px] items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                  6
                </span>
                <p className="text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                  Formats
                </p>
                <p className="text-[13.5px] leading-[1.6] text-[#4B4452]">
                  [Verified format · size · language]
                </p>
              </div>
            </div>

            {/* 7: Citation Dark Code Box */}
            <div className="flex items-center gap-[10px] rounded-[12px] bg-[#150C1B] px-[14px] py-[12px]">
              <span className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[12px] font-extrabold text-[#150C1B]">
                7
              </span>
              <code className="font-mono text-[12.5px] leading-[1.6] text-[#E9DBB9]">
                [Corporate author]. ([Year]). [Title] (Version [revision]).
                [Stable URL]
              </code>
            </div>
          </article>

          {/* Right Ordered Legend */}
          <ol className="flex flex-col gap-[8px]">
            {RECORD_ANATOMY_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-[14px] rounded-[14px] px-[14px] py-[12px]"
              >
                <span className="mt-[2px] flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[13px] font-bold text-[#150C1B]">
                  {item.step}
                </span>
                <div className="flex flex-col">
                  <h3 className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
}
