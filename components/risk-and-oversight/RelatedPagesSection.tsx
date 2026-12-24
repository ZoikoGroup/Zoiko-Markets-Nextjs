import Image from "next/image";
import Link from "next/link";
import { RELATED_PAGES } from "./data";

export function RelatedPagesSection() {
  return (
    <section
      aria-labelledby="rel-h"
      className="mx-auto flex w-full max-w-[1280px] flex-col gap-[28px] px-[20px] pt-[96px] pb-[72px] lg:px-[40px] lg:pt-[208px]"
    >
      <h2
        id="rel-h"
        className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
      >
        Related governance pages
      </h2>

      <ul className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-5">
        {RELATED_PAGES.map((page) => {
          const body = (
            <>
              <div className="relative h-[150px] w-full overflow-hidden">
                <Image
                  src={page.image}
                  alt={page.titleLines.join(" ")}
                  fill
                  sizes="(max-width: 1024px) 100vw, 230px"
                  className={`object-cover ${page.inPreparation ? "opacity-75" : ""}`}
                />
                {page.inPreparation && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-white/70"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col gap-[3px] px-[20px] pt-[14px] pb-[20px]">
                <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                  {page.eyebrow}
                </span>

                <strong
                  className={`text-[17px] font-bold leading-[1.6] ${
                    page.inPreparation ? "text-[#6B6372]" : "text-[#1D1722]"
                  }`}
                >
                  {page.titleLines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </strong>

                <span
                  className={`text-[14px] leading-[22.4px] text-[#6B6372] ${
                    page.inPreparation ? "text-[13.5px] italic" : ""
                  }`}
                >
                  {page.descLines.map((line, i) => (
                    <span key={line}>
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </span>
              </div>
            </>
          );

          return (
            <li key={page.eyebrow + page.titleLines[0]} className="flex">
              {page.href ? (
                <Link
                  href={page.href}
                  className="flex min-h-[316.55px] w-full flex-col overflow-hidden rounded-[16px] border border-[#E7E1E9] bg-white transition-colors hover:border-[#B4965A]"
                >
                  {body}
                </Link>
              ) : (
                <div className="flex min-h-[316.55px] w-full flex-col overflow-hidden rounded-[16px] border border-dashed border-[#DDD3E3] bg-[#FBF9F5]">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
