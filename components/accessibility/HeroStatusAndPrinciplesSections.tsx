import Image from 'next/image';
import Link from 'next/link';
import { HERO_DATA, PRINCIPLES_DATA, STATUS_ACCURACY_DATA } from './data';
import { DownArrowIcon, HeroTargetIcon, StatusPill } from './icons';

export function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden px-6 pb-16 pt-10 md:px-12 lg:px-[80px] lg:pb-[80px] lg:pt-[40px]"
      style={{
        background: 'linear-gradient(180deg, #FBF9F5 0%, #FFFFFF 100%)',
      }}
    >
      {/* Top-right soft gold ambient radial highlight from Figma */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[160px] right-[-200px] h-[640px] w-[640px] rounded-[320px]"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(180, 150, 90, 0.18) 0%, rgba(180, 150, 90, 0) 70%)',
        }}
      />

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 lg:min-h-[606.33px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[56px] lg:px-[40px]">
        <div className="flex flex-col gap-[15px]">
          <div className="flex items-center gap-[10px] pt-2 lg:pt-[23.11px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {HERO_DATA.eyebrow}
            </p>
          </div>

          <div className="flex flex-col gap-[18.28px]">
            <h1 className="text-[52px] font-extrabold leading-[0.95] tracking-[-0.05em] text-[#150C1B] sm:text-[74px] lg:text-[95px] lg:leading-[90.29px]">
              {HERO_DATA.title}
            </h1>
            <span
              aria-hidden="true"
              className="h-[6px] w-[120px] rounded-[6px] bg-[linear-gradient(90deg,#B4965A_0%,#E9DBB9_100%)]"
            />
          </div>

          <p className="whitespace-pre-line pt-[7px] text-[18px] font-medium leading-[1.5em] text-[#1D1722] lg:text-[21px]">
            {HERO_DATA.lead}
          </p>

          <div className="flex w-full max-w-[510px] items-start gap-[12px] rounded-[14px] border border-[#E7E1E9] border-l-[4px] border-l-[#B4965A] bg-white px-[16px] pb-[14px] pt-[17px]">
            <span className="mt-[1px] shrink-0">
              <HeroTargetIcon />
            </span>
            <p className="whitespace-pre-line text-[15px] font-normal leading-[1.6em] text-[#1D1722]">
              {HERO_DATA.calloutPrefix}
              <strong className="font-bold">{HERO_DATA.calloutBold}</strong>
              {HERO_DATA.calloutSuffix}
            </p>
          </div>

          <div className="flex flex-wrap items-stretch gap-[14px] pt-[11px]">
            <Link
              href={HERO_DATA.ctaHref}
              className="inline-flex items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[20px] pb-[18.91px] pt-[17.09px] text-[16.5px] font-semibold leading-[1.2em] text-white shadow-[0px_12px_28px_-14px_rgba(52,36,61,0.75)] transition hover:bg-[#271b2e]"
            >
              <span>{HERO_DATA.ctaLabel}</span>
              <DownArrowIcon color="white" size={18} />
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-[12px] pt-[1px]">
            <StatusPill label={HERO_DATA.pill.label} tone={HERO_DATA.pill.tone} />
            <Link
              href={HERO_DATA.secondaryLinkHref}
              className="text-[15px] font-semibold leading-[1.6em] text-[#34243D] underline underline-offset-4 hover:text-[#150C1B]"
            >
              {HERO_DATA.secondaryLinkLabel}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
          {HERO_DATA.tiles.map((tile) => (
            <div
              key={tile.letter}
              className={`relative h-[220px] overflow-hidden sm:h-[250px] ${tile.radiusClass}`}
            >
              <Image
                src={tile.image}
                alt={tile.alt}
                fill
                priority
                sizes="(max-width: 640px) 100vw, 265px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(21,12,27,0) 35%, rgba(21,12,27,0.82) 100%)',
                }}
              />
              <div className="absolute bottom-[14px] left-[18px] z-10 flex items-center gap-[10px]">
                <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px] bg-[#B4965A] text-[24px] font-extrabold leading-[1.6em] text-[#150C1B]">
                  {tile.letter}
                </span>
                <span className="text-[17px] font-bold leading-[1.6em] text-white">
                  {tile.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatusAccuracySection() {
  return (
    <section
      id="status"
      className="w-full bg-[#150C1B] px-6 pb-[48px] pt-[40px] md:px-12 lg:px-[80px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[18px] lg:px-[40px]">
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-baseline">
          <h2 className="text-[24px] font-bold leading-[1.15em] tracking-[-0.02em] text-white sm:text-[26px]">
            {STATUS_ACCURACY_DATA.heading}
          </h2>
          <p className="text-[15px] font-normal leading-[24px] text-white/[0.82]">
            {STATUS_ACCURACY_DATA.note}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
          {STATUS_ACCURACY_DATA.items.map((item) => (
            <div
              key={item.eyebrow}
              className="flex flex-col items-start gap-[5.5px] rounded-[18px] border border-white/[0.16] bg-white/[0.07] p-[20px]"
            >
              <span className="text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#D7C08F]">
                {item.eyebrow}
              </span>
              <span className="text-[18px] font-bold leading-[1.6em] text-white">
                {item.value}
              </span>
              <div className="pt-[6px]">
                <StatusPill label={item.pill.label} tone={item.pill.tone} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AccessibilityPrinciplesSection() {
  return (
    <section
      id="principles"
      className="w-full bg-white px-6 py-16 md:px-12 lg:px-[80px] lg:py-[112px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[56px] lg:px-[40px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <div className="flex items-center gap-[10px]">
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {PRINCIPLES_DATA.eyebrow}
            </p>
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
          </div>
          <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            {PRINCIPLES_DATA.heading}
          </h2>
          <p className="max-w-[720px] whitespace-pre-line pt-[1.9px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] sm:text-[18px]">
            {PRINCIPLES_DATA.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES_DATA.cards.map((card) => (
            <article
              key={card.title}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-[#FBF9F5]"
            >
              <div className="relative h-[180px] w-full shrink-0">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 286px"
                  className="object-cover"
                />
              </div>

              <div className="relative flex flex-1 flex-col gap-[8px] px-[20px] pb-[22px] pt-[34px]">
                <span className="absolute left-[20px] top-[-26px] z-10 flex h-[52px] w-[52px] items-center justify-center rounded-[16px] bg-[#34243D] text-[24px] font-bold leading-[1.6em] text-[#E9DBB9] shadow-[0px_0px_0px_5px_#FBF9F5]">
                  {card.badge}
                </span>
                <h3 className="text-[20px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                  {card.title}
                </h3>
                <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#1D1722]">
                  {card.description}
                </p>
                <div className="border-t border-[#E7E1E9] pt-[9px]">
                  <p className="whitespace-pre-line text-[14px] font-normal leading-[22.4px] text-[#4B4452]">
                    {card.example}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
