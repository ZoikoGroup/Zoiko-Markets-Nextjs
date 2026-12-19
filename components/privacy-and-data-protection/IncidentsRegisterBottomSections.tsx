import Image from "next/image";
import Link from "next/link";
import {
  BOUNDARY_EXCLUSIONS,
  INCIDENT_STEPS,
  RELATED_TRUST_CARDS,
  SECTION_ASSETS,
  TRANSPARENCY_REGISTER_ROWS,
} from "./data";
import { EyebrowRow, PageContainer, StatusBadge, SvgIcon } from "./ui";

export function IncidentsSection() {
  return (
    <section
      aria-labelledby="incidents-heading"
      className="bg-white py-[112px]"
    >
      <PageContainer>
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[64px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Incidents and corrective action</EyebrowRow>
            <h2
              id="incidents-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              If something goes wrong
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#6B6372]">
              A proposed response path. Communication comes only from authorized
              roles.
            </p>

            <ol className="flex flex-col gap-[10px] pt-[7px]">
              {INCIDENT_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-center gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]"
                >
                  <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-[#34243D] text-[16px] font-bold text-[#E9DBB9]">
                    {item.step}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[16px] font-bold leading-[1.6] text-[#1D1722]">
                      {item.title}
                    </span>
                    <span className="text-[14.5px] leading-[23.2px] text-[#4B4452]">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#E9DBB9] bg-[#FDF6E7] px-[17px] py-[14px]">
              <span className="pt-[2px]">
                <SvgIcon src={SECTION_ASSETS.incidentsWarning} size={18} />
              </span>
              <p className="text-[14px] leading-[22.4px] text-[#1D1722]">
                No secure reporting channel is active yet. Please don’t send
                personal details through this website.
              </p>
            </div>
          </div>

          <div className="relative h-[460px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:h-[722px]">
            <Image
              src={SECTION_ASSETS.incidentsMountains}
              alt="Black-and-white mountains half hidden in fog"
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

export function TransparencyRegisterSection() {
  return (
    <section
      aria-labelledby="transparency-heading"
      className="bg-[#FBF9F5] py-[112px]"
    >
      <PageContainer className="flex flex-col gap-[56px]">
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col gap-[15px]">
            <EyebrowRow>Transparency register</EyebrowRow>
            <h2
              id="transparency-heading"
              className="text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
            >
              What’s published, and what isn’t yet
            </h2>
          </div>
          <p className="text-[18px] leading-[1.6] text-[#6B6372]">
            Every privacy claim needs an owner, a verification date and
            evidence. This is the current position, in words.
          </p>
        </div>

        <div className="flex flex-col overflow-hidden rounded-[22px] border border-[#E7E1E9] bg-white shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35)] lg:flex-row">
          <div className="relative h-[220px] w-full shrink-0 lg:h-auto lg:w-[300px]">
            <Image
              src={SECTION_ASSETS.registerSide}
              alt="Transparency register architecture visual"
              fill
              sizes="(max-width: 1024px) 100vw, 300px"
              className="object-cover"
            />
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#E7E1E9]">
                  <th className="px-[20px] py-[15.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Item
                  </th>
                  <th className="px-[20px] py-[15.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Status
                  </th>
                  <th className="px-[20px] py-[15.5px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#6B6372]">
                    Owner
                  </th>
                </tr>
              </thead>
              <tbody>
                {TRANSPARENCY_REGISTER_ROWS.map((row) => (
                  <tr key={row.item} className="border-t border-[#E7E1E9]">
                    <td className="px-[20px] py-[16px] text-[15px] font-bold leading-[1.6] text-[#1D1722]">
                      {row.item}
                    </td>
                    <td className="px-[20px] py-[14px]">
                      <StatusBadge
                        label={row.status}
                        tone={row.tone}
                        hollowDot={row.hollowDot}
                      />
                    </td>
                    <td className="px-[20px] py-[16px] text-[14px] leading-[22.4px] text-[#6B6372]">
                      {row.owner}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function BoundaryBandSection() {
  return (
    <section
      aria-labelledby="boundary-band-heading"
      className="bg-[#34243D] py-[26px]"
    >
      <PageContainer>
        <div className="flex flex-wrap items-center justify-between gap-[20px]">
          <div className="flex items-center gap-[10px]">
            <SvgIcon src={SECTION_ASSETS.boundaryBan} size={24} />
            <h2
              id="boundary-band-heading"
              className="text-[18px] font-bold leading-[1.15] text-white"
            >
              This page doesn’t
            </h2>
          </div>

          <ul className="flex flex-wrap items-center gap-[8px]">
            {BOUNDARY_EXCLUSIONS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/25 px-[14px] py-[7.5px] text-[14px] font-medium leading-[1.6] text-white"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>
    </section>
  );
}

export function NextStepsSection() {
  return (
    <section
      aria-labelledby="next-steps-heading"
      className="relative overflow-hidden bg-[#1E1226] py-[104px]"
    >
      <Image
        src={SECTION_ASSETS.nextStepsBg}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="object-cover opacity-85"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(21, 12, 27, 0.94) 30%, rgba(21, 12, 27, 0.5) 70%, rgba(52, 36, 61, 0.3) 100%)",
        }}
      />

      <PageContainer className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-[48px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-[56px]">
          <div className="flex flex-col gap-[12.8px]">
            <EyebrowRow tone="straw">Next steps</EyebrowRow>
            <h2
              id="next-steps-heading"
              className="pt-[2.6px] text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[46px]"
            >
              Questions about your information?
            </h2>
            <p className="max-w-[540px] pb-[15.8px] text-[18px] leading-[1.6] text-white/80">
              A privacy contact will open only once a secure, staffed route is
              approved. Until then, check the notice of the business you’re
              dealing with, and see how governance works across the group.
            </p>
            <div>
              <Link
                href="/our-approach-overview"
                className="inline-flex items-center gap-[10px] rounded-full bg-white px-[28px] py-[17px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition hover:bg-[#FBF9F5]"
              >
                See Strategic Governance
                <SvgIcon src={SECTION_ASSETS.nextStepsArrow} size={18} />
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-[12px] rounded-[18px] bg-white p-[26px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)]">
            <StatusBadge
              label="Privacy contact not yet available"
              tone="gray"
              hollowDot
            />
            <p className="text-[18px] font-semibold leading-[28.8px] text-[#1D1722]">
              This page is informational and does not replace the applicable
              Privacy Notice or legal rights information.
            </p>
            <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] p-[14px]">
              <span className="pt-[2px]">
                <SvgIcon src={SECTION_ASSETS.nextStepsWarning} size={18} />
              </span>
              <p className="text-[13.5px] leading-[1.6] text-[#5B4720]">
                Never send ID documents, account details or other personal
                records through this website.
              </p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function RelatedTrustSection() {
  return (
    <section
      aria-labelledby="more-on-trust-heading"
      className="bg-white pb-[72px]"
    >
      <PageContainer className="flex flex-col gap-[28px]">
        <h2
          id="more-on-trust-heading"
          className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
        >
          More on trust
        </h2>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_TRUST_CARDS.map((card) => {
            const inner = (
              <>
                <div className="relative h-[150px] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 286px"
                    className={
                      card.href ? "object-cover" : "object-cover opacity-75"
                    }
                  />
                </div>
                <div className="flex flex-col gap-[2px] px-[20px] pt-[14px] pb-[20px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                    {card.eyebrow}
                  </span>
                  <h3
                    className={
                      card.href
                        ? "text-[17px] font-bold leading-[1.6] text-[#1D1722]"
                        : "text-[17px] font-bold leading-[1.6] text-[#6B6372]"
                    }
                  >
                    {card.title}
                  </h3>
                  <p
                    className={
                      card.href
                        ? "text-[14px] leading-[22.4px] text-[#6B6372]"
                        : "text-[13.5px] italic leading-[1.6] text-[#6B6372]"
                    }
                  >
                    {card.caption}
                  </p>
                </div>
              </>
            );

            if (card.href) {
              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="flex flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition hover:border-[#B4965A]"
                >
                  {inner}
                </Link>
              );
            }

            return (
              <div
                key={card.title}
                className="flex flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}

export function PublicationSection() {
  return (
    <section
      aria-labelledby="publication-heading"
      className="border-t border-[#E7E1E9] bg-[#FBF9F5] py-[72px]"
    >
      <PageContainer>
        <div className="flex flex-col items-center gap-[32px] lg:flex-row lg:gap-[48px]">
          <div className="relative h-[280px] w-full max-w-[280px] shrink-0 overflow-hidden rounded-[18px]">
            <Image
              src={SECTION_ASSETS.publicationCoffee}
              alt="A cup of coffee on a white table seen from above"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col gap-[16px]">
            <h2
              id="publication-heading"
              className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
            >
              Publishing and governance
            </h2>

            <div className="grid grid-cols-1 gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Status
                </span>
                <StatusBadge
                  label="Draft, not approved"
                  tone="gray"
                  hollowDot
                />
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Content owner
                </span>
                <p className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  Corporate Legal and Privacy (to be confirmed)
                </p>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Review date
                </span>
                <p className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  Not yet reviewed
                </p>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  Withdrawal
                </span>
                <p className="text-[15px] font-medium leading-[1.6] text-[#1D1722]">
                  Claims removed when evidence lapses
                </p>
              </div>
            </div>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
              <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
              the Governance menu, and the Zoiko Markets homepage and About Us
              pages. No legal entities, legal bases, vendors, transfers,
              retention periods, certifications or response times are published.
              Talvrin is a trading name of Zoiko Markets.
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
