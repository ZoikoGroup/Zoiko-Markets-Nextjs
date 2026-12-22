import Image from "next/image";
import Link from "next/link";
import {
  ANATOMY_LEFT_ITEMS,
  ANATOMY_RIGHT_ITEMS,
  BOUNDARY_PILLS,
  CORRECTION_STATES,
  RELATED_PATHWAYS,
  SECTION_ASSETS,
} from "./data";
import {
  EyebrowRow,
  HollowStatePill,
  PageContainer,
  SvgIcon,
} from "./ui";

export function PerspectiveAnatomySection() {
  return (
    <section
      aria-labelledby="perspective-anatomy-heading"
      className="bg-[#F7F3F8] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow centered>Inside a perspective</EyebrowRow>
          <h2
            id="perspective-anatomy-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
          >
            What each perspective page will contain
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            A specimen layout. Grey bars stand in for text; nothing here is a
            real article.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-[28px] lg:grid-cols-[1fr_1.3fr_1fr]">
          {/* Left 1-3 */}
          <ol className="flex flex-col gap-[12px]">
            {ANATOMY_LEFT_ITEMS.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-[12px] rounded-[16px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
              >
                <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[13px] font-bold text-[#150C1B]">
                  {item.step}
                </span>
                <div className="flex flex-col">
                  <strong className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                    {item.title}
                  </strong>
                  <span className="text-[13.5px] leading-[1.6] text-[#4B4452]">
                    {item.description}
                  </span>
                </div>
              </li>
            ))}
          </ol>

          {/* Center Specimen Article Mock */}
          <article
            aria-label="Specimen perspective layout, not a real article"
            className="relative flex flex-col overflow-hidden rounded-[20px] border border-[#E7E1E9] bg-white shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]"
          >
            {/* Corner Specimen Ribbon */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[18px] -right-[56px] z-10 w-[190px] rotate-45 bg-[#E9DBB9] py-[5px] text-center text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#150C1B]"
            >
              Specimen
            </div>

            {/* Browser Window Bar */}
            <div
              aria-hidden="true"
              className="flex items-center gap-[6px] border-b border-[#E7E1E9] bg-[#FBF9F5] px-[14px] py-[12px]"
            >
              <span className="h-[10px] w-[10px] rounded-full bg-[#DDD3E3]" />
              <span className="h-[10px] w-[10px] rounded-full bg-[#DDD3E3]" />
              <span className="h-[10px] w-[10px] rounded-full bg-[#DDD3E3]" />
            </div>

            <div className="flex flex-col gap-[10px] p-[22px]">
              {/* 1 */}
              <div className="flex items-center gap-[8px]">
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[11.5px] font-extrabold text-[#150C1B]">
                  1
                </span>
                <span className="text-[12.5px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#7A6230]">
                  Perspective · Corporate viewpoint
                </span>
              </div>

              {/* 2 */}
              <div className="flex items-center gap-[8px]">
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[11.5px] font-extrabold text-[#150C1B]">
                  2
                </span>
                <p className="text-[22px] font-extrabold leading-[1.6] tracking-[-0.02em] text-[#150C1B]">
                  [Approved headline]
                </p>
              </div>

              <div
                aria-hidden="true"
                className="h-[10px] w-[70%] rounded-[6px] bg-gradient-to-r from-[#F7F3F8] via-[#EBE4EF] to-[#F7F3F8]"
              />

              {/* 3 */}
              <div className="flex items-center gap-[8px]">
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[11.5px] font-extrabold text-[#150C1B]">
                  3
                </span>
                <span className="text-[13px] leading-[1.6] text-[#6B6372]">
                  Published [date] · Updated [date] · Zoiko Markets
                </span>
              </div>

              {/* 4 */}
              <div className="flex items-center gap-[8px] rounded-[10px] border border-[#E9DBB9] bg-[#FDF6E7] px-[13px] py-[11px]">
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[11.5px] font-extrabold text-[#150C1B]">
                  4
                </span>
                <span className="text-[13px] leading-[1.6] text-[#1D1722]">
                  Correction notice appears here, never hidden
                </span>
              </div>

              {/* Body Skeleton Bars */}
              <div
                aria-hidden="true"
                className="h-[10px] w-full rounded-[6px] bg-gradient-to-r from-[#F7F3F8] via-[#EBE4EF] to-[#F7F3F8]"
              />
              <div
                aria-hidden="true"
                className="h-[10px] w-full rounded-[6px] bg-gradient-to-r from-[#F7F3F8] via-[#EBE4EF] to-[#F7F3F8]"
              />
              <div
                aria-hidden="true"
                className="h-[10px] w-[80%] rounded-[6px] bg-gradient-to-r from-[#F7F3F8] via-[#EBE4EF] to-[#F7F3F8]"
              />

              <span className="mt-[4px] w-fit rounded-full bg-[#EFE9F2] px-[10px] py-[2px] text-[11.5px] font-bold leading-[1.6] text-[#34243D]">
                Interpretation
              </span>

              <div
                aria-hidden="true"
                className="h-[10px] w-full rounded-[6px] bg-gradient-to-r from-[#F7F3F8] via-[#EBE4EF] to-[#F7F3F8]"
              />
              <div
                aria-hidden="true"
                className="h-[10px] w-[60%] rounded-[6px] bg-gradient-to-r from-[#F7F3F8] via-[#EBE4EF] to-[#F7F3F8]"
              />

              {/* 5: Sources Block */}
              <div className="flex flex-col gap-[7px] rounded-[12px] bg-[#FBF9F5] p-[12px]">
                <div className="flex items-center gap-[8px]">
                  <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[11.5px] font-extrabold text-[#150C1B]">
                    5
                  </span>
                  <span className="text-[13.5px] font-bold leading-[1.6] text-[#1D1722]">
                    Sources
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className="h-[10px] w-[80%] rounded-[6px] bg-gradient-to-r from-[#F7F3F8] via-[#EBE4EF] to-[#F7F3F8]"
                />
                <div
                  aria-hidden="true"
                  className="h-[10px] w-[60%] rounded-[6px] bg-gradient-to-r from-[#F7F3F8] via-[#EBE4EF] to-[#F7F3F8]"
                />
              </div>

              {/* 6 */}
              <div className="flex items-center gap-[8px]">
                <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[11.5px] font-extrabold text-[#150C1B]">
                  6
                </span>
                <span className="text-[13px] font-semibold leading-[1.6] text-[#1D1722]">
                  Scope and risks note: not investment advice
                </span>
              </div>
            </div>
          </article>

          {/* Right 4-6 */}
          <ol className="flex flex-col gap-[12px]">
            {ANATOMY_RIGHT_ITEMS.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-[12px] rounded-[16px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
              >
                <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[13px] font-bold text-[#150C1B]">
                  {item.step}
                </span>
                <div className="flex flex-col">
                  <strong className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                    {item.title}
                  </strong>
                  <span className="text-[13.5px] leading-[1.6] text-[#4B4452]">
                    {item.description}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </PageContainer>
    </section>
  );
}

export function CorrectionsSection() {
  return (
    <section
      aria-labelledby="perspectives-corrections-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[64px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Corrections and withdrawal</EyebrowRow>
            <h2
              id="perspectives-corrections-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              If a perspective changes, you’ll know
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Changes are labelled, dated and summarized. Nothing is quietly
              deleted.
            </p>

            <ul className="flex flex-col gap-[10px] pt-[7px]">
              {CORRECTION_STATES.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-wrap items-center gap-[18px] rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[16px] sm:flex-nowrap"
                >
                  <span
                    className={
                      item.variant === "soft-whisper"
                        ? "inline-flex min-w-[126px] items-center gap-[6px] rounded-full border border-[#DDD3E3] bg-[#F7F3F8] px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#34243D]"
                        : item.variant === "solid-raffia"
                          ? "inline-flex min-w-[126px] items-center gap-[6px] rounded-full bg-[#E9DBB9] px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#150C1B]"
                          : "inline-flex min-w-[126px] items-center gap-[6px] rounded-full border border-dashed border-[#6B6372] bg-white px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#6B6372]"
                    }
                  >
                    <SvgIcon src={item.icon} size={15} />
                    {item.label}
                  </span>

                  <p className="text-[15px] leading-[24px] text-[#1D1722]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Photo with Bottom Floating Example Notice */}
          <div className="relative flex h-[440px] w-full items-end overflow-hidden rounded-[18px] p-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[562px]">
            <Image
              src={SECTION_ASSETS.correctionsTeam}
              alt="Designers sketching and editing on paper around a table"
              fill
              sizes="(max-width: 1024px) 100vw, 511px"
              className="object-cover"
            />
            <div className="relative z-10 flex w-full flex-col gap-[8px] rounded-[16px] border border-[#E9DBB9] bg-[#FDF6E7] px-[18px] py-[16px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
              <span className="inline-flex w-fit items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px] text-[12.5px] font-bold leading-[1.6] tracking-[0.02em] text-[#150C1B]">
                <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold text-[#E9DBB9]">
                  !
                </span>
                Synthetic example
              </span>
              <p className="text-[14.5px] leading-[23.19px] text-[#1D1722]">
                <strong className="font-bold">Corrected [date]:</strong> A
                source date was updated. The conclusion is unchanged.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function BoundariesBandSection() {
  return (
    <section
      aria-labelledby="perspectives-boundaries-heading"
      className="bg-[#34243D] py-[26px]"
    >
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-[20px]">
          <div className="flex items-center gap-[10px]">
            <SvgIcon src={SECTION_ASSETS.boundaryBan} size={24} />
            <h2
              id="perspectives-boundaries-heading"
              className="text-[18px] font-bold leading-[1.15] text-white"
            >
              Perspectives never
            </h2>
          </div>

          <ul className="flex flex-wrap items-center gap-[8px]">
            {BOUNDARY_PILLS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/25 px-[14px] py-[7.5px] text-[14px] font-medium leading-[1.6] text-white"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}

export function ContactAndUpdatesSection() {
  return (
    <section
      aria-labelledby="contact-updates-heading"
      className="relative overflow-hidden bg-[#1E1226] py-[104px]"
    >
      <Image
        src={SECTION_ASSETS.contactBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[56px]">
          <div className="flex flex-col gap-[12.8px]">
            <EyebrowRow tone="straw">Questions and updates</EyebrowRow>
            <h2
              id="contact-updates-heading"
              className="pt-[2.6px] text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px]"
            >
              Have a research or strategic question?
            </h2>
            <p className="max-w-[540px] pb-[15.8px] text-[18px] leading-[1.6] text-white/80">
              A contact route opens only once it’s staffed and privacy-reviewed.
              Email updates appear only with clear consent and a working
              unsubscribe.
            </p>
            <div>
              <Link
                href="#topics"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#FBF9F5]"
              >
                Explore the topics
                <SvgIcon src={SECTION_ASSETS.contactArrow} size={18} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <div className="flex flex-col gap-[8px]">
              <HollowStatePill label="Contact not yet available" />
              <HollowStatePill label="Email updates not yet available" />
            </div>

            <p className="pt-[4px] text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
              Any views expressed are attributable to the publication and its
              named entity, and are not financial recommendations.
            </p>

            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] p-[14px]">
              <span className="pt-[2px]">
                <SvgIcon src={SECTION_ASSETS.contactWarning} size={18} />
              </span>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                Please don’t send confidential documents or personal information
                through this website.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function RelatedPathwaysSection() {
  return (
    <section
      aria-labelledby="perspectives-related-heading"
      className="bg-white pt-[96px] pb-[72px]"
    >
      <PageContainer className="flex flex-col gap-[28px]">
        <h2
          id="perspectives-related-heading"
          className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
        >
          Related pathways
        </h2>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_PATHWAYS.map((card) => {
            const inner = (
              <>
                <div className="relative h-[150px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 286px"
                    className={
                      card.href ? "object-cover" : "object-cover opacity-75"
                    }
                  />
                </div>
                <div className="flex flex-col gap-[2px] px-[20px] pt-[14px] pb-[20px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                    {card.eyebrow}
                  </span>
                  <h3
                    className={
                      card.href
                        ? "text-[17px] font-bold leading-[1.6] text-[#1D1722]"
                        : "text-[17px] font-bold leading-[1.6] text-[#6B6372]"
                    }
                  >
                    {card.title}
                  </h3>
                  <p
                    className={
                      card.href
                        ? "text-[14px] leading-[22.4px] text-[#6B6372]"
                        : "text-[13.5px] italic leading-[1.6] text-[#6B6372]"
                    }
                  >
                    {card.caption}
                  </p>
                </div>
              </>
            );

            if (card.href) {
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="flex flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition hover:border-[#B4965A]"
                >
                  {inner}
                </Link>
              );
            }

            return (
              <div
                key={card.title}
                className="flex flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}

export function PublicationLedgerSection() {
  return (
    <section
      aria-labelledby="perspectives-ledger-heading"
      className="border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]"
    >
      <PageContainer>
        <div className="flex flex-col items-center gap-[32px] lg:flex-row lg:gap-[48px]">
          <div className="relative h-[280px] w-full max-w-[280px] shrink-0 overflow-hidden rounded-[18px]">
            <Image
              src={SECTION_ASSETS.publicationTea}
              alt="Hands holding a cup of tea on a white blanket"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col gap-[16px]">
            <h2
              id="perspectives-ledger-heading"
              className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
            >
              Publishing and governance
            </h2>

            <div className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Status
                </span>
                <HollowStatePill label="Draft, not approved" />
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Content owner
                </span>
                <p className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  Editorial (to be confirmed)
                </p>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Review date
                </span>
                <p className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  Not yet reviewed
                </p>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Inventory
                </span>
                <p className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  0 published perspectives
                </p>
              </div>
            </div>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
              <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
              the Insights menu, and the Zoiko Markets homepage and About Us
              pages. No article titles, authors, dates, quotes, series or
              subscriber numbers are published. Talvrin is a trading name of
              Zoiko Markets.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
