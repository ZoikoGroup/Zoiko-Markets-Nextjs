import Image from "next/image";
import Link from "next/link";
import {
  BOUNDARY_PILLS,
  EDITORIAL_STEPS,
  RELATED_PATHWAYS,
  SECTION_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function EditorialGovernanceSection() {
  return (
    <section
      aria-labelledby="editorial-governance-heading"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-[64px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Editorial governance</EyebrowRow>
            <h2
              id="editorial-governance-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              How a publication gets here
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Five checks before anything is listed. If one isn’t signed off,
              nothing is published.
            </p>

            <ol className="flex flex-col gap-[10px] pt-[7px]">
              {EDITORIAL_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-center gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
                >
                  <span
                    className={
                      item.accent
                        ? "flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#B4965A] text-[14px] font-bold text-[#150C1B]"
                        : "flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#34243D] text-[14px] font-bold text-[#E9DBB9]"
                    }
                  >
                    {item.step}
                  </span>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-[16px]">
                    <span className="min-w-[168px] text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                      {item.title}
                    </span>
                    <span className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative flex h-[440px] w-full items-end overflow-hidden rounded-[18px] p-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[588px]">
            <Image
              src={SECTION_ASSETS.editorialOffice}
              alt="A modern office with people working at desks"
              fill
              sizes="(max-width: 1024px) 100vw, 511px"
              className="object-cover"
            />
            <div className="relative z-10 w-full rounded-[16px] bg-white/[0.95] px-[18px] py-[15.7px]">
              <p className="text-[14.5px] font-medium leading-[1.6] text-[#1D1722]">
                Internal approval records stay private. What you see is the
                result: a dated, versioned, sourced record.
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
      aria-labelledby="boundaries-band-heading"
      className="bg-[#34243D] py-[26px]"
    >
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-[20px]">
          <div className="flex items-center gap-[10px]">
            <SvgIcon src={SECTION_ASSETS.boundaryBan} size={24} />
            <h2
              id="boundaries-band-heading"
              className="text-[18px] font-bold leading-[1.15] text-white"
            >
              Boundaries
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

export function QualifiedConversionSection() {
  return (
    <section
      aria-labelledby="qualified-conversion-heading"
      className="relative overflow-hidden bg-[#1E1226] py-[104px]"
    >
      <Image
        src={SECTION_ASSETS.nextStepsBg}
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
            <EyebrowRow tone="straw">Research and strategy</EyebrowRow>
            <h2
              id="qualified-conversion-heading"
              className="pt-[2.6px] text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px]"
            >
              Discuss a research or strategic question
            </h2>
            <p className="max-w-[540px] pb-[15.8px] text-[18px] leading-[1.6] text-white/80">
              This route opens only once a staffed, privacy-reviewed intake is
              approved. Until then, our published corporate pages are the best
              place to start.
            </p>
            <div>
              <Link
                href="/about-us"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#FBF9F5]"
              >
                Explore Zoiko Markets
                <SvgIcon src={SECTION_ASSETS.conversionArrow} size={18} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <StatusPill
              label="Not yet available"
              tone="gray"
              hollowDot
              className="bg-[#ECECEE]"
            />
            <p className="text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
              Materials are corporate information and do not provide
              personalized investment advice or trade execution services.
            </p>
            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] p-[14px]">
              <span className="pt-[2px]">
                <SvgIcon src={SECTION_ASSETS.conversionWarning} size={18} />
              </span>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                Please don’t send confidential documents, data or personal
                information through this website.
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
      aria-labelledby="related-pathways-heading"
      className="bg-white pt-[96px] pb-[72px]"
    >
      <PageContainer className="flex flex-col gap-[28px]">
        <h2
          id="related-pathways-heading"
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
      aria-labelledby="publication-ledger-heading"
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
              id="publication-ledger-heading"
              className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
            >
              Publishing and governance
            </h2>

            <div className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Status
                </span>
                <StatusPill
                  label="Draft, not approved"
                  tone="gray"
                  hollowDot
                  className="bg-[#ECECEE]"
                />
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
                  0 approved publications
                </p>
              </div>
            </div>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
              <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
              the Insights menu, and the Zoiko Markets homepage and About Us
              pages. No reports, authors, dates, identifiers, files or
              subscriptions are published. Talvrin is a trading name of Zoiko
              Markets.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
