import type { FeedbackIconKey, PillTone, SupportIconKey } from './data';

export function DownArrowIcon({
  color = 'white',
  size = 18,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9 3.75V14.25M13.5 9.75L9 14.25L4.5 9.75"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}

export function HeroTargetIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M19.25 11C19.25 15.5563 15.5563 19.25 11 19.25C6.44365 19.25 2.75 15.5563 2.75 11C2.75 6.44365 6.44365 2.75 11 2.75C15.5563 2.75 19.25 6.44365 19.25 11Z"
        strokeWidth="1.65"
        stroke="#34243D"
      />
      <path
        d="M15.5827 10.9993C15.5827 13.5307 13.5307 15.5827 10.9993 15.5827C8.46804 15.5827 6.41602 13.5307 6.41602 10.9993C6.41602 8.46804 8.46804 6.41602 10.9993 6.41602C13.5307 6.41602 15.5827 8.46804 15.5827 10.9993Z"
        strokeWidth="1.65"
        stroke="#34243D"
      />
      <path
        d="M11 12.375C11.7594 12.375 12.375 11.7594 12.375 11C12.375 10.2406 11.7594 9.625 11 9.625C10.2406 9.625 9.625 10.2406 9.625 11C9.625 11.7594 10.2406 12.375 11 12.375Z"
        fill="#34243D"
        strokeWidth="1.65"
        stroke="#34243D"
      />
    </svg>
  );
}

export function SupportAreaIcon({ type }: { type: SupportIconKey }) {
  switch (type) {
    case 'keyboard':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
            strokeWidth="1.5"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M12.9173 7.08203L11.2507 11.2487L7.08398 12.9154L8.75065 8.7487L12.9173 7.08203Z"
            strokeWidth="1.5"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'vision':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M1.66602 10.0013C1.66602 10.0013 4.58268 4.16797 9.99935 4.16797C15.416 4.16797 18.3327 10.0013 18.3327 10.0013C18.3327 10.0013 15.416 15.8346 9.99935 15.8346C4.58268 15.8346 1.66602 10.0013 1.66602 10.0013Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M12.5 10C12.5 11.3807 11.3807 12.5 10 12.5C8.61929 12.5 7.5 11.3807 7.5 10C7.5 8.61929 8.61929 7.5 10 7.5C11.3807 7.5 12.5 8.61929 12.5 10Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'media':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
            strokeWidth="1.5"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M8.33398 7.08203L12.5007 9.9987L8.33398 12.9154V7.08203Z"
            strokeWidth="1.5"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'forms':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M3.33398 16.668L6.66732 15.8346L15.834 6.66797L13.334 4.16797L4.16732 13.3346L3.33398 16.668Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M11.668 5.83594L14.168 8.33594"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
  }
}

export function CheckMarkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M3 6.25L5 8.25L9 3.75"
        strokeWidth="1.29706"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function FeedbackPromptIcon({ type }: { type: FeedbackIconKey }) {
  switch (type) {
    case 'where':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M9.16602 12.8345C9.5072 13.1809 9.91387 13.456 10.3624 13.6438C10.8109 13.8316 11.2923 13.9283 11.7785 13.9283C12.2648 13.9283 12.7461 13.8316 13.1946 13.6438C13.6432 13.456 14.0498 13.1809 14.391 12.8345L17.141 10.0845C17.8339 9.3916 18.2231 8.45185 18.2231 7.47198C18.2231 6.4921 17.8339 5.55235 17.141 4.85948C16.4481 4.1666 15.5084 3.77734 14.5285 3.77734C13.5486 3.77734 12.6089 4.1666 11.916 4.85948L10.9993 5.77614"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M12.8325 9.16809C12.4913 8.82164 12.0847 8.54652 11.6362 8.35872C11.1876 8.17093 10.7063 8.07422 10.22 8.07422C9.73378 8.07422 9.2524 8.17093 8.80389 8.35872C8.35538 8.54652 7.9487 8.82164 7.60752 9.16809L4.85752 11.9181C4.16465 12.611 3.77539 13.5507 3.77539 14.5306C3.77539 15.5105 4.16465 16.4502 4.85752 17.1431C5.5504 17.836 6.49015 18.2252 7.47002 18.2252C8.4499 18.2252 9.38965 17.836 10.0825 17.1431L10.9992 16.2264"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'kind':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M11 2.75L19.25 7.33333L11 11.9167L2.75 7.33333L11 2.75Z"
            strokeWidth="1.65"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M2.75 11.918L11 16.5013L19.25 11.918"
            strokeWidth="1.65"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'setup':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M13.75 11C13.75 12.5188 12.5188 13.75 11 13.75C9.48122 13.75 8.25 12.5188 8.25 11C8.25 9.48122 9.48122 8.25 11 8.25C12.5188 8.25 13.75 9.48122 13.75 11Z"
            strokeWidth="1.65"
            stroke="#E9DBB9"
          />
          <path
            d="M11.0007 1.83203V4.58203M11.0007 17.4154V20.1654M1.83398 10.9987H4.58398M17.4173 10.9987H20.1673M4.49232 4.49036L6.41732 6.41536M15.584 15.582L17.509 17.507M4.49232 17.507L6.41732 15.582M15.584 6.41536L17.509 4.49036"
            strokeWidth="1.65"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'reply':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M4.58333 4.58203H17.4167C18.4292 4.58203 19.25 5.40284 19.25 6.41536V15.582C19.25 16.5946 18.4292 17.4154 17.4167 17.4154H4.58333C3.57081 17.4154 2.75 16.5946 2.75 15.582V6.41536C2.75 5.40284 3.57081 4.58203 4.58333 4.58203Z"
            strokeWidth="1.65"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M2.75 6.41406L11 11.9141L19.25 6.41406"
            strokeWidth="1.65"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
  }
}

export function FeedbackWarnIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M9.99935 2.5L15.8327 5V9.16667C15.8327 13.3333 12.916 16.25 9.99935 17.5C7.08268 16.25 4.16602 13.3333 4.16602 9.16667V5L9.99935 2.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#7A6230"
      />
      <path
        d="M7.5 9.9987L9.16667 11.6654L12.5 8.33203"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#7A6230"
      />
    </svg>
  );
}

export function ProcurementWarnIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M9 2.25L16.5 15.75H1.5L9 2.25Z"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A6A2C"
      />
      <path
        d="M9 7.5V11.25M9 13.5H9.0075"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#8A6A2C"
      />
    </svg>
  );
}

export function FaqToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] transition-colors ${
        isOpen ? 'bg-[#34243D]' : 'bg-[#F7F3F8]'
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
        className={`transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
      >
        <path
          d="M9 3.75V14.25M3.75 9H14.25"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke={isOpen ? 'white' : '#34243D'}
        />
      </svg>
    </span>
  );
}

export function StatusPill({ label, tone }: { label: string; tone: PillTone }) {
  const styles: Record<
    PillTone,
    {
      container: string;
      dot: string;
      text: string;
    }
  > = {
    green: {
      container: 'bg-[#E3F3EA] border-[#C5E5D2]',
      dot: 'bg-[#1F6A43] rounded-[3.5px]',
      text: 'text-[#1F6A43]',
    },
    purple: {
      container: 'bg-[#ECE8F6] border-[#D9D1EF]',
      dot: 'bg-[#4A3A78] rounded-[3.5px]',
      text: 'text-[#4A3A78]',
    },
    neutral: {
      container: 'bg-[#ECECEE] border-[#DCDBE0]',
      dot: 'border-2 border-[#4F4C55] rounded-full w-[8px] h-[8px]',
      text: 'text-[#4F4C55]',
    },
    'white-green': {
      container: 'bg-white border-[#C5E5D2]',
      dot: 'bg-[#1F6A43] rounded-[3.5px]',
      text: 'text-[#1F6A43]',
    },
    'white-neutral': {
      container: 'bg-white border-[#DCDBE0]',
      dot: 'border-2 border-[#4F4C55] rounded-full w-[8px] h-[8px]',
      text: 'text-[#4F4C55]',
    },
    'white-purple': {
      container: 'bg-white border-[#D9D1EF]',
      dot: 'bg-[#4A3A78] rounded-[3.5px]',
      text: 'text-[#4A3A78]',
    },
  };

  const s = styles[tone];
  const isRing = tone === 'neutral' || tone === 'white-neutral';

  return (
    <span
      className={`inline-flex h-[28.25px] w-fit shrink-0 items-center gap-[8px] whitespace-nowrap rounded-full border pl-[13px] pr-[13px] ${s.container}`}
    >
      <span
        aria-hidden="true"
        className={isRing ? s.dot : `h-[7px] w-[7px] shrink-0 ${s.dot}`}
      />
      <span
        className={`text-[12.5px] font-semibold leading-[1.3em] tracking-[0.01em] ${s.text}`}
      >
        {label}
      </span>
    </span>
  );
}
