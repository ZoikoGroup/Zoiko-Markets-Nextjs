import Link from "next/link";
import { CookiePreferencesCard } from "./CookiePreferencesCard";
import {
  BROWSER_HELP_LINKS,
  COOKIE_TABLE_ROWS,
  IN_BRIEF_ITEMS,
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

export function CookieArticle() {
  return (
    <article className="w-full min-w-0 max-w-[760px] flex-1">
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

      {/* 01 What cookies are */}
      <section
        id="what"
        aria-labelledby="what-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="what-h" num="01" title="What cookies are" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Cookies are small text files that a website saves on your device when you visit. They let the
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            website remember information, such as your preferences, and help it work securely. Similar
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            technologies, such as browser local storage, work in a comparable way, and this notice covers
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">them too.</span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            <strong className="font-bold text-[#1D1722]">First-party cookies</strong> are set by our website.{" "}
            <strong className="font-bold text-[#1D1722]">Third-party cookies</strong> are set by another company’s
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            service that we use. <strong className="font-bold text-[#1D1722]">Session cookies</strong> are deleted when you close your browser;{" "}
            <strong className="font-bold text-[#1D1722]">persistent</strong>
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            <strong className="font-bold text-[#1D1722]">cookies</strong> stay until they expire or you delete them.
          </span>
        </p>
      </section>

      {/* 02 How we use cookies */}
      <section
        id="how"
        aria-labelledby="how-h"
        className="flex scroll-mt-[110px] flex-col gap-[10px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="how-h" num="02" title="How we use cookies" />

        <p className="pt-[8px] text-[16.5px] leading-[28px] text-[#4B4452]">
          Zoiko Markets Inc. uses cookies on www.zoikomarkets.com for two purposes:
        </p>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Strictly necessary
        </h3>
        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            These cookies are essential for the website to work. They keep it secure, protect it from
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            malicious traffic and remember your cookie choices. They don’t need your consent, and you
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            can’t switch them off in our preferences panel, although you can block them in your browser.
          </span>
        </p>

        <h3 className="pt-[16px] text-[17px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
          Analytics
        </h3>
        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            These cookies help us understand how visitors use the website, for example which pages are
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            viewed most and how people find us, so we can improve it. We use Google Analytics 4, which
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            doesn’t log or store IP addresses. Analytics cookies are only set after you agree, and you can
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            withdraw your agreement at any time.
          </span>
        </p>

        <p className="pt-[4px] text-[16.5px] leading-[28px] text-[#4B4452]">
          We don’t use advertising, retargeting or social media tracking cookies.
        </p>
      </section>

      {/* 03 Cookies we use */}
      <section
        id="list"
        aria-labelledby="list-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="list-h" num="03" title="Cookies we use" />

        <div className="mt-[4px] overflow-x-auto rounded-[14px] border border-[#E7E1E9]">
          <table className="w-full min-w-[660px] border-collapse text-left">
            <caption className="border-b border-[#E7E1E9] bg-[#FBF9F5] px-[16px] py-[12px] text-left text-[14px] font-bold leading-[1.6] text-[#1D1722]">
              Cookies on www.zoikomarkets.com
            </caption>
            <thead>
              <tr className="border-b border-[#E7E1E9] bg-white">
                <th
                  scope="col"
                  className="w-[163.56px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Cookie
                </th>
                <th
                  scope="col"
                  className="w-[132.94px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Provider
                </th>
                <th
                  scope="col"
                  className="w-[240.53px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Purpose
                </th>
                <th
                  scope="col"
                  className="w-[118.11px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Category
                </th>
                <th
                  scope="col"
                  className="w-[102.86px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Duration
                </th>
              </tr>
            </thead>
            <tbody>
              {COOKIE_TABLE_ROWS.map((row, idx) => (
                <tr
                  key={row.codeLines[0]}
                  className={idx > 0 ? "border-t border-[#E7E1E9]" : ""}
                >
                  <td className="px-[16px] py-[13px] align-top">
                    <code className="inline-block rounded-[6px] bg-[#F7F3F8] px-[6px] py-[1px] font-sans text-[13.1px] font-semibold leading-[19.58px] text-[#34243D]">
                      {row.codeLines.map((line, i) => (
                        <span key={line}>
                          {i > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </code>
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.providerLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.purposeLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.categoryLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.durationLines.map((line, i) => (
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
          We review the cookies on our website regularly and will update this list if anything changes.
        </p>
      </section>

      {/* 04 Manage your cookie preferences */}
      <section
        id="preferences"
        aria-labelledby="preferences-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="preferences-h"
          num="04"
          title="Manage your cookie preferences"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Use the panel below to choose whether we can use analytics cookies. Your choice is saved in
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            the{" "}
            <code className="rounded-[6px] bg-[#F7F3F8] px-[6px] py-[2px] font-sans text-[14.9px] font-normal text-[#34243D]">
              zm_consent
            </code>{" "}
            cookie on this device and browser.
          </span>
        </p>

        <CookiePreferencesCard />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            If your browser sends a Global Privacy Control signal, we treat it as a choice to reject analytics
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">cookies.</span>
        </p>
      </section>

      {/* 05 Browser controls */}
      <section
        id="browser"
        aria-labelledby="browser-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="browser-h" num="05" title="Browser controls" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Most browsers let you view, block and delete cookies. If you block all cookies, some parts of the
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            website may not work properly. Find out how in your browser’s help pages:
          </span>
        </p>

        <ul className="flex flex-col gap-[8px]">
          {BROWSER_HELP_LINKS.map((item) => (
            <li key={item.label} className="relative pl-[22px]">
              <span
                aria-hidden="true"
                className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
              />
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-[16.5px] leading-[28px] text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            You can also stop Google Analytics from collecting data on any website by installing the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Google
            </a>
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Analytics opt-out browser add-on
            </a>
            .
          </span>
        </p>

        <p className="rounded-r-[12px] border-l-[3px] border-[#B4965A] bg-[#FBF9F5] px-[18px] py-[14px] text-[15.5px] leading-[26.34px] text-[#1D1722]">
          <span className="xl:block xl:whitespace-nowrap">
            Deleting cookies in your browser also deletes your saved choice, so we’ll ask you again on your
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">next visit.</span>
        </p>
      </section>

      {/* 06 Third-party providers */}
      <section
        id="third"
        aria-labelledby="third-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="third-h" num="06" title="Third-party providers" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Some cookies on our website are set by these providers, who process information under their
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            own privacy policies:
          </span>
        </p>

        <ul className="flex flex-col gap-[7.5px]">
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <strong className="font-bold text-[#1D1722]">Google LLC</strong>{" "}
            (Google Analytics):{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Google Privacy Policy
            </a>{" "}
            and{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              how Google uses information from sites that use its services
            </a>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12.5px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <strong className="font-bold text-[#1D1722]">Cloudflare, Inc.</strong>{" "}
            (website security):{" "}
            <a
              href="https://www.cloudflare.com/privacypolicy/"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Cloudflare Privacy Policy
            </a>
          </li>
        </ul>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            For more about how we handle personal information, including international transfers and your
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            rights, see our{" "}
            <Link
              href="/privacy-and-data-protection"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Privacy Notice
            </Link>
            .
          </span>
        </p>
      </section>

      {/* 07 Changes to this notice */}
      <section
        id="changes"
        aria-labelledby="changes-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="changes-h"
          num="07"
          title="Changes to this notice"
        />

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We may update this Cookie Notice when we change the cookies we use or for legal or
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            operational reasons. We’ll change the “Last updated” date at the top of this page, and if the
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            changes affect optional cookies, we’ll ask for your choice again. This version is effective from 29
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">December 2026.</span>
        </p>
      </section>

      {/* 08 Contact us */}
      <section
        id="contact"
        aria-labelledby="contact-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] pt-[40px] pb-[56px]"
      >
        <SectionHeading id="contact-h" num="08" title="Contact us" />

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          If you have questions about our use of cookies, please contact:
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
