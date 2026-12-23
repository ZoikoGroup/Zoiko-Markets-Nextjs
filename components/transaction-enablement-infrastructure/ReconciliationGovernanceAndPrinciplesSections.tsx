import React from "react";
import Image from "next/image";
import {
  BOUNDARY_NOTES,
  NOT_DO_ROLES,
  RECONCILIATION_ROWS,
  SECURITY_PRINCIPLES,
} from "./data";
import {
  InfoCircleIcon,
  ReconciliationResultIcon,
  RedCrossBadgeIcon,
  SecurityPrincipleIcon,
} from "./icons";

export function TwoRecordsSection() {
  return (
    <section className="w-full bg-white py-[96px]">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-[48px] px-[20px] lg:grid-cols-12 lg:gap-[64px] lg:px-[60px]">
        <figure className="relative h-[380px] w-full overflow-hidden sm:h-[560px] lg:col-span-5">
          <Image
            src="/images/transaction-enablement-infrastructure/reconcile-photo.webp"
            alt="Several people checking the same large sheet of notes together"
            fill
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover"
          />
        </figure>

        <div className="flex flex-col gap-[17.2px] lg:col-span-7">
          <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-[#34243D] sm:text-[46px]">
            Two records, side by side
          </h2>
          <p className="text-[17px] font-normal leading-[28px] text-[#4E5854] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
            {
              "Reconciliation compares what was expected with what the source confirmed.\nFour results are possible."
            }
          </p>

          <ul className="border-t-[2px] border-[#34243D] pt-[12.8px]">
            {RECONCILIATION_ROWS.map((row) => (
              <li
                key={row.key}
                className="flex flex-wrap items-center justify-between gap-[16px] border-b border-[#D5D9D0] py-[17px]"
              >
                <div className="flex flex-1 items-center gap-[16px]">
                  <ReconciliationResultIcon resultKey={row.key} />
                  <div className="flex flex-col pl-[4px]">
                    <span className="text-[19px] font-semibold leading-[1.6] text-[#34243D]">
                      {row.title}
                    </span>
                    <span className="text-[16px] font-normal leading-[24px] text-[#4E5854]">
                      {row.description}
                    </span>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center rounded-[2px] border border-[#B4965A] bg-white px-[10px] py-[5px] text-[13px] font-semibold leading-[1.3] text-[#5E4A20]">
                  {row.statusLabel}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-start gap-[10px] pt-[0.8px]">
            <span className="mt-[2px] shrink-0">
              <InfoCircleIcon stroke="#4E5854" />
            </span>
            <p className="text-[15px] font-normal leading-[22.5px] text-[#4E5854]">
              Illustrative results only. No real records are shown.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatWeDoNotDoSection() {
  return (
    <section
      id="boundaries"
      className="flex w-full scroll-mt-[84px] flex-col bg-[#34243D] lg:flex-row"
    >
      <figure className="relative h-[420px] w-full shrink-0 overflow-hidden lg:min-h-[798.72px] lg:w-[45.7%]">
        <Image
          src="/images/transaction-enablement-infrastructure/not-do-building.webp"
          alt="A grand public building with a statue in front under a blue sky"
          fill
          sizes="(max-width: 1024px) 100vw, 658px"
          className="object-cover"
        />
      </figure>

      <div className="flex flex-1 flex-col justify-center gap-[17px] px-[20px] py-[64px] sm:px-[48px] lg:py-[82px] lg:pr-[60px] lg:pl-[64px]">
        <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px] sm:leading-[51.52px] sm:whitespace-pre-line">
          {"What Zoiko Markets\ndoes not do"}
        </h2>
        <p className="text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px]">
          Zoiko Markets is a holding company. It is not any of these:
        </p>

        <ul className="flex flex-wrap gap-[8px] pt-[9px]">
          {NOT_DO_ROLES.map((role) => (
            <li
              key={role}
              className="inline-flex h-[43.59px] items-center gap-[8px] bg-[#F7F8F3] px-[14px]"
            >
              <RedCrossBadgeIcon />
              <span className="text-[16px] font-semibold leading-[1.6] text-[#1F2925]">
                {role}
              </span>
            </li>
          ))}
        </ul>

        <dl className="pt-[9px]">
          {BOUNDARY_NOTES.map((note) => (
            <div
              key={note.title}
              className="flex flex-col gap-[1px] border-t border-[#6B577A] py-[15.5px]"
            >
              <dt className="text-[19px] font-semibold leading-[1.6] text-white">
                {note.title}
              </dt>
              <dd className="text-[17px] font-normal leading-[27.2px] text-[#E0DAE5] lg:whitespace-pre-line">
                {note.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ProtectedByDesignSection() {
  return (
    <section className="w-full bg-[#241729] pb-[80px]">
      <div className="relative h-[400px] w-full overflow-hidden sm:h-[560px]">
        <Image
          src="/images/transaction-enablement-infrastructure/protected-bg.webp"
          alt="Protected by design workspace view"
          fill
          sizes="100vw"
          className="object-cover object-[center_42%]"
        />

        <div className="relative z-10 w-full px-[20px] lg:px-[60px]">
          <div className="flex max-w-[600px] flex-col gap-[17.2px] bg-[#241729] px-[28px] py-[30px] sm:px-[40px] sm:pt-[35px] sm:pb-[40px]">
            <h2 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.022em] text-white sm:text-[46px]">
              Protected by design
            </h2>
            <p className="text-[17px] font-normal leading-[28px] text-[#D6D3DA] sm:text-[19px] sm:leading-[30.4px] sm:whitespace-pre-line">
              {
                "Six principles for security, privacy and recovery. They are\ndesign goals. We claim no certifications here."
              }
            </p>
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-[70px] w-full px-[20px] lg:px-[60px]">
        <ul className="grid grid-cols-1 items-start gap-px border border-[#5B4967] bg-[#5B4967] sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {SECURITY_PRINCIPLES.map((item) => (
            <li
              key={item.key}
              className={`flex flex-col bg-[#34243D] px-[20px] pt-[24px] ${
                item.key === "logging" ? "pb-[48.5px]" : "pb-[26px]"
              }`}
            >
              <SecurityPrincipleIcon itemKey={item.key} />
              <h3 className="pt-[16px] text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-white">
                {item.title}
              </h3>
              <p className="pt-[4px] text-[13px] font-normal leading-[20px] text-[#E0DAE5] lg:whitespace-pre-line xl:text-[15px] xl:leading-[22.5px]">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
