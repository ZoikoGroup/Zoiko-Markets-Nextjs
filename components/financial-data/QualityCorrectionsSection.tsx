import Image from "next/image";
import { CORRECTION_STEPS, IMAGES, QUALITY_DIMENSIONS } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow } from "./ui";

export function QualityCorrectionsSection() {
  return (
    <section className="bg-[#FBF9F5] px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="flex flex-col gap-[24px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15.3px] pt-[6.11px]">
            <FdEyebrow>Data quality and corrections</FdEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Accuracy, consistency and\ntimeliness must be evaluated\nseparately"}
            </h2>
          </div>

          <p className="pb-[0.69px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Passing one quality rule doesn't make a value correct. Each\ndimension is checked and named on its own."
            }
          </p>
        </div>

        <div className="grid gap-[24px] pt-[32px] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="relative h-[280px] w-full overflow-hidden rounded-[18px] sm:h-[300px]">
            <Image
              src={`${IMAGES}/quality-tools.webp`}
              alt="Hand tools laid out neatly on a wooden surface"
              fill
              sizes="(min-width: 1024px) 529px, 100vw"
              className="object-cover"
            />
            <span
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(30, 18, 38, 0) 50%, rgba(30, 18, 38, 0.85) 100%)",
              }}
            />
            <p className="absolute bottom-[22px] left-[22px] text-[18px] font-semibold leading-[1.6] text-white">
              Different checks, different tools.
            </p>
          </div>

          <div className="grid gap-[14px] sm:grid-cols-2">
            {QUALITY_DIMENSIONS.map((dim) => (
              <div
                key={dim.title}
                className="flex min-h-[143px] flex-col gap-[1.6px] rounded-[16px] border border-[#E7E1E9] bg-white px-[22px] pt-[22px] pb-[24px]"
              >
                <div className="flex items-center gap-[10px] pb-[6.69px]">
                  <span aria-hidden className="h-[10px] w-[10px] shrink-0 rounded-[3px] bg-[#B4965A]" />
                  <h3 className="text-[18px] font-bold leading-[1.6] text-[#34243D]">{dim.title}</h3>
                </div>
                <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                  {dim.line1}
                  <br className="hidden sm:inline" /> {dim.line2}
                </p>
              </div>
            ))}
          </div>
        </div>

        <ol className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {CORRECTION_STEPS.map((item, idx) => (
            <li
              key={item.step}
              className="relative flex flex-col gap-[3px] rounded-[16px] bg-[#34243D] p-[20px]"
            >
              {idx > 0 ? (
                <span
                  aria-hidden
                  className="absolute -left-[14px] top-[77.32px] hidden h-[2px] w-[14px] bg-[#B4965A] lg:block"
                />
              ) : null}

              <div className="pb-[6px]">
                <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[15px] bg-[#B4965A] text-[13px] font-extrabold leading-[1.6] text-[#150C1B]">
                  {item.step}
                </span>
              </div>
              <strong className="pt-[1px] text-[16.5px] font-bold leading-[1.6] text-white">
                {item.title}
              </strong>
              <p className="text-[14px] font-normal leading-[22.4px] text-white/78 lg:whitespace-pre-line">
                {item.description}
              </p>
            </li>
          ))}
        </ol>

        <p className="flex items-start gap-[8px] pt-[4px] text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
          <FdIcon name="info" className="mt-[3px] h-[16px] w-[16px] shrink-0 text-[#7A6230]" />
          <span>
            A proposed correction process, not a claim of an implemented service. Corrections never silently overwrite published results.
          </span>
        </p>
      </FdContainer>
    </section>
  );
}
