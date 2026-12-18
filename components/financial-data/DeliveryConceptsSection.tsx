import Image from "next/image";
import { DELIVERY_PATTERNS, IMAGES } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow, StatusPill } from "./ui";

export function DeliveryConceptsSection() {
  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="flex flex-col gap-[24px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15.15px] pt-[6.1px]">
            <FdEyebrow>Delivery and integration</FdEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Three delivery patterns,\nshown as concepts only"}
            </h2>
          </div>

          <p className="pb-[0.59px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "None of these is available. There are no credentials to request and\nnothing to connect; they're here to explain how governed delivery\ncould work."
            }
          </p>
        </div>

        <div className="grid gap-[18px] pt-[32px] md:grid-cols-3">
          {DELIVERY_PATTERNS.map((pattern) => (
            <article
              key={pattern.title}
              className="flex flex-col gap-[8px] rounded-[18px] border border-dashed border-[#DDD3E3] px-[26px] pt-[26px] pb-[50px]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(150deg, rgba(247, 243, 248, 1) 0px, rgba(247, 243, 248, 1) 8px, rgba(255, 255, 255, 1) 8px, rgba(255, 255, 255, 1) 16px)",
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] border border-[#E7E1E9] bg-white text-[#34243D]">
                  <FdIcon name={pattern.icon} className="h-[22px] w-[22px]" />
                </span>
                <StatusPill label="Concept only" variant="neutral" />
              </div>

              <h3 className="pt-[10px] text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                {pattern.title}
              </h3>

              <p className="text-[15px] font-normal leading-[24px] text-[#4B4452] lg:whitespace-pre-line">
                {pattern.description}
              </p>
            </article>
          ))}
        </div>

        <div className="relative flex h-[220px] w-full items-center overflow-hidden rounded-[18px] px-7 sm:px-[40px]">
          <Image
            src={`${IMAGES}/delivery-banner.webp`}
            alt="City lights reflected across dark water at night"
            fill
            sizes="(min-width: 1200px) 1200px, 100vw"
            className="object-cover"
          />
          <span
            aria-hidden
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgba(30, 18, 38, 0.9) 0%, rgba(30, 18, 38, 0.2) 100%)",
            }}
          />
          <p className="relative max-w-[640px] text-[20px] font-semibold leading-[1.35] text-white sm:text-[24px] lg:whitespace-pre-line">
            {
              "Whichever route data takes, its source, version\nand rights should arrive with it."
            }
          </p>
        </div>
      </FdContainer>
    </section>
  );
}
