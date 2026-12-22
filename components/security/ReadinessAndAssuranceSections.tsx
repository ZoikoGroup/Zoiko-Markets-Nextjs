import Image from 'next/image';
import { ASSURANCE_EVIDENCE_DATA, READINESS_DATA } from './data';
import { EvidenceRequirementIcon, StatusPill } from './icons';

export function ReadinessSection() {
  return (
    <section
      id="readiness"
      className="relative overflow-hidden bg-[#150C1B] px-6 py-16 text-white md:px-12 lg:px-[80px] lg:py-[104px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={READINESS_DATA.bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-100"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(21,12,27,0.9) 0%, rgba(21,12,27,0.82) 50%, rgba(21,12,27,0.95) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] lg:px-[40px]">
        <div className="flex flex-col gap-[12px] pt-[6.11px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#D7C08F]">
              {READINESS_DATA.eyebrow}
            </p>
          </div>
          <h2 className="whitespace-pre-line pt-[3px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-white md:text-[44px] md:leading-[50.59px]">
            {READINESS_DATA.heading}
          </h2>
          <p className="max-w-[640px] whitespace-pre-line text-[16px] font-normal leading-[1.6em] text-white/[0.82]">
            {READINESS_DATA.subtitle}
          </p>
        </div>

        <div className="mt-[40px] grid grid-cols-1 gap-[20px] lg:grid-cols-2">
          {READINESS_DATA.cards.map((card) => (
            <article
              key={card.key}
              className="relative h-[300px] overflow-hidden rounded-[24px] border border-white/[0.16] bg-white/[0.07] backdrop-blur-[6px] sm:h-[388px]"
            >
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 590px"
                className="object-cover"
              />
              <span className="absolute right-[24px] top-[26px] z-10 inline-flex items-center rounded-full bg-[#E9DBB9] px-[10px] pb-[2.69px] pt-[2.5px] text-[12px] font-bold leading-[1.6em] text-[#150C1B]">
                {card.badge}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AssuranceEvidenceSection() {
  return (
    <section
      id="evidence"
      className="bg-white px-6 py-16 md:px-12 lg:px-[40px] lg:py-[112px]"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col justify-between gap-[32px] lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15px] pt-[6.11px]">
            <div className="flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
              />
              <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
                {ASSURANCE_EVIDENCE_DATA.eyebrow}
              </p>
            </div>
            <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] md:text-[42px]">
              {ASSURANCE_EVIDENCE_DATA.heading}
            </h2>
          </div>

          <p className="whitespace-pre-line pb-[0.6px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {ASSURANCE_EVIDENCE_DATA.subtitle}
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 items-start gap-[28px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="flex flex-col gap-[12px]">
            {ASSURANCE_EVIDENCE_DATA.tiers.map((tier) => (
              <div key={tier.num} className={tier.indentClass}>
                <div
                  className={`flex flex-col justify-between gap-[18px] rounded-[18px] border px-[22px] py-[20px] sm:flex-row sm:items-center ${tier.surfaceClass}`}
                >
                  <div className="flex items-start gap-[18px] sm:items-center">
                    <div
                      className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px] text-[17px] font-extrabold leading-[1.6em] ${
                        tier.dark
                          ? 'bg-[#B4965A] text-[#150C1B]'
                          : 'bg-[#34243D] text-[#E9DBB9]'
                      }`}
                    >
                      {tier.num}
                    </div>
                    <div className="flex flex-col gap-[2px] pl-[12px]">
                      <h3
                        className={`text-[18px] font-semibold leading-[1.3em] tracking-[-0.02em] ${
                          tier.dark ? 'text-white' : 'text-[#1D1722]'
                        }`}
                      >
                        {tier.title}
                      </h3>
                      <p
                        className={`whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] ${
                          tier.dark ? 'text-white/75' : 'text-[#4B4452]'
                        }`}
                      >
                        {tier.desc}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <StatusPill label={tier.pill.label} tone={tier.pill.tone} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <div className="relative h-[190px] w-full overflow-hidden">
              <Image
                src={ASSURANCE_EVIDENCE_DATA.asideImage}
                alt={ASSURANCE_EVIDENCE_DATA.asideAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="px-[24px] pb-[24px] pt-[23px]">
              <h3 className="whitespace-pre-line text-[19px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                {ASSURANCE_EVIDENCE_DATA.asideHeading}
              </h3>

              <ul className="mt-[14px] flex flex-col gap-[10px]">
                {ASSURANCE_EVIDENCE_DATA.asideItems.map((item, idx) => (
                  <li key={item} className="flex items-center gap-[12px]">
                    <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[10px] bg-[#F7F3F8]">
                      <EvidenceRequirementIcon index={idx} />
                    </span>
                    <span className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
