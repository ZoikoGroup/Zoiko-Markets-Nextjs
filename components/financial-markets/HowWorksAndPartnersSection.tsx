import Image from 'next/image';
import React from 'react';
import { HOW_ZOIKO_WORKS_ITEMS, PARTNER_AREAS } from './data';
import {
  ArrowRightIcon,
  CpuChipIcon,
  HandshakeIcon,
  LayersStackIcon,
  MagnifierIcon,
  NetworkNodesIcon,
} from './icons';
import { EyebrowLabel, SectionContainer, SectionNote, StatusPill } from './ui';

function renderPartnerIcon(icon: 'layers' | 'cpu' | 'network' | 'search' | 'handshake') {
  const cls = 'h-[22px] w-[22px] text-[#D7C08F]';
  switch (icon) {
    case 'layers':
      return <LayersStackIcon className={cls} />;
    case 'cpu':
      return <CpuChipIcon className={cls} />;
    case 'network':
      return <NetworkNodesIcon className={cls} />;
    case 'search':
      return <MagnifierIcon className={cls} />;
    case 'handshake':
      return <HandshakeIcon className={cls} />;
  }
}

export function HowWorksAndPartnersSection() {
  return (
    <>
      {/* FM-15 HOW ZOIKO WORKS */}
      <section id="how-zoiko-works" className="bg-[#F7F3F8] py-[112px]">
        <SectionContainer className="flex flex-col gap-[28px]">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15.15px] pt-[6.1px]">
              <EyebrowLabel text="How Zoiko works" tone="light" />
              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                {'An ownership model for\nspecialist businesses'}
              </h2>
            </div>
            <div>
              <p className="whitespace-pre-line pb-[0.7px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
                {
                  'Zoiko Markets owns and stewards businesses rather than serving\nmarket clients directly. Five themes shape how it does that.'
                }
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[16px] pt-[28px] sm:grid-cols-2 lg:grid-cols-5">
            {HOW_ZOIKO_WORKS_ITEMS.map((item) => (
              <article
                key={item.num}
                className="flex flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white"
              >
                <div className="relative h-[170px] w-full shrink-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 224px"
                    className="object-cover"
                  />
                </div>

                <div className="relative flex flex-1 flex-col gap-[6px] px-[20px] pt-[30px] pb-[24px]">
                  <span className="absolute -top-[22px] left-[20px] flex h-[44px] w-[44px] items-center justify-center rounded-[22px] border-4 border-white bg-[#34243D] text-[14px] font-bold leading-[1.6em] text-[#D7C08F]">
                    {item.num}
                  </span>

                  <h3 className="whitespace-pre-line text-[17px] font-semibold leading-[1.3em] tracking-[-0.02em] text-[#1D1722]">
                    {item.title}
                  </h3>
                  <p className="whitespace-pre-line text-[14.5px] font-normal leading-[23.2px] text-[#4B4452]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <SectionNote
            text="Describes an approach. No investment, acquisition, funding or return is offered or guaranteed."
            tone="light"
            align="start"
          />
        </SectionContainer>
      </section>

      {/* FM-16 STRATEGIC PARTNER QUALIFICATION */}
      <section className="bg-white py-[112px]">
        <SectionContainer>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-[72px]">
            {/* Left Collaboration Pillars */}
            <div className="flex flex-col gap-[15.1px] pt-[6.1px]">
              <EyebrowLabel text="Strategic partners" tone="light" />
              <h2 className="whitespace-pre-line text-[34px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                {'Where collaboration could\nmake sense'}
              </h2>
              <p className="whitespace-pre-line pt-[1.8px] pb-[0.7px] text-[17px] font-normal leading-[1.6em] text-[#6B6372] lg:text-[18px]">
                {
                  'We may explore collaborations in these areas. Nothing here is an open\napplication, and no agreement, review period or financing is promised.'
                }
              </p>

              <div className="grid grid-cols-1 gap-[12px] pt-[16.9px] sm:grid-cols-2">
                {PARTNER_AREAS.map((area) => (
                  <div
                    key={area.title}
                    className={`flex items-center gap-[14px] rounded-[14px] border border-[#E7E1E9] bg-white p-[16px] ${
                      area.fullSpan ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#34243D]">
                      {renderPartnerIcon(area.icon)}
                    </div>
                    <div className="flex flex-col gap-[1.9px]">
                      <div className="text-[15.5px] font-bold leading-[1.6em] text-[#1D1722]">
                        {area.title}
                      </div>
                      <p className="whitespace-pre-line text-[13.5px] font-normal leading-[1.6em] text-[#6B6372]">
                        {area.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Photo + Floating Notice Card */}
            <div className="flex flex-col items-center">
              <div
                className="relative h-[340px] w-full overflow-hidden rounded-[18px] sm:h-[406.07px]"
                style={{
                  boxShadow: '0px 24px 60px -28px rgba(52, 36, 61, 0.35)',
                }}
              >
                <Image
                  src="/images/financial-markets/partner-photo.webp"
                  alt="Two people talking in a bright, relaxed meeting space"
                  fill
                  sizes="(max-width: 1024px) 100vw, 508px"
                  className="object-cover"
                />
              </div>

              <div
                className="relative z-10 -mt-[72px] flex w-[92%] max-w-[459.61px] flex-col gap-[12px] rounded-[16px] border border-[#E7E1E9] bg-white p-[24px]"
                style={{
                  boxShadow: '0px 24px 60px -28px rgba(52, 36, 61, 0.35)',
                }}
              >
                <div>
                  <StatusPill
                    label="Contact pathway not yet available"
                    variant="contact-unavailable"
                  />
                </div>

                <p className="whitespace-pre-line text-[15px] font-normal leading-[24px] text-[#4B4452]">
                  {
                    'A partnership inquiry will open once a staffed, privacy-\nreviewed pathway is live. Until then, the focus areas\nbelow are the best place to learn more.'
                  }
                </p>

                <div className="flex items-start gap-[10px] rounded-[12px] border border-[#F0DFB8] bg-[#FDF6E9] px-[14px] py-[12px]">
                  <ArrowRightIcon className="mt-[2px] h-[18px] w-[18px] shrink-0 text-[#5B4720]" />
                  <p className="whitespace-pre-line text-[13.5px] font-normal leading-[1.6em] text-[#5B4720]">
                    {
                      "When it opens, please don't send confidential deal\nmaterials, credentials, nonpublic trading information or\npersonal financial records through a public inquiry."
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </SectionContainer>
      </section>
    </>
  );
}
