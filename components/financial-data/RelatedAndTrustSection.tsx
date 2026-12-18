import Image from "next/image";
import Link from "next/link";
import { EDITORIAL_TRUST_FIELDS, FD_RELATED_AREAS, IMAGES } from "./data";
import { FdContainer, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

export function RelatedAndTrustSection() {
  return (
    <>
      <section className="bg-white px-5 pt-[96px] pb-[72px] sm:px-8 xl:px-[80px]">
        <FdContainer className="flex flex-col gap-[28px]">
          <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Related focus areas
          </h2>

          <div className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
            {FD_RELATED_AREAS.map((area) => {
              const inner = (
                <>
                  <div className="relative h-[150px] w-full overflow-hidden">
                    <Image
                      src={area.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 288px, (min-width: 640px) 45vw, 100vw"
                      className={cn(
                        "object-cover transition-transform duration-500",
                        area.inPrep ? "opacity-75" : "group-hover:scale-105"
                      )}
                    />
                    {area.inPrep ? <span aria-hidden className="absolute inset-0 bg-white/30" /> : null}
                  </div>

                  <div className="flex flex-col px-[20px] pt-[14px] pb-[20px]">
                    <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                      {area.eyebrow}
                    </span>
                    <strong
                      className={cn(
                        "mt-[2px] text-[17px] font-bold leading-[1.6]",
                        area.inPrep ? "text-[#6B6372]" : "text-[#1D1722]"
                      )}
                    >
                      {area.title}
                    </strong>
                    <p
                      className={cn(
                        "mt-[6px] leading-[1.6] text-[#6B6372] lg:whitespace-pre-line",
                        area.inPrep ? "text-[13.5px] italic" : "text-[14px] leading-[22.4px]"
                      )}
                    >
                      {area.description}
                    </p>
                  </div>
                </>
              );

              if (!area.href) {
                return (
                  <div
                    key={area.title}
                    className="flex min-h-[285.36px] flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
                  >
                    {inner}
                  </div>
                );
              }

              return (
                <Link
                  key={area.title}
                  href={area.href}
                  className="group flex min-h-[285.36px] flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-shadow hover:shadow-[0_16px_36px_-24px_rgba(52,36,61,0.35)]"
                >
                  {inner}
                </Link>
              );
            })}
          </div>
        </FdContainer>
      </section>

      <section className="border-t border-[#E7E1E9] bg-[#FBF9F5] px-5 py-[72px] sm:px-8 xl:px-[80px]">
        <FdContainer className="flex flex-col items-center gap-[48px] lg:flex-row">
          <div className="relative h-[240px] w-[240px] shrink-0 overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[280px]">
            <Image
              src={`${IMAGES}/trust-desk.webp`}
              alt="Hands typing on a laptop beside a cup of coffee and flowers"
              fill
              sizes="280px"
              className="object-cover"
            />
          </div>

          <div className="flex w-full flex-1 flex-col gap-[16px]">
            <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
              Editorial trust
            </h2>

            <dl className="flex flex-col gap-[12px] pt-[4px] lg:flex-row">
              {EDITORIAL_TRUST_FIELDS.map((field) => (
                <div
                  key={field.term}
                  className={cn(
                    "flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px]",
                    field.colClass,
                    field.padClass
                  )}
                >
                  <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                    {field.term}
                  </dt>
                  <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722] lg:whitespace-pre-line">
                    {field.isPill ? (
                      <StatusPill label={field.value} variant="neutral" className="px-[10px]" />
                    ) : (
                      field.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="text-[14.5px] leading-[23.19px] text-[#6B6372] lg:whitespace-pre-line">
              <strong className="font-bold text-[#1D1722]">Sources:</strong>{" "}
              {
                "Zoiko Markets homepage and About page (strategic mandate, Talvrin concept). All data examples on this page are\nsynthetic."
              }
            </p>
          </div>
        </FdContainer>
      </section>
    </>
  );
}
