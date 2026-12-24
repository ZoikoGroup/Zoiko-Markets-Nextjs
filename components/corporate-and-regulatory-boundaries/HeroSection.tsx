import Image from "next/image";
import Link from "next/link";
import { QUICK_ANSWERS } from "./data";
import {
  ArrowDownIcon,
  HeroBannerInfoIcon,
  HeroSplitBadgeIcon,
} from "./icons";

export function HeroSection() {
  return (
    <section
      aria-labelledby="cbh-h"
      className="bg-gradient-to-b from-[#FBF9F5] to-[#FFFFFF] px-[20px] pt-[36px] pb-[64px] lg:px-[80px]"
    >
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-[32px] px-0 lg:px-[40px]">
        <div className="flex flex-col items-center gap-[40px] pb-[8px] lg:flex-row lg:gap-[56px]">
          {/* Left Copy Column */}
          <div className="flex w-full flex-col gap-[12px] pt-[6px] lg:w-[566px] lg:shrink-0">
            <p className="inline-flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="inline-block h-[2px] w-[28px] rounded-[2px] bg-[#B4965A]"
              />
              <span className="text-[13px] font-semibold uppercase leading-[1.6] tracking-[0.14em] text-[#7A6230]">
                Governance · 03
              </span>
            </p>

            <h1
              id="cbh-h"
              className="flex flex-col items-start pt-[4px] font-extrabold tracking-[-0.045em]"
            >
              <span className="text-[48px] leading-[1.02] text-[#150C1B] sm:text-[62px] xl:text-[74.9px] xl:leading-[73.38px]">
                Corporate &amp;
                <br />
                Regulatory
              </span>
              <span
                className="-mt-[4px] inline-block py-[8.5px] text-[48px] leading-[1.02] text-[#34243D] sm:text-[62px] xl:-mt-[8.94px] xl:text-[74.9px] xl:leading-[73.38px]"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(180, 150, 90, 0) 78%, rgba(180, 150, 90, 0.45) 78%)",
                }}
              >
                Boundaries
              </span>
            </h1>

            <p className="pt-[2.8px] text-[17.5px] font-medium leading-[1.55] text-[#1D1722] sm:text-[18.5px] xl:text-[19.5px] xl:leading-[30.22px]">
              <span className="xl:block xl:whitespace-nowrap">
                Zoiko Markets Inc. is a specialist markets holding company
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                within Zoiko Financial Group Inc. It owns, builds, governs
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                and scales markets-focused businesses. It is not itself a
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                brokerage, investment advisory, bank, exchange, custody or
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                trading-execution service.
              </span>
            </p>

            <p className="max-w-[544px] border-l-[3px] border-[#B4965A] pl-[14px] text-[16px] leading-[1.6] text-[#4B4452]">
              <span className="xl:block xl:whitespace-nowrap">
                A portfolio mandate is not a financial-services license. Each
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                operating business and activity must be described according to its
              </span>{" "}
              <span className="xl:block xl:whitespace-nowrap">
                own approved legal position.
              </span>
            </p>

            <div className="flex flex-col items-start gap-[14px] pt-[14px]">
              <a
                href="#hierarchy"
                className="inline-flex h-[56px] items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[28px] text-[16.5px] font-semibold leading-[1.2] text-white shadow-[0px_12px_28px_-14px_rgba(52,36,61,0.75)] transition-colors hover:bg-[#150C1B]"
              >
                <span>See how the companies relate</span>
                <ArrowDownIcon />
              </a>

              <Link
                href="/governance-overview"
                className="inline-flex h-[56px] items-center justify-center rounded-full border border-[#34243D] px-[28px] text-[16.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-[#F7F3F8]"
              >
                Understand our governance approach
              </Link>
            </div>
          </div>

          {/* Right Split Visual Column */}
          <figure className="flex w-full flex-col gap-[14px] lg:w-[578px] lg:shrink-0">
            <div className="relative h-[380px] w-full overflow-hidden rounded-[30px] shadow-[0px_24px_60px_-28px_rgba(52,36,61,0.35)] sm:h-[485.22px]">
              <Image
                src="/images/corporate-and-regulatory-boundaries/hero-split.webp"
                alt="Wooden mooring posts standing in calm water at dusk, with a city on the horizon"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 578px"
                className="object-cover"
              />
              {/* Grayscale right half */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{ clipPath: "inset(0 0 0 50%)" }}
              >
                <Image
                  src="/images/corporate-and-regulatory-boundaries/hero-split.webp"
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 578px"
                  className="object-cover grayscale brightness-95 contrast-105"
                />
              </div>
              {/* Bottom gradient overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(21, 12, 27, 0) 50%, rgba(21, 12, 27, 0.65) 100%)",
                }}
              />

              {/* Center gold split divider */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[4px] -translate-x-1/2 shadow-[0px_0px_0px_6px_rgba(215,192,143,0.22)]"
                style={{
                  background:
                    "linear-gradient(180deg, #E9DBB9 0%, #B4965A 100%)",
                }}
              >
                <span className="absolute top-1/2 left-1/2 flex h-[46px] w-[46px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#B4965A] shadow-[0px_8px_20px_0px_rgba(0,0,0,0.3)]">
                  <HeroSplitBadgeIcon />
                </span>
              </span>

              {/* Inside our role pill */}
              <div className="absolute bottom-[18px] left-[14px] flex flex-col gap-[1.9px] rounded-[14px] bg-white px-[14px] py-[12px] sm:left-[18px]">
                <b className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                  Inside our role
                </b>
                <span className="text-[12px] leading-[1.6] text-[#1D1722] sm:text-[13px]">
                  Own · Build · Govern · Scale
                </span>
              </div>

              {/* Outside our role pill */}
              <div className="absolute right-[14px] bottom-[18px] flex flex-col gap-[1.9px] rounded-[14px] bg-[#150C1B] px-[14px] py-[12px] sm:right-[18px]">
                <b className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#D7C08F]">
                  Outside our role
                </b>
                <span className="text-[12px] leading-[1.6] text-white/85 sm:text-[13px]">
                  Advise · Broker · Trade · Custody
                </span>
              </div>
            </div>

            <figcaption className="flex w-full items-start gap-[12px] rounded-[16px] bg-[#34243D] px-[16px] py-[14px]">
              <HeroBannerInfoIcon className="mt-[1px] shrink-0" />
              <span className="text-[14.5px] leading-[23.2px]">
                <strong className="font-bold text-white">In short:</strong>{" "}
                <span className="text-white/88">
                  a holding company, not a financial-services execution venue.
                </span>
                <br className="hidden sm:inline" />{" "}
                <span className="text-white/88">
                  Regulated activity needs an appropriately authorized entity.
                </span>
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Quick answers strip */}
        <nav
          aria-label="Common questions on this page"
          className="flex flex-wrap items-center gap-[10px] rounded-[20px] border border-[#E7E1E9] bg-white p-[14px] shadow-[0px_10px_30px_-18px_rgba(52,36,61,0.35)]"
        >
          <span className="px-[8px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
            Quick answers
          </span>
          {QUICK_ANSWERS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-[8px] rounded-full bg-[#F7F3F8] px-[16px] py-[10px] text-[14.5px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:bg-[#ECE8F6]"
            >
              <span>{item.label}</span>
              <span aria-hidden="true" className="text-[#7A6230]">
                ↓
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
