'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRightCardIcon,
  ArrowRightLinkIcon,
  ArrowRightPlumIcon,
  ArrowRightWhiteIcon,
  CtaBgEmblem,
  InfoCircleIcon,
} from './icons';
import { FAQ_ITEMS, PATHWAYS_CARDS, RELATED_LINKS } from './data';
import { ResponsiveLines, SectionShell } from './ui';

export function PathwaysSection() {
  return (
    <SectionShell
      id="pathways"
      number="11"
      label="Pathways"
      title="Find your next step"
      subtitle="Choose the route that matches who you are."
      variant="white"
    >
      <div className="mt-[26px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
        {PATHWAYS_CARDS.map((card) => (
          <a
            key={card.title}
            href={card.href}
            className="group flex flex-col border border-[#DCDED9] bg-white transition-colors hover:border-[#B4965A]"
          >
            <div className="relative h-[150px] w-full overflow-hidden">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 245px, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col p-[22px]">
              <h3 className="text-[17px] font-semibold leading-[28px] text-[#1F2925]">
                {card.title}
              </h3>
              <p className="mt-[8px] text-[14px] leading-[23.09px] text-[#5F6863]">
                <ResponsiveLines lines={card.descriptionLines} />
              </p>

              <div className="mt-auto flex items-center justify-between gap-[6px] pt-[31px]">
                <span className="text-[14px] font-medium leading-[23.09px] text-[#1F2925]">
                  <ResponsiveLines lines={card.linkLabel.split('\n')} />
                </span>
                <ArrowRightCardIcon />
              </div>
            </div>
          </a>
        ))}
      </div>
    </SectionShell>
  );
}

export function QuestionsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <SectionShell
      id="questions"
      number="12"
      label="Questions"
      title="Common questions"
      subtitle=""
      variant="white"
    >
      <div className="mt-[18px] border-t border-[#1F2925]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div key={item.question} className="border-b border-[#DCDED9]">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-[22px] text-left"
              >
                <span className="text-[18px] font-medium leading-[1.65] text-[#1F2925]">
                  {item.question}
                </span>
                <span
                  className="flex h-[29.69px] w-[16px] shrink-0 items-center justify-center text-[24px] font-light leading-none text-[#8A6E35]"
                  aria-hidden="true"
                >
                  {isOpen ? '–' : '+'}
                </span>
              </button>

              {isOpen && (
                <div className="max-w-[760px] pb-[22px]">
                  <p className="text-[16px] leading-[26.39px] text-[#5F6863]">
                    <ResponsiveLines lines={item.answerLines} />
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}

export function DiscussOpportunitySection() {
  return (
    <section className="relative overflow-hidden bg-[#34243D] px-5 sm:px-8 lg:px-[100px]">
      <CtaBgEmblem className="pointer-events-none absolute -top-[40px] right-[-120px] h-[520px] w-[520px] lg:left-[980px] lg:right-auto" />

      <div className="relative z-10 mx-auto max-w-[1240px] py-12 lg:px-[32px] lg:py-[66px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.20fr)_minmax(0,0.80fr)] lg:gap-[48px]">
          <div className="flex flex-col gap-[12px]">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#B4965A]">
              Get in touch
            </p>
            <h2 className="text-[32px] font-medium leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47px]">
              Discuss an opportunity
            </h2>
            <p className="pt-[2px] text-[16px] leading-[26.39px] text-[#D9CFDC]">
              Building a markets-focused business, or exploring a strategic partnership?
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              Learn how the ownership model works first.
            </p>

            <div className="flex flex-wrap items-center gap-[12px] pt-[14px]">
              <Link
                href="/contact"
                className="inline-flex h-[46px] items-center gap-[10px] rounded-[2px] border border-white bg-white px-[22px] text-[14.5px] font-medium text-[#34243D] transition-colors hover:bg-[#F7F8F3]"
              >
                <span>Discuss an opportunity</span>
                <ArrowRightPlumIcon />
              </Link>
              <a
                href="#five-functions"
                className="inline-flex h-[46px] items-center rounded-[2px] border border-white/40 px-[22px] text-[14.5px] font-medium text-white transition-colors hover:bg-white/10"
              >
                Review the five functions
              </a>
            </div>
          </div>

          <div className="border border-white/20 p-[24px]">
            <div className="flex items-center gap-[10px]">
              <InfoCircleIcon />
              <h3 className="text-[14.5px] font-medium leading-[23.93px] text-white">
                Before you share anything
              </h3>
            </div>
            <p className="mt-[7.42px] text-[14.5px] leading-[23.93px] text-[#D9CFDC]">
              Please don’t send confidential business information
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              through general channels. A dedicated, privacy-reviewed
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
              route will be published when ready.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContinueSection() {
  const [email, setEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !agreed) return;
    setSubmitted(true);
  };

  return (
    <section className="bg-[#F7F8F3] px-5 pb-[51px] sm:px-8 lg:px-[100px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 pt-[51px] lg:flex-row lg:gap-[40px] lg:px-[32px]">
        <div className="shrink-0 lg:w-[200px] lg:pt-[12px]">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
            Continue
          </p>
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-[#1F2925] sm:text-[42px] sm:leading-[47px]">
            Related reading
          </h2>

          <div className="mt-[32px] grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.30fr)_minmax(0,1fr)] lg:gap-[48px]">
            <div className="border-t border-[#1F2925]">
              {RELATED_LINKS.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center justify-between border-b border-[#DCDED9] py-[18px]"
                >
                  <div>
                    <div className="text-[17px] font-medium leading-[28px] text-[#1F2925] transition-colors group-hover:text-[#34243D]">
                      {item.title}
                    </div>
                    <div className="text-[13px] leading-[1.65] text-[#5F6863]">{item.subtitle}</div>
                  </div>
                  <ArrowRightLinkIcon />
                </Link>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-[6px] border border-[#DCDED9] bg-white px-[28px] pb-[38px] pt-[28px]"
            >
              <h3 className="text-[22px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                Optional updates
              </h3>
              <p className="text-[14px] leading-[23.09px] text-[#5F6863]">
                Occasional corporate updates from Zoiko
                <span className="lg:hidden"> </span>
                <br className="hidden lg:inline" />
                Markets. Unsubscribe any time.
              </p>

              <label
                htmlFor="approach-updates-email"
                className="pt-[10px] text-[13.5px] font-medium leading-[22.28px] text-[#1F2925]"
              >
                Email
              </label>
              <input
                id="approach-updates-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder=""
                className="h-[46px] w-full rounded-[2px] border border-[#B9BDB8] bg-[#F7F8F3] px-3 text-[14.5px] text-[#1F2925] outline-none focus:border-[#34243D]"
              />

              <label className="flex cursor-pointer items-start gap-[10px] py-[10px]">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                  className="mt-[2px] h-[14.31px] w-[14.31px] shrink-0 rounded-[2.5px] border border-[#767676] accent-[#34243D]"
                />
                <span className="text-[13.5px] leading-[22.27px] text-[#5F6863]">
                  I agree to receive updates and have read the{' '}
                  <span className="underline">privacy notice</span>.
                </span>
              </label>

              <div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-[10px] rounded-[2px] border border-[#34243D] bg-[#34243D] px-[22px] py-[13.5px] text-[14.5px] font-medium text-white transition-colors hover:bg-[#26192d]"
                >
                  <span>Subscribe</span>
                  <ArrowRightWhiteIcon />
                </button>
              </div>

              {submitted && (
                <p className="pt-2 text-[13px] text-[#3C4641]">
                  Thank you. Your preference has been noted.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
