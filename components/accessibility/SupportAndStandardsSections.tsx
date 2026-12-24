import Image from 'next/image';
import { PRACTICAL_SUPPORT_DATA, STANDARDS_DATA } from './data';
import { CheckMarkIcon, StatusPill, SupportAreaIcon } from './icons';

export function PracticalSupportSection() {
  return (
    <section
      id="support"
      className="w-full bg-[#FBF9F5] px-6 py-16 md:px-12 lg:px-[80px] lg:py-[112px]"
    >
      <div className="mx-auto flex max-w-[1280px] flex-col gap-[44px] lg:gap-[56px] lg:px-[40px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15px] pt-[6.11px]">
            <div className="flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
              />
              <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
                {PRACTICAL_SUPPORT_DATA.eyebrow}
              </p>
            </div>
            <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              {PRACTICAL_SUPPORT_DATA.heading}
            </h2>
          </div>

          <p className="whitespace-pre-line pb-[0.7px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {PRACTICAL_SUPPORT_DATA.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-[22px]">
          {PRACTICAL_SUPPORT_DATA.areas.map((area) => {
            const mediaBlock = (
              <div
                className={`relative min-h-[260px] w-full overflow-hidden lg:min-h-[380px] ${
                  area.imageFirst ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <Image
                  src={area.image}
                  alt={area.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 628px"
                  className="object-cover"
                />
              </div>
            );

            const contentBlock = (
              <div
                className={`flex flex-col justify-center gap-[10.7px] px-6 py-8 sm:px-[40px] lg:py-[36px] ${
                  area.imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex items-center gap-[10px]">
                  <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#34243D]">
                    <SupportAreaIcon type={area.iconKey} />
                  </span>
                  <span className="text-[13px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-[#7A6230]">
                    {area.eyebrow}
                  </span>
                </div>

                <h3 className="text-[24px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722] sm:text-[28px]">
                  {area.title}
                </h3>

                <ul className="flex flex-col gap-[7px]">
                  {area.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="relative pl-[28px] text-[15.5px] font-normal leading-[1.6em] text-[#1D1722]"
                    >
                      <span className="absolute left-0 top-[4px] flex h-[18px] w-[18px] items-center justify-center rounded-[9px] bg-[#F7F3F8]">
                        <CheckMarkIcon />
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                {area.keycapTip && (
                  <div className="mt-[4px] flex flex-wrap items-center gap-[12px] rounded-[12px] bg-[#F7F3F8] px-[14px] py-[10.5px]">
                    <kbd className="inline-flex h-[30px] items-center justify-center rounded-[8px] border border-[#DDD3E3] bg-white px-[9.27px] text-[13px] font-bold leading-[1.6em] text-[#34243D] shadow-[0px_2px_0px_0px_#DDD3E3]">
                      {area.keycapTip.keyLabel}
                    </kbd>
                    <span className="text-[14px] font-normal leading-[22.4px] text-[#1D1722]">
                      {area.keycapTip.text}
                    </span>
                  </div>
                )}

                {area.footnote && (
                  <p className="pt-[2px] text-[14px] italic leading-[1.6em] text-[#6B6372]">
                    {area.footnote}
                  </p>
                )}
              </div>
            );

            return (
              <article
                key={area.eyebrow}
                className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#E7E1E9] bg-white lg:grid-cols-[minmax(0,1fr)_minmax(0,1.10fr)]"
              >
                {mediaBlock}
                {contentBlock}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function StandardsSection() {
  return (
    <section
      id="standards"
      className="w-full bg-white px-6 pt-16 md:px-12 lg:px-[40px] lg:pt-[112px]"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[64px]">
        <div className="flex flex-col gap-[15.2px] pt-[6.11px]">
          <div className="flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
              {STANDARDS_DATA.eyebrow}
            </p>
          </div>

          <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            {STANDARDS_DATA.heading}
          </h2>

          <p className="whitespace-pre-line pt-[1.6px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {STANDARDS_DATA.body}
          </p>

          <div className="mt-[6.8px] overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#150C1B]">
                  <th className="w-[56%] px-[18px] py-[13.6px] text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-white">
                    {STANDARDS_DATA.headers[0]}
                  </th>
                  <th className="w-[44%] px-[18px] py-[13.6px] text-[12px] font-bold uppercase leading-[1.6em] tracking-[0.1em] text-white">
                    {STANDARDS_DATA.headers[1]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {STANDARDS_DATA.rows.map((row) => (
                  <tr key={row.label} className="border-t border-[#E7E1E9]">
                    <td className="px-[18px] py-[14px] text-[15px] font-semibold leading-[1.6em] text-[#1D1722]">
                      {row.label}
                    </td>
                    <td className="px-[18px] py-[12px]">
                      <StatusPill label={row.status} tone="neutral" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="relative h-[400px] w-full overflow-hidden rounded-[18px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[500px] lg:h-[579.38px]">
          <Image
            src={STANDARDS_DATA.image}
            alt={STANDARDS_DATA.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 483px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
