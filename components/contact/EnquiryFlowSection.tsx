"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  CONTACT_ASSETS,
  ENQUIRY_CATEGORIES,
  FORM_STEPS,
} from "./data";
import {
  EyebrowRow,
  HollowStatePill,
  PageContainer,
  SvgIcon,
} from "./ui";

const FIELD_STRIPE_BG = {
  backgroundImage:
    "repeating-linear-gradient(110deg, #FBF9F5 0px, #FBF9F5 8px, #F3EFE8 8px, #F3EFE8 16px)",
};

export function EnquiryWorkflowSection({
  scopeBand,
}: {
  scopeBand: ReactNode;
}) {
  const [selectedId, setSelectedId] = useState<string>(ENQUIRY_CATEGORIES[0].id);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (!hash) return;
      const match = ENQUIRY_CATEGORIES.find(
        (cat) => cat.anchorId === hash || cat.id === hash
      );
      if (match) {
        setSelectedId(match.id);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const activeCategory =
    ENQUIRY_CATEGORIES.find((cat) => cat.id === selectedId) ??
    ENQUIRY_CATEGORIES[0];

  return (
    <>
      {/* CON-04/05 ROUTER + CON-08..13 BRIEFINGS */}
      <section
        id="enquiry-router"
        aria-labelledby="rt-h"
        className="bg-[#FBF9F5] py-[112px]"
      >
        <PageContainer>
          <div className="flex flex-col items-center gap-[22px]">
            <div className="flex flex-col items-center gap-[15px] pt-[6px]">
              <EyebrowRow centered>Step 1</EyebrowRow>
              <h2
                id="rt-h"
                className="text-center text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
              >
                What’s your enquiry about?
              </h2>
              <p className="max-w-[720px] pt-[2px] text-center text-[18px] leading-[1.6] text-[#6B6372]">
                Pick the closest match. You’ll see who it’s for, what to include
                and the right next step.
              </p>
            </div>

            <fieldset className="w-full pt-[34px]">
              <legend className="sr-only">Enquiry category</legend>
              <div className="grid w-full grid-cols-1 gap-[12px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                {ENQUIRY_CATEGORIES.map((category) => {
                  const isSelected = category.id === activeCategory.id;
                  const iconFilterClass = category.isLightIconByDefault
                    ? isSelected
                      ? ""
                      : "brightness-[0.22]"
                    : isSelected
                      ? "brightness-0 invert sepia-[0.35] saturate-[1.5]"
                      : "";

                  return (
                    <label
                      key={category.id}
                      id={category.anchorId}
                      onClick={() => setSelectedId(category.id)}
                      className={cn(
                        "relative flex cursor-pointer flex-col overflow-hidden rounded-[18px] bg-white transition",
                        isSelected
                          ? "border-2 border-[#34243D] shadow-[0_10px_30px_-18px_rgba(52,36,61,0.35),0_0_0_4px_rgba(52,36,61,0.10)]"
                          : "border-2 border-[#E7E1E9] hover:border-[#C9BDD1]"
                      )}
                    >
                      <input
                        type="radio"
                        name="enquiry-category"
                        value={category.id}
                        checked={isSelected}
                        onChange={() => setSelectedId(category.id)}
                        className="sr-only"
                      />

                      <div className="relative h-[120px] w-full overflow-hidden">
                        <Image
                          src={category.cardImage}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 190px"
                          className="object-cover"
                        />
                        {isSelected ? (
                          <span
                            aria-hidden="true"
                            className="absolute right-[12px] top-[12px] flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-[#B4965A] bg-[#B4965A]"
                          >
                            <SvgIcon
                              src={CONTACT_ASSETS.categoryCheck}
                              size={13}
                            />
                          </span>
                        ) : (
                          <span
                            aria-hidden="true"
                            className="absolute right-[12px] top-[12px] h-[22px] w-[22px] rounded-full border-2 border-[#DDD3E3] bg-white/90"
                          />
                        )}
                      </div>

                      <div className="flex min-h-[104.25px] flex-col gap-[8px] p-[14px]">
                        <span
                          className={cn(
                            "flex h-[32px] w-[32px] items-center justify-center rounded-[10px]",
                            isSelected ? "bg-[#34243D]" : "bg-[#F7F3F8]"
                          )}
                        >
                          <SvgIcon
                            src={category.icon}
                            size={18}
                            className={iconFilterClass}
                          />
                        </span>
                        <span className="whitespace-pre-line text-[14.5px] font-bold leading-[1.25] text-[#1D1722]">
                          {category.cardTitle}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <article
              id="b-corp"
              aria-labelledby="bc-h"
              className="grid w-full grid-cols-1 overflow-hidden rounded-[26px] border border-[#E7E1E9] bg-white shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] lg:grid-cols-[0.85fr_1.15fr]"
            >
              <div className="relative min-h-[280px] w-full lg:min-h-[410.78px]">
                <Image
                  src={activeCategory.briefingImage}
                  alt={activeCategory.briefingImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 510px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center gap-[11px] p-[28px] sm:p-[40px]">
                <p className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.12em] text-[#7A6230]">
                  {activeCategory.eyebrow}
                </p>
                <h3
                  id="bc-h"
                  className="text-[26px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722] sm:text-[30px]"
                >
                  {activeCategory.heading}
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#4B4452]">
                  {activeCategory.description}
                </p>

                <div className="grid grid-cols-1 gap-[12px] pt-[5px] sm:grid-cols-2">
                  <div className="flex flex-col gap-[8px] rounded-[14px] bg-[#FBF9F5] p-[16px]">
                    <strong className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#34243D]">
                      Include
                    </strong>
                    <ul className="flex flex-col gap-[4px]">
                      {activeCategory.include.map((item) => (
                        <li
                          key={item}
                          className="relative pl-[16px] text-[14.5px] leading-[23.2px] text-[#1D1722]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-0 text-[14.5px] font-bold text-[#34243D]"
                          >
                            +
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-[8px] rounded-[14px] bg-[#FDF6E7] p-[16px]">
                    <strong className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A6230]">
                      Don’t send
                    </strong>
                    <ul className="flex flex-col gap-[4px]">
                      {activeCategory.dontSend.map((item) => (
                        <li
                          key={item}
                          className="relative pl-[16px] text-[14.5px] leading-[23.2px] text-[#1D1722]"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-0 text-[14.5px] font-bold text-[#7A6230]"
                          >
                            ×
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-[14px] pt-[7px]">
                  <HollowStatePill label={activeCategory.statusLabel} />
                  <Link
                    href={activeCategory.linkHref}
                    className="inline-flex items-center gap-[6px] text-[15px] font-semibold leading-[1.6] text-[#34243D] transition hover:text-[#7A6230]"
                  >
                    <span>{activeCategory.linkLabel}</span>
                    <SvgIcon src={CONTACT_ASSETS.briefingArrow} size={16} />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </PageContainer>
      </section>

      {/* CON-07 SCOPE */}
      {scopeBand}

      {/* CON-14..17 GATED FORM */}
      <section
        id="business-enquiry"
        aria-labelledby="eq-h"
        className="bg-white pt-[112px]"
      >
        <PageContainer>
          <div className="grid grid-cols-1 items-start gap-[40px] lg:grid-cols-[0.85fr_1.15fr] lg:gap-[56px]">
            <div className="flex flex-col gap-[13px] pt-[6px]">
              <EyebrowRow>Step 2</EyebrowRow>
              <h2
                id="eq-h"
                className="pt-[2px] text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]"
              >
                Send a business enquiry
              </h2>
              <p className="pt-[2px] text-[18px] leading-[1.6] text-[#6B6372]">
                This is how the form will work once it opens. It’s switched off
                until a staffed, secure, privacy-reviewed intake is in place.
              </p>

              <div className="relative mt-[11px] h-[220px] w-full overflow-hidden rounded-[22px]">
                <Image
                  src={CONTACT_ASSETS.enquiryDesk}
                  alt="A laptop, glasses, a phone and coffee on a white desk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 446px"
                  className="object-cover"
                />
              </div>

              <ol className="flex flex-col gap-[10px] pt-[5px]">
                {FORM_STEPS.map((item) => (
                  <li key={item.step} className="flex items-start gap-[14px]">
                    <span className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#34243D] text-[14px] font-bold text-[#E9DBB9]">
                      {item.step}
                    </span>
                    <div className="flex flex-col">
                      <strong className="text-[15.5px] font-bold leading-[1.6] text-[#1D1722]">
                        {item.title}
                      </strong>
                      <span className="text-[14px] leading-[22.4px] text-[#4B4452]">
                        {item.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>

              <p className="pt-[2px] text-[13.5px] italic leading-[1.6] text-[#6B6372]">
                No response time is promised until one is approved.
              </p>
            </div>

            <form
              aria-labelledby="eq-gate-title"
              className="flex flex-col gap-[22px] rounded-[26px] border border-[#E7E1E9] bg-white p-[24px] shadow-[0_24px_60px_-28px_rgba(52,36,61,0.35)] sm:p-[32px]"
            >
              <div
                id="eq-gate"
                className="flex items-start gap-[12px] rounded-[14px] bg-[#34243D] px-[16px] py-[14px]"
              >
                <span className="mt-[2px] shrink-0">
                  <SvgIcon src={CONTACT_ASSETS.gateLock} size={20} />
                </span>
                <div className="flex flex-col gap-[2px]">
                  <strong
                    id="eq-gate-title"
                    className="text-[15.5px] font-bold leading-[1.6] text-white"
                  >
                    Not yet accepting enquiries
                  </strong>
                  <span className="text-[14px] leading-[22.4px] text-white/82">
                    The form is shown so you know what to expect. Its fields are
                    switched off and nothing can be sent.
                  </span>
                </div>
              </div>

              <fieldset disabled className="flex flex-col gap-[15px]">
                <legend className="sr-only">Disabled enquiry fields</legend>

                <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                  <div className="flex flex-col gap-[6px]">
                    <label
                      htmlFor="f-name"
                      className="flex items-baseline gap-[6px]"
                    >
                      <span className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                        Full name
                      </span>
                      <span className="text-[12px] font-medium text-[#6B6372]">
                        Required
                      </span>
                    </label>
                    <input
                      id="f-name"
                      type="text"
                      disabled
                      readOnly
                      aria-required="true"
                      style={FIELD_STRIPE_BG}
                      className="h-[50px] w-full cursor-not-allowed rounded-[12px] border border-[#E7E1E9] px-[16px] text-[15px] text-[#1D1722]"
                    />
                  </div>

                  <div className="flex flex-col gap-[6px]">
                    <label
                      htmlFor="f-email"
                      className="flex items-baseline gap-[6px]"
                    >
                      <span className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                        Work email
                      </span>
                      <span className="text-[12px] font-medium text-[#6B6372]">
                        Required
                      </span>
                    </label>
                    <input
                      id="f-email"
                      type="email"
                      disabled
                      readOnly
                      aria-required="true"
                      style={FIELD_STRIPE_BG}
                      className="h-[50px] w-full cursor-not-allowed rounded-[12px] border border-[#E7E1E9] px-[16px] text-[15px] text-[#1D1722]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                  <div className="flex flex-col gap-[6px]">
                    <label
                      htmlFor="f-org"
                      className="flex items-baseline gap-[6px]"
                    >
                      <span className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                        Organization
                      </span>
                      <span className="text-[12px] font-medium text-[#6B6372]">
                        Required
                      </span>
                    </label>
                    <input
                      id="f-org"
                      type="text"
                      disabled
                      readOnly
                      aria-required="true"
                      style={FIELD_STRIPE_BG}
                      className="h-[50px] w-full cursor-not-allowed rounded-[12px] border border-[#E7E1E9] px-[16px] text-[15px] text-[#1D1722]"
                    />
                  </div>

                  <div className="flex flex-col gap-[6px]">
                    <label
                      htmlFor="f-cat"
                      className="flex items-baseline gap-[6px]"
                    >
                      <span className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                        Enquiry type
                      </span>
                      <span className="text-[12px] font-medium text-[#6B6372]">
                        Required
                      </span>
                    </label>
                    <select
                      id="f-cat"
                      disabled
                      value={activeCategory.id}
                      onChange={() => {}}
                      style={FIELD_STRIPE_BG}
                      className="h-[49px] w-full cursor-not-allowed appearance-none rounded-[12px] border border-[#E7E1E9] px-[18px] text-[15px] text-[#1D1722] opacity-70"
                    >
                      {ENQUIRY_CATEGORIES.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.selectLabel}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="f-msg"
                    className="flex items-baseline gap-[6px]"
                  >
                    <span className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
                      Summary
                    </span>
                    <span className="text-[12px] font-medium text-[#6B6372]">
                      Required
                    </span>
                  </label>
                  <p
                    id="f-msg-hint"
                    className="text-[13px] leading-[1.6] text-[#6B6372]"
                  >
                    Keep it high-level. Up to 1,000 characters.
                  </p>
                  <textarea
                    id="f-msg"
                    disabled
                    readOnly
                    aria-describedby="f-msg-hint"
                    style={FIELD_STRIPE_BG}
                    className="h-[146px] w-full cursor-not-allowed resize-none rounded-[12px] border border-[#E7E1E9] p-[16px] text-[15px] text-[#1D1722]"
                  />
                </div>
              </fieldset>

              <div
                id="f-caution"
                className="flex items-start gap-[10px] rounded-[12px] border border-[#E9DBB9] bg-[#FDF6E7] px-[15px] py-[13px]"
              >
                <span className="mt-[2px] shrink-0">
                  <SvgIcon src={CONTACT_ASSETS.cautionWarning} size={18} />
                </span>
                <p className="text-[13.5px] leading-[1.6] text-[#1D1722]">
                  Do not include passwords, account numbers, financial
                  credentials, personal financial records or confidential deal
                  documents. There are no file uploads.
                </p>
              </div>

              <p className="text-[13.5px] leading-[1.6] text-[#6B6372]">
                Your details would be used only to handle this enquiry, as
                described in the Privacy Notice (not yet published).
              </p>

              <label className="flex cursor-not-allowed items-start gap-[10px]">
                <input
                  type="checkbox"
                  disabled
                  checked={false}
                  onChange={() => {}}
                  className="mt-[3px] h-[20px] w-[20px] shrink-0 rounded-[2.5px] border border-[#D0D0D0] bg-[#F8F8F8]"
                />
                <span className="text-[14px] leading-[22.4px] text-[#4B4452]">
                  Optional: send me occasional company updates. This is separate
                  from your enquiry and starts unticked.
                </span>
              </label>

              <div>
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center justify-center gap-[10px] rounded-full bg-[#34243D] px-[28px] py-[18px] text-[16.5px] font-semibold leading-[1.2] text-white opacity-45"
                >
                  <span>Send a business enquiry</span>
                  <SvgIcon src={CONTACT_ASSETS.submitArrow} size={18} />
                </button>
              </div>
            </form>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
