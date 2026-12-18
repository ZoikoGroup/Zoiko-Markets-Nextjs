import React from 'react';
import { SCOPE_DOES, SCOPE_DOES_NOT } from './data';
import { ArrowRightIcon, CheckSmallIcon, ShieldCheckGoldIcon } from './icons';
import { SectionContainer } from './ui';

export function ScopeSection() {
  return (
    <section
      id="scope"
      className="border-b border-[#E7E1E9] bg-[#FBF9F5] py-[48px]"
    >
      <SectionContainer>
        <div className="flex flex-col gap-[24px]">
          <div className="flex items-center gap-[10px]">
            <ShieldCheckGoldIcon className="h-5 w-5 shrink-0 text-[#7A6230]" />
            <h2 className="text-[15px] font-bold uppercase leading-[1.15em] tracking-[0.12em] text-[#7A6230]">
              Scope, before anything else
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)]">
            {/* Card 1 */}
            <div className="flex flex-col gap-[14px] rounded-[16px] border border-[#E7E1E9] bg-white p-[26px]">
              <h3 className="text-[17px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                What Zoiko Markets does
              </h3>
              <ul className="flex flex-col gap-[12px]">
                {SCOPE_DOES.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-[10px]">
                    <span className="mt-[2px] flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full bg-[#F7F3F8] text-[#34243D]">
                      <CheckSmallIcon className="h-[14px] w-[14px]" />
                    </span>
                    <span className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#1D1722]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 2 (Center Highlight) */}
            <div className="flex flex-col gap-[14px] rounded-[16px] border border-[#34243D] bg-[#34243D] p-[26px]">
              <h3 className="text-[17px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#D7C08F]">
                What it does not do
              </h3>
              <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[rgba(255,255,255,0.82)]">
                {
                  'Zoiko Markets is a specialist holding company. It does\nnot act as a broker-dealer, investment adviser,\nexchange, trading venue, bank, custodian or execution\nservice.'
                }
              </p>
              <ul className="flex flex-col gap-[9.5px] pt-[2px]">
                {SCOPE_DOES_NOT.map((item) => (
                  <li key={item} className="flex items-center gap-[10px]">
                    <ArrowRightIcon className="h-[16px] w-[16px] shrink-0 text-[#D7C08F]" />
                    <span className="text-[15px] font-medium leading-[1.6em] text-white">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col gap-[14px] rounded-[16px] border border-[#E7E1E9] border-l-[3px] border-l-[#B4965A] bg-white p-[26px]">
              <h3 className="text-[17px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                About availability
              </h3>
              <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#4B4452]">
                {
                  'Focus-area descriptions express strategic\nintent and design direction. They do not\nestablish that a particular service,\nintegration or market coverage is\navailable.'
                }
              </p>
            </div>
          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
