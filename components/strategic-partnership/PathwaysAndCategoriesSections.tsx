import Image from "next/image";
import Link from "next/link";
import { AUDIENCE_PATHWAYS, PARTNERSHIP_CATEGORIES } from "./data";
import { EyebrowRow, PageContainer, StatusBadge } from "./ui";

export function AudiencePathwaysSection() {
  return (
    <section className="bg-[#FBF9F5] py-16 lg:py-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
            <div className="flex flex-col gap-[15px]">
              <EyebrowRow>Audience pathways</EyebrowRow>
              <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
                Start from who you are
              </h2>
            </div>

            <p className="text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              Each path jumps to the part of this page that answers your first
              question.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-3">
            {AUDIENCE_PATHWAYS.map((pathway) => (
              <Link
                key={pathway.role}
                href={pathway.href}
                className="group flex items-center gap-[16px] rounded-[18px] border border-[#E7E1E9] bg-white p-[12px] transition-colors hover:border-[#B4965A]"
              >
                <div className="relative h-[96px] w-[96px] shrink-0 overflow-hidden rounded-[14px] bg-[#150C1B]">
                  <Image
                    src={pathway.image}
                    alt=""
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-[5px] pr-2">
                  <span className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.1em] text-[#7A6230]">
                    {pathway.role}
                  </span>
                  <strong className="text-[16px] font-bold leading-[1.3] text-[#1D1722]">
                    {pathway.question}
                  </strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}

export function CategoriesSection() {
  return (
    <section id="partnership-categories" className="bg-white py-16 lg:py-[112px]">
      <PageContainer>
        <div className="flex flex-col gap-[40px] lg:gap-[56px]">
          <div className="flex flex-col items-center gap-[15px] text-center">
            <EyebrowRow centered>Partnership categories</EyebrowRow>
            <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.02em] text-[#1D1722] sm:text-[42px]">
              Five kinds of collaboration
            </h2>
            <p className="max-w-[720px] text-[17px] leading-[1.6] text-[#6B6372] sm:text-[18px]">
              The categories Zoiko Markets publicly names. Each is exploratory,
              and none implies an existing partner.
            </p>
          </div>

          {/* 6-column Bento Grid (3 top cards col-span-2, 2 bottom cards col-span-3) */}
          <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-6">
            {PARTNERSHIP_CATEGORIES.map((cat) => {
              const spanClass =
                cat.colSpan === 3 ? "lg:col-span-3" : "lg:col-span-2";
              const imgHeightClass =
                cat.colSpan === 3 ? "h-[230px]" : "h-[200px]";

              return (
                <article
                  key={cat.id}
                  id={cat.id}
                  className={`flex scroll-mt-24 flex-col overflow-hidden rounded-[18px] border border-[#E7E1E9] bg-white ${spanClass}`}
                >
                  <div className={`relative w-full overflow-hidden ${imgHeightClass}`}>
                    <Image
                      src={cat.image}
                      alt={cat.alt}
                      fill
                      sizes={
                        cat.colSpan === 3
                          ? "(min-width: 1024px) 592px, 100vw"
                          : "(min-width: 1024px) 389px, 100vw"
                      }
                      className="object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-[16px] top-[14px] text-[44px] font-extrabold leading-none tracking-[-0.04em] text-transparent"
                      style={{ WebkitTextStroke: "1.5px #FFFFFF" }}
                    >
                      {cat.number}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-[8px] p-[22px]">
                    <h3 className="text-[22px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]">
                      {cat.title}
                    </h3>
                    <p className="text-[15px] leading-[24px] text-[#4B4452]">
                      {cat.description}
                    </p>

                    <div className="py-[4px]">
                      <dl className="flex flex-col gap-[2px] rounded-[12px] bg-[#F7F3F8] px-[12px] py-[10px]">
                        <dt className="text-[11.5px] font-bold uppercase leading-[1.6] tracking-[0.08em] text-[#34243D]">
                          Diligence focus
                        </dt>
                        <dd className="text-[14.5px] leading-[23.2px] text-[#1D1722]">
                          {cat.diligenceFocus}
                        </dd>
                      </dl>
                    </div>

                    <div className="mt-auto pt-1">
                      <StatusBadge label={cat.badge} tone="lilac" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
