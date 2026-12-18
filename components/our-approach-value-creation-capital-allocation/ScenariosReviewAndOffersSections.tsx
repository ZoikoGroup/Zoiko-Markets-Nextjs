import Image from 'next/image';
import {
  EXAMPLE_DECISION_CARDS,
  RESPONSIBLE_ALLOCATION_DATA,
  REVIEW_REVISIT_DATA,
} from './data';
import { PeachCrossIcon, ReviewStepIcon, ScalesIcon } from './icons';

export function ExampleDecisionCardsSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-white px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {EXAMPLE_DECISION_CARDS.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {EXAMPLE_DECISION_CARDS.heading}
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          {EXAMPLE_DECISION_CARDS.subtitle}
        </p>

        <div className="grid grid-cols-1 gap-[16px] pt-[33px] lg:grid-cols-3">
          {EXAMPLE_DECISION_CARDS.cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col border border-dashed border-[#B4965A] bg-[#FFFDF8]"
            >
              <div className="relative h-[170px] w-full overflow-hidden bg-[linear-gradient(165deg,#34243D_0%,#08111F_100%)]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover grayscale contrast-[1.05] opacity-[0.84]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(165deg,rgba(52,36,61,0.35)_0%,rgba(8,17,31,0.2)_100%)]" />
                <span className="absolute left-[14px] top-[14px] inline-flex items-center rounded-[2px] border border-[#8A6E35] bg-white px-[10px] py-[5px] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8A6E35]">
                  Synthetic example
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-[9.5px] p-[24px]">
                <h3 className="text-[20px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                  {card.title}
                </h3>
                <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.93px] text-[#5F6863]">
                  {card.summary}
                </p>

                <dl className="flex flex-col gap-[8px] pt-[4px]">
                  <div className="flex items-start gap-[10px]">
                    <dt className="w-[96px] shrink-0 pt-[2px] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A6E35]">
                      For
                    </dt>
                    <dd className="flex-1 whitespace-pre-line text-[14px] font-normal leading-[23.09px] text-[#1F2925]">
                      {card.forText}
                    </dd>
                  </div>
                  <div className="flex items-start gap-[10px]">
                    <dt className="w-[96px] shrink-0 pt-[2px] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A6E35]">
                      Against
                    </dt>
                    <dd className="flex-1 whitespace-pre-line text-[14px] font-normal leading-[23.09px] text-[#1F2925]">
                      {card.againstText}
                    </dd>
                  </div>
                </dl>

                <div className="mt-auto pt-[14px]">
                  <div className="border-t border-dashed border-[#DCDED9] pt-[12px]">
                    <p className="text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
                      <span>Possible path: </span>
                      <strong className="font-bold text-[#34243D]">
                        {card.pathOutcome}
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewRevisitSection() {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#08111F] bg-[#08111F] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={REVIEW_REVISIT_DATA.bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.16]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(8, 17, 31, 0.92) 25%, rgba(8, 17, 31, 0.45) 75%, rgba(8, 17, 31, 0.92) 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
          {REVIEW_REVISIT_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-white lg:text-[46px]">
          {REVIEW_REVISIT_DATA.heading}
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#AEB7C2]">
          {REVIEW_REVISIT_DATA.subtitle}
        </p>

        <div className="flex flex-col items-center justify-center gap-10 pt-[33px] lg:flex-row lg:gap-[48px]">
          <div className="w-full max-w-[564px] shrink-0">
            <svg
              viewBox="0 0 564 537.14"
              className="h-auto w-full"
              role="img"
              aria-label="Hypothetical review loop: follow-up, variance review, escalation, revision and exit option."
            >
              <circle
                cx="282"
                cy="268.57"
                r="188"
                fill="none"
                stroke="rgba(180, 150, 90, 0.35)"
                strokeWidth="21.486"
              />
              <circle
                cx="282"
                cy="268.57"
                r="188"
                fill="none"
                stroke="#E8D9B5"
                strokeWidth="2.014"
                strokeDasharray="8.057 12.086"
              />

              {REVIEW_REVISIT_DATA.steps.map((step) => (
                <g key={step.id}>
                  <rect
                    x={step.pill.x}
                    y={step.pill.y}
                    width={step.pill.w}
                    height="40.29"
                    fill="#08111F"
                    stroke="#B4965A"
                    strokeWidth="1.343"
                  />
                  <text
                    x={step.pill.x + step.pill.w / 2}
                    y={step.pill.y + 25}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Inter, sans-serif"
                    fontSize="15.44"
                    fontWeight="400"
                  >
                    {step.label}
                  </text>
                </g>
              ))}

              <text
                x="282"
                y="261.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Inter, sans-serif"
                fontSize="18.8"
                fontWeight="700"
              >
                After a decision
              </text>
              <text
                x="282"
                y="289"
                textAnchor="middle"
                fill="#8F99A6"
                fontFamily="Inter, sans-serif"
                fontSize="13.43"
                fontWeight="400"
                letterSpacing="0.04em"
              >
                HYPOTHETICAL
              </text>
            </svg>
          </div>

          <div className="flex w-full flex-1 flex-col border-t border-white/25">
            {REVIEW_REVISIT_DATA.steps.map((step) => (
              <div
                key={step.id}
                className="flex items-start gap-[12px] border-b border-white/[0.12] py-[16px]"
              >
                <span className="mt-[2px] inline-flex shrink-0">
                  <ReviewStepIcon stepId={step.id} />
                </span>
                <div className="flex flex-1 flex-col">
                  <span className="text-[16px] font-medium leading-[1.65em] text-white">
                    {step.label}
                  </span>
                  <span className="text-[16px] font-normal leading-[1.65em] text-[#C9D0D8]">
                    {step.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ResponsibleAllocationSection() {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#34243D] bg-[#34243D] px-6 py-12 md:px-12 lg:min-h-[532px] lg:px-[100px] lg:py-[50px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={RESPONSIBLE_ALLOCATION_DATA.bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-[0.16]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(52, 36, 61, 0.92) 25%, rgba(52, 36, 61, 0) 75%, rgba(52, 36, 61, 0.92) 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
          {RESPONSIBLE_ALLOCATION_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-white lg:text-[46px]">
          {RESPONSIBLE_ALLOCATION_DATA.heading}
        </h2>

        <div className="grid grid-cols-1 gap-[32px] pt-[33px] lg:grid-cols-2">
          <div className="flex flex-col gap-[10.84px] border border-[rgba(180,150,90,0.55)] p-[30px]">
            <ScalesIcon color="#B4965A" size={28} />
            <p className="whitespace-pre-line text-[20px] font-normal leading-[1.45] text-white lg:text-[22px] lg:leading-[31.89px]">
              {RESPONSIBLE_ALLOCATION_DATA.statement}
            </p>
          </div>

          <div className="flex flex-col gap-[10px]">
            {RESPONSIBLE_ALLOCATION_DATA.items.map((item) => (
              <div
                key={item}
                className="flex items-start gap-[12px] bg-white/[0.05] px-[16px] py-[14px]"
              >
                <span className="inline-flex h-[22px] w-[20px] shrink-0 items-center pt-[2px]">
                  <PeachCrossIcon />
                </span>
                <p className="text-[15px] font-normal leading-[1.65em] text-[#D9CFDC]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
