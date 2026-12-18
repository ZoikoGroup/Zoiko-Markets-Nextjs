import Link from "next/link";
import { AUDIENCE_NAV_ITEMS } from "./data";
import { FdIcon } from "./icons";
import { FdContainer, FdEyebrow } from "./ui";

export function AudienceNavSection() {
  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <FdContainer className="flex flex-col gap-[56px]">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-col gap-[15.3px] pt-[6.11px]">
            <FdEyebrow>What is financial data?</FdEyebrow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
              {"Source records and\nstructured observations,\nwith their context"}
            </h2>
          </div>

          <p className="max-w-[560px] text-[17px] font-normal leading-[1.6] text-[#6B6372] sm:text-[18px] lg:whitespace-pre-line">
            {
              "Financial data includes source records and structured\nobservations, along with their identifiers, definitions, temporal\ncontext and usage rights. Pick your role to jump to what matters\nmost."
            }
          </p>
        </div>

        <div className="grid gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE_NAV_ITEMS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex min-h-[93.98px] items-center gap-[16px] rounded-[16px] border border-[#E7E1E9] bg-white p-[20px] transition-shadow hover:border-[#DDD3E3] hover:shadow-[0_14px_30px_-22px_rgba(52,36,61,0.35)]"
            >
              <span className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#34243D] text-[#D7C08F]">
                <FdIcon name={item.icon} className="h-[24px] w-[24px]" />
              </span>
              <span className="min-w-0">
                <strong className="block text-[16.5px] font-bold leading-[1.6] text-[#1D1722] group-hover:text-[#34243D]">
                  {item.title}
                </strong>
                <span className="block text-[14px] font-normal leading-[22.4px] text-[#6B6372]">
                  {item.subtitle}
                </span>
              </span>
            </Link>
          ))}
        </div>
      </FdContainer>
    </section>
  );
}
