import Link from "next/link";
import {
  IN_BRIEF_ITEMS,
  PURPOSE_TABLE_ROWS,
  RETENTION_TABLE_ROWS,
  RIGHTS_BULLETS,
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

export function PrivacyArticle() {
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

      {/* 01 Who we are */}
      <section
        id="who"
        aria-labelledby="who-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="who-h" num="01" title="Who we are" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            This Privacy Notice explains how{" "}
            <strong className="font-bold text-[#1D1722]">Zoiko Markets Inc.</strong>{" "}
            (“Zoiko Markets”, “we”, “us” or “our”)
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            handles personal information. Zoiko Markets is the specialist markets holding company within
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Zoiko Financial Group Inc. Talvrin is a trading name of Zoiko Markets.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            For the processing described in this notice, Zoiko Markets is the controller: we decide why and
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            how your personal information is used. If a portfolio business or another Zoiko Financial Group
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Inc. company collects information from you directly, its own privacy notice will apply.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            This notice covers our corporate website at www.zoikomarkets.com (the “website”), our email
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            updates, and enquiries you send us. It doesn’t cover websites run by others that we link to.
          </span>
        </p>
      </section>

      {/* 02 Information we collect */}
      <section
        id="collect"
        aria-labelledby="collect-h"
        className="flex scroll-mt-[110px] flex-col gap-[10px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="collect-h" num="02" title="Information we collect" />

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Information you give us
        </h3>

        <ul className="flex flex-col gap-[8px]">
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12.5px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <strong className="font-bold text-[#1D1722]">
              Subscription details:
            </strong>{" "}
            your work email address when you sign up for updates.
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">
                Enquiry details:
              </strong>{" "}
              your name, email address, organization, job title and the content of your
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              message when you contact us, including partnership, founder and media enquiries.
            </span>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">
                Business information:
              </strong>{" "}
              information about your company that you choose to share with us
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              during a partnership or acquisition conversation.
            </span>
          </li>
        </ul>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Information collected automatically
        </h3>

        <ul className="flex flex-col gap-[8px]">
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">
                Device and usage data:
              </strong>{" "}
              IP address, browser type, device type, operating system, referring
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              page, pages viewed and the date and time of your visit.
            </span>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">Cookie data:</strong>{" "}
              information from cookies and similar technologies, as explained in our{" "}
              <Link
                href="/cookie-notice"
                className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
              >
                Cookie
              </Link>
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              <Link
                href="/cookie-notice"
                className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
              >
                Notice
              </Link>
              . Analytics cookies are only set if you allow them.
            </span>
          </li>
        </ul>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Information from others
        </h3>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We may receive your business contact details from introducers, advisers or publicly available
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            professional sources when they’re relevant to a potential partnership or transaction.
          </span>
        </p>

        <p className="rounded-r-[12px] border-l-[3px] border-[#B4965A] bg-[#FBF9F5] px-[18px] py-[15.5px] text-[15.5px] leading-[26.34px] text-[#1D1722]">
          <span className="xl:block xl:whitespace-nowrap">
            Please don’t send us sensitive information, such as health information or government
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            identification numbers, through the website or by email. We don’t need it to respond to your
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">enquiry.</span>
        </p>
      </section>

      {/* 03 How we use your information */}
      <section
        id="use"
        aria-labelledby="use-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="use-h"
          num="03"
          title="How we use your information"
        />

        <div className="mt-[4px] overflow-x-auto rounded-[14px] border border-[#E7E1E9]">
          <table className="w-full min-w-[660px] border-collapse text-left">
            <caption className="border-b border-[#E7E1E9] bg-[#FBF9F5] px-[16px] py-[12px] text-left text-[14px] font-bold leading-[1.6] text-[#1D1722]">
              Purposes and legal bases
            </caption>
            <thead>
              <tr className="border-b border-[#E7E1E9] bg-white">
                <th
                  scope="col"
                  className="w-[228.92px] px-[16px] py-[20px] align-middle text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Purpose
                </th>
                <th
                  scope="col"
                  className="w-[207.55px] px-[16px] py-[20px] align-middle text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Information used
                </th>
                <th
                  scope="col"
                  className="w-[321.53px] px-[16px] py-[10.4px] align-middle text-[12px] font-bold uppercase leading-[19.19px] tracking-[0.06em] text-[#6B6372]"
                >
                  Legal basis (where GDPR or UK GDPR
                  <br />
                  applies)
                </th>
              </tr>
            </thead>
            <tbody>
              {PURPOSE_TABLE_ROWS.map((row, idx) => (
                <tr
                  key={row.purposeLines[0]}
                  className={idx > 0 ? "border-t border-[#E7E1E9]" : ""}
                >
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] font-semibold leading-[21.75px] text-[#1D1722]">
                    {row.purposeLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.infoLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.basisLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We don’t make decisions about you based solely on automated processing that produce legal or
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            similarly significant effects.
          </span>
        </p>
      </section>

      {/* 04 How we share information */}
      <section
        id="share"
        aria-labelledby="share-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="share-h" num="04" title="How we share information" />

        <p className="pt-[4px] text-[16.5px] leading-[28px] text-[#4B4452]">
          We share personal information only where needed for the purposes above:
        </p>

        <ul className="flex flex-col gap-[8px]">
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">
                Service providers
              </strong>{" "}
              who host and secure the website, deliver emails, provide analytics and
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              support our IT systems. They act on our instructions and must protect your information.
            </span>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">
                Zoiko Financial Group Inc. companies
              </strong>
              , where needed to manage the relationship or
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              opportunity you contacted us about.
            </span>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">
                Professional advisers
              </strong>
              , such as lawyers, accountants and auditors, under duties of
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              confidentiality.
            </span>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">
                Authorities and others
              </strong>{" "}
              where the law requires it, or to protect our rights, property or safety
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              and that of others.
            </span>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">
                A buyer or successor
              </strong>{" "}
              if we’re involved in a merger, acquisition or sale of assets, subject to
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">this notice.</span>
          </li>
        </ul>

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          We don’t sell personal information, and we don’t share it for cross-context behavioral advertising.
        </p>
      </section>

      {/* 05 International transfers */}
      <section
        id="transfers"
        aria-labelledby="transfers-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="transfers-h"
          num="05"
          title="International transfers"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Zoiko Markets is based in the United States, and our service providers may process information
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            in other countries. Where we transfer personal information from the European Economic Area,
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            the United Kingdom or Switzerland to a country without an adequacy decision, we use
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            appropriate safeguards. These include the European Commission’s Standard Contractual
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            Clauses, the UK International Data Transfer Addendum, or a recipient’s certification under the
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            EU–U.S. Data Privacy Framework and its UK and Swiss extensions.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          You can ask us for more information about these safeguards using the contact details below.
        </p>
      </section>

      {/* 06 How long we keep information */}
      <section
        id="retention"
        aria-labelledby="retention-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="retention-h"
          num="06"
          title="How long we keep information"
        />

        <div className="mt-[4px] overflow-x-auto rounded-[14px] border border-[#E7E1E9]">
          <table className="w-full min-w-[620px] border-collapse text-left">
            <caption className="border-b border-[#E7E1E9] bg-[#FBF9F5] px-[16px] py-[12px] text-left text-[14px] font-bold leading-[1.6] text-[#1D1722]">
              Retention periods
            </caption>
            <thead>
              <tr className="border-b border-[#E7E1E9] bg-white">
                <th
                  scope="col"
                  className="w-[231.56px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Information
                </th>
                <th
                  scope="col"
                  className="w-[526.44px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  How long we keep it
                </th>
              </tr>
            </thead>
            <tbody>
              {RETENTION_TABLE_ROWS.map((row, idx) => (
                <tr
                  key={row.infoLines[0]}
                  className={idx > 0 ? "border-t border-[#E7E1E9]" : ""}
                >
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] font-semibold leading-[21.75px] text-[#1D1722]">
                    {row.infoLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.periodLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          When information is no longer needed, we delete it or make it anonymous.
        </p>
      </section>

      {/* 07 How we protect information */}
      <section
        id="security"
        aria-labelledby="security-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="security-h"
          num="07"
          title="How we protect information"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We use technical and organizational measures designed to protect personal information against
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            loss, misuse and unauthorized access. These include encryption in transit (HTTPS), access
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            controls based on job need, and confidentiality obligations for staff and service providers.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            No method of transmission or storage is completely secure. If we become aware of a breach
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            affecting your personal information, we’ll notify you and the relevant authorities where the law
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            requires it. You can read more on our{" "}
            <Link
              href="/security"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Security
            </Link>{" "}
            page.
          </span>
        </p>
      </section>

      {/* 08 Your rights and choices */}
      <section
        id="rights"
        aria-labelledby="rights-h"
        className="flex scroll-mt-[110px] flex-col gap-[10px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="rights-h"
          num="08"
          title="Your rights and choices"
        />

        <p className="pt-[8px] text-[16.5px] leading-[28px] text-[#4B4452]">
          Depending on where you live, you may have the right to:
        </p>

        <ul className="flex flex-col gap-[8px] pt-[4px]">
          {RIGHTS_BULLETS.map((lines) => (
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
          California residents
        </h3>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Under the California Consumer Privacy Act, you have the right to know what personal information
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            we collect, use and disclose; to delete and correct it; and to opt out of its sale or sharing. We
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            don’t sell or share personal information as those terms are defined. We won’t discriminate against
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            you for using your rights.
          </span>
        </p>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          How to make a request
        </h3>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Email{" "}
            <a
              href="mailto:privacy@zoikomarkets.com"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              privacy@zoikomarkets.com
            </a>
            . We may need to verify your identity before we respond, and
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            you can use an authorized agent. We’ll respond within one month (or 45 days for California
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            requests). If we need more time, we’ll tell you why.
          </span>
        </p>

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            To stop receiving email updates, use the unsubscribe link in any email. To change cookie
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            choices, visit{" "}
            <Link
              href="/cookie-notice#preferences"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Cookie preferences
            </Link>
            .
          </span>
        </p>
      </section>

      {/* 09 Children's privacy */}
      <section
        id="children"
        aria-labelledby="children-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="children-h" num="09" title="Children’s privacy" />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Our website is intended for business audiences and isn’t directed at children under 18. We don’t
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            knowingly collect personal information from children. If you believe a child has given us personal
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            information, please contact us and we’ll delete it.
          </span>
        </p>
      </section>

      {/* 10 Changes to this notice */}
      <section
        id="changes"
        aria-labelledby="changes-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="changes-h"
          num="10"
          title="Changes to this notice"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We may update this notice from time to time. When we do, we’ll change the “Last updated” date
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            at the top of this page. If changes are significant, we’ll provide a more prominent notice, such as
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            on our homepage or by email to subscribers.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          This version is effective from 29 December 2026.
        </p>
      </section>

      {/* 11 Contact us */}
      <section
        id="contact"
        aria-labelledby="contact-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] pt-[40px] pb-[56px]"
      >
        <SectionHeading id="contact-h" num="11" title="Contact us" />

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          For questions about this notice or to exercise your rights, please contact:
        </p>

        <dl className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
          <div className="flex flex-col gap-[3px] rounded-[14px] border border-[#E7E1E9] px-[20px] pt-[18px] pb-[43.6px]">
            <dt className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
              Privacy enquiries
            </dt>
            <dd>
              <a
                href="mailto:privacy@zoikomarkets.com"
                className={`text-[16px] font-semibold leading-[1.6] text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
              >
                privacy@zoikomarkets.com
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
