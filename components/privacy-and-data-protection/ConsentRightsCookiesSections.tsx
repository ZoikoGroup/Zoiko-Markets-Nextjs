import Image from "next/image";
import { CONSENT_RULES, SECTION_ASSETS, USER_RIGHTS } from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function ChoiceAndConsentSection() {
  return (
    <section
      aria-labelledby="choice-consent-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-2 lg:gap-[64px]">
          {/* Left Photo + Specimen Overlay */}
          <div className="relative min-h-[480px] sm:min-h-[549px]">
            <div className="relative h-[420px] w-full max-w-[466px] overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[489px]">
              <Image
                src={SECTION_ASSETS.choiceConsent}
                alt="A hand writing in a notebook next to a laptop"
                fill
                sizes="(max-width: 1024px) 100vw, 466px"
                className="object-cover"
              />
            </div>

            {/* Non-interactive Specimen Card */}
            <div
              aria-label="Illustrative consent preference specimen"
              className="mt-[20px] w-full overflow-hidden rounded-[20px] border border-[#E7E1E9] bg-white shadow-[0_30px_60px_-24px_rgba(52,36,61,0.45)] sm:absolute sm:top-[266.87px] sm:left-[268px] sm:mt-0 sm:w-[300px]"
            >
              <div className="bg-[#E9DBB9] px-[18px] py-[6.7px] text-[11.5px] font-extrabold uppercase leading-[1.6] tracking-[0.08em] text-[#150C1B]">
                Specimen · not a working control
              </div>
              <div className="px-[18px] pb-[18px]">
                <p className="pt-[13px] pb-[8.6px] text-[14.5px] font-bold leading-[1.6] text-[#1D1722]">
                  Your choices
                </p>

                <div className="flex items-center justify-between border-t border-[#E7E1E9] py-[10px]">
                  <span className="text-[14px] leading-[22.4px] text-[#1D1722]">
                    Essential
                  </span>
                  <span className="text-[12.5px] leading-[1.6] text-[#6B6372]">
                    Always on
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-[#E7E1E9] py-[10px]">
                  <span className="text-[14px] leading-[22.4px] text-[#1D1722]">
                    Analytics
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-[22px] w-[38px] items-center rounded-full bg-[#E7E1E9] p-[3px]"
                  >
                    <span className="h-[16px] w-[16px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
                  </span>
                </div>

                <div className="flex items-center justify-between border-t border-[#E7E1E9] py-[10px]">
                  <span className="text-[14px] leading-[22.4px] text-[#1D1722]">
                    Marketing emails
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-[22px] w-[38px] items-center rounded-full bg-[#E7E1E9] p-[3px]"
                  >
                    <span className="h-[16px] w-[16px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)]" />
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-[8px] pt-[12px]">
                  <span className="rounded-full border border-[#34243D] py-[7.5px] text-center text-[13.5px] font-bold leading-[1.6] text-[#34243D]">
                    Reject all
                  </span>
                  <span className="rounded-full border border-[#34243D] py-[7.5px] text-center text-[13.5px] font-bold leading-[1.6] text-[#34243D]">
                    Accept all
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Rules Column */}
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Choice and consent</EyebrowRow>
            <h2
              id="choice-consent-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Fair choices, easy to change
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              When choices are offered, they should follow these rules. The
              specimen shows the pattern; it isn’t a live control.
            </p>

            <div className="grid grid-cols-1 gap-[12px] pt-[7px] sm:grid-cols-2">
              {CONSENT_RULES.map((rule) => (
                <div
                  key={rule.title}
                  className="flex flex-col gap-[9px] rounded-[18px] border border-[#E7E1E9] bg-white p-[18px]"
                >
                  <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#F7F3F8]">
                    <SvgIcon src={rule.icon} size={22} />
                  </div>
                  <div className="flex flex-col gap-[2px]">
                    <h3 className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                      {rule.title}
                    </h3>
                    <p className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                      {rule.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function RightsSection() {
  return (
    <section
      aria-labelledby="rights-heading"
      className="bg-[#F7F3F8] py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.2fr_0.8fr] lg:gap-[56px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Your rights</EyebrowRow>
            <h2
              id="rights-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              Rights depend on where you are and why data is used
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              The rights below may apply under some laws. Which ones apply to
              you, and how quickly, is set by the applicable notice and law.
            </p>

            <div className="grid grid-cols-1 gap-[10px] pt-[7px] sm:grid-cols-3">
              {USER_RIGHTS.map((right) => (
                <div
                  key={right.title}
                  className="flex flex-col gap-[2px] rounded-[16px] border border-[#E7E1E9] bg-white p-[16px]"
                >
                  <div className="mb-[6px] flex h-[36px] w-[36px] items-center justify-center rounded-[10px] bg-[#34243D]">
                    <SvgIcon src={right.icon} size={20} />
                  </div>
                  <h3 className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                    {right.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#4B4452]">
                    {right.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-[2px] flex flex-col gap-[8px] rounded-[16px] border-l-4 border-[#B4965A] bg-white px-[18px] py-[16px]">
              <StatusBadge
                label="Request route not yet active"
                tone="gray"
                hollowDot
              />
              <p className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                Requests will be taken only through a secure, staffed route that
                checks identity safely.{" "}
                <strong className="font-bold">
                  Never upload ID documents or personal records on this website.
                </strong>
              </p>
            </div>
          </div>

          <div className="relative h-[420px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[635px]">
            <Image
              src={SECTION_ASSETS.rightsOverview}
              alt="A man working on a laptop in a room with deep blue walls"
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function CookiesSection() {
  return (
    <section
      aria-labelledby="cookies-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow centered>Cookies and tracking</EyebrowRow>
          <h2
            id="cookies-heading"
            className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
          >
            Essential versus optional
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            No approved cookie list or consent tool is published yet. These are
            the categories any list would use.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-3">
          <div className="relative h-[280px] overflow-hidden rounded-[22px]">
            <Image
              src={SECTION_ASSETS.cookiesDesk}
              alt="A laptop, glasses, a phone and coffee on a white desk"
              fill
              sizes="(max-width: 1024px) 100vw, 390px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[9px] rounded-[22px] border border-[#34243D] bg-[#34243D] p-[26px]">
            <span className="w-fit rounded-full bg-[#B4965A] px-[12px] py-[3.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#150C1B]">
              Essential
            </span>
            <h3 className="pt-[1px] text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-white">
              Needed for the site to work
            </h3>
            <p className="text-[16px] leading-[1.6] text-white/80">
              Such as security and remembering your choices. These don’t need
              consent where the law allows.
            </p>
          </div>

          <div className="flex flex-col gap-[9px] rounded-[22px] border border-[#E7E1E9] bg-white p-[26px]">
            <span className="w-fit rounded-full bg-[#B4965A] px-[12px] py-[3.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#150C1B]">
              Optional
            </span>
            <h3 className="pt-[1px] text-[21px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
              Only with your choice
            </h3>
            <div className="flex flex-wrap gap-[8px] pt-[1px]">
              {["Analytics", "Preferences", "Marketing"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#F7F3F8] px-[12px] py-[5.5px] text-[14px] font-semibold leading-[22.4px] text-[#34243D]"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-[13.5px] leading-[1.6] text-[#6B6372]">
              Each one listed with its provider only once verified.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
