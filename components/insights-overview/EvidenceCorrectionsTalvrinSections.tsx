import Image from "next/image";
import Link from "next/link";
import {
  CORRECTION_STATES,
  EVIDENCE_STANDARDS,
  SECTION_ASSETS,
} from "./data";
import { EyebrowRow, PageContainer, SvgIcon } from "./ui";

export function EvidenceStandardSection() {
  return (
    <section
      id="evidence-standard"
      aria-labelledby="evidence-standard-heading"
      className="relative overflow-hidden bg-[#150C1B] py-[112px]"
    >
      <Image
        src={SECTION_ASSETS.evidenceBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.85) 0%, rgba(30, 18, 38, 0.8) 100%)",
        }}
      />

      <PageContainer className="relative z-10 flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <EyebrowRow tone="straw" centered>
            Evidence and citation standard
          </EyebrowRow>
          <h2
            id="evidence-standard-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[42px]"
          >
            What you can expect from every insight
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-white/[0.78]">
            Evidence before assertion, with people accountable for what’s
            published.
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-5">
          {EVIDENCE_STANDARDS.map((item) => (
            <li
              key={item.number}
              className="relative flex flex-col gap-[5px] rounded-[20px] border border-white/[0.15] bg-white/[0.07] px-[18px] pt-[26px] pb-[22px] backdrop-blur-[6px]"
            >
              <span
                aria-hidden="true"
                className="absolute top-[15px] right-[18px] text-[26px] font-extrabold leading-[1.6] tracking-[-0.03em] text-[#D7C08F]/30"
              >
                {item.number}
              </span>

              <div className="mb-[8px] flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-[#B4965A]">
                <SvgIcon src={item.icon} size={24} />
              </div>

              <h3 className="text-[17px] font-bold leading-[1.6] text-white">
                {item.title}
              </h3>
              <p className="text-[14px] leading-[22.4px] text-white/80">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}

export function CorrectionsSection() {
  return (
    <section
      aria-labelledby="insights-corrections-heading"
      className="bg-white pt-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[64px]">
          <div className="relative h-[360px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[459px]">
            <Image
              src={SECTION_ASSETS.correctionsNotebook}
              alt="Hands writing in a notebook beside a laptop"
              fill
              sizes="(max-width: 1024px) 100vw, 490px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Corrections and revisions</EyebrowRow>
            <h2
              id="insights-corrections-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              If something changes, it’s visible
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              Material changes are never made silently.
            </p>

            <ul className="flex flex-col gap-[10px] pt-[7px]">
              {CORRECTION_STATES.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-wrap items-center gap-[18px] rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[16px] sm:flex-nowrap"
                >
                  <span
                    className={
                      item.variant === "soft-whisper"
                        ? "inline-flex min-w-[126px] items-center gap-[6px] rounded-full border border-[#DDD3E3] bg-[#F7F3F8] px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#34243D]"
                        : item.variant === "solid-raffia"
                          ? "inline-flex min-w-[126px] items-center gap-[6px] rounded-full bg-[#E9DBB9] px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#150C1B]"
                          : "inline-flex min-w-[126px] items-center gap-[6px] rounded-full border border-dashed border-[#6B6372] bg-white px-[12px] py-[6px] text-[13px] font-bold leading-[1.6] text-[#6B6372]"
                    }
                  >
                    <SvgIcon src={item.icon} size={15} />
                    {item.label}
                  </span>

                  <p className="text-[15px] leading-[24px] text-[#1D1722]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function TalvrinContextSection() {
  return (
    <section
      id="context-talvrin"
      aria-labelledby="talvrin-context-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer>
        <div
          className="grid grid-cols-1 overflow-hidden rounded-[28px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:grid-cols-[1.08fr_0.92fr]"
          style={{
            backgroundImage:
              "linear-gradient(159deg, rgba(21, 12, 27, 1) 0%, rgba(52, 36, 61, 1) 100%)",
          }}
        >
          <div className="flex flex-col justify-center gap-[13px] p-[32px] sm:p-[48px]">
            <div className="pb-[8px] flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
              />
              <span className="text-[15px] font-semibold uppercase tracking-[0.14em] text-[#D7C08F]">
                Context · Talvrin
              </span>
            </div>

            <h2
              id="talvrin-context-heading"
              className="text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[36px]"
            >
              Where evidence-linked thinking leads
            </h2>

            <p className="max-w-[504px] text-[16px] leading-[1.6] text-white/[0.82]">
              Talvrin is Zoiko Markets’ flagship brand and a trading name. It’s
              being built around source-linked evidence, traceable calculations
              and change monitoring.
            </p>

            <div className="flex max-w-[504px] items-start gap-[10px] rounded-[12px] bg-white/[0.08] px-[14px] py-[12px]">
              <span className="pt-[2px]">
                <SvgIcon src={SECTION_ASSETS.talvrinInfo} size={18} />
              </span>
              <p className="text-[14px] leading-[22.4px] text-white/[0.82]">
                Talvrin isn’t a broker or adviser, and this page doesn’t
                describe live features.
              </p>
            </div>

            <div className="pt-[4px]">
              <Link
                href="/talvrin"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[24px] py-[14.5px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#FBF9F5]"
              >
                Talvrin: Flagship Business
                <SvgIcon src={SECTION_ASSETS.talvrinArrow} size={18} />
              </Link>
            </div>
          </div>

          <div className="relative min-h-[280px] w-full lg:min-h-[470px]">
            <Image
              src={SECTION_ASSETS.talvrinScreens}
              alt="Monitors glowing on a desk in a dark room"
              fill
              sizes="(max-width: 1024px) 100vw, 552px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, rgba(52, 36, 61, 0.6) 0%, rgba(52, 36, 61, 0) 40%)",
              }}
            />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
