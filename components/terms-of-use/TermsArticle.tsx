import Link from "next/link";
import { IN_BRIEF_ITEMS } from "./data";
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

export function TermsArticle() {
  return (
    <article className="min-w-0 max-w-[760px] flex-1">
      {/* In Brief Summary Card */}
      <section
        aria-labelledby="sum-h"
        className="mb-[40px] flex flex-col gap-[13.4px] rounded-[18px] border border-[#E7E1E9] bg-[#FBF9F5] px-[26px] py-[24px]"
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

      {/* 01 About these terms */}
      <section
        id="about"
        aria-labelledby="about-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="about-h" num="01" title="About these terms" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            These Terms of Use (“terms”) govern your access to and use of the website at
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            www.zoikomarkets.com and any related pages we operate (the “website”). The website is
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            operated by <strong className="font-bold text-[#1D1722]">Zoiko Markets Inc.</strong> (“Zoiko Markets”, “we”, “us” or “our”), the specialist markets
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            holding company within Zoiko Financial Group Inc. Talvrin is a trading name of Zoiko Markets.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            By accessing or using the website, you agree to these terms. If you don’t agree, please don’t use
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            the website. If you use the website on behalf of an organization, you confirm that you have
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            authority to accept these terms for it.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Our{" "}
            <Link
              href="/privacy-and-data-protection"
              className="text-[#34243D] underline hover:text-[#150C1B]"
            >
              Privacy Notice
            </Link>{" "}
            and{" "}
            <Link
              href="/legal-and-policies"
              className="text-[#34243D] underline hover:text-[#150C1B]"
            >
              Cookie Notice
            </Link>{" "}
            explain how we handle personal information and cookies.
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Separate agreements apply to any product or service offered by a portfolio business, and those
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            agreements take priority over these terms for that product or service.
          </span>
        </p>
      </section>

      {/* 02 Corporate information, not financial services */}
      <section
        id="info"
        aria-labelledby="info-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="info-h"
          num="02"
          title="Corporate information, not financial services"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            The website provides general information about Zoiko Markets, our portfolio and our approach.
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Zoiko Markets is a strategic holding company. It is not a broker-dealer, investment adviser, asset
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            manager, exchange, trading venue, bank, custodian or execution service, and it doesn’t provide
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            those services through the website.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          Nothing on the website is:
        </p>

        <ul className="flex flex-col gap-[8px]">
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            investment, financial, legal, tax or accounting advice;
          </li>
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            a recommendation to buy, sell or hold any security, asset or financial product; or
          </li>
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            an offer or solicitation to buy or sell any security or to enter into any transaction.
          </li>
        </ul>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            You should get independent professional advice before making any financial decision. Any
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            forward-looking statements on the website reflect our views at the time and are subject to risks
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            and uncertainties.
          </span>
        </p>
      </section>

      {/* 03 Using the website */}
      <section
        id="use"
        aria-labelledby="use-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="use-h" num="03" title="Using the website" />

        <p className="pt-[4px] text-[16.5px] leading-[28px] text-[#4B4452]">
          You may use the website only for lawful purposes and in line with these terms. You agree not to:
        </p>

        <ol className="flex flex-col gap-[8px]">
          <li className="relative pl-[32px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span className="absolute top-0 left-[4px] font-semibold text-[#7A6230]">
              1.
            </span>
            use the website in a way that breaks any applicable law or regulation;
          </li>
          <li className="relative pl-[32px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
            <span className="absolute top-0 left-[4px] font-semibold text-[#7A6230]">
              2.
            </span>
            attempt to gain unauthorized access to the website, its servers or any connected systems, or
            <br className="hidden xl:inline" /> interfere with its security or operation;
          </li>
          <li className="relative pl-[32px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span className="absolute top-0 left-[4px] font-semibold text-[#7A6230]">
              3.
            </span>
            introduce viruses, malware or other harmful code;
          </li>
          <li className="relative pl-[32px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
            <span className="absolute top-0 left-[4px] font-semibold text-[#7A6230]">
              4.
            </span>
            use automated tools such as bots, scrapers or crawlers to extract content or data from the
            <br className="hidden xl:inline" /> website, except for search engines indexing public pages in line with our robots instructions;
          </li>
          <li className="relative pl-[32px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
            <span className="absolute top-0 left-[4px] font-semibold text-[#7A6230]">
              5.
            </span>
            use website content to train machine learning or artificial intelligence models without our
            <br className="hidden xl:inline" /> written permission;
          </li>
          <li className="relative pl-[32px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span className="absolute top-0 left-[4px] font-semibold text-[#7A6230]">
              6.
            </span>
            impersonate any person or misrepresent your connection with any person or organization; or
          </li>
          <li className="relative pl-[32px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span className="absolute top-0 left-[4px] font-semibold text-[#7A6230]">
              7.
            </span>
            use the website to send unsolicited marketing or to harass anyone.
          </li>
        </ol>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We may suspend or restrict your access to the website at any time if we reasonably believe
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            you’ve breached these terms.
          </span>
        </p>
      </section>

      {/* 04 Intellectual property */}
      <section
        id="ip"
        aria-labelledby="ip-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="ip-h" num="04" title="Intellectual property" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            The website and its content, including text, graphics, logos, design, software and the selection
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            and arrangement of material, are owned by or licensed to Zoiko Markets Inc. and are protected
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            by copyright, trademark and other laws. “Zoiko Markets”, “Talvrin” and the related logos are
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            trademarks of the Zoiko Financial Group Inc. group.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We grant you a limited, non-exclusive, non-transferable, revocable license to view, download and
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            print pages from the website for your personal use or internal business use, provided you keep
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            all copyright and other notices. You may share links to the website.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            You may not otherwise copy, modify, distribute, sell, publish or create derivative works from
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            website content, or use our trademarks, without our prior written permission. To request
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            permission, email{" "}
            <a
              href="mailto:legal@zoikomarkets.com"
              className="text-[#34243D] underline hover:text-[#150C1B]"
            >
              legal@zoikomarkets.com
            </a>
            .
          </span>
        </p>
      </section>

      {/* 05 Information you send us */}
      <section
        id="submissions"
        aria-labelledby="submissions-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="submissions-h"
          num="05"
          title="Information you send us"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            If you send us information through the website or by email, you confirm that it’s accurate, that
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            you have the right to share it, and that it doesn’t infringe anyone’s rights. Please don’t send
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            confidential information unless we’ve agreed to receive it under a confidentiality agreement.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            If you send us ideas, suggestions or feedback, we may use them without any obligation to you.
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Our{" "}
            <Link
              href="/privacy-and-data-protection"
              className="text-[#34243D] underline hover:text-[#150C1B]"
            >
              Privacy Notice
            </Link>{" "}
            explains how we handle personal information you send us.
          </span>
        </p>
      </section>

      {/* 06 Links to other websites */}
      <section
        id="links"
        aria-labelledby="links-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="links-h" num="06" title="Links to other websites" />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            The website may contain links to websites operated by others. We provide these links for
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            convenience only. We don’t control those websites and aren’t responsible for their content,
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            privacy practices or availability. Including a link doesn’t mean we endorse the website or its
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">operator.</span>
        </p>
      </section>

      {/* 07 Availability and changes to the website */}
      <section
        id="availability"
        aria-labelledby="availability-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="availability-h"
          num="07"
          title="Availability and changes to the website"
        />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We aim to keep the website available and accurate, but we may change, suspend or withdraw
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            any part of it at any time without notice. We don’t guarantee that the website or its content will
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            always be available, uninterrupted, complete or up to date.
          </span>
        </p>
      </section>

      {/* 08 Disclaimers */}
      <section
        id="disclaimers"
        aria-labelledby="disclaimers-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="disclaimers-h" num="08" title="Disclaimers" />

        <p className="text-[15px] uppercase leading-[1.7] tracking-[0.01em] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            To the fullest extent permitted by law, the website and its content are provided “as
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            is” and “as available”, without warranties of any kind, whether express or implied,
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            including warranties of accuracy, completeness, merchantability, fitness for a
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            particular purpose and non-infringement. We don’t warrant that the website will be
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            error-free, secure or free of viruses or other harmful components.
          </span>
        </p>
      </section>

      {/* 09 Limitation of liability */}
      <section
        id="liability"
        aria-labelledby="liability-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="liability-h"
          num="09"
          title="Limitation of liability"
        />

        <p className="pt-[4px] text-[15px] uppercase leading-[1.7] tracking-[0.01em] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            To the fullest extent permitted by law, Zoiko Markets Inc., its affiliates and their
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            directors, officers, employees and agents will not be liable for any indirect,
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            incidental, special, consequential or punitive damages, or for any loss of profits,
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            revenue, data, business or goodwill, arising out of or related to your use of, or
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            inability to use, the website, even if advised of the possibility of such damages.
          </span>
        </p>

        <p className="text-[15px] uppercase leading-[1.7] tracking-[0.01em] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Our total liability to you for any claim arising out of or related to the website or
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            these terms will not exceed one hundred U.S. dollars (US$100).
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Nothing in these terms limits liability that can’t be limited by law, such as liability for fraud or for
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            death or personal injury caused by negligence.
          </span>
        </p>
      </section>

      {/* 10 Indemnity */}
      <section
        id="indemnity"
        aria-labelledby="indemnity-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="indemnity-h" num="10" title="Indemnity" />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            You agree to indemnify and hold harmless Zoiko Markets Inc. and its affiliates from any claims,
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            losses, liabilities and expenses (including reasonable legal fees) arising from your breach of
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            these terms or your misuse of the website.
          </span>
        </p>
      </section>

      {/* 11 Governing law and disputes */}
      <section
        id="law"
        aria-labelledby="law-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="law-h"
          num="11"
          title="Governing law and disputes"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            These terms, and any dispute or claim arising out of or in connection with them or the website,
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            are governed by the laws of the State of Delaware, USA, without regard to its conflict of law
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">rules.</span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            You and we agree that the state and federal courts located in Wilmington, Delaware have
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            exclusive jurisdiction over any such dispute, and you consent to their jurisdiction. If you live in a
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            country whose laws give you the right to bring proceedings in your local courts, nothing in these
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            terms removes that right.
          </span>
        </p>
      </section>

      {/* 12 Changes to these terms */}
      <section
        id="changes"
        aria-labelledby="changes-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="changes-h"
          num="12"
          title="Changes to these terms"
        />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We may update these terms from time to time. The updated terms will apply from the date shown
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            as “Last updated” at the top of this page. If you continue to use the website after that date, you
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            accept the updated terms. This version is effective from 29 December 2026.
          </span>
        </p>
      </section>

      {/* 13 General */}
      <section
        id="general"
        aria-labelledby="general-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="general-h" num="13" title="General" />

        <ul className="flex flex-col gap-[7.5px]">
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <strong className="font-bold text-[#1D1722]">Entire agreement:</strong>{" "}
            these terms, together with our Privacy Notice and Cookie Notice, are the entire agreement between you and us about the website.
          </li>
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <strong className="font-bold text-[#1D1722]">Severability:</strong>{" "}
            if any part of these terms is found unenforceable, the rest remains in effect.
          </li>
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <strong className="font-bold text-[#1D1722]">No waiver:</strong>{" "}
            if we don’t enforce a right, we haven’t waived it.
          </li>
          <li className="relative pl-[22px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <strong className="font-bold text-[#1D1722]">Assignment:</strong>{" "}
            we may transfer our rights and obligations under these terms to another Zoiko Financial Group Inc. company or to a successor. You may not transfer yours without our consent.
          </li>
        </ul>
      </section>

      {/* 14 Contact us */}
      <section
        id="contact"
        aria-labelledby="contact-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] pt-[40px] pb-[56px]"
      >
        <SectionHeading id="contact-h" num="14" title="Contact us" />

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          If you have questions about these terms, please contact:
        </p>

        <dl className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
          <div className="flex flex-col gap-[3px] rounded-[14px] border border-[#E7E1E9] px-[20px] pt-[18px] pb-[43.6px]">
            <dt className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
              Legal enquiries
            </dt>
            <dd>
              <a
                href="mailto:legal@zoikomarkets.com"
                className="text-[16px] font-semibold leading-[1.6] text-[#34243D] underline hover:text-[#150C1B]"
              >
                legal@zoikomarkets.com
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
      </section>
    </article>
  );
}
