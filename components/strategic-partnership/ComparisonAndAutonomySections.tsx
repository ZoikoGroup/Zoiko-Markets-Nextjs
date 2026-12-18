import Image from "next/image";
import {
  COMPARISON_ACQUISITION,
  COMPARISON_PARTNERSHIP,
  DECISION_OWNERSHIP_SPLIT,
  IMG_BASE,
} from "./data";
import { EyebrowRow, PageContainer } from "./ui";

export function ComparisonSection() {
  return (
    <section
      id="partnership-vs-acquisition"
      className="scroll-mt-20 bg-[#F7F3F8] py-16 lg:py-[112px]"
    >
      <PageContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Partnership versus acquisition</EyebrowRow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Two different conversations
              </h2>
            </div>

            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Knowing which one you’re having saves time on both sides.
            </p>
          </div>

          <div className="relative grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,1fr)_54px_minmax(0,1fr)] lg:gap-[8px]">
            {/* Partnership Card */}
            <article
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white"
              style={{
                boxShadow: "0px 10px 30px -18px rgba(52, 36, 61, 0.35)",
              }}
            >
              <div className="relative h-[220px] w-full overflow-hidden">
                <Image
                  src={`${IMG_BASE}/vs-partnership.webp`}
                  alt="A team working on laptops around a café table"
                  fill
                  sizes="(min-width: 1024px) 565px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[10px] p-[26px]">
                <span className="w-fit rounded-full bg-[#34243D] px-[10px] py-[3.5px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#E9DBB9]">
                  Partnership
                </span>
                <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  Work together, stay independent
                </h3>

                <dl className="mt-[6px] flex flex-col">
                  {COMPARISON_PARTNERSHIP.map((row) => (
                    <div
                      key={row.term}
                      className="grid grid-cols-[110px_minmax(0,1fr)] gap-[12px] border-t border-[#E7E1E9] py-[10px]"
                    >
                      <dt className="text-[14.5px] leading-[23.2px] text-[#6B6372]">
                        {row.term}
                      </dt>
                      <dd className="text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>

            {/* Centered OR medallion */}
            <div className="flex items-center justify-center">
              <div className="flex h-[54px] w-[54px] items-center justify-center rounded-full bg-[#34243D] text-[15px] font-extrabold text-[#E9DBB9] ring-[8px] ring-[#F7F3F8]">
                or
              </div>
            </div>

            {/* Portfolio Admission Card */}
            <article
              className="flex flex-col overflow-hidden rounded-[24px] border border-[#E7E1E9] bg-white"
              style={{
                boxShadow: "0px 10px 30px -18px rgba(52, 36, 61, 0.35)",
              }}
            >
              <div className="relative h-[220px] w-full overflow-hidden">
                <Image
                  src={`${IMG_BASE}/vs-acquisition.webp`}
                  alt="An empty loft meeting room with a long table"
                  fill
                  sizes="(min-width: 1024px) 565px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[10px] p-[26px]">
                <span className="w-fit rounded-full bg-[#B4965A] px-[10px] py-[3.5px] text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#150C1B]">
                  Portfolio admission
                </span>
                <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                  Join the portfolio
                </h3>

                <dl className="mt-[6px] flex flex-col">
                  {COMPARISON_ACQUISITION.map((row) => (
                    <div
                      key={row.term}
                      className="grid grid-cols-[110px_minmax(0,1fr)] gap-[12px] border-t border-[#E7E1E9] py-[10px]"
                    >
                      <dt className="text-[14.5px] leading-[23.2px] text-[#6B6372]">
                        {row.term}
                      </dt>
                      <dd className="text-[14.5px] font-semibold leading-[1.6] text-[#1D1722]">
                        {row.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function AutonomySection() {
  return (
    <section className="bg-white py-16 lg:py-[112px]">
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[64px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Operating autonomy and responsibilities</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Who owns which decision
            </h2>
            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              A proposed split. Partnerships don’t take decisions away from the
              operating businesses that use them.
            </p>

            <ul className="flex flex-col gap-[10px] pt-[7px]">
              {DECISION_OWNERSHIP_SPLIT.map((row) => (
                <li
                  key={row.actor}
                  className="flex flex-col items-start gap-4 rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[16px] sm:flex-row sm:items-center sm:gap-[24px]"
                >
                  <span
                    className={`inline-flex w-[160px] shrink-0 justify-center rounded-full px-[12px] py-[5.5px] text-center text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] whitespace-pre-line ${row.badgeClass}`}
                  >
                    {row.actor}
                  </span>
                  <p className="text-[15px] leading-[24px] text-[#1D1722]">
                    {row.copy}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right tall bright office photo */}
          <div
            className="relative h-[400px] w-full overflow-hidden rounded-[18px] sm:h-[555px]"
            style={{
              boxShadow: "0px 24px 60px -28px rgba(52, 36, 61, 0.35)",
            }}
          >
            <Image
              src={`${IMG_BASE}/autonomy-office.webp`}
              alt="A bright open-plan office with a grey office chair"
              fill
              sizes="(min-width: 1024px) 486px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
