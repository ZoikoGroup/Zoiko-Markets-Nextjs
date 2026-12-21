import Image from "next/image";
import Link from "next/link";
import { AUDIENCE_CARDS, PATHWAY_CARDS, TOPIC_CARDS } from "./data";
import { EyebrowRow, HollowStatePill, PageContainer, SvgIcon } from "./ui";

export function TopicsGridSection() {
  return (
    <section
      id="topics"
      aria-labelledby="insights-topics-heading"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow centered>Topics</EyebrowRow>
          <h2
            id="insights-topics-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
          >
            Six topics, one question each
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            A proposed set of topics. Each links to the page that explains our
            approach today.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-3">
          {TOPIC_CARDS.map((card) => (
            <li key={card.title}>
              <Link
                href={card.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white transition hover:border-[#B4965A]"
              >
                <div className="relative h-[210px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 390px"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Floating Straddling Icon Box */}
                <div className="relative flex flex-1 flex-col gap-[6px] px-[22px] pt-[33px] pb-[22px]">
                  <span className="absolute -top-[27px] left-[21px] flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#34243D] shadow-[0_0_0_5px_#FFFFFF]">
                    <SvgIcon src={card.icon} size={24} />
                  </span>

                  <h3 className="text-[19px] font-bold leading-[1.6] text-[#1D1722]">
                    {card.title}
                  </h3>
                  <p className="flex-1 text-[15px] leading-[24px] text-[#4B4452]">
                    {card.description}
                  </p>
                  <span className="mt-[12px] inline-flex items-center gap-[6px] text-[14px] font-semibold leading-[22.4px] text-[#34243D] group-hover:underline">
                    {card.cta}
                    <SvgIcon src={card.arrow} size={15} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}

export function PathwaysSection() {
  return (
    <section
      aria-labelledby="pathways-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Two ways to read further</EyebrowRow>
            <h2
              id="pathways-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Perspectives or reports?
            </h2>
          </div>
          <p className="text-[18px] leading-[1.6] text-[#6B6372]">
            Each has a different purpose. Pick the one that fits the depth you
            need.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[18px] lg:grid-cols-2">
          {PATHWAY_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex flex-col overflow-hidden rounded-[26px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)]"
            >
              <div className="relative h-[260px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 591px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[8.8px] p-[28px]">
                <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                  {card.eyebrow}
                </span>
                <h3 className="text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {card.title}
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-[#4B4452]">
                  {card.description}
                </p>

                <dl className="grid grid-cols-1 gap-[10px] py-[8px] sm:grid-cols-2">
                  <div className="flex flex-col gap-[4px] rounded-[12px] bg-[#FBF9F5] px-[14px] py-[12px]">
                    <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#6B6372]">
                      Best for
                    </dt>
                    <dd className="text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                      {card.bestFor}
                    </dd>
                  </div>

                  <div className="flex flex-col gap-[4px] rounded-[12px] bg-[#FBF9F5] px-[14px] py-[12px]">
                    <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#6B6372]">
                      Status
                    </dt>
                    <dd>
                      <HollowStatePill label={card.status} />
                    </dd>
                  </div>
                </dl>

                <div className="pt-[4px]">
                  <Link
                    href={card.href}
                    className={
                      card.primary
                        ? "inline-flex items-center gap-[10px] rounded-full bg-[#34243D] px-[24px] py-[14.5px] text-[15.5px] font-semibold leading-[1.2] text-white shadow-[0_12px_28px_-14px_rgba(52,36,61,0.75)] transition hover:bg-[#1E1226]"
                        : "inline-flex items-center gap-[10px] rounded-full border border-[#34243D] px-[24px] py-[13.5px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#F7F3F8]"
                    }
                  >
                    {card.cta}
                    <SvgIcon src={card.arrow} size={18} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}

export function AudienceSection() {
  return (
    <section
      aria-labelledby="insights-audience-heading"
      className="bg-[#F7F3F8] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow centered>Start from your question</EyebrowRow>
          <h2
            id="insights-audience-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
          >
            Who this hub is for
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            Five kinds of reader, five different questions, each with a place to
            start.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
          {AUDIENCE_CARDS.map((card) => (
            <li
              key={card.audience}
              className="flex flex-col overflow-hidden rounded-[20px] border border-[#E7E1E9] bg-white"
            >
              <div className="relative h-[160px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 228px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[7px] p-[18px]">
                <span className="text-[11px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                  {card.audience}
                </span>
                <h3 className="flex-1 text-[16px] font-bold leading-[21.6px] text-[#1D1722]">
                  {card.question}
                </h3>
                <div className="pt-[10px]">
                  <Link
                    href={card.href}
                    className="inline-flex items-center gap-[5px] text-[14px] font-semibold leading-[22.4px] text-[#34243D] transition hover:underline"
                  >
                    {card.cta}
                    <SvgIcon src={card.arrow} size={15} />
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
