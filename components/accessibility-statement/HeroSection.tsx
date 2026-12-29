import Image from "next/image";
import Link from "next/link";
import { POLICY_TABS } from "./data";

export function HeroSection() {
  return (
    <section
      aria-labelledby="lgh-h"
      className="border-b border-[#E7E1E9] pt-[32px] pb-[56px]"
      style={{
        background: "linear-gradient(180deg, #FBF9F5 0%, #FFFFFF 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1280px] px-[20px] lg:px-[40px]">
        <div className="flex flex-col items-center gap-[40px] lg:flex-row lg:gap-[64px]">
          {/* Left Copy Column */}
          <div className="flex min-w-0 flex-1 flex-col items-start gap-[16px] pt-[6px]">
            <p className="inline-flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
              />
              <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
                Legal &amp; Trust
              </span>
            </p>

            <h1
              id="lgh-h"
              className="text-[44px] font-extrabold leading-none tracking-[-0.04em] text-[#150C1B] sm:text-[56px] lg:text-[68px]"
            >
              Accessibility
            </h1>

            <p className="max-w-[646px] pt-[1.5px] text-[18px] leading-[29.44px] text-[#1D1722] lg:text-[19px]">
              <span className="xl:block xl:whitespace-nowrap">
                We want everyone to be able to use our website. This statement
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                explains the standard we work to, what we’ve tested, what we know
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                isn’t perfect yet, and how to get help.
              </span>
            </p>

            <p className="flex flex-wrap gap-x-[28px] gap-y-[8px] pt-[6px] pb-[12px] text-[14px] leading-[22.4px]">
              <span>
                <span className="text-[#6B6372]">Effective </span>
                <strong className="font-semibold text-[#1D1722]">
                  29 December 2026
                </strong>
              </span>
              <span>
                <span className="text-[#6B6372]">Last updated </span>
                <strong className="font-semibold text-[#1D1722]">
                  29 December 2026
                </strong>
              </span>
              <span>
                <span className="text-[#6B6372]">Version </span>
                <strong className="font-semibold text-[#1D1722]">1.0</strong>
              </span>
            </p>

            <nav
              aria-label="Website policies"
              className="inline-flex flex-wrap items-center gap-[4px] rounded-full border border-[#E7E1E9] bg-white p-[4px]"
            >
              {POLICY_TABS.map((tab) => (
                <Link
                  key={tab.label}
                  href={tab.href}
                  aria-current={tab.active ? "page" : undefined}
                  className={`rounded-full px-[16px] py-[8px] text-[14px] font-semibold leading-[22.4px] transition-colors ${
                    tab.active
                      ? "bg-[#34243D] text-white"
                      : "text-[#4B4452] hover:bg-[#F7F3F8] hover:text-[#1D1722]"
                  }`}
                >
                  {tab.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Desk Photo */}
          <figure className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[24px] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)] sm:h-[285px] sm:w-[380px]">
            <Image
              src="/images/accessibility-statement/hero-desk.webp"
              alt="A tidy desk with a laptop, notebook and cup of coffee, seen from above"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 380px"
              className="object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
