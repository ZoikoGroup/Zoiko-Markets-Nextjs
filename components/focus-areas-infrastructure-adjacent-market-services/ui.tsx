import React from 'react';

export function ResponsiveLines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          <span className="lg:whitespace-nowrap">{line}</span>
          {i < lines.length - 1 && (
            <>
              <span className="lg:hidden"> </span>
              <br className="hidden lg:inline" />
            </>
          )}
        </React.Fragment>
      ))}
    </>
  );
}

export function SectionHeader({
  eyebrow,
  titleLines,
  subtitleLines,
  isDark = false,
}: {
  eyebrow: string;
  titleLines: readonly string[];
  subtitleLines: readonly string[];
  isDark?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[48px]">
      <div className="flex flex-col gap-[11px]">
        <p
          className={`text-[11.5px] font-semibold uppercase tracking-[0.18em] ${
            isDark ? 'text-[#B4965A]' : 'text-[#8A6E35]'
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`text-[32px] font-medium leading-[1.12] tracking-[-0.035em] sm:text-[44px] sm:leading-[49.27px] ${
            isDark ? 'text-white' : 'text-[#1F2925]'
          }`}
        >
          <ResponsiveLines lines={titleLines} />
        </h2>
      </div>

      <p
        className={`text-[15px] leading-[25px] lg:text-[15.5px] lg:leading-[26px] xl:text-[16.5px] xl:leading-[27.23px] ${
          isDark ? 'text-[#AEB7C2]' : 'text-[#5F6863]'
        }`}
      >
        {subtitleLines.map((line, i) => (
          <React.Fragment key={i}>
            <span className="lg:whitespace-nowrap">{line}</span>
            {i < subtitleLines.length - 1 && (
              <>
                <span className="lg:hidden"> </span>
                <br className="hidden lg:inline" />
              </>
            )}
          </React.Fragment>
        ))}
      </p>
    </div>
  );
}
