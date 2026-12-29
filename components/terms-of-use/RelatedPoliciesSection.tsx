import Link from "next/link";
import { RELATED_POLICIES } from "./data";
import { ShortArrowRightIcon } from "./icons";

export function RelatedPoliciesSection() {
  return (
    <section
      aria-labelledby="rel-h"
      className="border-t border-[#E7E1E9] bg-[#FBF9F5] px-[20px] pt-[63px] pb-[80px] lg:px-[80px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[20px] px-0 lg:px-[40px]">
        <h2
          id="rel-h"
          className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]"
        >
          Related policies
        </h2>

        <ul className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_POLICIES.map((item) => (
            <li key={item.title} className="flex">
              <Link
                href={item.href}
                className="group flex w-full flex-col gap-[3px] rounded-[16px] border border-[#E7E1E9] bg-white px-[18px] py-[20px] transition-colors hover:border-[#B4965A]"
              >
                <strong className="flex items-center justify-between text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
                  <span>{item.title}</span>
                  <ShortArrowRightIcon className="shrink-0 transition-transform group-hover:translate-x-[3px]" />
                </strong>

                <span className="text-[13.5px] leading-[1.6] text-[#6B6372]">
                  {item.descLines.map((line, i) => (
                    <span key={line} className="lg:whitespace-nowrap">
                      {i > 0 && <br />}
                      {line}
                    </span>
                  ))}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
