import Link from "next/link";
import { FaqAccordion } from "./FaqAccordion";
import {
  DISCLOSURE_GUIDELINES,
  IN_BRIEF_ITEMS,
  OUT_OF_SCOPE_BULLETS,
  REPORT_BULLETS,
  UNDERLINE_LINK_CLASS,
} from "./data";
import { InBriefCheckIcon } from "./icons";

function SectionHeading({
  id,
  num,
  title,
}: {
  id: string;
  num: string;
  title: string;
}) {
  return (
    <h2 id={id} className="flex items-baseline gap-[14px]">
      <span className="inline-block w-[24px] shrink-0 text-[14px] font-bold leading-[1.15] tracking-[-0.04em] text-[#7A6230]">
        {num}
      </span>
      <span className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-[#150C1B] sm:text-[28px]">
        {title}
      </span>
    </h2>
  );
}

export function SecurityArticle() {
  return (
    <article className="w-full min-w-0 max-w-[760px] flex-1">
      {/* In Brief Summary Card */}
      <section
        aria-labelledby="sum-h"
        className="mb-[40px] flex flex-col gap-[14px] rounded-[18px] border border-[#E7E1E9] bg-[#FBF9F5] px-[26px] py-[24px]"
      >
        <h2
          id="sum-h"
          className="text-[13px] font-bold uppercase leading-[1.15] tracking-[0.12em] text-[#7A6230]"
        >
          In brief
        </h2>

        <ul className="flex flex-col gap-[9.4px]">
          {IN_BRIEF_ITEMS.map((lines) => (
            <li
              key={lines[0]}
              className="relative pl-[26px] text-[16px] leading-[24.8px] text-[#1D1722]"
            >
              <span
                aria-hidden="true"
                className="absolute top-[9.5px] left-[2px] flex h-[14px] w-[14px] items-center justify-center rounded-full bg-[#34243D]"
              >
                <InBriefCheckIcon />
              </span>
              {lines.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br className="hidden xl:inline" />}
                  {i > 0 ? ` ${line}` : line}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </section>

      {/* 01 Scope of this page */}
      <section
        id="scope"
        aria-labelledby="scope-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="scope-h" num="01" title="Scope of this page" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            This page describes the security approach for Zoiko Markets Inc.’s corporate website at
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            www.zoikomarkets.com and the corporate systems we use to run the holding company. Zoiko
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Markets is the specialist markets holding company within Zoiko Financial Group Inc.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Our portfolio businesses, including those trading under their own brands, operate their own
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            security programs suited to their services, and may publish their own security information.
          </span>
        </p>
      </section>

      {/* 02 Governance and accountability */}
      <section
        id="governance"
        aria-labelledby="governance-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="governance-h"
          num="02"
          title="Governance and accountability"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Information security is part of our wider governance and risk oversight. Leadership sets our
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            security expectations, reviews significant risks and makes sure responsibilities are clearly
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            assigned. Policies are reviewed at least once a year, and staff complete security awareness
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            training when they join and regularly after that.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            You can read more about how we govern the group on our{" "}
            <Link
              href="/governance-overview"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Governance Overview
            </Link>{" "}
            and{" "}
            <Link
              href="/risk-and-oversight"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Risk &amp;
            </Link>
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            <Link
              href="/risk-and-oversight"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Oversight
            </Link>{" "}
            pages.
          </span>
        </p>
      </section>

      {/* 03 How we protect information */}
      <section
        id="controls"
        aria-labelledby="controls-h"
        className="flex scroll-mt-[110px] flex-col gap-[10px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="controls-h"
          num="03"
          title="How we protect information"
        />

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Access control
        </h3>
        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            People get access only to the systems and information they need for their role. We use single
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            sign-on and multi-factor authentication for business systems, review access regularly, and
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            remove it promptly when someone changes role or leaves.
          </span>
        </p>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Data protection
        </h3>
        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We collect only the personal information we need, and we encrypt data in transit using HTTPS.
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Our{" "}
            <Link
              href="/privacy-notice"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Privacy Notice
            </Link>{" "}
            explains what we collect, why, how long we keep it and your rights.
          </span>
        </p>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Secure development and change
        </h3>
        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Changes to our website are peer-reviewed before release. We keep software and dependencies
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            up to date, and we apply security updates based on risk.
          </span>
        </p>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Infrastructure and resilience
        </h3>
        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Our website runs on established cloud infrastructure and is protected by Cloudflare against
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            malicious traffic. We keep backups of important systems and plan for recovery from disruption.
          </span>
        </p>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Monitoring and incident response
        </h3>
        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We monitor our systems for unusual activity and maintain an incident response process. If an
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            incident affects personal information, we’ll notify affected people and regulators where the law
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">requires it.</span>
        </p>
      </section>

      {/* 04 Suppliers and service providers */}
      <section
        id="suppliers"
        aria-labelledby="suppliers-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="suppliers-h"
          num="04"
          title="Suppliers and service providers"
        />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Before we use a service provider that will handle our data, we assess its security and privacy
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            practices in proportion to the risk. Our contracts require providers to protect information, use it
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            only on our instructions and tell us promptly about incidents. We review important providers
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">regularly.</span>
        </p>
      </section>

      {/* 05 Responsible use of AI */}
      <section
        id="ai"
        aria-labelledby="ai-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="ai-h" num="05" title="Responsible use of AI" />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Where we use AI tools in our work, people remain responsible for decisions. We don’t enter
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            confidential or personal information into AI tools unless they have been approved for that use,
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            and we review AI-generated output before relying on it.
          </span>
        </p>
      </section>

      {/* 06 Security information for partners */}
      <section
        id="assurance"
        aria-labelledby="assurance-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="assurance-h"
          num="06"
          title="Security information for partners"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We don’t publish detailed security documentation on this website, to avoid helping attackers.
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Partners, prospective portfolio companies and other organizations carrying out due diligence can
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            request security information by emailing{" "}
            <a
              href="mailto:security@zoikomarkets.com"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              security@zoikomarkets.com
            </a>{" "}
            with the subject line
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            “Security review request”.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          We may ask you to sign a confidentiality agreement before sharing detailed information.
        </p>
      </section>

      {/* 07 Report a vulnerability */}
      <section
        id="report"
        aria-labelledby="report-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="report-h"
          num="07"
          title="Report a vulnerability"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            If you believe you’ve found a security vulnerability in a Zoiko Markets website or system, please
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            tell us. Email{" "}
            <a
              href="mailto:security@zoikomarkets.com"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              security@zoikomarkets.com
            </a>{" "}
            and include:
          </span>
        </p>

        <ul className="flex flex-col gap-[8px]">
          {REPORT_BULLETS.map((bullet) => (
            <li
              key={bullet}
              className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]"
            >
              <span
                aria-hidden="true"
                className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
              />
              {bullet}
            </li>
          ))}
        </ul>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We aim to acknowledge reports within 3 business days and will keep you updated as we
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            investigate. With your permission, we’re happy to credit you once the issue is fixed.
          </span>
        </p>

        <p className="rounded-r-[12px] border-l-[3px] border-[#B4965A] bg-[#FBF9F5] px-[18px] py-[14px] text-[15.5px] leading-[26.34px] text-[#1D1722]">
          <span className="xl:block xl:whitespace-nowrap">
            This channel is for security vulnerabilities only. For general enquiries, please use our{" "}
            <Link
              href="/contact"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Contact
            </Link>
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">page.</span>
        </p>
      </section>

      {/* 08 Responsible disclosure guidelines */}
      <section
        id="guidelines"
        aria-labelledby="guidelines-h"
        className="flex scroll-mt-[110px] flex-col gap-[10px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="guidelines-h"
          num="08"
          title="Responsible disclosure guidelines"
        />

        <p className="pt-[8px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We won’t pursue legal action against researchers who act in good faith and follow these
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">guidelines:</span>
        </p>

        <ul className="flex flex-col gap-[8px] pt-[4px]">
          {DISCLOSURE_GUIDELINES.map((lines) => (
            <li
              key={lines[0]}
              className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]"
            >
              <span
                aria-hidden="true"
                className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
              />
              {lines.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br className="hidden xl:inline" />}
                  {i > 0 ? ` ${line}` : line}
                </span>
              ))}
            </li>
          ))}
        </ul>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Out of scope
        </h3>

        <ul className="flex flex-col gap-[8px]">
          {OUT_OF_SCOPE_BULLETS.map((lines) => (
            <li
              key={lines[0]}
              className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]"
            >
              <span
                aria-hidden="true"
                className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
              />
              {lines.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br className="hidden xl:inline" />}
                  {i > 0 ? ` ${line}` : line}
                </span>
              ))}
            </li>
          ))}
        </ul>

        <p className="pt-[4px] text-[16.5px] leading-[28px] text-[#4B4452]">
          We don’t currently offer payment for vulnerability reports.
        </p>
      </section>

      {/* 09 Phishing and impersonation */}
      <section
        id="phishing"
        aria-labelledby="phishing-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="phishing-h"
          num="09"
          title="Phishing and impersonation"
        />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Zoiko Markets will never ask you by email, text message or phone for your passwords, one-time
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            codes or payment details, and we don’t offer investment products to the public. If you receive a
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            suspicious message claiming to be from Zoiko Markets or Talvrin, don’t click any links or reply.
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Forward it to{" "}
            <a
              href="mailto:security@zoikomarkets.com"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              security@zoikomarkets.com
            </a>{" "}
            and delete it.
          </span>
        </p>
      </section>

      {/* 10 Questions and answers */}
      <section
        id="faq"
        aria-labelledby="faq-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="faq-h" num="10" title="Questions and answers" />
        <FaqAccordion />
      </section>

      {/* 11 Contact us */}
      <section
        id="contact"
        aria-labelledby="contact-h"
        className="flex scroll-mt-[110px] flex-col gap-[16px] border-t border-[#E7E1E9] pt-[40px] pb-[56px]"
      >
        <SectionHeading id="contact-h" num="11" title="Contact us" />

        <dl className="grid grid-cols-1 gap-[12px] pt-[2px] sm:grid-cols-2">
          <div className="flex flex-col gap-[3px] rounded-[14px] border border-[#E7E1E9] px-[20px] pt-[18px] pb-[43.6px]">
            <dt className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
              Security reports and requests
            </dt>
            <dd>
              <a
                href="mailto:security@zoikomarkets.com"
                className={`text-[16px] font-semibold leading-[1.6] text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
              >
                security@zoikomarkets.com
              </a>
            </dd>
          </div>

          <div className="flex flex-col gap-[3px] rounded-[14px] border border-[#E7E1E9] px-[20px] py-[18px]">
            <dt className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
              Company
            </dt>
            <dd className="text-[16px] font-semibold leading-[1.6] text-[#1D1722]">
              Zoiko Markets Inc., a Zoiko Financial
              <br />
              Group Inc. company
            </dd>
          </div>
        </dl>

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          This page was last reviewed on 29 December 2026. We review it at least once a year.
        </p>
      </section>
    </article>
  );
}
