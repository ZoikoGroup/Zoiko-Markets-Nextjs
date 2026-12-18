import Image from "next/image";
import Link from "next/link";
import { RELATED_DESTINATIONS } from "./data";
import { RdContainer } from "./ui";
import { cn } from "@/lib/utils";

export function RelatedSection() {
  return (
    <section className="bg-white px-5 pt-[96px] pb-[72px] sm:px-8 xl:px-[80px]">
      <RdContainer className="flex flex-col gap-[28px]">
        <h2 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
          Related destinations
        </h2>

        <div className="grid gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_DESTINATIONS.map((dest) => {
            const cardInner = (
              <>
                <div className="relative h-[150px] w-full overflow-hidden">
                  <Image
                    src={dest.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 288px, (min-width: 640px) 45vw, 100vw"
                    className={cn(
                      "object-cover transition-transform duration-500",
                      dest.inPrep ? "opacity-75" : "group-hover:scale-105"
                    )}
                  />
                  {dest.inPrep ? (
                    <span aria-hidden className="absolute inset-0 bg-white/30" />
                  ) : null}
                </div>

                <div className="flex flex-col px-[20px] pt-[14px] pb-[20px]">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                    {dest.eyebrow}
                  </span>
                  <strong
                    className={cn(
                      "mt-[2px] text-[17px] font-bold leading-[1.6]",
                      dest.inPrep ? "text-[#6B6372]" : "text-[#1D1722]"
                    )}
                  >
                    {dest.title}
                  </strong>
                  <p
                    className={cn(
                      "mt-[6px] leading-[1.6] text-[#6B6372] lg:whitespace-pre-line",
                      dest.inPrep ? "text-[13.5px] italic" : "text-[14px] leading-[22.4px]"
                    )}
                  >
                    {dest.description}
                  </p>
                </div>
              </>
            );

            if (!dest.href) {
              return (
                <div
                  key={dest.title}
                  className="flex min-h-[285.36px] flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]"
                >
                  {cardInner}
                </div>
              );
            }

            return (
              <Link
                key={dest.title}
                href={dest.href}
                className="group flex min-h-[285.36px] flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-shadow hover:shadow-[0_16px_36px_-24px_rgba(52,36,61,0.35)]"
              >
                {cardInner}
              </Link>
            );
          })}
        </div>
      </RdContainer>
    </section>
  );
}
