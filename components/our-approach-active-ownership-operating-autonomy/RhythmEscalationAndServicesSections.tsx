import Image from 'next/image';
import {
  ESCALATION_CARDS,
  OPERATING_RHYTHM_DATA,
  REVIEW_STAGES,
} from './data';
import { EscalationIcon } from './icons';

export function OperatingRhythmSection() {
  return (
    <section className="relative w-full overflow-hidden border-b border-[#08111F] bg-[#08111F] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={OPERATING_RHYTHM_DATA.bgImage}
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
          {OPERATING_RHYTHM_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-white lg:text-[46px]">
          {OPERATING_RHYTHM_DATA.heading}
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#AEB7C2]">
          {OPERATING_RHYTHM_DATA.subtitle}
        </p>

        <div className="flex flex-col items-center justify-center gap-10 pt-[33px] lg:flex-row lg:gap-[48px]">
          <div className="w-full max-w-[564px] shrink-0">
            <svg
              viewBox="0 0 564 538.36"
              className="h-auto w-full"
              role="img"
              aria-label="Illustrative operating team loop: discovery, delivery, measurement, review and adjustment."
            >
              <circle
                cx="282"
                cy="269.18"
                r="192.27"
                fill="none"
                stroke="rgba(180, 150, 90, 0.4)"
                strokeWidth="12.8181"
              />
              <circle
                cx="282"
                cy="269.18"
                r="192.27"
                fill="none"
                stroke="#B4965A"
                strokeWidth="2.5636"
                strokeDasharray="12.8181 17.9453"
              />

              {OPERATING_RHYTHM_DATA.steps.map((step) => {
                const cx = step.circleX + 51.27;
                const cy = step.circleY + 51.27;
                return (
                  <g key={step.num}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="51.27"
                      fill="#111C2E"
                      stroke="#B4965A"
                      strokeWidth="1.2818"
                    />
                    <text
                      x={cx}
                      y={step.circleY + 46.8}
                      textAnchor="middle"
                      fill="#B4965A"
                      fontFamily="Inter, sans-serif"
                      fontSize="12.82"
                      fontWeight="400"
                    >
                      {step.num}
                    </text>
                    <text
                      x={cx}
                      y={step.circleY + 66.2}
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Inter, sans-serif"
                      fontSize="14.1"
                      fontWeight="400"
                    >
                      {step.title}
                    </text>
                  </g>
                );
              })}

              <text
                x="282"
                y="260.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Inter, sans-serif"
                fontSize="16.66"
                fontWeight="700"
              >
                Operating team
              </text>
              <text
                x="282"
                y="286"
                textAnchor="middle"
                fill="#8F99A6"
                fontFamily="Inter, sans-serif"
                fontSize="12.82"
                fontWeight="400"
                letterSpacing="0.04em"
              >
                ILLUSTRATIVE LOOP
              </text>
            </svg>
          </div>

          <div className="flex w-full flex-1 flex-col justify-center">
            {OPERATING_RHYTHM_DATA.steps.map((step) => (
              <div
                key={step.num}
                className="flex items-stretch justify-center gap-[12px] border-b border-white/[0.12] py-[16px]"
              >
                <div className="hidden w-[46px] shrink-0 sm:block" aria-hidden="true" />
                <div className="flex flex-1 flex-col">
                  <span className="text-[17px] font-medium leading-[28px] text-white">
                    {step.title}
                  </span>
                  <span className="text-[14.5px] font-normal leading-[23.93px] text-[#C9D0D8]">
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

export function EscalationSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-[#F7F8F3] px-6 py-16 md:px-12 lg:px-[100px] lg:py-[96px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          Escalation and exceptions
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          When decisions move up
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          Four kinds of trigger. Specific thresholds will be set only once approved.
        </p>

        <div className="grid grid-cols-1 gap-[14px] pt-[33px] sm:grid-cols-2 lg:grid-cols-4">
          {ESCALATION_CARDS.map((card) => (
            <article
              key={card.title}
              className="relative flex min-h-[284.84px] flex-col overflow-hidden border border-[#DCDED9] bg-white"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-[-30px] top-[-29px] z-10 h-[92px] w-[92px] rounded-[46px] border border-[rgba(154,62,28,0.25)]"
              />
              <div className="relative mx-[1px] mt-[1px] h-[120px] overflow-hidden bg-[linear-gradient(166deg,#34243D_0%,#08111F_100%)]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 282px"
                  className="object-cover grayscale contrast-[1.05] opacity-[0.82]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(166deg,rgba(52,36,61,0.42)_0%,rgba(8,17,31,0.28)_100%)]" />
              </div>

              <div className="flex flex-col px-[24px] pb-[24px] pt-[16px]">
                <div className="mb-[21px]">
                  <EscalationIcon name={card.icon} />
                </div>
                <h3 className="text-[19px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                  {card.title}
                </h3>
                <p className="mt-[6px] whitespace-pre-line text-[14px] font-normal leading-[23.09px] text-[#5F6863]">
                  {card.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewAndSharedServicesSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-[#E8EEE7] px-6 py-16 md:px-12 lg:px-[100px] lg:py-[96px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[10.8px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          Review and shared services
        </p>
        <h2 className="max-w-[860px] whitespace-pre-line text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px] lg:leading-[51.52px]">
          {'Reviews that fit the stage — services that\nearn their place'}
        </h2>

        <div className="grid grid-cols-1 gap-[24px] pt-[33.2px] lg:grid-cols-2">
          <div className="flex flex-col gap-[13px] border border-[#DCDED9] bg-white px-[30px] pb-[44px] pt-[29px] lg:pb-[110.95px]">
            <h3 className="pb-[0.88px] text-[24px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
              Portfolio review by stage
            </h3>

            <div className="relative flex flex-col pt-[7px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[15px] top-[24px] h-[188.5px] w-[2px] bg-[linear-gradient(180deg,#34243D_0%,#B4965A_100%)]"
              />
              {REVIEW_STAGES.map((stage) => (
                <div
                  key={stage.title}
                  className="relative flex items-start gap-[14px] py-[12px]"
                >
                  <span
                    aria-hidden="true"
                    className="relative z-[1] h-[32px] w-[32px] shrink-0 rounded-[16px] border-2 bg-white"
                    style={{ borderColor: stage.ringColor }}
                  />
                  <div className="flex flex-col">
                    <span className="text-[14px] font-semibold leading-[1.65em] text-[#5F6863]">
                      {stage.title}
                    </span>
                    <span className="text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
                      {stage.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[13px] font-normal leading-[1.65em] text-[#8A6E35]">
              Review cadence isn’t guaranteed until it’s approved.
            </p>
          </div>

          <div className="flex flex-col gap-[8px] bg-[#08111F] px-[30px] pb-[37.39px] pt-[29px]">
            <h3 className="pb-[0.88px] text-[24px] font-medium leading-[1.12em] tracking-[-0.025em] text-white">
              Adopting shared services
            </h3>
            <p className="pb-[10px] text-[14.5px] font-normal leading-[23.93px] text-[#C9D0D8]">
              Shared capabilities aren’t automatically mandatory.
            </p>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 515 292"
                className="mx-auto h-auto w-full min-w-[300px]"
                role="img"
                aria-label="Decision tree: a shared capability is adopted when it improves speed or safety; otherwise the team may keep its own approach within standards."
              >
                <rect
                  x="167.94"
                  y="11.22"
                  width="179.12"
                  height="49.35"
                  fill="#34243D"
                  stroke="#B4965A"
                  strokeWidth="1.1217"
                />
                <text
                  x="257.5"
                  y="32.5"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.34"
                  fontWeight="400"
                >
                  Shared capability
                </text>
                <text
                  x="257.5"
                  y="49.3"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.34"
                  fontWeight="400"
                >
                  available?
                </text>

                <path
                  d="M257.499 60.5723V89.7364M257.499 89.7364H111.961V123.387M257.499 89.7364H403.037V123.387"
                  fill="none"
                  stroke="#B4965A"
                  strokeWidth="1.1217"
                />

                <rect
                  x="22.4"
                  y="123.39"
                  width="179.12"
                  height="62.81"
                  fill="none"
                  stroke="rgba(232, 217, 181, 0.6)"
                  strokeWidth="1.1217"
                />
                <text
                  x="111.96"
                  y="149.2"
                  textAnchor="middle"
                  fill="#E8D9B5"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.34"
                  fontWeight="400"
                >
                  Improves speed
                </text>
                <text
                  x="111.96"
                  y="167.1"
                  textAnchor="middle"
                  fill="#E8D9B5"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.34"
                  fontWeight="400"
                >
                  or safety
                </text>

                <rect
                  x="313.48"
                  y="123.39"
                  width="179.12"
                  height="62.81"
                  fill="none"
                  stroke="#8F99A6"
                  strokeWidth="1.1217"
                  strokeDasharray="4.4868 3.3651"
                />
                <text
                  x="403.04"
                  y="149.2"
                  textAnchor="middle"
                  fill="#C9D0D8"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.34"
                  fontWeight="400"
                >
                  Doesn’t fit the
                </text>
                <text
                  x="403.04"
                  y="167.1"
                  textAnchor="middle"
                  fill="#C9D0D8"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.34"
                  fontWeight="400"
                >
                  market need
                </text>

                <path
                  d="M111.961 186.201V219.852M403.037 186.201V219.852"
                  fill="none"
                  stroke="#B4965A"
                  strokeWidth="1.1217"
                />

                <rect x="22.4" y="219.85" width="179.12" height="49.35" fill="#B4965A" />
                <text
                  x="111.96"
                  y="249"
                  textAnchor="middle"
                  fill="#08111F"
                  fontFamily="Inter, sans-serif"
                  fontSize="13.46"
                  fontWeight="700"
                >
                  Adopt
                </text>

                <rect x="313.48" y="219.85" width="179.12" height="49.35" fill="#F7F8F3" />
                <text
                  x="403.04"
                  y="241.2"
                  textAnchor="middle"
                  fill="#08111F"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.34"
                  fontWeight="700"
                >
                  Own approach,
                </text>
                <text
                  x="403.04"
                  y="258"
                  textAnchor="middle"
                  fill="#08111F"
                  fontFamily="Inter, sans-serif"
                  fontSize="12.34"
                  fontWeight="700"
                >
                  within standards
                </text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
