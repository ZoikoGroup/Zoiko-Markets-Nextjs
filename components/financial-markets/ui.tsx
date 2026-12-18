import React from 'react';
import { InfoCircleSmallIcon } from './icons';

export function SectionContainer({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-6 sm:px-10 xl:px-[40px] ${className}`}>
      {children}
    </div>
  );
}

export function EyebrowLabel({
  text,
  tone = 'light',
  centered = false,
}: {
  text: string;
  tone?: 'light' | 'dark';
  centered?: boolean;
}) {
  const colorClass = tone === 'dark' ? 'text-[#D7C08F]' : 'text-[#7A6230]';
  return (
    <div
      className={`flex items-center gap-[10px] ${centered ? 'justify-center' : 'justify-start'}`}
    >
      <span className="inline-block h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
      <span
        className={`text-[13px] font-semibold uppercase leading-[1.6em] tracking-[0.14em] ${colorClass}`}
      >
        {text}
      </span>
      {centered && (
        <span className="inline-block h-[2px] w-[28px] shrink-0 rounded-[2px] bg-[#B4965A]" />
      )}
    </div>
  );
}

export type StatusPillVariant =
  | 'strategic'
  | 'designed'
  | 'verified'
  | 'being-developed'
  | 'draft'
  | 'contact-unavailable'
  | 'source-derived'
  | 'not-verified';

export function StatusPill({
  label,
  variant = 'strategic',
  className = '',
}: {
  label: string;
  variant?: StatusPillVariant;
  className?: string;
}) {
  const styles: Record<
    StatusPillVariant,
    { bg: string; border: string; text: string; dotBg?: string; dotBorder?: string }
  > = {
    strategic: {
      bg: 'bg-[#F5ECD9]',
      border: 'border-[#E9D7B0]',
      text: 'text-[#6E5524]',
      dotBg: 'bg-[#6E5524]',
    },
    designed: {
      bg: 'bg-[#ECE8F6]',
      border: 'border-[#D9D1EF]',
      text: 'text-[#4A3A78]',
      dotBg: 'bg-[#4A3A78]',
    },
    verified: {
      bg: 'bg-[#E3F3EA]',
      border: 'border-[#C5E5D2]',
      text: 'text-[#1F6A43]',
      dotBg: 'bg-[#1F6A43]',
    },
    'source-derived': {
      bg: 'bg-[#E3F3EA]',
      border: 'border-[#C5E5D2]',
      text: 'text-[#1F6A43]',
      dotBg: 'bg-[#1F6A43]',
    },
    'being-developed': {
      bg: 'bg-[#E7EEFA]',
      border: 'border-[#CDDBF3]',
      text: 'text-[#2C4F86]',
      dotBg: 'bg-[#2C4F86]',
    },
    draft: {
      bg: 'bg-[#ECECEE]',
      border: 'border-[#DCDBE0]',
      text: 'text-[#4F4C55]',
      dotBorder: 'border-2 border-[#4F4C55]',
    },
    'contact-unavailable': {
      bg: 'bg-[#ECECEE]',
      border: 'border-[#DCDBE0]',
      text: 'text-[#4F4C55]',
      dotBorder: 'border-2 border-[#4F4C55]',
    },
    'not-verified': {
      bg: 'bg-[#ECECEE]',
      border: 'border-[#DCDBE0]',
      text: 'text-[#4F4C55]',
      dotBorder: 'border-2 border-[#4F4C55]',
    },
  };

  const s = styles[variant];
  return (
    <span
      className={`inline-flex h-[28.25px] shrink-0 items-center gap-[8px] whitespace-nowrap rounded-full border px-[12px] text-[12.5px] font-semibold leading-[1.3em] tracking-[0.01em] ${s.bg} ${s.border} ${s.text} ${className}`}
    >
      {s.dotBg ? (
        <span className={`h-[7px] w-[7px] shrink-0 rounded-[3.5px] ${s.dotBg}`} />
      ) : (
        <span className={`h-[8px] w-[8px] shrink-0 rounded-full ${s.dotBorder}`} />
      )}
      <span>{label}</span>
    </span>
  );
}

export function SectionNote({
  text,
  tone = 'light',
  align = 'center',
}: {
  text: string;
  tone?: 'light' | 'dark';
  align?: 'start' | 'center';
}) {
  const iconColor = tone === 'dark' ? 'text-[#D7C08F]' : 'text-[#7A6230]';
  const textColor = tone === 'dark' ? 'text-[rgba(255,255,255,0.72)]' : 'text-[#6B6372]';
  const alignClass = align === 'start' ? 'justify-start text-left' : 'justify-center text-center';

  return (
    <div className={`flex items-center gap-[8px] pt-[1.39px] pb-[16px] ${alignClass}`}>
      <InfoCircleSmallIcon className={`h-4 w-4 shrink-0 ${iconColor}`} />
      <p className={`text-[14px] font-normal leading-[22.4px] ${textColor}`}>{text}</p>
    </div>
  );
}
