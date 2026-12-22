import Image from 'next/image';
import Link from 'next/link';
import { BOUNDARIES_DATA, PRINCIPLES_SECTION_DATA } from './data';
import {
  BoundaryEntityIcon,
  BoundaryLayersIcon,
  PrincipleIcon,
  StatusPill,
} from './icons';

export function EntityBoundariesSection() {
  return (
    <section id="boundaries" className="w-full bg-white px-6 pt-16 md:px-12 lg:px-[80px] lg:pt-[112px]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[40px] lg:gap-[48px] lg:px-[40px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15px] pt-[6.11px]">
            <div className="flex items-center gap-[10px]">
              <span aria-hidden="true" className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
              <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
                {BOUNDARIES_DATA.eyebrow}
              </p>
            </div>
            <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              {BOUNDARIES_DATA.heading}
            </h2>
          </div>

          <p className="whitespace-pre-line pb-[0.69px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {BOUNDARIES_DATA.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-[32px]">
          <div className="rounded-[24px] border border-dashed border-[#DDD3E3] bg-[#F7F3F8] px-[26px] pb-[47.31px] pt-[26px]">
            <p className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#7A6230]">
              {BOUNDARIES_DATA.parentEyebrow}
            </p>
            <p className="mt-[3px] text-[19px] font-bold leading-[1.6em] text-[#1D1722]">
              {BOUNDARIES_DATA.parentName}
            </p>

            <div className="mt-[17px] rounded-[24px] bg-[#34243D] p-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
              <p className="text-[12.5px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-[#D7C08F]">
                {BOUNDARIES_DATA.coveredEyebrow}
              </p>
              <p className="mt-[3px] text-[22px] font-bold leading-[1.6em] text-white">
                {BOUNDARIES_DATA.coveredName}
              </p>
              <p className="mt-[4px] whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-white/80">
                {BOUNDARIES_DATA.coveredDesc}
              </p>

              <div className="mt-[19px] grid grid-cols-1 gap-[12px] sm:grid-cols-2">
                {BOUNDARIES_DATA.subEntities.map((sub) => (
                  <div
                    key={sub.title}
                    className="flex flex-col gap-[3px] rounded-[16px] bg-white p-[18px]"
                  >
                    <p className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#7A6230]">
                      {sub.eyebrow}
                    </p>
                    <p className="text-[17px] font-bold leading-[1.6em] text-[#1D1722]">
                      {sub.title}
                    </p>
                    <p className="mt-[1px] whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                      {sub.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[14px]">
            <figure className="relative h-[272px] w-full overflow-hidden rounded-[24px]">
              <Image
                src={BOUNDARIES_DATA.skylineImage}
                alt={BOUNDARIES_DATA.skylineAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover"
              />
            </figure>

            <div className="flex flex-col gap-[14px] rounded-[20px] border border-[#E7E1E9] border-l-[4px] border-l-[#B4965A] bg-white p-[22px]">
              <div className="flex items-start gap-[12px]">
                <span className="mt-[1px] shrink-0">
                  <BoundaryEntityIcon />
                </span>
                <p className="text-[15px] font-normal leading-[24px] text-[#1D1722]">
                  {BOUNDARIES_DATA.primaryStatementPrefix}
                  <strong className="font-bold">{BOUNDARIES_DATA.primaryStatementBold}</strong>
                </p>
              </div>
              <div className="flex items-start gap-[12px]">
                <span className="mt-[1px] shrink-0">
                  <BoundaryLayersIcon />
                </span>
                <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#1D1722]">
                  {BOUNDARIES_DATA.secondaryStatement}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PrinciplesSection() {
  return (
    <section
      id="principles"
      className="w-full bg-[#FBF9F5] px-6 pb-20 pt-28 md:px-12 lg:px-[80px] lg:pb-[112px] lg:pt-[224px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-[28px] lg:px-[40px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <div className="flex items-center gap-[10px]">
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {PRINCIPLES_SECTION_DATA.eyebrow}
            </p>
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
          </div>
          <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            {PRINCIPLES_SECTION_DATA.heading}
          </h2>
          <p className="max-w-[720px] whitespace-pre-line pt-[1.9px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] sm:text-[18px]">
            {PRINCIPLES_SECTION_DATA.subtitle}
          </p>
        </div>

        <nav
          aria-label="Jump to a security area"
          className="flex flex-wrap items-center justify-center gap-[8px]"
        >
          {PRINCIPLES_SECTION_DATA.jumpLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex h-[40px] items-center rounded-full border border-[#E7E1E9] bg-white px-[18px] text-[14.5px] font-semibold leading-[1.6em] text-[#34243D] transition hover:border-[#34243D]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="grid w-full grid-cols-1 gap-[18px] pt-[8px] lg:grid-cols-3">
          {PRINCIPLES_SECTION_DATA.cards.map((card) => {
            if (card.variant === 'wide-light' || card.variant === 'wide-dark') {
              const isDark = card.variant === 'wide-dark';
              return (
                <article
                  id={card.id}
                  key={card.id}
                  className={`scroll-mt-24 grid grid-cols-1 overflow-hidden rounded-[24px] border md:grid-cols-[364.31px_minmax(0,1fr)] lg:col-span-2 ${
                    isDark
                      ? 'border-[#150C1B] bg-[#150C1B] lg:min-h-[477.14px]'
                      : 'border-[#E7E1E9] bg-white lg:min-h-[445.55px]'
                  }`}
                >
                  <div className="relative min-h-[240px] w-full overflow-hidden md:h-full">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 365px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center gap-[10px] p-6 sm:p-[32px]">
                    <div className="flex items-center gap-[10px]">
                      <span
                        className={`inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] ${
                          isDark ? 'bg-[#B4965A]' : 'bg-[#34243D]'
                        }`}
                      >
                        <PrincipleIcon iconKey={card.iconKey} />
                      </span>
                      <span
                        className={`text-[12.5px] font-bold uppercase leading-[1.6em] tracking-[0.1em] ${
                          isDark ? 'text-[#D7C08F]' : 'text-[#7A6230]'
                        }`}
                      >
                        {card.eyebrow}
                      </span>
                    </div>

                    <h3
                      className={`text-[21px] font-semibold leading-[1.3em] tracking-[-0.015em] ${
                        isDark ? 'text-white' : 'text-[#1D1722]'
                      }`}
                    >
                      {card.title}
                    </h3>

                    <ul className="flex flex-col gap-[7px]">
                      {card.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className={`relative whitespace-pre-line pl-[20px] text-[15px] font-normal leading-[24px] ${
                            isDark ? 'text-white/[0.86]' : 'text-[#1D1722]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-[0.55px] top-[7.55px] h-[9.9px] w-[9.9px] rotate-45 rounded-[2px] bg-[#B4965A]"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {card.note && (
                      <p
                        className={`whitespace-pre-line text-[13.5px] italic leading-[1.6em] ${
                          isDark ? 'text-white/[0.66]' : 'text-[#6B6372]'
                        }`}
                      >
                        {card.note}
                      </p>
                    )}

                    <div className="pt-[2px]">
                      <StatusPill
                        label="Design principle"
                        tone={isDark ? 'white-purple' : 'purple'}
                      />
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                id={card.id}
                key={card.id}
                className="scroll-mt-24 flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[190px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 388px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-[9.6px] p-[24px]">
                  <div className="flex items-center gap-[10px]">
                    <span className="inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
                      <PrincipleIcon iconKey={card.iconKey} />
                    </span>
                    <span className="text-[12.5px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-[#7A6230]">
                      {card.eyebrow}
                    </span>
                  </div>

                  <h3 className="text-[21px] font-semibold leading-[1.3em] tracking-[-0.015em] text-[#1D1722]">
                    {card.title}
                  </h3>

                  <ul className="flex flex-col gap-[7px]">
                    {card.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative whitespace-pre-line pl-[20px] text-[15px] font-normal leading-[24px] text-[#1D1722]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-[0.55px] top-[7.55px] h-[9.9px] w-[9.9px] rotate-45 rounded-[2px] bg-[#B4965A]"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {card.note && (
                    <p className="whitespace-pre-line text-[13.5px] italic leading-[1.6em] text-[#6B6372]">
                      {card.note}
                    </p>
                  )}

                  <div className="mt-auto pt-[4px]">
                    <StatusPill label="Design principle" tone="purple" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
