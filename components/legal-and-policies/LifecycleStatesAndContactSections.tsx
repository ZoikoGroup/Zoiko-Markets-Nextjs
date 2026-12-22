import Image from 'next/image';
import { LIFECYCLE_DATA, RIGHTS_CONTACT_DATA, STATES_DATA } from './data';
import { ContactAlertIcon, DocumentStateIcon, NeutralStatusPill } from './icons';

export function LifecycleSection() {
  return (
    <section
      id="lifecycle"
      className="bg-white px-6 py-16 md:px-12 lg:px-[40px] lg:py-[112px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-[64px]">
        <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {LIFECYCLE_DATA.eyebrow}
            </p>
          </div>

          <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            {LIFECYCLE_DATA.heading}
          </h2>

          <p className="whitespace-pre-line pt-[1.8px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {LIFECYCLE_DATA.subtitle}
          </p>

          <ol className="flex flex-col gap-[10px] pt-[6.9px]">
            {LIFECYCLE_DATA.steps.map((step) => (
              <li
                key={step.num}
                className="flex flex-col gap-2 rounded-[16px] border border-[#E7E1E9] bg-white px-[16px] py-[14px] sm:flex-row sm:items-center sm:gap-[14px]"
              >
                <div className="flex items-center gap-[14px]">
                  <span
                    className={`flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[18px] text-[16px] font-bold leading-[1.6em] ${
                      step.highlight
                        ? 'bg-[#B4965A] text-[#150C1B]'
                        : 'bg-[#34243D] text-[#E9DBB9]'
                    }`}
                  >
                    {step.num}
                  </span>
                  <span className="text-[16px] font-bold leading-[1.6em] text-[#1D1722] sm:w-[194px]">
                    {step.title}
                  </span>
                </div>
                <span className="pl-[50px] text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] sm:pl-0">
                  {step.desc}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="relative flex h-[480px] w-full items-end overflow-hidden rounded-[18px] p-[18px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[587.86px]">
          <Image
            src={LIFECYCLE_DATA.image}
            alt={LIFECYCLE_DATA.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 511px"
            className="object-cover"
          />

          <div className="relative z-10 flex w-full flex-col items-start gap-[8px] rounded-[16px] bg-white/[0.96] px-[18px] py-[16px] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <span className="inline-flex items-center gap-[7px] rounded-full bg-[#B4965A] px-[12px] py-[6px]">
              <span className="flex h-[16px] w-[16px] items-center justify-center rounded-full bg-[#150C1B] text-[11px] font-bold leading-none text-[#E9DBB9]">
                !
              </span>
              <span className="text-[12.5px] font-bold leading-[1.6em] tracking-[0.02em] text-[#150C1B]">
                {LIFECYCLE_DATA.badgeLabel}
              </span>
            </span>

            <p className="text-[15px] font-bold leading-[1.6em] text-[#1D1722]">
              {LIFECYCLE_DATA.cardTitle}
            </p>
            <p className="whitespace-pre-line text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
              {LIFECYCLE_DATA.cardDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatesSection() {
  return (
    <section
      id="states"
      className="bg-[#F7F3F8] px-6 py-16 md:px-12 lg:px-[80px] lg:py-[112px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[44px] lg:gap-[56px] lg:px-[40px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.1px] text-center">
          <div className="flex items-center gap-[10px]">
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {STATES_DATA.eyebrow}
            </p>
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
          </div>
          <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            {STATES_DATA.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {STATES_DATA.items.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-[7px] rounded-[20px] border border-[#E7E1E9] bg-white px-[20px] py-[24px]"
            >
              <div className="pb-[4px]">
                <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[22px] bg-[#F7F3F8]">
                  <DocumentStateIcon type={item.iconKey} />
                </span>
              </div>
              <h3 className="text-[17px] font-bold leading-[1.6em] text-[#1D1722]">
                {item.title}
              </h3>
              <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RightsContactSection() {
  return (
    <section
      id="contact-rights"
      className="relative overflow-hidden bg-[#150C1B] px-6 py-[64px] md:px-12 lg:px-[80px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={RIGHTS_CONTACT_DATA.bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(21,12,27,0.92) 0%, rgba(52,36,61,0.78) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-[32px] lg:min-h-[124.89px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-[48px] lg:px-[40px]">
        <div className="flex flex-col gap-[8.8px]">
          <h2 className="text-[26px] font-bold leading-[1.15em] tracking-[-0.02em] text-white sm:text-[30px]">
            {RIGHTS_CONTACT_DATA.heading}
          </h2>
          <p className="whitespace-pre-line text-[16px] font-normal leading-[1.6em] text-white/80">
            {RIGHTS_CONTACT_DATA.body}
          </p>
        </div>

        <div className="flex flex-col items-start gap-[10px]">
          {RIGHTS_CONTACT_DATA.pills.map((pill) => (
            <NeutralStatusPill key={pill} label={pill} surface="white" />
          ))}

          <div className="flex items-center gap-[10px] rounded-[12px] border border-white/20 bg-white/[0.08] px-[14px] py-[11.5px] text-[14px] font-normal leading-[22.4px] text-white">
            <span className="shrink-0">
              <ContactAlertIcon />
            </span>
            <span>{RIGHTS_CONTACT_DATA.warningText}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
