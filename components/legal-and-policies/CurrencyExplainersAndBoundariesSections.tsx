import Image from 'next/image';
import { BOUNDARIES_DATA, CURRENCY_DATA, EXPLAINERS_DATA } from './data';

export function CurrencySection() {
  return (
    <section
      id="currency"
      className="bg-[#FBF9F5] px-6 py-16 md:px-12 lg:px-[80px] lg:py-[112px]"
    >
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,0.80fr)_minmax(0,1.20fr)] lg:gap-[56px] lg:px-[40px]">
        <div className="relative h-[380px] w-full overflow-hidden rounded-[18px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[460px] lg:h-[503.34px]">
          <Image
            src={CURRENCY_DATA.image}
            alt={CURRENCY_DATA.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 458px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-[15.1px] pt-[6.11px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {CURRENCY_DATA.eyebrow}
            </p>
          </div>

          <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            {CURRENCY_DATA.heading}
          </h2>

          <p className="whitespace-pre-line pt-[1.8px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {CURRENCY_DATA.subtitle}
          </p>

          <div className="mt-[6.9px] overflow-x-auto rounded-[18px] border border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="bg-[#150C1B]">
                  {CURRENCY_DATA.headers.map((header) => (
                    <th
                      key={header}
                      className="px-[16px] py-[13.6px] text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-white"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CURRENCY_DATA.rows.map((row) => (
                  <tr key={row.notice} className="border-t border-[#E7E1E9]">
                    <td className="px-[16px] py-[14px] text-[14.5px] font-bold leading-[1.6em] text-[#1D1722]">
                      {row.notice}
                    </td>
                    <td className="px-[16px] py-[14px] text-[14.5px] italic leading-[1.6em] text-[#6B6372]">
                      {row.version}
                    </td>
                    <td className="px-[16px] py-[14px] text-[14.5px] italic leading-[1.6em] text-[#6B6372]">
                      {row.effective}
                    </td>
                    <td className="px-[16px] py-[14px] text-[14.5px] italic leading-[1.6em] text-[#6B6372]">
                      {row.updated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ExplainersSection() {
  return (
    <section
      id="explainers"
      className="bg-white px-6 py-16 md:px-12 lg:px-[40px] lg:py-[112px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[44px] lg:gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <div className="flex items-center gap-[10px]">
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {EXPLAINERS_DATA.eyebrow}
            </p>
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
          </div>
          <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            {EXPLAINERS_DATA.heading}
          </h2>
          <p className="max-w-[720px] whitespace-pre-line pt-[1.9px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] sm:text-[18px]">
            {EXPLAINERS_DATA.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {EXPLAINERS_DATA.cards.map((card) => (
            <article
              key={card.num}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white"
            >
              <div className="relative h-[190px] w-full shrink-0">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 288px"
                  className="object-cover"
                />
              </div>

              <div className="relative flex flex-1 flex-col gap-[8px] px-[22px] pb-[22px] pt-[21px]">
                <span className="absolute right-[20px] top-[-30px] z-10 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#B4965A] text-[18px] font-extrabold leading-[1.6em] text-[#150C1B] shadow-[0px_0px_0px_5px_#FFFFFF]">
                  {card.num}
                </span>

                <h3 className="text-[19px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                  {card.title}
                </h3>

                <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                  {card.desc}
                </p>

                <ul className="flex flex-col gap-[5px] pt-[3.2px]">
                  {card.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="relative whitespace-pre-line pl-[18px] text-[14px] font-normal leading-[22.4px] text-[#1D1722]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute left-[2px] top-[7px] h-[8px] w-[8px] rotate-45 rounded-[2px] bg-[#34243D]"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CorporateBoundariesSection() {
  return (
    <section
      id="boundaries"
      className="relative overflow-hidden bg-[#150C1B] px-6 py-16 text-white md:px-12 lg:px-[80px] lg:py-[112px]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={BOUNDARIES_DATA.bgImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(21,12,27,0.88) 0%, rgba(30,18,38,0.82) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col items-center gap-[26px] lg:px-[40px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
          <div className="flex items-center gap-[10px]">
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#D7C08F]">
              {BOUNDARIES_DATA.eyebrow}
            </p>
            <span aria-hidden="true" className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]" />
          </div>
          <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-white sm:text-[42px]">
            {BOUNDARIES_DATA.heading}
          </h2>
          <p className="max-w-[720px] whitespace-pre-line pt-[1.9px] text-[17px] font-normal leading-[1.6em] text-white/[0.78] sm:text-[18px]">
            {BOUNDARIES_DATA.subtitle}
          </p>
        </div>

        {/* Hierarchy diagram matching Figma `363:2347` */}
        <div className="flex w-full max-w-[900px] flex-col items-center pt-[30px]">
          <div className="rounded-[18px] border border-white/[0.18] bg-white/[0.08] px-[28.8px] py-[18px] text-center">
            <p className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#D7C08F]">
              {BOUNDARIES_DATA.parentLabel}
            </p>
            <p className="text-[19px] font-bold leading-[1.6em] text-white">
              {BOUNDARIES_DATA.parentName}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="h-[34px] w-[2px] border-l-2 border-dashed border-[#D7C08F]"
          />

          <div className="rounded-[18px] border border-white bg-white px-[30px] py-[22px] text-center">
            <p className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#7A6230]">
              {BOUNDARIES_DATA.holdingLabel}
            </p>
            <p className="text-[24px] font-bold leading-[1.6em] text-[#150C1B]">
              {BOUNDARIES_DATA.holdingName}
            </p>
            <p className="whitespace-pre-line px-[10px] text-[13.5px] font-normal leading-[1.6em] text-[#4B4452]">
              {BOUNDARIES_DATA.holdingNote}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="h-[16px] w-[2px] border-l-2 border-dashed border-[#D7C08F]"
          />

          <div className="relative w-full">
            <div
              aria-hidden="true"
              className="mx-auto hidden h-[18px] w-1/2 border-l-2 border-r-2 border-t-2 border-dashed border-[#D7C08F] md:block"
            />
            <div className="mt-4 grid grid-cols-1 gap-[18px] md:mt-0 md:grid-cols-2">
              {BOUNDARIES_DATA.children.map((child) => (
                <div
                  key={child.title}
                  className={`flex flex-col items-center justify-center rounded-[18px] bg-white/[0.08] px-[26px] py-[18px] text-center ${
                    child.dashed
                      ? 'border border-dashed border-white/[0.18]'
                      : 'border border-white/[0.18]'
                  }`}
                >
                  <p className="text-[11.5px] font-bold uppercase leading-[1.6em] tracking-[0.12em] text-[#D7C08F]">
                    {child.eyebrow}
                  </p>
                  <p className="text-[19px] font-bold leading-[1.6em] text-white">
                    {child.title}
                  </p>
                  <p className="whitespace-pre-line text-[13.5px] font-normal leading-[1.6em] text-white/[0.72]">
                    {child.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-[14.5px] font-normal leading-[23.2px] text-white/70">
          {BOUNDARIES_DATA.footnote}
        </p>
      </div>
    </section>
  );
}
