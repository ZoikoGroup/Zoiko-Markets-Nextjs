import Image from "next/image";
import {
  CLAIM_KEY_CARDS,
  IMG_BASE,
  WHAT_IT_ISNT_ITEMS,
  WHAT_IT_IS_ITEMS,
} from "./data";
import {
  CreamCallout,
  Eyebrow,
  SectionContainer,
  StatusPill,
  SvgIcon,
} from "./ui";

const HIGHLIGHT_STYLE = {
  backgroundImage:
    "linear-gradient(180deg, rgba(180, 150, 90, 0) 62%, rgba(180, 150, 90, 0.3) 62%)",
};

export function DirectAnswerSection() {
  return (
    <section className="bg-[#F7F8F3] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[52px]">
          <div className="flex flex-col gap-[13px]">
            <Eyebrow>Direct answer</Eyebrow>
            <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
              What technology leverage means
            </h2>
          </div>

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-[56px]">
            {/* Left column */}
            <div className="flex flex-col gap-[16px]">
              <p className="text-[24px] font-normal leading-[1.3] tracking-[-0.02em] text-[#1F2925] sm:text-[32px]">
                It’s the idea that a focused business can{" "}
                <span className="font-medium" style={HIGHLIGHT_STYLE}>
                  borrow proven foundations
                </span>{" "}
                from a wider group — instead of rebuilding them — while keeping{" "}
                <span className="font-medium" style={HIGHLIGHT_STYLE}>
                  full control of its product and customers
                </span>
                .
              </p>

              {/* Two-column comparison split */}
              <div className="pt-[20px]">
                <div className="grid grid-cols-1 gap-[1px] border border-[#DCDED9] bg-[#DCDED9] sm:grid-cols-2">
                  {/* What it is */}
                  <div className="flex flex-col gap-[12px] bg-white p-[24px]">
                    <div className="flex items-center gap-[10px]">
                      <SvgIcon
                        src={`${IMG_BASE}/icon-what-it-is.svg`}
                        size={18}
                      />
                      <h3 className="text-[15px] font-medium leading-[1.12] tracking-[-0.025em] text-[#2F5A3F]">
                        What it is
                      </h3>
                    </div>

                    <ul className="flex flex-col gap-[7.5px]">
                      {WHAT_IT_IS_ITEMS.map((item) => (
                        <li
                          key={item}
                          className="relative pl-[16px] text-[14.5px] leading-[23.93px] text-[#5F6863]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-[11px] h-[1px] w-[6px] bg-[#8A6E35]"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* What it isn't */}
                  <div className="flex flex-col gap-[12px] bg-white p-[24px]">
                    <div className="flex items-center gap-[10px]">
                      <SvgIcon
                        src={`${IMG_BASE}/icon-what-it-isnt.svg`}
                        size={18}
                      />
                      <h3 className="text-[15px] font-medium leading-[1.12] tracking-[-0.025em] text-[#8A2E2E]">
                        What it isn’t
                      </h3>
                    </div>

                    <ul className="flex flex-col gap-[7.5px]">
                      {WHAT_IT_ISNT_ITEMS.map((item) => (
                        <li
                          key={item}
                          className="relative pl-[16px] text-[14.5px] leading-[23.93px] text-[#5F6863]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-[11px] h-[1px] w-[6px] bg-[#8A6E35]"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <CreamCallout>
                This page describes portfolio-level strategic principles. It does
                not establish that any particular integration, technology service
                or capability is deployed or available to every portfolio business.
              </CreamCallout>
            </div>

            {/* Right portrait photo + principle quote */}
            <div
              className="relative h-[460px] w-full overflow-hidden rounded-[2px] sm:h-[618.19px]"
              style={{
                background:
                  "linear-gradient(143deg, rgba(52, 36, 61, 1) 0%, rgba(8, 17, 31, 1) 100%)",
              }}
            >
              <Image
                src={`${IMG_BASE}/direct-answer-team.webp`}
                alt="Team collaborating around laptops"
                fill
                sizes="(min-width: 1024px) 466px, 100vw"
                className="object-cover opacity-90 grayscale"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(143deg, rgba(52, 36, 61, 0.35) 0%, rgba(8, 17, 31, 0.2) 100%)",
                }}
              />

              <div className="absolute left-[16px] top-[16px]">
                <StatusPill status="published" />
              </div>

              <blockquote className="absolute bottom-[20px] left-[20px] right-[20px] flex flex-col gap-[8.75px] border-l-[3px] border-[#B4965A] bg-[#F7F8F3] px-[22px] py-[19.5px]">
                <p className="text-[15px] leading-[22.5px] text-[#1F2925]">
                  “Reuse should create measurable value — not just fewer tools.”
                </p>
                <p className="text-[12px] leading-[1.5] text-[#5F6863]">
                  Design principle for this page · not a quotation from any person
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}

export function ClaimKeySection() {
  return (
    <section className="bg-[#E8EEE7] py-12 lg:py-[50px]">
      <SectionContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[52px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px]">
              <Eyebrow>Vision vs demonstrated capacity</Eyebrow>
              <h2 className="text-[34px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925] sm:text-[44px]">
                How to read every claim
              </h2>
            </div>

            <p className="text-[16px] leading-[1.65] text-[#5F6863] sm:text-[17.5px]">
              Four labels separate what Zoiko believes from what has been proven.
              Each is shown in words, not only color.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {CLAIM_KEY_CARDS.map((card) => (
              <article
                key={card.title}
                className="relative flex h-full flex-col justify-between border border-[#DCDED9] bg-white px-[24px] py-[26px]"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[3px] ${card.topBarClass}`}
                />

                <div className="flex flex-col gap-[11px]">
                  <StatusPill status={card.status} />
                  <h3 className="text-[18px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                    {card.title}
                  </h3>
                  <p className="text-[14.5px] leading-[23.93px] text-[#5F6863]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-[22px] border-t border-dashed border-[#DCDED9] pt-[14px]">
                  <p className="text-[10.5px] font-semibold uppercase leading-[17.33px] tracking-[0.16em] text-[#5F6863]">
                    On this page
                  </p>
                  <p className="mt-[3px] text-[13px] leading-[21.44px] text-[#1F2925]">
                    {card.footer}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
