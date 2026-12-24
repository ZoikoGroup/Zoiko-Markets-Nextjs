import Image from "next/image";
import {
  ADOPTION_GATES,
  EVIDENCE_ANTI_CLAIMS,
  EVIDENCE_HYPOTHESES,
  RISK_ROLLBACK_ITEMS,
} from "./data";
import { TlContainer, TlEyebrow, TlSvgIcon } from "./ui";

export function AdoptionPathSection() {
  return (
    <section
      id="adoption-path"
      className="scroll-mt-[84px] bg-white py-[96px] lg:py-[112px]"
    >
      <TlContainer className="grid grid-cols-1 items-start gap-[44px] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[56px]">
        <div className="flex flex-col gap-[14px] pt-[6px]">
          <TlEyebrow>Technical adoption decision path</TlEyebrow>
          <h2 className="pt-[2px] text-[32px] font-bold leading-[1.18] tracking-[-0.025em] text-[#1D1722] sm:text-[40px]">
            Six gates before anything is shared
          </h2>
          <p className="text-[16.5px] leading-[1.6] text-[#4B4452]">
            Any gate can say no. Passing all six still doesn’t mean a capability
            is live everywhere.
          </p>
          <div className="relative mt-[6px] h-[340px] w-full overflow-hidden rounded-[26px] rounded-bl-[110px] shadow-[0_20px_50px_-24px_rgba(21,12,27,0.28)] sm:h-[372px]">
            <Image
              src="/images/technology-leverage/adoption-notes.webp"
              alt="Hands working over a table covered in handwritten notes"
              fill
              sizes="(min-width: 1024px) 490px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <ol className="flex flex-col gap-[12px]">
          {ADOPTION_GATES.map((gate) => (
            <li
              key={gate.num}
              className="flex items-center gap-[18px] rounded-[20px] border border-[#E7E1E9] bg-white px-[22px] py-[18px] shadow-[0_14px_34px_-22px_rgba(21,12,27,0.18)]"
            >
              <span
                className={`flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[16px] text-[18px] font-extrabold ${
                  gate.gold ? "text-[#150C1B]" : "bg-[#34243D] text-[#E9DBB9]"
                }`}
                style={
                  gate.gold
                    ? {
                        background:
                          "linear-gradient(135deg, #B4965A 0%, #E9DBB9 100%)",
                      }
                    : undefined
                }
              >
                {gate.num}
              </span>

              <div className="flex flex-col gap-[2px]">
                <h3 className="text-[19px] font-bold leading-[1.28] text-[#1D1722]">
                  {gate.title}
                </h3>
                <p className="text-[14.5px] leading-[1.5] text-[#4B4452]">
                  {gate.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </TlContainer>
    </section>
  );
}

export function ValueEvidenceSection() {
  return (
    <section
      id="evidence"
      className="scroll-mt-[84px] bg-[#FBF9F5] py-[96px] lg:py-[112px]"
    >
      <TlContainer className="flex flex-col gap-[56px]">
        <div className="mx-auto flex max-w-[720px] flex-col items-center gap-[15px] pt-[6px] text-center">
          <TlEyebrow centered>Value evidence and anti-claims</TlEyebrow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            What we’ll say, and what we won’t
          </h2>
          <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
            Value is stated as a hypothesis until a dated, approved study
            supports it.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-[16px] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)]">
          {/* Left Card: Hypotheses */}
          <div className="flex flex-col gap-[16px] rounded-[24px] border border-[#E7E1E9] bg-white p-[28px]">
            <h3 className="flex items-center gap-[12px]">
              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#E3F3EA]">
                <TlSvgIcon
                  src="/images/technology-leverage/icon-evidence-check.svg"
                  size={20}
                />
              </span>
              <span className="text-[19px] font-bold text-[#1D1722]">
                Hypotheses we can state
              </span>
            </h3>
            <ul className="flex flex-col gap-[8px]">
              {EVIDENCE_HYPOTHESES.map((item) => (
                <li
                  key={item}
                  className="rounded-[14px] bg-[#F7F3F8] px-[14px] py-[12px] text-[15px] font-semibold leading-[1.45] text-[#1D1722]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Center Photo */}
          <figure className="relative min-h-[260px] overflow-hidden rounded-[24px] lg:min-h-[330px]">
            <Image
              src="/images/technology-leverage/evidence-desk.webp"
              alt="A laptop, glasses and a notebook on a white desk"
              fill
              sizes="(min-width: 1024px) 320px, 100vw"
              className="object-cover"
            />
          </figure>

          {/* Right Dark Card: Claims Won't Make */}
          <div className="flex flex-col gap-[16px] rounded-[24px] bg-[#150C1B] p-[28px]">
            <h3 className="flex items-center gap-[12px]">
              <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#F8E4E1]">
                <TlSvgIcon
                  src="/images/technology-leverage/icon-evidence-cross.svg"
                  size={20}
                />
              </span>
              <span className="text-[19px] font-bold text-white">
                Claims we won’t make
              </span>
            </h3>
            <ul className="flex flex-col gap-[8px]">
              {EVIDENCE_ANTI_CLAIMS.map((item) => (
                <li
                  key={item}
                  className="rounded-[14px] bg-white/7 px-[14px] py-[12px] text-[15px] font-medium leading-[1.45] text-white/88 line-through"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </TlContainer>
    </section>
  );
}

export function RiskRollbackSection() {
  return (
    <section
      id="risk-rollback"
      className="relative scroll-mt-[84px] overflow-hidden bg-[#150C1B] py-[100px]"
    >
      <Image
        src="/images/technology-leverage/risk-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(21, 12, 27, 0.78) 0%, rgba(21, 12, 27, 0.92) 100%)",
        }}
      />

      <TlContainer className="relative z-10 flex flex-col items-center gap-[40px]">
        <div className="flex max-w-[640px] flex-col items-center gap-[10px] pt-[6px] text-center">
          <TlEyebrow tone="straw">Risk, exceptions and rollback</TlEyebrow>
          <h2 className="pt-[4px] text-[34px] font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-[44px]">
            When something goes wrong
          </h2>
          <p className="text-[16px] leading-[1.6] text-white/80">
            The default response: pause, fall back safely, alert the owner, then
            review.
          </p>
        </div>

        <ul className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-5">
          {RISK_ROLLBACK_ITEMS.map((item) => (
            <li
              key={item.title}
              className="flex flex-col gap-[10px] rounded-[20px] border border-white/20 bg-white/8 px-[18px] py-[22px] backdrop-blur-[8px]"
            >
              <div className="flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-[#B4965A]">
                <TlSvgIcon src={item.icon} size={22} />
              </div>
              <h3 className="text-[18px] font-bold leading-[1.3] text-white">
                {item.title}
              </h3>
              <p className="text-[14.5px] leading-[1.55] text-white/80">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </TlContainer>
    </section>
  );
}
