import Image from "next/image";
import Link from "next/link";
import {
  BOUNDARY_PILLS,
  COMPANY_CONTEXT_CARDS,
  SECTION_ASSETS,
} from "./data";
import {
  EyebrowRow,
  HollowStatePill,
  PageContainer,
  SvgIcon,
} from "./ui";

export function CompanyContextSection() {
  return (
    <section
      id="company-context"
      aria-labelledby="company-context-heading"
      className="bg-white pb-[112px]"
    >
      <PageContainer className="flex flex-col gap-[28px]">
        <h2
          id="company-context-heading"
          className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
        >
          Company context
        </h2>

        <ul className="grid grid-cols-1 gap-[16px] md:grid-cols-3">
          {COMPANY_CONTEXT_CARDS.map((card) => (
            <li key={card.title}>
              <Link
                href={card.href}
                className="group relative flex h-[280px] items-end overflow-hidden rounded-[22px]"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 390px"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0.05) 30%, rgba(21, 12, 27, 0.88) 100%)",
                  }}
                />
                <div className="relative z-10 flex flex-col gap-[2px] p-[22px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#D7C08F]">
                    {card.eyebrow}
                  </span>
                  <strong className="text-[20px] font-bold leading-[1.6] text-white">
                    {card.title}
                  </strong>
                  <span className="text-[14px] leading-[22.4px] text-white/80">
                    {card.description}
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

export function BoundariesBandSection() {
  return (
    <section
      aria-labelledby="insights-boundaries-heading"
      className="bg-[#34243D] py-[26px]"
    >
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-[20px]">
          <div className="flex items-center gap-[10px]">
            <SvgIcon src={SECTION_ASSETS.boundaryBan} size={24} />
            <h2
              id="insights-boundaries-heading"
              className="text-[18px] font-bold leading-[1.15] text-white"
            >
              Insights never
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

export function ResearchQuestionSection() {
  return (
    <section
      aria-labelledby="research-question-heading"
      className="relative overflow-hidden bg-[#1E1226] py-[104px]"
    >
      <Image
        src={SECTION_ASSETS.questionBg}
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
            <EyebrowRow tone="straw">Research questions</EyebrowRow>
            <h2
              id="research-question-heading"
              className="pt-[2.6px] text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px]"
            >
              Have a research question?
            </h2>
            <p className="max-w-[540px] pb-[15.8px] text-[18px] leading-[1.6] text-white/80">
              Contact Zoiko Markets once a staffed, privacy-reviewed route is in
              place. Until then, our approach pages answer the most common
              questions.
            </p>
            <div>
              <Link
                href="/our-approach-overview"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#FBF9F5]"
              >
                Explore our approach
                <SvgIcon src={SECTION_ASSETS.questionArrow} size={18} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <HollowStatePill label="Contact route not yet available" />
            <p className="text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
              Content is for general corporate information, not personalized
              investment advice, investment recommendations or an offer of
              regulated financial services.
            </p>
            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] p-[14px]">
              <span className="pt-[2px]">
                <SvgIcon src={SECTION_ASSETS.questionWarning} size={18} />
              </span>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                Please don’t send portfolio details, trading intentions or
                personal information through this website.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function PublicationLedgerSection() {
  return (
    <section
      aria-labelledby="insights-ledger-heading"
      className="border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]"
    >
      <PageContainer>
        <div className="flex flex-col items-center gap-[32px] lg:flex-row lg:gap-[48px]">
          <div className="relative h-[280px] w-full max-w-[280px] shrink-0 overflow-hidden rounded-[18px]">
            <Image
              src={SECTION_ASSETS.publicationCoffee}
              alt="A cup of coffee on a white table seen from above"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col gap-[16px]">
            <h2
              id="insights-ledger-heading"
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
                  Corporate Communications (to be confirmed)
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
                  0 published insights
                </p>
              </div>
            </div>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
              <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
              the Insights menu, and the Zoiko Markets homepage and About Us
              pages. No titles, authors, dates, metrics or partner logos are
              published. Talvrin is a trading name of Zoiko Markets.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
