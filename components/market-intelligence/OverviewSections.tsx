import Image from "next/image";
import Link from "next/link";
import { ANCHORS, AUDIENCE_JOBS, FIVE_CAPABILITIES, IMAGES, PROBLEM_POINTS } from "./data";
import { MiIcon } from "./icons";
import { MiContainer, MiEyebrow } from "./ui";

export function OverviewSections() {
  return (
    <>
      {/* MI-04 WHO NEEDS MARKET INTELLIGENCE */}
      <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="flex flex-col gap-[56px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-col gap-[15.15px] pt-[6.11px]">
              <MiEyebrow>Who it&apos;s for</MiEyebrow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
                {"Four jobs market intelligence\nshould make easier"}
              </h2>
            </div>

            <p className="pb-[0.69px] text-[17px] font-normal leading-[1.6] text-[#6B6372] lg:shrink-0 xl:text-[18px]">
              <span className="lg:whitespace-nowrap">
                Each card starts from a real question and points to the part of this
              </span>
              <br className="hidden lg:inline" />{" "}
              <span className="lg:whitespace-nowrap">
                page that answers it. Nothing here is personalized to you.
              </span>
            </p>
          </div>

          <ul className="grid gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_JOBS.map((job) => (
              <li
                key={job.role}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[200px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={job.image}
                    alt={job.alt}
                    fill
                    sizes="(min-width: 1024px) 285px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="relative flex flex-1 flex-col gap-[11.5px] px-[22px] pt-[26px] pb-[24px]">
                  <span
                    aria-hidden
                    className="absolute right-[20px] -top-[26px] flex h-[52px] w-[52px] items-center justify-center rounded-[26px] border-4 border-white bg-[#34243D] pt-[12px] text-[34px] font-extrabold leading-[34px] text-[#D7C08F]"
                  >
                    “
                  </span>

                  <span className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A6230]">
                    {job.role}
                  </span>

                  <h3 className="text-[18px] font-semibold leading-[25.19px] tracking-[-0.02em] text-[#1D1722] lg:whitespace-pre-line">
                    {job.question}
                  </h3>

                  <div className="mt-auto pt-[6px]">
                    <Link
                      href={job.href}
                      className="inline-flex items-center gap-[8px] border-b-2 border-[#B4965A] pb-[3px] text-[14.5px] font-semibold leading-[1.6] text-[#34243D] transition-opacity hover:opacity-80"
                    >
                      <span>{job.linkLabel}</span>
                      <MiIcon name="arrowRight" className="h-[16px] w-[16px] shrink-0 text-[#34243D]" />
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </MiContainer>
      </section>

      {/* MI-05 THE PROBLEM */}
      <section id={ANCHORS.whyEvidence} className="bg-[#FBF9F5] px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="grid items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <div className="relative h-[440px] w-full overflow-hidden rounded-[18px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[620.39px]">
            <Image
              src={`${IMAGES}/problem-table.webp`}
              alt="Several people working over a table covered in papers, notes and photos"
              fill
              sizes="(min-width: 1024px) 564px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(30, 18, 38, 0.05) 50%, rgba(30, 18, 38, 0.85) 100%)",
              }}
            />

            {PROBLEM_POINTS.map((pt, i) => (
              <span
                key={pt.title}
                style={{ left: pt.badge.left, top: pt.badge.top }}
                className="absolute flex h-[40px] w-[40px] items-center justify-center rounded-[20px] bg-[#B4965A] text-[16px] font-extrabold leading-[1.6] text-[#150C1B] shadow-[0_0_0_6px_rgba(180,150,90,0.3)]"
              >
                {i + 1}
              </span>
            ))}

            <p className="absolute bottom-[22px] left-[24px] right-[24px] text-[16px] font-medium leading-[23.19px] text-white lg:whitespace-pre-line">
              {
                "Most research tables look like this: useful pieces, no shared record\nof where they came from."
              }
            </p>
          </div>

          <div className="flex flex-col gap-[15.3px] pt-[6.11px]">
            <MiEyebrow>Why evidence matters</MiEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Four reasons market\nresearch is harder than it\nshould be"}
            </h2>

            <ol className="flex flex-col gap-[14px] pt-[12.7px]">
              {PROBLEM_POINTS.map((pt, i) => (
                <li
                  key={pt.title}
                  className="flex items-start gap-[18px] rounded-[14px] border border-[#E7E1E9] bg-white px-[20px] py-[18px]"
                >
                  <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[18px] bg-[#34243D] text-[15px] font-bold leading-[1.6] text-[#D7C08F]">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[17.5px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                      {pt.title}
                    </h3>
                    <p className="mt-[4px] text-[15px] font-normal leading-[24px] text-[#4B4452] lg:whitespace-pre-line">
                      {pt.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="flex items-center gap-[8px] pt-[12.7px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
              <MiIcon name="info" className="h-[16px] w-[16px] shrink-0 text-[#7A6230]" />
              <span>Qualitative observations. No industry benchmark or measured result is claimed.</span>
            </p>
          </div>
        </MiContainer>
      </section>

      {/* MI-06 FIVE PILLARS */}
      <section id={ANCHORS.pillars} className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
        <MiContainer className="flex flex-col gap-[28px]">
          <div className="flex flex-col items-center gap-[15px] pt-[6.11px] text-center">
            <MiEyebrow centered>What is market intelligence?</MiEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              From fragmented information to traceable context
            </h2>
            <p className="max-w-[760px] pt-[1.89px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
              {
                "Five capabilities make up the mandate. Each links to the part of the page that\nexplains it, with its limits."
              }
            </p>
          </div>

          <ol className="grid gap-[12px] pt-[28px] sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_CAPABILITIES.map((cap) => (
              <li key={cap.number}>
                <Link
                  href={cap.href}
                  className="group relative flex h-[460px] flex-col justify-between overflow-hidden rounded-[18px] p-[20px]"
                >
                  <Image
                    src={cap.image}
                    alt={cap.title}
                    fill
                    sizes="(min-width: 1024px) 230px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg, rgba(30, 18, 38, 0.25) 0%, rgba(30, 18, 38, 0.1) 35%, rgba(30, 18, 38, 0.92) 100%)",
                    }}
                  />

                  <span className="relative text-[40px] font-extrabold leading-[1.6] tracking-[-0.04em] text-white/92">
                    {cap.number}
                  </span>

                  <div className="relative flex flex-col gap-[6px]">
                    <span className="mb-[4px] h-[3px] w-[36px] rounded-[3px] bg-[#B4965A]" />
                    <strong className="text-[19px] font-bold leading-[1.25] text-white">
                      {cap.title}
                    </strong>
                    <em className="not-italic text-[14.5px] font-normal leading-[21.02px] text-white/80 lg:whitespace-pre-line">
                      {cap.description}
                    </em>
                  </div>
                </Link>
              </li>
            ))}
          </ol>

          <p className="flex items-center justify-center gap-[8px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
            <MiIcon name="info" className="h-[16px] w-[16px] shrink-0 text-[#7A6230]" />
            <span>Describes the strategic mandate. No live feature is implied.</span>
          </p>
        </MiContainer>
      </section>
    </>
  );
}
