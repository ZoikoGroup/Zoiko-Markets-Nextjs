import Image from 'next/image';
import Link from 'next/link';
import {
  HERO_DATA,
  HERO_FLOATING_CARDS,
  PRINCIPLE_DATA,
  TOP_NOTE,
} from './data';
import {
  ArrowDownIcon,
  InfoCircleIcon,
  PrincipleBalanceScaleSvg,
  PrinciplePointIcon,
} from './icons';

const ORBITAL_SPOKES = [
  {
    label: 'Customers',
    lineEnd: [378.67, 120.23] as const,
    pill: { x: 337.01, y: 137.27, w: 83.31, h: 20.83 },
  },
  {
    label: 'Product',
    lineEnd: [447.77, 378.67] as const,
    pill: { x: 406.12, y: 395.71, w: 83.31, h: 20.83 },
  },
  {
    label: 'Execution',
    lineEnd: [189.33, 447.77] as const,
    pill: { x: 147.68, y: 464.81, w: 83.31, h: 20.83 },
  },
  {
    label: 'Category',
    lineEnd: [120.23, 189.33] as const,
    pill: { x: 78.57, y: 206.37, w: 83.31, h: 20.83 },
  },
  {
    label: 'Market speed',
    lineEnd: [503.63, 225.31] as const,
    pill: { x: 461.97, y: 242.35, w: 83.31, h: 20.83 },
  },
  {
    label: 'Local teams',
    lineEnd: [64.38, 342.69] as const,
    pill: { x: 22.72, y: 359.73, w: 83.31, h: 20.83 },
  },
] as const;

const CORE_PILLS = [
  { label: 'Capital', x: 165.67, y: 193.12 },
  { label: 'Governance', x: 326.6, y: 193.12 },
  { label: 'Platforms', x: 165.67, y: 354.05 },
  { label: 'Security', x: 326.6, y: 354.05 },
] as const;

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#08111F] px-6 py-12 md:px-12 lg:min-h-[760px] lg:px-[100px] lg:py-[50px]">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={HERO_DATA.bgImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.32]"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 78% 45%, rgba(180, 150, 90, 0.22) 0%, rgba(180, 150, 90, 0) 60%), linear-gradient(90deg, rgba(8, 17, 31, 1) 30%, rgba(8, 17, 31, 0.72) 60%, rgba(52, 36, 61, 0.55) 100%)',
          }}
        />
      </div>

      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center justify-center gap-10 pb-8 pt-6 lg:flex-row lg:gap-[40px] lg:px-[32px] lg:pb-[84px] lg:pt-[28px]">
        <div className="flex w-full flex-1 flex-col gap-[15.2px]">
          <div className="pt-2 lg:pt-[36.8px]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
              {HERO_DATA.eyebrow}
            </p>
          </div>

          <h1 className="pb-[0.58px] text-[48px] font-bold leading-[1.02] tracking-[-0.045em] text-white sm:text-[64px] lg:text-[80px] lg:leading-[78.39px]">
            {HERO_DATA.titleLines[0]}
            <br />
            {HERO_DATA.titleLines[1]}
          </h1>

          <p className="max-w-[560px] pt-[4.8px] whitespace-pre-line text-[17px] font-normal leading-[1.5em] text-[#E4E8EE] lg:text-[20px]">
            {HERO_DATA.subtitle}
          </p>

          <div className="max-w-[560px] border-l-2 border-[#B4965A] bg-white/[0.05] px-[18px] pb-[16.5px] pt-[19.55px]">
            <p className="whitespace-pre-line text-[15px] font-normal leading-[1.65em] text-[#E8D9B5]">
              {HERO_DATA.callout}
            </p>
          </div>

          <div className="flex flex-wrap items-stretch gap-[12px] pt-[10.8px]">
            <Link
              href={HERO_DATA.primaryCta.href}
              className="inline-flex h-[46px] items-center gap-[10px] rounded-[2px] border border-white bg-white px-[22px] text-[14.5px] font-medium text-[#34243D] transition hover:bg-[#F7F8F3]"
            >
              <span>{HERO_DATA.primaryCta.label}</span>
              <ArrowDownIcon color="#34243D" />
            </Link>
            <Link
              href={HERO_DATA.secondaryCta.href}
              className="inline-flex h-[46px] items-center rounded-[2px] border border-white/40 px-[22px] text-[14.5px] font-medium text-white transition hover:border-white/75"
            >
              {HERO_DATA.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[568px] shrink-0 overflow-visible py-6 sm:py-0 lg:w-[568px]">
          <div className="relative mx-auto aspect-square w-full max-w-[568px] origin-center">
            {HERO_FLOATING_CARDS.map((card) => (
              <div
                key={card.label}
                className={`hidden sm:block absolute overflow-hidden border border-[rgba(180,150,90,0.5)] shadow-[0px_30px_60px_0px_rgba(0,0,0,0.45)] ${card.positionClass} ${card.gradientClass}`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="270px"
                  className="object-cover"
                />
                <div className={`absolute inset-[1px] ${card.overlayGradient}`} />
                <div className="absolute bottom-[8px] left-[13px] z-[1]">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E8D9B5]">
                    {card.label}
                  </span>
                </div>
              </div>
            ))}

            <svg
              viewBox="0 0 568 568"
              className="relative z-[2] h-full w-full"
              aria-label="Centralize Shared core diagram connected to Operating teams, Markets, Product, Execution, Category, and Local execution"
            >
              <defs>
                <radialGradient id="aoHeroOrbitalGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#B4965A" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#B4965A" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="284" cy="284" r="142" fill="url(#aoHeroOrbitalGlow)" />
              <circle
                cx="284"
                cy="284"
                r="113.6"
                fill="none"
                stroke="rgba(232, 217, 181, 0.45)"
                strokeWidth="0.9467"
                strokeDasharray="1.8933 5.68"
              />
              <circle
                cx="284"
                cy="284"
                r="189.335"
                fill="none"
                stroke="rgba(232, 217, 181, 0.45)"
                strokeWidth="0.9467"
                strokeDasharray="3.7867 7.5733"
              />
              <circle
                cx="284"
                cy="284"
                r="255.6"
                fill="none"
                stroke="rgba(232, 217, 181, 0.45)"
                strokeWidth="0.9467"
                strokeDasharray="0.9467 6.6267"
              />

              {ORBITAL_SPOKES.map((spoke) => (
                <g key={spoke.label}>
                  <line
                    x1="284"
                    y1="284"
                    x2={spoke.lineEnd[0]}
                    y2={spoke.lineEnd[1]}
                    stroke="rgba(180, 150, 90, 0.5)"
                    strokeWidth="0.9467"
                    strokeDasharray="2.84 4.7333"
                  />
                  <circle
                    cx={spoke.lineEnd[0]}
                    cy={spoke.lineEnd[1]}
                    r="13.255"
                    fill="none"
                    stroke="rgba(180, 150, 90, 0.5)"
                    strokeWidth="0.9467"
                  />
                  <circle
                    cx={spoke.lineEnd[0]}
                    cy={spoke.lineEnd[1]}
                    r="6.625"
                    fill="#B4965A"
                  />
                  <rect
                    x={spoke.pill.x}
                    y={spoke.pill.y}
                    width={spoke.pill.w}
                    height={spoke.pill.h}
                    rx="2.5"
                    fill="#08111F"
                    stroke="rgba(180, 150, 90, 0.6)"
                    strokeWidth="0.9467"
                  />
                  <text
                    x={spoke.pill.x + spoke.pill.w / 2}
                    y={spoke.pill.y + 13.7}
                    textAnchor="middle"
                    fill="#F7F8F3"
                    fontFamily="Inter, sans-serif"
                    fontSize="10.41"
                    fontWeight="400"
                  >
                    {spoke.label}
                  </text>
                </g>
              ))}

              <circle
                cx="284"
                cy="284"
                r="58.695"
                fill="#34243D"
                stroke="#B4965A"
                strokeWidth="1.8933"
              />
              <text
                x="284"
                y="276"
                textAnchor="middle"
                fill="#E8D9B5"
                fontFamily="Inter, sans-serif"
                fontSize="8.99"
                fontWeight="400"
                letterSpacing="0.06em"
              >
                CENTRALIZE
              </text>
              <text
                x="284"
                y="293.5"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Inter, sans-serif"
                fontSize="13.25"
                fontWeight="700"
              >
                Shared core
              </text>

              {CORE_PILLS.map((pill) => (
                <g key={pill.label}>
                  <rect
                    x={pill.x}
                    y={pill.y}
                    width="75.73"
                    height="20.83"
                    rx="10.415"
                    ry="10.415"
                    fill="#F7F8F3"
                  />
                  <text
                    x={pill.x + 75.73 / 2}
                    y={pill.y + 13.7}
                    textAnchor="middle"
                    fill="#34243D"
                    fontFamily="Inter, sans-serif"
                    fontSize="9.94"
                    fontWeight="500"
                  >
                    {pill.label}
                  </text>
                </g>
              ))}
            </svg>

            <div className="absolute left-0 top-[-12px] z-[3] flex h-[62.63px] flex-col justify-center gap-[3px] border border-[rgba(180,150,90,0.55)] bg-[rgba(8,17,31,0.78)] px-[14px] py-[12px] backdrop-blur-[8px] sm:left-[-14px] sm:top-[-17.03px]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B4965A]">
                Centralize
              </span>
              <span className="text-[12.5px] font-normal leading-[20.63px] text-[#E4E8EE]">
                what creates leverage
              </span>
            </div>

            <div className="absolute bottom-[-12px] right-0 z-[3] flex h-[62.63px] flex-col justify-center gap-[3px] border border-[rgba(180,150,90,0.55)] bg-[rgba(8,17,31,0.78)] px-[14px] py-[12px] backdrop-blur-[8px] sm:bottom-[-40px] sm:right-[-8px] lg:left-[431.83px] lg:top-[545.13px] lg:right-auto lg:bottom-auto">
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B4965A]">
                Decentralize
              </span>
              <span className="whitespace-nowrap text-[12.5px] font-normal leading-[20.63px] text-[#E4E8EE]">
                what creates speed
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TopNoteBanner() {
  return (
    <section className="w-full bg-[#34243D] px-6 md:px-12 lg:px-[100px]">
      <div className="mx-auto flex max-w-[1240px] items-start gap-[12px] py-[14px] lg:px-[32px]">
        <span className="inline-flex h-[22px] w-[20px] shrink-0 items-center pt-[2px]">
          <InfoCircleIcon color="#B4965A" />
        </span>
        <p className="text-[14px] font-normal leading-[1.65em] text-[#E4DCE7]">
          {TOP_NOTE}
        </p>
      </div>
    </section>
  );
}

export function PrincipleSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-white px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          {PRINCIPLE_DATA.eyebrow}
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          {PRINCIPLE_DATA.heading}
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          {PRINCIPLE_DATA.subtitle}
        </p>

        <div className="flex flex-col gap-[40px] pt-[33px]">
          <div className="grid grid-cols-1 border border-[#DCDED9] lg:grid-cols-[minmax(0,533fr)_108px_minmax(0,533fr)]">
            <div className="flex flex-col gap-[10.8px] bg-[#34243D] px-[32px] pb-[44px] pt-[48px] lg:px-[40px] lg:pt-[56px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
                {PRINCIPLE_DATA.holding.eyebrow}
              </p>
              <h3 className="whitespace-pre-line text-[30px] font-medium leading-[1.1em] tracking-[-0.03em] text-white lg:text-[36px] lg:leading-[39.59px]">
                {PRINCIPLE_DATA.holding.title}
              </h3>
              <p className="whitespace-pre-line text-[15.5px] font-normal leading-[25.56px] text-[#E4DCE7]">
                {PRINCIPLE_DATA.holding.body}
              </p>
            </div>

            <div className="flex items-center justify-center border-y border-[#DCDED9] bg-[#F7F8F3] px-[18px] py-8 lg:border-x lg:border-y-0 lg:py-[64.15px]">
              <PrincipleBalanceScaleSvg />
            </div>

            <div className="flex flex-col gap-[10.8px] bg-[#FBF6EC] px-[32px] pb-[44px] pt-[48px] lg:px-[40px] lg:pt-[56px]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
                {PRINCIPLE_DATA.operating.eyebrow}
              </p>
              <h3 className="whitespace-pre-line text-[30px] font-medium leading-[1.1em] tracking-[-0.03em] text-[#1F2925] lg:text-[36px] lg:leading-[39.59px]">
                {PRINCIPLE_DATA.operating.title}
              </h3>
              <p className="whitespace-pre-line text-[15.5px] font-normal leading-[25.56px] text-[#4A4A3F]">
                {PRINCIPLE_DATA.operating.body}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)]">
            <div className="relative h-[260px] w-full overflow-hidden bg-[linear-gradient(165deg,#34243D_0%,#08111F_100%)] sm:h-[300px]">
              <Image
                src={PRINCIPLE_DATA.image}
                alt={PRINCIPLE_DATA.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 625px"
                className="object-cover grayscale contrast-[1.05] opacity-[0.82]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(165deg,rgba(52,36,61,0.42)_0%,rgba(8,17,31,0.28)_100%)]" />
            </div>

            <div className="flex flex-col gap-[10px]">
              {PRINCIPLE_DATA.points.map((item) => (
                <div
                  key={item.text}
                  className="flex items-start gap-[12px] border border-[#DCDED9] bg-white px-[16px] py-[14px]"
                >
                  <span className="inline-flex h-[22px] w-[20px] shrink-0 items-start pt-[2px]">
                    <PrinciplePointIcon type={item.icon} />
                  </span>
                  <p className="whitespace-pre-line text-[15px] font-normal leading-[1.65em] text-[#1F2925]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
