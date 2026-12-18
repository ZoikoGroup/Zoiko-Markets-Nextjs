import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "./data";
import { RdIcon } from "./icons";
import { RdEyebrow, StatusPill } from "./ui";

export function TalvrinSection() {
  return (
    <section className="bg-white px-5 py-[112px] sm:px-8 xl:px-[80px]">
      <article className="mx-auto grid w-full max-w-[1280px] overflow-hidden rounded-[28px] border border-[#E7E1E9] bg-[#F7F3F8] lg:min-h-[560.77px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="relative min-h-[300px] w-full lg:h-[558.77px]">
          <Image
            src={`${IMAGES}/talvrin-city.webp`}
            alt="City lights at night seen from a hillside"
            fill
            sizes="(min-width: 1024px) 704px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-center gap-[16px] p-7 sm:px-[48px] sm:py-[52px]">
          <RdEyebrow size="lg">Talvrin</RdEyebrow>

          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px] lg:whitespace-pre-line">
            {"The confirmed flagship,\nclearly bounded"}
          </h2>

          <p className="text-[16.5px] font-normal leading-[1.6] text-[#4B4452] lg:whitespace-pre-line">
            {
              "Talvrin is the confirmed flagship trading name within Zoiko\nMarkets, an evidence-linked market intelligence concept\nbeing developed. It shares the principles on this page; that\ndoesn't mean it shares any live features."
            }
          </p>

          <div className="flex flex-col gap-[9.6px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] py-[14px]">
            <StatusPill label="Being developed" variant="blue" />
            <p className="text-[14.5px] font-normal leading-[23.2px] text-[#4B4452] lg:whitespace-pre-line">
              {"Not a separate subsidiary. No research service, coverage or\nlaunch is implied."}
            </p>
          </div>

          <div className="pt-[8px]">
            <Link
              href="/portfolio/talvrin"
              className="inline-flex items-center gap-[8px] border-b-2 border-[#B4965A] pb-[4px] text-[16px] font-semibold leading-[1.6] text-[#34243D] transition-colors hover:text-[#7A6230]"
            >
              <span>Read about Talvrin</span>
              <RdIcon name="arrowRight" className="h-[18px] w-[18px]" />
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
