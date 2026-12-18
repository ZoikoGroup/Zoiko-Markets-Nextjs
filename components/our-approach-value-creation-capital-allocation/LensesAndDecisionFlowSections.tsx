import Image from 'next/image';
import {
  DECISION_FLOW_DATA,
  SEVEN_PATHS_DATA,
  SEVEN_PATHS_NOTE,
  THREE_LENSES_DATA,
} from './data';
import {
  AllocationPathIcon,
  DecisionFlowIcon,
  InfoCircleIcon,
} from './icons';

export function ThreeLensesSection() {
  return (
    <section
      id="three-lenses"
      className="w-full border-b border-[#DCDED9] bg-[#F7F8F3] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {THREE_LENSES_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {THREE_LENSES_DATA.heading}
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          {THREE_LENSES_DATA.subtitle}
        </p>

        <div className="flex flex-col gap-[15.5px]">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,0.90fr)_minmax(0,1.10fr)] lg:gap-[48px]">
            <div className="mx-auto w-full max-w-[508px]">
              <svg
                viewBox="0 0 508 461.43"
                className="h-auto w-full"
                role="img"
                aria-label="Three equal overlapping circles: strategic fit, risk-adjusted economics and customer-value evidence. No lens is weighted above the others."
              >
                <circle
                  cx="253.79"
                  cy="161.5"
                  r="126.9"
                  fill="rgba(52, 36, 61, 0.16)"
                  stroke="#34243D"
                  strokeWidth="2.307"
                />
                <text
                  x="254"
                  y="113"
                  textAnchor="middle"
                  fill="#34243D"
                  fontFamily="Inter, sans-serif"
                  fontSize="15"
                  fontWeight="700"
                >
                  Strategic fit
                </text>

                <circle
                  cx="184.59"
                  cy="282.62"
                  r="126.9"
                  fill="rgba(180, 150, 90, 0.16)"
                  stroke="#B4965A"
                  strokeWidth="2.307"
                />
                <text
                  x="138.6"
                  y="321"
                  textAnchor="middle"
                  fill="#B4965A"
                  fontFamily="Inter, sans-serif"
                  fontSize="15"
                  fontWeight="700"
                >
                  Risk-adjusted
                </text>
                <text
                  x="138.6"
                  y="340.5"
                  textAnchor="middle"
                  fill="#B4965A"
                  fontFamily="Inter, sans-serif"
                  fontSize="15"
                  fontWeight="700"
                >
                  economics
                </text>

                <circle
                  cx="323.01"
                  cy="282.62"
                  r="126.9"
                  fill="rgba(92, 122, 107, 0.16)"
                  stroke="#5C7A6B"
                  strokeWidth="2.307"
                />
                <text
                  x="369"
                  y="321"
                  textAnchor="middle"
                  fill="#5C7A6B"
                  fontFamily="Inter, sans-serif"
                  fontSize="15"
                  fontWeight="700"
                >
                  Customer value
                </text>
                <text
                  x="369"
                  y="340.5"
                  textAnchor="middle"
                  fill="#5C7A6B"
                  fontFamily="Inter, sans-serif"
                  fontSize="15"
                  fontWeight="700"
                >
                  evidence
                </text>

                <circle
                  cx="253.8"
                  cy="242.26"
                  r="30"
                  fill="#F7F8F3"
                  stroke="#1F2925"
                  strokeWidth="1.154"
                />
                <text
                  x="253.8"
                  y="246.5"
                  textAnchor="middle"
                  fill="#1F2925"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.11"
                  fontWeight="700"
                >
                  Choice
                </text>

                <text
                  x="254"
                  y="450"
                  textAnchor="middle"
                  fill="#8A6E35"
                  fontFamily="Inter, sans-serif"
                  fontSize="11.54"
                  fontWeight="400"
                  letterSpacing="0.04em"
                >
                  EQUAL WEIGHT — NO SCORING
                </text>
              </svg>
            </div>

            <div className="flex flex-col gap-[12px]">
              {THREE_LENSES_DATA.cards.map((card) => (
                <article
                  key={card.num}
                  className="flex items-start gap-[16px] border border-[#DCDED9] bg-white p-[22px]"
                  style={{ borderLeftWidth: '4px', borderLeftColor: card.accentColor }}
                >
                  <span
                    className="w-[56px] shrink-0 text-[34px] font-medium leading-[1.05] tracking-[-0.04em]"
                    style={{ color: card.accentColor }}
                  >
                    {card.num}
                  </span>
                  <div className="flex flex-1 flex-col gap-[4px]">
                    <h3 className="text-[20px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                      {card.title}
                    </h3>
                    <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.93px] text-[#5F6863]">
                      {card.desc}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[12px] pt-[24.5px] sm:grid-cols-2 lg:grid-cols-[minmax(0,1.40fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[150px_150px]">
            {THREE_LENSES_DATA.mosaic.map((tile) => (
              <figure
                key={tile.title}
                className={`relative overflow-hidden bg-[linear-gradient(166deg,#34243D_0%,#08111F_100%)] ${
                  tile.featured
                    ? 'h-[260px] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:h-full'
                    : 'h-[150px]'
                }`}
              >
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  sizes={
                    tile.featured
                      ? '(max-width: 1024px) 100vw, 474px'
                      : '(max-width: 1024px) 100vw, 339px'
                  }
                  className="object-cover"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(8,17,31,0.85)_0%,rgba(8,17,31,0)_100%)] px-[16px] py-[14px]">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white">
                    {tile.title}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="flex items-center gap-[10px] pt-1">
            <InfoCircleIcon color="#8A6E35" />
            <p className="text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
              {THREE_LENSES_DATA.footnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DecisionFlowSection() {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#08111F] bg-[#08111F] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={DECISION_FLOW_DATA.bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.16]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(8, 17, 31, 0.92) 25%, rgba(8, 17, 31, 0) 75%, rgba(8, 17, 31, 0.92) 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
          {DECISION_FLOW_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-white lg:text-[46px]">
          {DECISION_FLOW_DATA.heading}
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#AEB7C2]">
          {DECISION_FLOW_DATA.subtitle}
        </p>

        <div className="relative grid grid-cols-1 gap-8 pt-[33px] sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-[76.99px] hidden h-[2px] bg-[linear-gradient(90deg,#B4965A_0%,rgba(180,150,90,0.15)_100%)] lg:block"
          />

          {DECISION_FLOW_DATA.steps.map((step) => (
            <div
              key={step.id}
              className="relative flex flex-col items-start lg:pr-[20px]"
            >
              <div className="relative flex w-full flex-col items-start">
                <div className="relative z-[1] flex h-[88px] w-[88px] items-center justify-center rounded-[44px] border border-[#B4965A] bg-[#111C2E]">
                  <span className="absolute -right-[14px] -top-[4px] bg-[#B4965A] px-[7px] py-[2px] text-[11px] font-semibold leading-[15px] tracking-[0.12em] text-[#08111F]">
                    {step.id}
                  </span>
                  <DecisionFlowIcon stepId={step.id} />
                </div>

                <div className="mt-[22px] flex flex-col gap-[2px]">
                  <h3 className="text-[18px] font-medium leading-[1.65em] text-white">
                    {step.title}
                  </h3>
                  <div className="flex flex-col text-[14.5px] font-normal leading-[23.93px] text-[#C9D0D8]">
                    {step.lines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SevenPathsSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-white px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          Allocation choices
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          Seven possible paths
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          Strategic options considered for a business or capability.
        </p>

        <div className="flex flex-col gap-[16px] pt-[33px]">
          <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
            {SEVEN_PATHS_DATA.map((item) => (
              <article
                key={item.key}
                className="relative flex flex-col overflow-hidden border border-[#DCDED9] bg-white px-[16px] pb-[20px] pt-[20px]"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[1px] top-[1px] z-[2] h-[3px]"
                  style={{ backgroundColor: item.topBarColor }}
                />

                <div className="relative -mx-[16px] -mt-[20px] mb-[12px] h-[96px] overflow-hidden bg-[linear-gradient(161deg,#34243D_0%,#08111F_100%)]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 158px"
                    className="object-cover grayscale contrast-[1.05] opacity-[0.84]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(161deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.2)_100%)]" />
                </div>

                <div className="mb-[10px]">
                  <AllocationPathIcon pathKey={item.key} />
                </div>

                <h3 className="text-[17px] font-semibold leading-[28px] text-[#1F2925]">
                  {item.title}
                </h3>
                <p className="mt-[6px] whitespace-pre-line text-[13.5px] font-normal leading-[22.27px] text-[#5F6863]">
                  {item.desc}
                </p>
              </article>
            ))}
          </div>

          <div className="border-l-2 border-[#B4965A] bg-[#FBF6EC] px-[16px] py-[13.5px]">
            <p className="text-[14px] font-normal leading-[1.65em] text-[#1F2925]">
              {SEVEN_PATHS_NOTE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
