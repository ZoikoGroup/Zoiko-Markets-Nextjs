import Image from "next/image";
import Link from "next/link";
import {
  HERO_ASSETS,
  HERO_LIBRARY_STATUS,
  INSIGHTS_FIT_CARDS,
  PUBLICATION_TYPES,
  TASK_ROUTER_CARDS,
} from "./data";
import { EyebrowRow, PageContainer, StatusPill, SvgIcon } from "./ui";

export function HeroSection() {
  return (
    <section
      aria-labelledby="reports-hero-title"
      className="relative overflow-hidden pt-[40px] pb-[72px]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(251, 249, 245, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[180px] right-[-180px] h-[620px] w-[620px] rounded-full"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(180, 150, 90, 0.16) 0%, rgba(180, 150, 90, 0) 70%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.05fr_1fr] lg:gap-[56px]">
          {/* Left Content */}
          <div className="flex flex-col gap-[9px]">
            <div className="pt-[12px] lg:pt-[29px]">
              <EyebrowRow>Insights / Explore</EyebrowRow>
            </div>

            <h1
              id="reports-hero-title"
              className="pt-[7px] text-[46px] font-extrabold leading-none tracking-[-0.045em] sm:text-[62px] lg:text-[76px]"
            >
              <span className="block text-[#150C1B]">Reports &amp;</span>
              <span
                className="block bg-clip-text pb-[4.5px] text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(122, 98, 48, 1) 0%, rgba(180, 150, 90, 1) 55%, rgba(207, 174, 108, 1) 100%)",
                }}
              >
                Publications
              </span>
            </h1>

            <p className="pt-[10px] text-[19px] font-medium leading-[1.45] text-[#1D1722] sm:text-[21px] sm:leading-[30.44px]">
              Explore longer-form publications from Zoiko Markets when approved
              materials are available.
            </p>

            <p className="max-w-[544px] pb-[15px] text-[16px] leading-[1.6] text-[#4B4452]">
              This area is designed for corporate reports, research publications
              and methodology materials with clear authorship, source context
              and revision information.
            </p>

            {/* Status Banner Card */}
            <div className="flex max-w-[544px] items-start gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[16px] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]">
              <span className="pt-[1px]">
                <SvgIcon src={HERO_ASSETS.statusDot} size={22} />
              </span>
              <div className="flex flex-col gap-[3px]">
                <p className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                  No approved reports are available here yet.
                </p>
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  Explore our published corporate information while the
                  publication library is prepared.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-[12px] pt-[15px]">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-[10px] rounded-full bg-[#34243D] px-[20px] py-[16.5px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition hover:bg-[#1E1226]"
              >
                Explore Zoiko Markets
                <SvgIcon src={HERO_ASSETS.arrow} size={18} />
              </Link>
              <Link
                href="#record-anatomy"
                className="inline-flex items-center justify-center rounded-full border border-[#34243D] px-[20px] py-[15.5px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#F7F3F8]"
              >
                See what each record will include
              </Link>
            </div>
          </div>

          {/* Right Collage */}
          <div className="relative">
            <div className="grid grid-cols-[1.15fr_1fr] grid-rows-[200px_200px] gap-[14px] sm:grid-rows-[230px_230px]">
              <div className="relative row-span-2 overflow-hidden rounded-[24px] shadow-[0_30px_60px_-32px_rgba(52,36,61,0.5)]">
                <Image
                  src={HERO_ASSETS.collageMain}
                  alt="Corporate research and financial editorial review"
                  fill
                  priority
                  sizes="(max-width: 1024px) 55vw, 310px"
                  className="object-cover"
                />
              </div>

              <div className="relative overflow-hidden rounded-tl-[24px] rounded-tr-[24px] rounded-br-[24px] rounded-bl-[80px] shadow-[0_30px_60px_-32px_rgba(52,36,61,0.5)]">
                <Image
                  src={HERO_ASSETS.collageTop}
                  alt="Reading publication archive materials"
                  fill
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover"
                />
              </div>

              <div className="relative overflow-hidden rounded-tl-[24px] rounded-tr-[80px] rounded-br-[24px] rounded-bl-[24px] shadow-[0_30px_60px_-32px_rgba(52,36,61,0.5)]">
                <Image
                  src={HERO_ASSETS.collageBottom}
                  alt="Publication library desk setup"
                  fill
                  sizes="(max-width: 1024px) 45vw, 260px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Floating Dark Status Card */}
            <div className="mt-[16px] w-full rounded-[18px] bg-[#150C1B] px-[20px] pt-[18px] pb-[24px] shadow-[0_30px_50px_-24px_rgba(21,12,27,0.7)] sm:absolute sm:top-[243px] sm:left-[-36px] sm:mt-0 sm:w-[300px]">
              <p className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#D7C08F]">
                Library status
              </p>

              <dl className="mt-[14px] flex flex-col">
                {HERO_LIBRARY_STATUS.map((item, idx) => (
                  <div
                    key={item.term}
                    className={
                      idx === 0
                        ? "flex flex-col gap-[1px] pb-[8px]"
                        : "flex flex-col gap-[1px] border-t border-white/12 py-[8px]"
                    }
                  >
                    <dt className="text-[12px] leading-[1.6] text-white/60">
                      {item.term}
                    </dt>
                    <dd className="text-[14.5px] font-semibold leading-[1.6] text-white">
                      {item.details}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function TaskRouterSection() {
  return (
    <section
      aria-labelledby="task-router-heading"
      className="border-t border-[#E7E1E9] bg-white pt-[48px] pb-[56px]"
    >
      <PageContainer className="flex flex-col gap-[20px]">
        <div className="flex flex-wrap items-baseline justify-between gap-[12px]">
          <h2
            id="task-router-heading"
            className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
          >
            Start with what you came to do
          </h2>
          <p className="text-[15px] leading-[24px] text-[#6B6372]">
            Four common tasks, each one click away.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {TASK_ROUTER_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex flex-col overflow-hidden rounded-[20px] border border-[#E7E1E9] bg-[#FBF9F5] transition hover:border-[#B4965A]"
            >
              <div className="relative h-[150px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 290px"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col pt-[16px] pr-[52px] pb-[18px] pl-[18px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                  {card.eyebrow}
                </span>
                <h3 className="mt-[2px] text-[18px] font-bold leading-[1.6] text-[#1D1722]">
                  {card.title}
                </h3>
                <p className="text-[14px] leading-[22.4px] text-[#6B6372]">
                  {card.description}
                </p>
              </div>

              <span className="absolute right-[16px] bottom-[16px] flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#34243D]">
                <SvgIcon src={card.icon} size={18} />
              </span>
            </Link>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export function PublicationTaxonomySection() {
  return (
    <section
      aria-labelledby="taxonomy-heading"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[36px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Publication types</EyebrowRow>
            <h2
              id="taxonomy-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Four kinds of long-form publication
            </h2>
          </div>
          <p className="text-[18px] leading-[1.6] text-[#6B6372]">
            These types are informational for now. None has an approved item
            yet, so none is presented as a live collection.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] pt-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {PUBLICATION_TYPES.map((item) => (
            <article
              key={item.title}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white"
            >
              <div className="relative h-[180px] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 288px"
                  className="object-cover"
                />
                <div className="absolute top-[12px] left-[12px]">
                  <StatusPill label="No items yet" tone="gray" hollowDot />
                </div>
              </div>

              <div className="relative flex flex-1 flex-col gap-[6px] px-[20px] pt-[29px] pb-[22px]">
                <div className="absolute -top-[22px] left-[20px] flex h-[44px] w-[44px] items-center justify-center rounded-[14px] bg-[#34243D] shadow-[0_0_0_4px_#FFFFFF]">
                  <SvgIcon src={item.icon} size={24} />
                </div>
                <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {item.title}
                </h3>
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Where Reports Fit Within Insights */}
        <div className="flex flex-col gap-[14px] rounded-[22px] border border-[#E7E1E9] bg-white p-[24px]">
          <h3 className="text-[13px] font-bold uppercase leading-[1.3] tracking-[0.12em] text-[#7A6230]">
            Where Reports fit within Insights
          </h3>
          <div className="grid grid-cols-1 gap-[12px] lg:grid-cols-3">
            {INSIGHTS_FIT_CARDS.map((card) => (
              <div
                key={card.category}
                className={
                  card.active
                    ? "flex items-center gap-[14px] rounded-[16px] border border-[#34243D] bg-[#34243D] p-[10px]"
                    : "flex items-center gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-white p-[10px]"
                }
              >
                <div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[12px]">
                  <Image
                    src={card.image}
                    alt={card.category}
                    fill
                    sizes="76px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span
                    className={
                      card.active
                        ? "text-[12px] font-semibold leading-[1.6] text-[#E9DBB9]"
                        : "text-[12px] font-semibold leading-[1.6] text-[#6B6372]"
                    }
                  >
                    {card.category}
                  </span>
                  <span
                    className={
                      card.active
                        ? "text-[16px] font-bold leading-[1.6] text-white"
                        : "text-[16px] font-bold leading-[1.6] text-[#1D1722]"
                    }
                  >
                    {card.title}
                  </span>
                  <span
                    className={
                      card.active
                        ? "text-[13px] font-semibold leading-[1.6] text-[#D7C08F]"
                        : "text-[13px] italic leading-[1.6] text-[#6B6372]"
                    }
                  >
                    {card.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
