import Image from "next/image";
import { IMAGES, LEDGER_FIELDS } from "./data";
import { RdContainer, StatusPill } from "./ui";
import { cn } from "@/lib/utils";

export function PublicationLedgerSection() {
  return (
    <section className="border-t border-[#E7E1E9] bg-[#FBF9F5] px-5 py-[72px] sm:px-8 xl:px-[80px]">
      <RdContainer className="flex flex-col items-center gap-[48px] lg:flex-row">
        <div className="relative h-[240px] w-[240px] shrink-0 overflow-hidden rounded-[18px] sm:h-[280px] sm:w-[280px]">
          <Image
            src={`${IMAGES}/ledger-desk.webp`}
            alt="A laptop on a bright desk beside white flowers"
            fill
            sizes="280px"
            className="object-cover"
          />
        </div>

        <div className="flex w-full flex-1 flex-col gap-[16px]">
          <h2 className="text-[30px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722]">
            Publication ledger
          </h2>

          <dl className="grid gap-[12px] pt-[4px] sm:grid-cols-2 lg:grid-cols-4">
            {LEDGER_FIELDS.map((field) => (
              <div
                key={field.term}
                className={cn(
                  "flex flex-col gap-[4px] rounded-[12px] border border-[#E7E1E9] bg-white px-[16px] pt-[14px]",
                  field.isPill ? "pb-[33.75px]" : "pb-[14px] lg:pb-[38px]"
                )}
              >
                <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#6B6372]">
                  {field.term}
                </dt>
                <dd className="text-[15px] font-medium leading-[1.6] text-[#1D1722] lg:whitespace-pre-line">
                  {field.isPill ? (
                    <StatusPill label={field.value} variant="neutral" />
                  ) : (
                    field.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <p className="text-[14.5px] leading-[23.19px] text-[#6B6372]">
            <strong className="font-bold text-[#1D1722]">Evidence provenance:</strong>{" "}
            zoikomarkets.com and zoikomarkets.com/about-us (mandate, holding-company boundaries, Talvrin).
            <br />
            All examples on this page are synthetic.
          </p>
        </div>
      </RdContainer>
    </section>
  );
}
