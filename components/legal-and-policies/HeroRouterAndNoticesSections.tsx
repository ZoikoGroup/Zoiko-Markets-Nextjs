import Image from 'next/image';
import Link from 'next/link';
import {
  AUDIENCE_ROUTER_DATA,
  HERO_DATA,
  NOTICES_INDEX_DATA,
} from './data';
import {
  DownArrowIcon,
  GoldSealIcon,
  HeroStatusIcon,
  InfoCircleDarkIcon,
  NeutralStatusPill,
  NoticeIcon,
} from './icons';

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#150C1B] px-6 pb-20 pt-10 md:px-12 lg:px-[80px] lg:pb-[96px] lg:pt-[40px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={HERO_DATA.bgImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 78% 55%, rgba(180, 150, 90, 0.22) 0%, rgba(180, 150, 90, 0) 70%), linear-gradient(90deg, rgba(21, 12, 27, 0.96) 0%, rgba(30, 18, 38, 0.88) 48%, rgba(52, 36, 61, 0.62) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-12 lg:min-h-[619.58px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[48px] lg:px-[40px]">
        <div className="flex flex-col items-start gap-[18px]">
          <div className="flex items-center gap-[10px] pt-2 lg:pt-[26.11px]">
            <span
              aria-hidden="true"
              className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
            />
            <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#D7C08F]">
              {HERO_DATA.eyebrow}
            </p>
          </div>

          <h1 className="flex flex-col text-[56px] font-extrabold leading-[0.95] tracking-[-0.05em] sm:text-[72px] lg:text-[86.4px] lg:leading-[82px]">
            <span className="text-white">{HERO_DATA.titleTop}</span>
            <span className="bg-[linear-gradient(90deg,#E9DBB9_0%,#B4965A_55%,#E9C98A_100%)] bg-clip-text pb-[5px] text-transparent">
              {HERO_DATA.titleBottom}
            </span>
          </h1>

          <p className="whitespace-pre-line text-[18px] font-medium leading-[30.44px] text-white lg:text-[21px]">
            {HERO_DATA.lead}
          </p>

          <p className="max-w-[511.5px] whitespace-pre-line border-l-[3px] border-l-[#B4965A] pl-[17px] text-[15.5px] font-normal leading-[1.6em] text-white/80">
            {HERO_DATA.summary}
          </p>

          <div className="flex w-full max-w-[544px] items-start gap-[12px] rounded-[14px] border border-white/[0.18] bg-white/[0.08] px-[16px] py-[14px]">
            <span className="mt-[1px] shrink-0">
              <HeroStatusIcon />
            </span>
            <div className="flex flex-col gap-[1px]">
              <p className="text-[15.5px] font-bold leading-[1.6em] text-white">
                {HERO_DATA.statusTitle}
              </p>
              <p className="text-[14px] font-normal leading-[22.4px] text-white/80">
                {HERO_DATA.statusBody}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[12px] pt-[6px]">
            <Link
              href={HERO_DATA.primaryCta.href}
              className="inline-flex items-center justify-center gap-[10px] rounded-full bg-white px-[20px] pb-[18.91px] pt-[17.09px] text-[16.5px] font-semibold leading-[1.2em] text-[#34243D] transition hover:bg-[#F7F3F8]"
            >
              <span>{HERO_DATA.primaryCta.label}</span>
              <DownArrowIcon color="#34243D" size={18} />
            </Link>

            <Link
              href={HERO_DATA.secondaryCta.href}
              className="inline-flex items-center justify-center rounded-full border border-white/50 px-[20px] pb-[17.91px] pt-[16.09px] text-[16.5px] font-semibold leading-[1.2em] text-white transition hover:border-white hover:bg-white/10"
            >
              {HERO_DATA.secondaryCta.label}
            </Link>
          </div>
        </div>

        {/* Desktop stacked document illustration (`363:2018`) */}
        <div className="relative mx-auto hidden h-[520px] w-full max-w-[576px] md:block">
          {/* Card 4: Choices (+12 deg) */}
          <div className="absolute right-[10px] top-[14px] z-[1] flex h-[346px] w-[262px] rotate-[12deg] flex-col items-end gap-[12px] rounded-[14px] bg-white px-[24px] py-[26px] shadow-[0px_30px_60px_-24px_rgba(0,0,0,0.7)]">
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#34243D]">
              <NoticeIcon type="prefs" />
            </span>
            <p className="text-right text-[14px] font-extrabold leading-[1.15em] tracking-[-0.02em] text-[#150C1B]">
              Choices
            </p>
            <div className="h-[10px] w-[89px] rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-[89px] rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-[132px] rounded-[6px] bg-[#F7F3F8]" />
          </div>

          {/* Card 3: Cookies (+6 deg) */}
          <div className="absolute right-[54px] top-[52px] z-[2] flex h-[346px] w-[262px] rotate-[6deg] flex-col items-end gap-[12px] rounded-[14px] bg-white px-[24px] py-[26px] shadow-[0px_30px_60px_-24px_rgba(0,0,0,0.7)]">
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#34243D]">
              <NoticeIcon type="cookies" />
            </span>
            <p className="text-right text-[14px] font-extrabold leading-[1.15em] tracking-[-0.02em] text-[#150C1B]">
              Cookies
            </p>
            <div className="h-[10px] w-[89px] rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-[89px] rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-[133px] rounded-[6px] bg-[#F7F3F8]" />
          </div>

          {/* Card 2: Privacy (-1 deg) */}
          <div className="absolute right-[108px] top-[92px] z-[3] flex h-[346px] w-[262px] -rotate-[1deg] flex-col items-end gap-[12px] rounded-[14px] bg-white px-[24px] py-[26px] shadow-[0px_30px_60px_-24px_rgba(0,0,0,0.7)]">
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#34243D]">
              <NoticeIcon type="privacy" />
            </span>
            <p className="text-right text-[14px] font-extrabold leading-[1.15em] tracking-[-0.02em] text-[#150C1B]">
              Privacy
            </p>
            <div className="h-[10px] w-[89px] rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-[89px] rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-[133px] rounded-[6px] bg-[#F7F3F8]" />
          </div>

          {/* Card 1: Terms of Use (Front card, -8 deg) */}
          <div className="relative left-[82px] top-[120px] z-[4] flex h-[348px] w-[264px] -rotate-[8deg] flex-col items-start gap-[12px] rounded-[14px] bg-white px-[24px] py-[26px] shadow-[0px_30px_60px_-24px_rgba(0,0,0,0.7)]">
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#34243D]">
              <NoticeIcon type="terms" />
            </span>
            <p className="text-[20px] font-extrabold leading-[1.4em] tracking-[-0.02em] text-[#150C1B]">
              Terms of Use
            </p>
            <div className="h-[10px] w-full rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-full rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-full rounded-[6px] bg-[#F7F3F8]" />
            <div className="h-[10px] w-[133px] rounded-[6px] bg-[#F7F3F8]" />
            <span className="mt-auto self-end rounded-[8px] border-2 border-[#7A6230] bg-[#FDF6E7]/85 px-[12px] py-[5.5px] text-[11.5px] font-extrabold uppercase leading-[1.6em] tracking-[0.08em] text-[#7A6230]">
              Not yet published
            </span>
          </div>

          {/* Floating Gold Gavel Seal */}
          <div
            className="absolute bottom-[30px] left-[46px] z-[5] flex h-[96px] w-[96px] items-center justify-center rounded-[48px] shadow-[0px_24px_40px_-14px_rgba(0,0,0,0.7),0px_0px_0px_8px_rgba(180,150,90,0.22)]"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #E9C98A 0%, #B4965A 55%, #7A6230 100%)',
            }}
          >
            <GoldSealIcon />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AudienceRouterSection() {
  return (
    <section
      aria-label="Audience navigation"
      className="relative z-20 -mt-[48px] px-6 md:px-12 lg:px-[80px]"
    >
      <div className="mx-auto max-w-[1200px] rounded-[24px] bg-white p-[26px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)]">
        <div className="flex flex-col justify-between gap-2 md:flex-row md:items-baseline">
          <h2 className="text-[22px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722] sm:text-[24px]">
            {AUDIENCE_ROUTER_DATA.heading}
          </h2>
          <p className="text-[14.5px] font-normal leading-[23.2px] text-[#6B6372]">
            {AUDIENCE_ROUTER_DATA.subtitle}
          </p>
        </div>

        <div className="mt-[16px] grid grid-cols-1 gap-[10px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {AUDIENCE_ROUTER_DATA.items.map((item) => (
            <Link
              key={item.eyebrow}
              href={item.href}
              className="flex flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-[#FBF9F5] transition-shadow hover:shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
            >
              <div className="relative h-[100px] w-full shrink-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 185px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-[8px] px-[14px] pb-[14px] pt-[11px]">
                <p className="whitespace-pre-line text-[10.5px] font-bold uppercase leading-[16.8px] tracking-[0.08em] text-[#7A6230]">
                  {item.eyebrow}
                </p>
                <p className="whitespace-pre-line text-[14.5px] font-bold leading-[18.84px] text-[#1D1722]">
                  {item.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NoticesIndexSection() {
  return (
    <section
      id="notices"
      className="bg-white px-6 pb-16 pt-16 md:px-12 lg:px-[40px] lg:pb-[112px] lg:pt-[112px]"
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[20px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15px] pt-[6.11px]">
            <div className="flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]"
              />
              <p className="text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] text-[#7A6230]">
                {NOTICES_INDEX_DATA.eyebrow}
              </p>
            </div>
            <h2 className="text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              {NOTICES_INDEX_DATA.heading}
            </h2>
          </div>

          <p className="whitespace-pre-line pb-[0.6px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
            {NOTICES_INDEX_DATA.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[18px] pt-[16px] lg:grid-cols-2">
          {NOTICES_INDEX_DATA.items.map((item) => (
            <article
              key={item.key}
              className="flex min-h-[276.44px] flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)] sm:flex-row"
            >
              <div className="relative min-h-[200px] w-full shrink-0 sm:min-h-[274.44px] sm:w-[240px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
                <span className="absolute right-[-24px] top-[24px] z-10 hidden h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#34243D] shadow-[0px_0px_0px_5px_#FFFFFF] sm:flex">
                  <NoticeIcon type={item.key} />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-[10px] px-6 py-7 sm:py-[26px] sm:pl-[44px] sm:pr-[26px]">
                <div className="flex flex-col gap-[10px]">
                  <h3 className="text-[22px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                    {item.title}
                  </h3>
                  <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#4B4452]">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-col items-start gap-[8px] pt-[6px]">
                  <NeutralStatusPill label={item.pill} />
                  <div className="w-full rounded-full border border-dashed border-[#DDD3E3] px-[14px] py-[8px]">
                    <p className="whitespace-pre-line text-[13px] font-semibold leading-[1.6em] text-[#6B6372]">
                      {item.actionText}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex items-start gap-[10px] rounded-[14px] bg-[#F7F3F8] px-[18px] py-[14px]">
          <span className="mt-[2px] shrink-0">
            <InfoCircleDarkIcon />
          </span>
          <p className="text-[15px] font-normal leading-[1.6em] text-[#1D1722]">
            {NOTICES_INDEX_DATA.infoPrefix}
            <Link
              href={NOTICES_INDEX_DATA.infoLinkHref}
              className="font-semibold text-[#34243D] underline underline-offset-4 hover:text-[#150C1B]"
            >
              {NOTICES_INDEX_DATA.infoLinkLabel}
            </Link>
            {NOTICES_INDEX_DATA.infoSuffix}
          </p>
        </div>
      </div>
    </section>
  );
}
