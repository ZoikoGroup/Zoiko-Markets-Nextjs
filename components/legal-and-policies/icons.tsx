import type { NoticeKey, StateIconKey } from './data';

export function DownArrowIcon({
  color = '#34243D',
  size = 18,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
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

export function HeroStatusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
        strokeWidth="1.66667"
        strokeLinecap="round"
        stroke="#D7C08F"
      />
      <path
        d="M10 9.16602V13.3327M10 6.66602H10.0083"
        strokeWidth="1.66667"
        strokeLinecap="round"
        stroke="#D7C08F"
      />
    </svg>
  );
}

export function InfoCircleDarkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
        strokeWidth="1.66667"
        strokeLinecap="round"
        stroke="#34243D"
      />
      <path
        d="M10 9.16602V13.3327M10 6.66602H10.0083"
        strokeWidth="1.66667"
        strokeLinecap="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function GoldSealIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path
        d="M23.3333 6.66602L33.3333 16.666M18.3333 11.666L28.3333 21.666M5 34.9993L18.3333 21.666M13.3333 16.666L21.6667 8.33268L31.6667 18.3327L23.3333 26.666L13.3333 16.666Z"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#150C1B"
      />
    </svg>
  );
}

export function NoticeIcon({ type }: { type: NoticeKey }) {
  switch (type) {
    case 'terms':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M5.5 2.75H12.8333L16.5 6.41667V19.25H5.5V2.75Z"
            strokeWidth="1.65"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M12.8333 2.75V6.41667H16.5M8.25 11H13.75M8.25 14.6667H13.75"
            strokeWidth="1.65"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'privacy':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M6.41732 10.084H15.584C16.5965 10.084 17.4173 10.9048 17.4173 11.9173V17.4173C17.4173 18.4298 16.5965 19.2507 15.584 19.2507H6.41732C5.4048 19.2507 4.58398 18.4298 4.58398 17.4173V11.9173C4.58398 10.9048 5.4048 10.084 6.41732 10.084Z"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M7.33398 10.0833V6.41667C7.33398 5.44421 7.72029 4.51158 8.40793 3.82394C9.09556 3.13631 10.0282 2.75 11.0007 2.75C11.9731 2.75 12.9057 3.13631 13.5934 3.82394C14.281 4.51158 14.6673 5.44421 14.6673 6.41667V10.0833"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'cookies':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M2.75 6.41667L11 2.75L19.25 6.41667V15.5833L11 19.25L2.75 15.5833V6.41667Z"
            strokeWidth="1.65"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M2.75 6.41602L11 10.0827M11 10.0827L19.25 6.41602M11 10.0827V19.2493"
            strokeWidth="1.65"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'prefs':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M13.75 11C13.75 12.5188 12.5188 13.75 11 13.75C9.48122 13.75 8.25 12.5188 8.25 11C8.25 9.48122 9.48122 8.25 11 8.25C12.5188 8.25 13.75 9.48122 13.75 11Z"
            strokeWidth="1.65"
            stroke="#E9DBB9"
          />
          <path
            d="M11.0007 1.83398V4.58398M11.0007 17.4173V20.1673M1.83398 11.0007H4.58398M17.4173 11.0007H20.1673M4.49232 4.49232L6.41732 6.41732M15.584 15.584L17.509 17.509M4.49232 17.509L6.41732 15.584M15.584 6.41732L17.509 4.49232"
            strokeWidth="1.65"
            stroke="#E9DBB9"
          />
        </svg>
      );
  }
}

export function DocumentStateIcon({ type }: { type: StateIconKey }) {
  switch (type) {
    case 'unpublished':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 3H14L18 7V21H6V3Z"
            strokeWidth="1.8"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M14 3V7H18M9 12H15M9 16H15"
            strokeWidth="1.8"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'pending':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M18 11C18 14.866 14.866 18 11 18C7.13401 18 4 14.866 4 11C4 7.13401 7.13401 4 11 4C14.866 4 18 7.13401 18 11Z"
            strokeWidth="1.8"
            strokeLinecap="round"
            stroke="#34243D"
          />
          <path
            d="M20 20L16 16"
            strokeWidth="1.8"
            strokeLinecap="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'withdrawn':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
            strokeWidth="2"
            strokeLinecap="round"
            stroke="#34243D"
          />
          <path
            d="M5.59961 5.60156L18.3996 18.4016"
            strokeWidth="2"
            strokeLinecap="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'unavailable':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20 10.9989C19.7999 9.32631 19.0769 7.75957 17.9341 6.52197C16.7914 5.28438 15.2871 4.4391 13.6357 4.10661C11.9843 3.77412 10.2701 3.97138 8.73744 4.67029C7.20476 5.3692 5.9318 6.53408 5.1 7.9989M4 3.9989V7.9989H8M4 12.9989C4.20011 14.6715 4.92307 16.2382 6.06586 17.4758C7.20864 18.7134 8.71293 19.5587 10.3643 19.8912C12.0157 20.2237 13.7299 20.0264 15.2626 19.3275C16.7952 18.6286 18.0682 17.4637 18.9 15.9989M20 19.9989V15.9989H16"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
  }
}

export function ContactAlertIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M9 2.25L16.5 15.75H1.5L9 2.25Z"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D7C08F"
      />
      <path
        d="M9 7.5V11.25M9 13.5H9.0075"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D7C08F"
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

export function NeutralStatusPill({
  label,
  surface = 'grey',
}: {
  label: string;
  surface?: 'grey' | 'white';
}) {
  return (
    <span
      className={`inline-flex h-[28.25px] w-fit shrink-0 items-center gap-[8px] whitespace-nowrap rounded-full border border-[#DCDBE0] pl-[13px] pr-[13px] ${
        surface === 'white' ? 'bg-white/[0.95]' : 'bg-[#ECECEE]'
      }`}
    >
      <span
        aria-hidden="true"
        className="h-[8px] w-[8px] shrink-0 rounded-full border-2 border-[#4F4C55]"
      />
      <span className="text-[12.5px] font-semibold leading-[1.3em] tracking-[0.01em] text-[#4F4C55]">
        {label}
      </span>
    </span>
  );
}
