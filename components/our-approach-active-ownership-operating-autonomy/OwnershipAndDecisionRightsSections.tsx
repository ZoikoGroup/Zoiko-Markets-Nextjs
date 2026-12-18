import Image from 'next/image';
import {
  CENTRALIZED_FUNCTIONS,
  DECENTRALIZED_FUNCTIONS,
  DECISION_RIGHTS_ROWS,
  DECISION_ROLE_CARDS,
  MOSAIC_TILES,
  WHO_OWNS_WHAT_NOTE,
} from './data';
import {
  CentralizedIcon,
  DecentralizedIcon,
  InfoCircleIcon,
} from './icons';

export function WhoOwnsWhatSection() {
  return (
    <section
      id="who-owns-what"
      className="w-full border-b border-[#DCDED9] bg-[#F7F8F3] px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          Who owns what
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          Centralized and decentralized functions
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          Plum marks what the holding company stewards. Gold marks what operating teams own.
        </p>

        <div className="flex flex-wrap items-center gap-[18px] pt-[3px]">
          <div className="flex items-center gap-[8px]">
            <span className="h-[12px] w-[12px] shrink-0 bg-[#34243D]" />
            <span className="text-[13px] font-normal leading-[1.65em] text-[#5F6863]">
              Centralized
            </span>
          </div>
          <div className="flex items-center gap-[8px]">
            <span className="h-[12px] w-[12px] shrink-0 bg-[#B4965A]" />
            <span className="text-[13px] font-normal leading-[1.65em] text-[#5F6863]">
              Decentralized
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-[18px] pt-[33px]">
          <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-[minmax(0,1.40fr)_minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[150px_150px]">
            {MOSAIC_TILES.map((tile) => (
              <figure
                key={tile.title}
                className={`relative overflow-hidden bg-[linear-gradient(166deg,#34243D_0%,#08111F_100%)] ${
                  tile.featured
                    ? 'h-[260px] sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:h-full'
                    : 'h-[150px]'
                }`}
              >
                <Image
                  src={tile.image}
                  alt={tile.alt}
                  fill
                  sizes={tile.featured ? '(max-width: 1024px) 100vw, 474px' : '(max-width: 1024px) 100vw, 339px'}
                  className="object-cover grayscale contrast-[1.05] opacity-[0.84]"
                />
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(165deg,rgba(52,36,61,0.32)_0%,rgba(8,17,31,0.2)_100%)]" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(0deg,rgba(8,17,31,0.85)_0%,rgba(8,17,31,0)_100%)] px-[16px] py-[14px]">
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white">
                    {tile.title}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-[20px] pt-[10px] lg:grid-cols-2">
            <article className="flex flex-col border border-[#DCDED9] border-t-4 border-t-[#34243D] bg-white">
              <div className="flex items-center justify-between border-b border-[#DCDED9] bg-[rgba(247,248,243,0.94)] px-[24px] py-[22px] backdrop-blur-[10px]">
                <h3 className="text-[22px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                  Centralized
                </h3>
                <span className="rounded-[2px] border border-[#34243D] px-[10px] py-[5px] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#34243D]">
                  Holding company
                </span>
              </div>

              <div className="flex flex-col">
                {CENTRALIZED_FUNCTIONS.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`flex items-start gap-[14px] px-[24px] py-[16px] ${
                      idx < CENTRALIZED_FUNCTIONS.length - 1
                        ? 'border-b border-[#DCDED9]'
                        : ''
                    }`}
                  >
                    <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center bg-[#EFEAF2]">
                      <CentralizedIcon name={item.icon} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[14px] font-medium leading-[1.65em] text-[#5F6863]">
                        {item.title}
                      </span>
                      <span className="text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="flex flex-col border border-[#DCDED9] border-t-4 border-t-[#B4965A] bg-white">
              <div className="flex items-center justify-between border-b border-[#DCDED9] bg-[rgba(247,248,243,0.94)] px-[24px] py-[22px] backdrop-blur-[10px]">
                <h3 className="text-[22px] font-medium leading-[1.12em] tracking-[-0.025em] text-[#1F2925]">
                  Decentralized
                </h3>
                <span className="rounded-[2px] border border-[#8A6E35] px-[10px] py-[5px] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8A6E35]">
                  Operating teams
                </span>
              </div>

              <div className="flex flex-col">
                {DECENTRALIZED_FUNCTIONS.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`flex items-start gap-[14px] px-[24px] py-[16px] ${
                      idx < DECENTRALIZED_FUNCTIONS.length - 1
                        ? 'border-b border-[#DCDED9]'
                        : ''
                    }`}
                  >
                    <div className="flex h-[40px] w-[40px] shrink-0 items-center justify-center bg-[#FBF6EC]">
                      <DecentralizedIcon name={item.icon} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[14px] font-medium leading-[1.65em] text-[#5F6863]">
                        {item.title}
                      </span>
                      <span className="text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="flex items-center gap-[10px]">
            <InfoCircleIcon color="#8A6E35" />
            <p className="text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
              {WHO_OWNS_WHAT_NOTE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function DecisionRightsSection() {
  return (
    <section className="w-full border-b border-[#DCDED9] bg-white px-6 py-12 md:px-12 lg:px-[100px] lg:py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[11px] lg:px-[32px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#8A6E35]">
          Decision rights
        </p>
        <h2 className="max-w-[860px] pb-[0.52px] text-[34px] font-medium leading-[1.12em] tracking-[-0.035em] text-[#1F2925] lg:text-[46px]">
          Control boundaries, area by area
        </h2>
        <p className="max-w-[720px] pt-[1px] text-[17px] font-normal leading-[28px] text-[#5F6863]">
          A proposed model — not a formally adopted RACI.
        </p>

        <div className="flex flex-col gap-[28px] pt-[33px]">
          <div className="w-full overflow-x-auto bg-white">
            <table className="w-full min-w-[920px] border-collapse text-left">
              <caption className="pb-[12px] text-left text-[13px] font-normal leading-[1.65em] text-[#5F6863]">
                Proposed decision rights and escalation triggers
              </caption>
              <thead>
                <tr className="bg-[#F7F8F3]">
                  <th className="w-[164.63px] border-b border-[#DCDED9] px-[18px] py-[15px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5F6863]">
                    Area
                  </th>
                  <th className="w-[327.44px] border-b border-[#DCDED9] px-[18px] py-[15px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#34243D] shadow-[inset_0px_-3px_0px_0px_#34243D]">
                    Centralized stewardship
                  </th>
                  <th className="w-[362.7px] border-b border-[#DCDED9] px-[18px] py-[15px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A6E35] shadow-[inset_0px_-3px_0px_0px_#B4965A]">
                    Operating autonomy
                  </th>
                  <th className="w-[321.23px] border-b border-[#DCDED9] px-[18px] py-[15px] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A3E1C] shadow-[inset_0px_-3px_0px_0px_#9A3E1C]">
                    Proposed escalation trigger
                  </th>
                </tr>
              </thead>
              <tbody>
                {DECISION_RIGHTS_ROWS.map((row) => (
                  <tr key={row.area} className="align-top">
                    <td className="whitespace-pre-line border-b border-[#DCDED9] px-[18px] py-[15px] text-[14.5px] font-semibold leading-[23.93px] text-[#1F2925]">
                      {row.area}
                    </td>
                    <td className="whitespace-pre-line border-b border-[#DCDED9] px-[18px] py-[15px] text-[14.5px] font-normal leading-[23.93px] text-[#1F2925]">
                      {row.centralized}
                    </td>
                    <td className="whitespace-pre-line border-b border-[#DCDED9] px-[18px] py-[15px] text-[14.5px] font-normal leading-[23.93px] text-[#1F2925]">
                      {row.operating}
                    </td>
                    <td className="whitespace-pre-line border-b border-[#DCDED9] bg-[#FFF9F5] px-[18px] py-[15px] text-[14.5px] font-normal leading-[23.93px] text-[#6B3A26]">
                      {row.escalation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 border border-[#DCDED9] bg-white sm:grid-cols-2 lg:grid-cols-4">
            {DECISION_ROLE_CARDS.map((card, idx) => (
              <div
                key={card.num}
                className={`flex flex-col gap-[1.4px] p-[20px] pb-[20.89px] ${
                  idx < DECISION_ROLE_CARDS.length - 1
                    ? 'border-b border-[#DCDED9] lg:border-b-0 lg:border-r'
                    : ''
                }`}
              >
                <span className="text-[26px] font-medium tracking-[-0.03em] text-[#B4965A]">
                  {card.num}
                </span>
                <span className="text-[16px] font-semibold leading-[1.65em] text-[#1F2925]">
                  {card.title}
                </span>
                <span className="text-[14px] font-normal leading-[1.65em] text-[#5F6863]">
                  {card.desc}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
