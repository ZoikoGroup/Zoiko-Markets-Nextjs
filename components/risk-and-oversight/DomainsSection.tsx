import Image from "next/image";
import { DOMAINS } from "./data";
import { DomainIcon } from "./icons";

export function DomainsSection() {
  const heroDomain = DOMAINS[0];
  const smallDomains = DOMAINS.slice(1);

  return (
    <section
      id="principles"
      aria-labelledby="dm-h"
      className="bg-[#FBF9F5] px-[20px] py-[80px] lg:px-[80px] lg:py-[112px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[56px] px-0 lg:px-[40px]">
        {/* Centered Header */}
        <div className="flex flex-col items-center gap-[15px] pt-[6px] text-center">
          <p className="inline-flex items-center gap-[10px]">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
            <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
              Risk oversight at a glance
            </span>
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
            />
          </p>

          <h2
            id="dm-h"
            className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] lg:text-[42px]"
          >
            Five domains we oversee
          </h2>

          <p className="max-w-[720px] text-[18px] leading-[1.6] text-[#6B6372]">
            <span className="lg:block lg:whitespace-nowrap">
              Editorial categories that explain where we focus. They’re not a list of audited
            </span>{" "}
            <span className="lg:block lg:whitespace-nowrap">controls.</span>
          </p>
        </div>

        {/* 2x2 Bento Photo Grid */}
        <div className="flex flex-col gap-[16px] lg:h-[556px] lg:flex-row">
          {/* Left Hero Domain Card (01 Legal & regulatory) */}
          <article
            id={heroDomain.id}
            className="relative flex h-[380px] w-full items-end overflow-hidden rounded-[24px] lg:h-full lg:w-[592px] lg:shrink-0"
          >
            <Image
              src={heroDomain.image}
              alt={heroDomain.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 592px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(21, 12, 27, 0.1) 10%, rgba(21, 12, 27, 0.92) 75%)",
              }}
            />

            <span className="absolute top-[20px] left-[20px] z-10 inline-flex rounded-full bg-[#E9DBB9] px-[10px] py-[4px] text-[13px] font-extrabold leading-[1.6] tracking-[0.08em] text-[#150C1B]">
              {heroDomain.num}
            </span>

            <div className="relative z-10 flex flex-col gap-[7.2px] p-[28px] lg:p-[32px]">
              <p className="flex items-center gap-[10px]">
                <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] bg-[#B4965A]">
                  <DomainIcon index={heroDomain.iconIndex} strokeColor="#150C1B" />
                </span>
                <span className="text-[24px] font-bold leading-[1.4] tracking-[-0.02em] text-white lg:text-[26px] lg:leading-[1.6]">
                  {heroDomain.title}
                </span>
              </p>

              <p className="text-[16px] leading-[1.6] text-white/86 lg:text-[17px] lg:leading-[27.2px]">
                {heroDomain.lines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br className="hidden xl:inline" />}
                    {i > 0 ? ` ${line}` : line}
                  </span>
                ))}
              </p>
            </div>
          </article>

          {/* Right 2x2 Grid (02..05) */}
          <div className="grid min-w-0 flex-1 grid-cols-1 gap-[16px] sm:grid-cols-2">
            {smallDomains.map((domain) => (
              <article
                key={domain.id}
                id={domain.id}
                className="relative flex h-[270px] items-end overflow-hidden rounded-[24px]"
              >
                <Image
                  src={domain.image}
                  alt={domain.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 290px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(21, 12, 27, 0.1) 10%, rgba(21, 12, 27, 0.92) 75%)",
                  }}
                />

                <span className="absolute top-[20px] left-[20px] z-10 inline-flex rounded-full bg-[#E9DBB9] px-[10px] py-[4px] text-[13px] font-extrabold leading-[1.6] tracking-[0.08em] text-[#150C1B]">
                  {domain.num}
                </span>

                <div className="relative z-10 flex flex-col gap-[8px] p-[22px]">
                  <p className="flex items-center gap-[10px]">
                    <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-[9px] bg-[#B4965A]">
                      <DomainIcon index={domain.iconIndex} strokeColor="#150C1B" />
                    </span>
                    <span className="text-[18px] font-bold leading-[1.4] text-white">
                      {domain.title}
                    </span>
                  </p>

                  <p className="text-[14.5px] leading-[23.2px] text-white/86">
                    {domain.lines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br className="hidden xl:inline" />}
                        {i > 0 ? ` ${line}` : line}
                      </span>
                    ))}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
