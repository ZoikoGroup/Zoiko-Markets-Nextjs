import Image from "next/image";
import { LEVER_DEEP_DIVES } from "./data";
import { EyebrowRow, PageContainer, StatusBadge } from "./ui";

export function LeverDeepDivesSection() {
  return (
    <section id="how-each-lever-works" className="bg-white py-16 lg:py-[112px]">
      <PageContainer>
        <div className="flex flex-col items-center gap-[15px] text-center">
          <EyebrowRow centered>How each lever works</EyebrowRow>
          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
            Who supports, and who owns, each lever
          </h2>
          <p className="max-w-[720px] text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
            For every lever, the group can support while the operating company
            stays in charge of its own business.
          </p>
        </div>

        <div className="mt-[28px] flex flex-col">
          {LEVER_DEEP_DIVES.map((item, idx) => {
            const isImageRight = item.imageSide === "right";
            const topPad = idx === 0 ? "pt-[48px] pb-[28px]" : "py-[28px]";

            return (
              <article
                key={item.id}
                id={item.id}
                className={`grid scroll-mt-24 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[56px] ${topPad} ${
                  item.hasTopDivider ? "border-t border-[#E7E1E9]" : ""
                }`}
              >
                {/* Photo block */}
                <div
                  className={`relative h-[300px] w-full overflow-hidden rounded-[22px] sm:h-[393px] ${
                    isImageRight ? "lg:order-2" : "lg:order-1"
                  }`}
                  style={{
                    boxShadow: "0px 24px 60px -28px rgba(52, 36, 61, 0.35)",
                  }}
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 572px, 100vw"
                    className="object-cover"
                  />
                </div>

                {/* Copy & Ownership boxes */}
                <div
                  className={`flex flex-col gap-[8px] ${
                    isImageRight ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <span className="text-[14px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230] sm:text-[16px]">
                    {item.eyebrow}
                  </span>

                  <h3 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722] sm:text-[28px]">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="text-[16px] leading-[1.6] text-[#4B4452]">
                      {item.description}
                    </p>
                  )}

                  {item.proposedCapabilities && (
                    <ul className="flex flex-col gap-[6px] pt-[2px]">
                      {item.proposedCapabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-center justify-between gap-3 rounded-[12px] border border-[#E7E1E9] bg-white px-[14px] py-[10px]"
                        >
                          <span className="text-[15px] font-semibold leading-[1.6] text-[#1D1722]">
                            {cap}
                          </span>
                          <StatusBadge label="Proposed model" tone="lilac" />
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="grid grid-cols-1 gap-[10px] pt-[10px] sm:grid-cols-2">
                    <div className="flex flex-col gap-[4px] rounded-[14px] bg-[#F7F3F8] p-[16px]">
                      <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#34243D]">
                        Group-level support
                      </span>
                      <p className="whitespace-pre-line text-[14.5px] leading-[23.2px] text-[#1D1722]">
                        {item.groupSupport}
                      </p>
                    </div>

                    <div className="flex flex-col gap-[4px] rounded-[14px] border border-[#F0DFB8] bg-[#FFFAF0] p-[16px]">
                      <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#7A6230]">
                        Operating company owns
                      </span>
                      <p className="whitespace-pre-line text-[14.5px] leading-[23.2px] text-[#1D1722]">
                        {item.operatingOwns}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </PageContainer>
    </section>
  );
}
