import React from 'react';

export function SectionShell({
  id,
  number,
  label,
  title,
  subtitle,
  variant = 'white',
  children,
}: {
  id?: string;
  number: string;
  label: string;
  title: React.ReactNode;
  subtitle: React.ReactNode;
  variant?: 'white' | 'nurse' | 'firefly' | 'firefly-gradient';
  children: React.ReactNode;
}) {
  const isDark = variant === 'firefly' || variant === 'firefly-gradient';

  const sectionBgClass =
    variant === 'nurse'
      ? 'bg-[#E8EEE7] border-b border-[#DCDED9]'
      : variant === 'firefly'
        ? 'bg-[#08111F] border-b border-[#08111F]'
        : variant === 'firefly-gradient'
          ? 'border-b border-[#08111F]'
          : 'bg-white border-b border-[#DCDED9]';

  const sectionPadding = variant === 'firefly' ? 'py-16 lg:py-[96px]' : 'py-12 lg:py-[50px]';

  return (
    <section
      id={id}
      className={`${sectionBgClass} ${sectionPadding} scroll-mt-24 px-5 sm:px-8 lg:px-[100px]`}
      style={
        variant === 'firefly-gradient'
          ? {
              background:
                'linear-gradient(197deg, rgba(180, 150, 90, 0.2) 14%, rgba(74, 53, 89, 0.2) 67%), #08111F',
            }
          : undefined
      }
    >
      <div className="mx-auto max-w-[1240px] lg:px-[32px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-[40px]">
          <div className="shrink-0 lg:w-[102px]">
            <div className="flex items-baseline gap-3 lg:flex-col lg:gap-1">
              <span
                className="select-none text-[42px] font-medium leading-none tracking-[-0.04em] lg:text-[56px]"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '1px #B4965A',
                }}
              >
                {number}
              </span>
              <span
                className={`text-[11.5px] font-semibold uppercase tracking-[0.18em] ${
                  isDark ? 'text-[#B4965A]' : 'text-[#8A6E35]'
                }`}
              >
                {label}
              </span>
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h2
              className={`max-w-[780px] text-[32px] font-medium leading-[1.12] tracking-[-0.03em] sm:text-[42px] sm:leading-[47px] ${
                isDark ? 'text-white' : 'text-[#1F2925]'
              }`}
            >
              {title}
            </h2>
            <p
              className={`mt-[14px] max-w-[700px] text-[16px] leading-[26px] sm:text-[17px] sm:leading-[28.05px] ${
                isDark ? 'text-[#AEB7C2]' : 'text-[#5F6863]'
              }`}
            >
              {subtitle}
            </p>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ResponsiveLines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {line}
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
