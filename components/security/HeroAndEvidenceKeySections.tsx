import Image from 'next/image';
import Link from 'next/link';
import { EVIDENCE_KEY_DATA, HERO_DATA } from './data';
import {
  DownArrowIcon,
  HeroEvidenceIcon,
  HeroOrbitRings,
  StatusPill,
} from './icons';

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#150C1B] px-6 pb-16 pt-10 md:px-12 lg:px-[80px] lg:pb-[96px] lg:pt-[40px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={HERO_DATA.bgImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.22]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(90deg, rgba(21, 12, 27, 0.96) 30%, rgba(21, 12, 27, 0.7) 100%), radial-gradient(circle at 80% 40%, rgba(180, 150, 90, 0.22) 0%, rgba(180, 150, 90, 0) 60%)',
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 lg:min-h-[558.58px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[56px] lg:px-[40px]">
        <div className="flex flex-col gap-[12px]">
          <div className="flex items-center gap-[10px] pt-2 lg:pt-[26.11px]">
            <span aria-hidden="true" className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#D7C08F]">
              {HERO_DATA.eyebrow}
            </p>
          </div>

          <div className="flex flex-col gap-[18.75px] pt-[3px]">
            <h1 className="text-[56px] font-extrabold leading-[0.95] tracking-[-0.05em] text-white sm:text-[78px] lg:text-[100.8px] lg:leading-[95.76px]">
              {HERO_DATA.title}
            </h1>
            <span
              aria-hidden="true"
              className="h-[6px] w-[120px] rounded-[6px] bg-[linear-gradient(90deg,#B4965A_0%,#E9DBB9_100%)]"
            />
          </div>

          <p className="pt-[10px] whitespace-pre-line text-[18px] font-medium leading-[1.5em] text-white lg:text-[21px]">
            {HERO_DATA.lead}
          </p>

          <p className="max-w-[561px] whitespace-pre-line text-[16px] font-normal leading-[1.6em] text-white/[0.82] lg:text-[16.5px]">
            {HERO_DATA.subcopy}
          </p>

          <div className="flex flex-wrap items-stretch gap-[14px] pt-[16px]">
            <Link
              href={HERO_DATA.ctaHref}
              className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[28px] pb-[18.91px] pt-[17.09px] text-[16.5px] font-semibold leading-[1.2em] text-[#34243D] transition hover:bg-[#F7F3F8]"
            >
              <span>{HERO_DATA.ctaLabel}</span>
              <DownArrowIcon color="#34243D" size={18} />
            </Link>
          </div>

          <div className="pt-[4px]">
            <StatusPill label={HERO_DATA.pill.label} tone={HERO_DATA.pill.tone} />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[544px]">
          <div className="flex flex-col gap-5 sm:hidden">
            <figure className="relative aspect-[456.45/376.56] w-full overflow-hidden rounded-[28px_100px_28px_28px] border border-white/[0.14] shadow-[0px_30px_60px_0px_rgba(0,0,0,0.45)]">
              <Image
                src={HERO_DATA.deskImage}
                alt={HERO_DATA.deskAlt}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </figure>
            <div className="rounded-[18px] bg-white px-[20px] pb-[28px] pt-[18px] shadow-[0px_24px_48px_0px_rgba(0,0,0,0.35)]">
              <div className="mb-[16px] flex items-center gap-[8px]">
                <HeroEvidenceIcon />
                <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#7A6230]">
                  {HERO_DATA.evidenceCardTitle}
                </span>
              </div>
              <dl>
                {HERO_DATA.evidenceRows.map((row) => (
                  <div
                    key={row.term}
                    className="flex items-center justify-between border-t border-[#E7E1E9] py-[8px]"
                  >
                    <dt className="text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
                      {row.term}
                    </dt>
                    <dd className="text-right text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                      {row.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="relative hidden aspect-[544/520] w-full sm:block">
            <HeroOrbitRings />
            <figure className="absolute left-[16%] top-[3.85%] z-[1] h-[72.42%] w-[83.91%] overflow-hidden rounded-[28px_140px_28px_28px] border border-white/[0.14] shadow-[0px_30px_60px_0px_rgba(0,0,0,0.45)]">
              <Image
                src={HERO_DATA.deskImage}
                alt={HERO_DATA.deskAlt}
                fill
                priority
                sizes="457px"
                className="object-cover"
              />
            </figure>

            <figure className="absolute bottom-0 left-0 z-[2] h-[41.8%] w-[39.95%] overflow-hidden rounded-[24px] border-4 border-[#150C1B] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.4)]">
              <Image
                src={HERO_DATA.overlayImage}
                alt={HERO_DATA.overlayAlt}
                fill
                sizes="218px"
                className="object-cover"
              />
            </figure>

            <div className="absolute left-[41.43%] top-[59.2%] z-[3] flex w-[55.15%] min-w-[265px] flex-col gap-[16px] rounded-[18px] bg-white px-[20px] pb-[34px] pt-[17.91px] shadow-[0px_24px_48px_0px_rgba(0,0,0,0.35)]">
              <div className="flex items-center gap-[8px]">
                <HeroEvidenceIcon />
                <span className="text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-[#7A6230]">
                  {HERO_DATA.evidenceCardTitle}
                </span>
              </div>
              <dl className="flex flex-col">
                {HERO_DATA.evidenceRows.map((row) => (
                  <div
                    key={row.term}
                    className="flex items-center justify-between border-t border-[#E7E1E9] py-[8px]"
                  >
                    <dt className="text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
                      {row.term}
                    </dt>
                    <dd className="text-right text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                      {row.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EvidenceKeySection() {
  return (
    <section className="w-full border-b border-[#E7E1E9] bg-[#FBF9F5] px-6 py-12 md:px-12 lg:px-[80px] lg:py-[56px]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[24px] lg:px-[40px]">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-[minmax(0,0.70fr)_minmax(0,1.30fr)] lg:gap-[40px]">
          <h2 className="pb-[0.8px] text-[28px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[32px]">
            {EVIDENCE_KEY_DATA.heading}
          </h2>
          <p className="whitespace-pre-line text-[16px] font-normal leading-[1.6em] text-[#4B4452]">
            {EVIDENCE_KEY_DATA.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {EVIDENCE_KEY_DATA.cards.map((card) => (
            <article
              key={card.pill.label}
              className={`flex flex-col gap-[10px] rounded-[18px] bg-white p-[22px] ${
                card.active
                  ? 'border-2 border-[#34243D] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]'
                  : 'border border-[#E7E1E9] pb-[24px]'
              }`}
            >
              <StatusPill label={card.pill.label} tone={card.pill.tone} />
              <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#1D1722]">
                {card.body}
              </p>
              <div className="mt-auto border-t border-[#E7E1E9] pt-[10px]">
                <p
                  className={`text-[13px] font-semibold leading-[1.6em] ${
                    card.active ? 'text-[#34243D]' : 'text-[#6B6372]'
                  }`}
                >
                  {card.footer}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
