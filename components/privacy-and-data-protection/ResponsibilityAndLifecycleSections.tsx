import Image from "next/image";
import {
  LIFECYCLE_STAGES,
  PURPOSE_CARDS,
  RESPONSIBILITY_CARDS,
  SECTION_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function ResponsibilityBoundarySection() {
  return (
    <section
      id="who-is-responsible"
      aria-labelledby="responsibility-heading"
      className="bg-white pb-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Who is responsible</EyebrowRow>
            <h2
              id="responsibility-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Different businesses, different responsibilities
            </h2>
          </div>
          <p className="text-[18px] leading-[1.6] text-[#6B6372]">
            Zoiko Markets is a specialist holding company. Talvrin and the
            operating businesses may have their own data-processing
            responsibilities and their own notices.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] pt-[38px] lg:grid-cols-3">
          {RESPONSIBILITY_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white"
            >
              <div className="relative h-[230px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 387px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0) 50%, rgba(21, 12, 27, 0.5) 100%)",
                  }}
                />
                <span className="absolute bottom-[14px] left-[16px] rounded-full bg-[#B4965A] px-[12px] py-[4.5px] text-[12px] font-bold leading-[1.6] tracking-[0.04em] text-[#150C1B]">
                  {card.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-[8px] p-[22px]">
                <h3 className="text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {card.title}
                </h3>
                <p className="flex-1 text-[15px] leading-[24px] text-[#4B4452]">
                  {card.description}
                </p>
                <div className="mt-[4px] flex h-[42.39px] items-center gap-[8px] rounded-[12px] bg-[#F7F3F8] px-[12px]">
                  <SvgIcon src={card.icon} size={18} />
                  <p className="text-[14px] leading-[22.4px] text-[#1D1722]">
                    {card.noticeLabel}{" "}
                    <strong className="font-bold">{card.noticeStatus}</strong>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-[18px] flex items-center justify-center gap-[10px] rounded-[14px] border border-[#E7E1E9] bg-[#FBF9F5] px-[18px] py-[14px]">
          <SvgIcon src={SECTION_ASSETS.responsibilityInfo} size={20} />
          <p className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
            One page can’t describe every business’s processing. Always check
            the notice of the business you’re dealing with.
          </p>
        </div>
      </PageContainer>
    </section>
  );
}

export function DataLifecycleSection() {
  return (
    <section
      id="data-lifecycle"
      aria-labelledby="data-lifecycle-heading"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(107, 74, 125, 0.55) 0%, rgba(107, 74, 125, 0) 70%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow tone="straw" centered>
            Data lifecycle
          </EyebrowRow>
          <h2
            id="data-lifecycle-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            Five stages, each with a rule
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/75">
            An illustrative sequence. Actual periods and recipients come only
            from approved registers.
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[160px] right-[48px] left-[48px] hidden h-[2px] lg:block"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(215, 192, 143, 1) 0%, rgba(215, 192, 143, 1) 56%, rgba(215, 192, 143, 0) 56%, rgba(215, 192, 143, 0) 100%)",
            }}
          />

          <ol className="relative z-10 grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
            {LIFECYCLE_STAGES.map((stage) => (
              <li
                key={stage.step}
                className="flex flex-col overflow-hidden rounded-[20px] border border-white/[0.14] bg-white/[0.06]"
              >
                <div className="relative h-[160px] w-full overflow-hidden">
                  <Image
                    src={stage.image}
                    alt={`${stage.title} stage`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 230px"
                    className="object-cover"
                  />
                </div>
                <div className="relative flex flex-1 flex-col gap-[3.2px] px-[18px] pt-[29px] pb-[20px]">
                  <span className="absolute -top-[20px] left-[18px] flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#B4965A] text-[16px] font-bold text-[#150C1B] shadow-[0_0_0_5px_#150C1B]">
                    {stage.step}
                  </span>
                  <h3 className="text-[18px] font-bold leading-[1.6] text-white">
                    {stage.title}
                  </h3>
                  <p className="text-[14px] leading-[22.4px] text-white/[0.72]">
                    {stage.description}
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

export function PurposesSection() {
  return (
    <section
      aria-labelledby="purposes-heading"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Why information might be collected</EyebrowRow>
            <h2
              id="purposes-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Four possible purposes
            </h2>
          </div>
          <p className="text-[18px] leading-[1.6] text-[#6B6372]">
            Each actual use has to be verified before it’s described as
            happening. Here’s what’s known today.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {PURPOSE_CARDS.map((card) => (
            <article
              key={card.title}
              className={
                card.highlighted
                  ? "flex flex-col overflow-hidden rounded-[22px] border border-[#B4965A] bg-white shadow-[0_0_0_3px_rgba(180,150,90,0.15)]"
                  : "flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white"
              }
            >
              <div className="relative h-[180px] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 288px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-[7.8px] p-[20px]">
                <StatusBadge label={card.badge} tone={card.tone} />
                <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  {card.title}
                </h3>
                <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
