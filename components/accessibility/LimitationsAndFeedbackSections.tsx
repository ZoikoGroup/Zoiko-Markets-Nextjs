import Image from 'next/image';
import { FEEDBACK_DATA, LIMITATIONS_DATA } from './data';
import { FeedbackPromptIcon, FeedbackWarnIcon, StatusPill } from './icons';

export function KnownLimitationsSection() {
  return (
    <section id="limitations" className="w-full bg-white pt-16 lg:pt-[112px]">
      <div className="relative overflow-hidden bg-[#150C1B] px-6 py-16 md:px-12 lg:px-[80px] lg:py-[80px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src={LIMITATIONS_DATA.bgImage}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(21,12,27,0.94) 0%, rgba(52,36,61,0.8) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[48px] lg:px-[40px]">
          <div className="flex flex-col gap-[10.8px] pt-[6.11px]">
            <div className="flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
              />
              <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#D7C08F]">
                {LIMITATIONS_DATA.eyebrow}
              </p>
            </div>
            <h2 className="whitespace-pre-line pt-[4.4px] text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px] sm:leading-[41.39px]">
              {LIMITATIONS_DATA.heading}
            </h2>
            <p className="whitespace-pre-line text-[16px] font-normal leading-[1.6em] text-white/85">
              {LIMITATIONS_DATA.body}
            </p>
          </div>

          <div className="py-[16px]">
            <dl className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
              {LIMITATIONS_DATA.fields.map((field) => (
                <div
                  key={field.term}
                  className="flex flex-col gap-[4px] rounded-[16px] border border-dashed border-[#D7C08F]/60 bg-white/[0.08] p-[18px]"
                >
                  <dt className="text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-[#D7C08F]">
                    {field.term}
                  </dt>
                  <dd className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-white">
                    {field.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeedbackAndLifecycleSection() {
  return (
    <section
      id="feedback"
      className="w-full bg-white px-6 py-16 md:px-12 lg:px-[40px] lg:py-[112px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-[40px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-[56px]">
        <div className="flex flex-col gap-[15px] pt-[6.11px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {FEEDBACK_DATA.eyebrow}
            </p>
          </div>

          <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            {FEEDBACK_DATA.heading}
          </h2>

          <p className="whitespace-pre-line pt-[1.9px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {FEEDBACK_DATA.subtitle}
          </p>

          <div className="flex flex-col items-start gap-[8px] rounded-[16px] bg-[#F7F3F8] px-[18px] pb-[16px] pt-[21px]">
            <StatusPill label={FEEDBACK_DATA.statusPill} tone="neutral" />
            <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#1D1722]">
              {FEEDBACK_DATA.statusText}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[12px] pt-[3px] sm:grid-cols-2">
            {FEEDBACK_DATA.prompts.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-white p-[18px]"
              >
                <span className="flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#34243D]">
                  <FeedbackPromptIcon type={item.iconKey} />
                </span>
                <div className="flex flex-col gap-[0.5px]">
                  <h3 className="whitespace-pre-line text-[16px] font-bold leading-[1.6em] text-[#1D1722]">
                    {item.title}
                  </h3>
                  {item.lines.map((line) => (
                    <p
                      key={line}
                      className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-start gap-[10px] rounded-[12px] border border-[#E9DBB9] bg-[#FDF6E7] px-[17px] py-[13.6px]">
            <span className="mt-[2px] shrink-0">
              <FeedbackWarnIcon />
            </span>
            <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-[#1D1722]">
              {FEEDBACK_DATA.warningText}
            </p>
          </div>
        </div>

        <aside className="relative overflow-hidden rounded-[26px] bg-[#150C1B]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <Image
              src={FEEDBACK_DATA.lifecycleBgImage}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 515px"
              className="object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(21,12,27,0.9) 0%, rgba(52,36,61,0.88) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col gap-[11px] p-[30px]">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[19px] font-bold leading-[1.6em] text-white">
                {FEEDBACK_DATA.lifecycleTitle}
              </h3>
              <span className="inline-flex shrink-0 items-center rounded-full bg-[#E9DBB9] px-[10px] pb-[2.69px] pt-[2.5px] text-[12px] font-bold leading-[1.6em] text-[#150C1B]">
                {FEEDBACK_DATA.lifecycleBadge}
              </span>
            </div>

            <div className="relative pt-[5px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[17px] top-[23px] h-[350px] w-[2px] border-l-2 border-dashed border-[#D7C08F]/55 sm:h-[367.88px]"
              />
              <ol className="relative flex flex-col gap-[4px]">
                {FEEDBACK_DATA.lifecycleSteps.map((step, idx) => (
                  <li
                    key={step.title}
                    className="grid grid-cols-[36px_minmax(0,1fr)] items-start gap-x-[14px] py-[8px]"
                  >
                    <span className="relative z-10 flex h-[36px] w-[36px] items-center justify-center rounded-full bg-[#B4965A] text-[16px] font-bold leading-[1.6em] text-[#150C1B]">
                      {idx + 1}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-[16px] font-bold leading-[1.6em] text-white">
                        {step.title}
                      </span>
                      <span className="text-[14px] font-normal leading-[22.4px] text-white/[0.82]">
                        {step.desc}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <p className="text-[13.5px] italic leading-[1.6em] text-white/70">
              {FEEDBACK_DATA.lifecycleFootnote}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
