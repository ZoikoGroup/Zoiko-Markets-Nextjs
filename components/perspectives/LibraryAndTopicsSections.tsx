import Image from "next/image";
import Link from "next/link";
import { LIBRARY_LINKS, SECTION_ASSETS, TOPIC_CARDS } from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function LibrarySection() {
  return (
    <section
      aria-labelledby="perspectives-library-heading"
      className="relative overflow-hidden py-[110px]"
    >
      <Image
        src={SECTION_ASSETS.libraryBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.82) 0%, rgba(21, 12, 27, 0.35) 60%, rgba(21, 12, 27, 0.1) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-end gap-[40px] lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left White Frosted Card */}
          <div className="flex flex-col gap-[10.8px] rounded-[26px] bg-white/[0.96] p-[28px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-[36px]">
            <div className="pb-[16px]">
              <EyebrowRow>The perspectives library</EyebrowRow>
            </div>

            <h2
              id="perspectives-library-heading"
              className="text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#1D1722] sm:text-[36px]"
            >
              Perspectives are not currently available here.
            </h2>

            <span className="w-fit rounded-full bg-[#F7F3F8] px-[12px] py-[6.5px] text-[13px] font-bold leading-[1.6] text-[#34243D]">
              0 published perspectives · newest-first once available
            </span>

            <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
              Explore Zoiko Markets’ public approach to market intelligence and
              infrastructure. Only approved, published perspectives will appear
              here. We don’t fill the space with placeholders.
            </p>

            <ul className="mt-[7px] flex flex-col gap-[8px]">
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

          {/* Right Frosted Gate Cards */}
          <ul className="flex flex-col gap-[12px]">
            <li className="flex items-start gap-[14px] rounded-[18px] border border-dashed border-white/[0.45] bg-white/[0.12] px-[20px] py-[18px] backdrop-blur-[8px]">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#B4965A]">
                <SvgIcon src={SECTION_ASSETS.gateFeatured} size={22} />
              </div>
              <div className="flex flex-col gap-[1px]">
                <h3 className="text-[16px] font-bold leading-[1.6] text-white">
                  Featured perspective
                </h3>
                <p className="text-[14px] leading-[22.4px] text-white/[0.85]">
                  Shown only for a published, current item. Withdrawn or expired
                  items are never featured.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-[14px] rounded-[18px] border border-dashed border-white/[0.45] bg-white/[0.12] px-[20px] py-[18px] backdrop-blur-[8px]">
              <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#B4965A]">
                <SvgIcon src={SECTION_ASSETS.gateSearch} size={22} />
              </div>
              <div className="flex flex-col gap-[1px]">
                <h3 className="text-[16px] font-bold leading-[1.6] text-white">
                  Search and filters
                </h3>
                <p className="text-[14px] leading-[22.4px] text-white/[0.85]">
                  Added when there are enough perspectives for them to help,
                  with results announced to screen readers.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}

export function TopicsSection() {
  return (
    <section
      id="topics"
      aria-labelledby="topics-heading"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Topic exploration</EyebrowRow>
            <h2
              id="topics-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Seven topics we think about
            </h2>
          </div>
          <p className="text-[18px] leading-[1.6] text-[#6B6372]">
            Each topic asks a question perspectives will explore. Until they’re
            published, each links to the page that explains our approach today.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-4">
          {TOPIC_CARDS.map((card) => (
            <li
              key={card.number}
              className={`group relative flex items-end overflow-hidden rounded-[22px] ${card.spanClass}`}
            >
              <Image
                src={card.image}
                alt={card.imageAlt}
                fill
                sizes={
                  card.featured
                    ? "(max-width: 1024px) 100vw, 593px"
                    : "(max-width: 1024px) 100vw, 310px"
                }
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0.05) 20%, rgba(21, 12, 27, 0.9) 85%)",
                }}
              />

              <div className="relative z-10 flex flex-col gap-[5.5px] p-[22px]">
                <span className="w-fit rounded-full bg-[#B4965A] px-[9px] py-[2.5px] text-[11.5px] font-bold leading-[1.6] tracking-[0.1em] text-[#150C1B]">
                  {card.number}
                </span>

                <h3
                  className={
                    card.featured
                      ? "text-[28px] font-semibold leading-[1.3] tracking-[-0.025em] text-white sm:text-[34px]"
                      : "text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-white"
                  }
                >
                  {card.title}
                </h3>

                <p
                  className={
                    card.featured
                      ? "text-[17px] leading-[27.2px] text-white/[0.85]"
                      : "text-[14.5px] leading-[23.2px] text-white/[0.85]"
                  }
                >
                  {card.description}
                </p>

                <div className="pt-[4px]">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-[8px] rounded-full bg-white/[0.95] px-[14px] py-[7px] text-[13.5px] font-semibold leading-[1.5] text-[#34243D] transition hover:bg-white"
                  >
                    {card.cta}
                    <SvgIcon src={card.arrowIcon} size={15} />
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
