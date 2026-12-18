import React from 'react';
import Image from 'next/image';
import { CardFootnoteInfoIcon, LeverIcon } from './icons';
import { OPERATING_MODEL_CARDS, VALUE_CREATION_LEVERS } from './data';
import { ResponsiveLines, SectionShell } from './ui';

export function OperatingModelSection() {
  return (
    <SectionShell
      id="operating-model"
      number="07"
      label="Operating model"
      title={
        <>
          Governance, shared capabilities and
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          autonomy
        </>
      }
      subtitle="Three parts of the model that work together — each with clear limits."
      variant="white"
    >
      <div className="mt-[26px] grid grid-cols-1 border border-[#DCDED9] bg-white lg:grid-cols-3">
        {OPERATING_MODEL_CARDS.map((card, index) => (
          <article
            key={card.title}
            className={`flex flex-col ${
              index < OPERATING_MODEL_CARDS.length - 1
                ? 'border-b border-[#DCDED9] lg:border-b-0 lg:border-r'
                : ''
            }`}
          >
            <div className="relative h-[200px] w-full overflow-hidden">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1024px) 343px, 100vw"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col gap-[9.5px] p-[28px]">
              <h3 className="text-[22px] font-medium leading-[1.12] tracking-[-0.025em] text-[#1F2925]">
                {card.title}
              </h3>
              <p className="text-[14.5px] leading-[23.93px] text-[#5F6863]">
                <ResponsiveLines lines={card.descriptionLines} />
              </p>

              <ul className="mt-[4.5px] flex flex-col gap-[6px]">
                {card.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-[8px] text-[14.5px] leading-[23.93px] text-[#1F2925]"
                  >
                    <span className="mt-[10px] h-[3.5px] w-[3.5px] shrink-0 rounded-full bg-[#1F2925]" />
                    <span>
                      <ResponsiveLines lines={bullet.split('\n')} />
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-start gap-[8px] pt-[12px]">
                <span className="pt-[1px]">
                  <CardFootnoteInfoIcon />
                </span>
                <p className="text-[13px] leading-[21.44px] text-[#8A6E35]">
                  <ResponsiveLines lines={card.footnoteLines} />
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}

export function ValueCreationSection() {
  return (
    <SectionShell
      id="value-creation"
      number="08"
      label="Value creation"
      title="Where value can come from"
      subtitle={
        <>
          Six levers the approach is designed to strengthen. These describe opportunity — not
          <span className="lg:hidden"> </span>
          <br className="hidden lg:inline" />
          measured returns.
        </>
      }
      variant="nurse"
    >
      <div className="mt-[26px] grid grid-cols-1 gap-[1px] border border-[#DCDED9] bg-[#DCDED9] sm:grid-cols-2 lg:grid-cols-3">
        {VALUE_CREATION_LEVERS.map((lever, index) => (
          <div
            key={lever.title}
            className={`flex flex-col gap-[8px] p-[28px] lg:min-h-[177.19px] ${lever.bgClass}`}
          >
            <LeverIcon index={index} />
            <h3 className="text-[19px] font-medium leading-[1.65] tracking-[-0.015em] text-[#1F2925]">
              {lever.title}
            </h3>
            <p className="text-[14.5px] leading-[23.93px] text-[#5F6863]">
              <ResponsiveLines lines={lever.descriptionLines} />
            </p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
