import { AccessibilityReportForm } from "./AccessibilityReportForm";
import { FaqAccordion } from "./FaqAccordion";
import {
  ACCESSIBILITY_FEATURES,
  IN_BRIEF_ITEMS,
  LIMITATIONS_TABLE_ROWS,
  TESTING_BULLETS,
  UNDERLINE_LINK_CLASS,
  WHAT_HAPPENS_NEXT_STEPS,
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

export function AccessibilityArticle() {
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

      {/* 01 Our commitment */}
      <section
        id="commitment"
        aria-labelledby="commitment-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="commitment-h" num="01" title="Our commitment" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Zoiko Markets Inc. is committed to making www.zoikomarkets.com accessible to as many people
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            as possible, including people who use screen readers, keyboard navigation, voice control, screen
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            magnification or other assistive technologies.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28px] text-[#4B4452]">
          In practice, that means we aim for content that is:
        </p>

        <ul className="flex flex-col gap-[7.5px]">
          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">Perceivable:</strong>{" "}
              text alternatives for meaningful images, sufficient color contrast, and information
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              that never depends on color alone;
            </span>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12.5px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">Operable:</strong>{" "}
              everything works with a keyboard, focus is always visible, and nothing moves or
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              changes without your control;
            </span>
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12.5px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <strong className="font-bold text-[#1D1722]">Understandable:</strong>{" "}
            plain language, consistent navigation and clear labels; and
          </li>

          <li className="relative pl-[22px] text-[16.5px] leading-[28px] text-[#4B4452]">
            <span
              aria-hidden="true"
              className="absolute top-[12px] left-[4px] inline-block h-[6px] w-[6px] rounded-[3px] bg-[#B4965A]"
            />
            <span className="xl:block xl:whitespace-nowrap">
              <strong className="font-bold text-[#1D1722]">Robust:</strong>{" "}
              standard, well-structured code that works with current browsers and assistive
            </span>{" "}
            <span className="xl:block xl:whitespace-nowrap">
              technologies.
            </span>
          </li>
        </ul>
      </section>

      {/* 02 Conformance status */}
      <section
        id="status"
        aria-labelledby="status-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="status-h" num="02" title="Conformance status" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We use the{" "}
            <a
              href="https://www.w3.org/TR/WCAG22/"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Web Content Accessibility Guidelines (WCAG) 2.2
            </a>{" "}
            Level AA as our standard. The
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            website is{" "}
            <strong className="font-bold text-[#1D1722]">
              partially conformant
            </strong>{" "}
            with WCAG 2.2 Level AA. This means that most content meets
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            the standard, but some parts don’t fully meet it yet. Those parts are listed under{" "}
            <a
              href="#limitations"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              Known
            </a>
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            <a
              href="#limitations"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              limitations
            </a>
            .
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            This statement covers the Zoiko Markets corporate website at www.zoikomarkets.com. It doesn’t
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            cover websites run by our portfolio businesses or by other companies that we link to; those sites
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            are responsible for their own accessibility.
          </span>
        </p>

        <p className="rounded-r-[12px] border-l-[3px] border-[#B4965A] bg-[#FBF9F5] px-[18px] py-[13.5px] text-[15.5px] leading-[26.35px] text-[#1D1722]">
          This statement describes our own assessment. It isn’t a certification or a legal opinion.
        </p>
      </section>

      {/* 03 Accessibility features */}
      <section
        id="features"
        aria-labelledby="features-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="features-h"
          num="03"
          title="Accessibility features"
        />

        <ul className="flex flex-col gap-[8px]">
          {ACCESSIBILITY_FEATURES.map((lines) => (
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
      </section>

      {/* 04 How we test */}
      <section
        id="testing"
        aria-labelledby="testing-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="testing-h" num="04" title="How we test" />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We check accessibility as part of building every page, and we review the website as a whole at
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            least once a year. Our current approach includes:
          </span>
        </p>

        <ul className="flex flex-col gap-[8px]">
          {TESTING_BULLETS.map((lines) => (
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

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            Automated tests can only find some types of barrier, so we also rely on feedback from the
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            people who use the website. Manual testing with screen readers, including NVDA, JAWS and
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            VoiceOver, is part of our next full review.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            This statement was prepared on 29 December 2026, based on our assessment of the website at
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">that time.</span>
        </p>
      </section>

      {/* 05 Known limitations */}
      <section
        id="limitations"
        aria-labelledby="limitations-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="limitations-h" num="05" title="Known limitations" />

        <div className="mt-[4px] overflow-x-auto rounded-[14px] border border-[#E7E1E9]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <caption className="border-b border-[#E7E1E9] bg-[#FBF9F5] px-[16px] py-[12px] text-left text-[14px] font-bold leading-[1.6] text-[#1D1722]">
              Known limitations
            </caption>
            <thead>
              <tr className="border-b border-[#E7E1E9] bg-white">
                <th
                  scope="col"
                  className="w-[145.55px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  Area
                </th>
                <th
                  scope="col"
                  className="w-[315.84px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  What you may notice
                </th>
                <th
                  scope="col"
                  className="w-[296.61px] px-[16px] py-[10.3px] text-[12px] font-bold uppercase leading-[1.6] tracking-[0.06em] text-[#6B6372]"
                >
                  What you can do
                </th>
              </tr>
            </thead>
            <tbody>
              {LIMITATIONS_TABLE_ROWS.map((row, idx) => (
                <tr
                  key={row.areaLines[0]}
                  className={idx > 0 ? "border-t border-[#E7E1E9]" : ""}
                >
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] font-semibold leading-[21.75px] text-[#1D1722]">
                    {row.areaLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.noticeLines.map((line, i) => (
                      <span key={line}>
                        {i > 0 && <br />}
                        {line}
                      </span>
                    ))}
                  </td>
                  <td className="px-[16px] py-[13px] align-top text-[14.5px] leading-[1.5] text-[#4B4452]">
                    {row.actionLines.map((line, i) => (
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
          We’re working to fix these limitations and will update this list as we do.
        </p>
      </section>

      {/* 06 Report a barrier or request a format */}
      <section
        id="report"
        aria-labelledby="report-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading
          id="report-h"
          num="06"
          title="Report a barrier or request a format"
        />

        <p className="pt-[4px] text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            If something on our website is difficult to use, or you need information in another format, such as
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            plain text, large print or an accessible document, please tell us. Email
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            <a
              href="mailto:accessibility@zoikomarkets.com"
              className={`text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
            >
              accessibility@zoikomarkets.com
            </a>
            , or use the form below to prepare an email.
          </span>
        </p>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            It helps to include the web address of the page, what you were trying to do, and, if you’re
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            comfortable sharing it, the browser and any assistive technology you use.{" "}
            <strong className="font-bold text-[#1D1722]">
              Please don’t include
            </strong>
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            <strong className="font-bold text-[#1D1722]">
              medical information.
            </strong>{" "}
            We don’t need it to help you.
          </span>
        </p>

        <AccessibilityReportForm />
      </section>

      {/* 07 What happens next */}
      <section
        id="next"
        aria-labelledby="next-h"
        className="flex scroll-mt-[110px] flex-col gap-[14px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="next-h" num="07" title="What happens next" />

        <ol className="flex list-decimal flex-col gap-[8px] pt-[4px] pl-[32px] text-[16.5px] leading-[28px] text-[#4B4452]">
          {WHAT_HAPPENS_NEXT_STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            If you’re not satisfied with our response, reply to our email and ask for your concern to be
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">
            escalated. A senior member of the team will review it.
          </span>
        </p>
      </section>

      {/* 08 Questions and answers */}
      <section
        id="faq"
        aria-labelledby="faq-h"
        className="flex scroll-mt-[110px] flex-col gap-[18px] border-t border-[#E7E1E9] py-[40px]"
      >
        <SectionHeading id="faq-h" num="08" title="Questions and answers" />
        <FaqAccordion />
      </section>

      {/* 09 Contact us */}
      <section
        id="contact"
        aria-labelledby="contact-h"
        className="flex scroll-mt-[110px] flex-col gap-[16px] border-t border-[#E7E1E9] pt-[40px] pb-[56px]"
      >
        <SectionHeading id="contact-h" num="09" title="Contact us" />

        <dl className="grid grid-cols-1 gap-[12px] pt-[2px] sm:grid-cols-2">
          <div className="flex flex-col gap-[3px] rounded-[14px] border border-[#E7E1E9] px-[20px] pt-[18px] pb-[43.6px]">
            <dt className="text-[12px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
              Accessibility
            </dt>
            <dd>
              <a
                href="mailto:accessibility@zoikomarkets.com"
                className={`text-[16px] font-semibold leading-[1.6] text-[#34243D] hover:text-[#150C1B] ${UNDERLINE_LINK_CLASS}`}
              >
                accessibility@zoikomarkets.com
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

        <p className="text-[16.5px] leading-[28.05px] text-[#4B4452]">
          <span className="xl:block xl:whitespace-nowrap">
            We review this statement at least once a year, and whenever we make significant changes to the
          </span>{" "}
          <span className="xl:block xl:whitespace-nowrap">website.</span>
        </p>
      </section>
    </article>
  );
}
