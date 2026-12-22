import type { PrincipleIconKey } from './data';

export function DownArrowIcon({
  color = '#34243D',
  size = 18,
  className = '',
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={className}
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

export function HeroEvidenceIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.99935 2.5L15.8327 5V9.16667C15.8327 13.3333 12.916 16.25 9.99935 17.5C7.08268 16.25 4.16602 13.3333 4.16602 9.16667V5L9.99935 2.5Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#34243D"
      />
      <path
        d="M7.5 10.0007L9.16667 11.6673L12.5 8.33398"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function HeroOrbitRings() {
  return (
    <svg
      width="700"
      height="700"
      viewBox="0 0 700 700"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute left-[49.94%] top-[46%] h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2"
    >
      <circle
        cx="350"
        cy="350"
        r="189.5"
        stroke="#D7C08F"
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      <circle
        cx="350"
        cy="350"
        r="269.5"
        stroke="#D7C08F"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      <circle
        cx="350"
        cy="350"
        r="349.5"
        stroke="#D7C08F"
        strokeOpacity="0.12"
        strokeWidth="1"
      />
    </svg>
  );
}

export function BoundaryEntityIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.66732 19.25V4.58333L11.0007 2.75V19.25M11.0007 7.33333H18.334V19.25M1.83398 19.25H20.1673"
        strokeWidth="1.65"
        strokeLinejoin="round"
        stroke="#34243D"
      />
      <path
        d="M6.41797 7.33203H8.2513M6.41797 10.9987H8.2513M6.41797 14.6654H8.2513M13.7513 10.9987H15.5846M13.7513 14.6654H15.5846"
        strokeWidth="1.65"
        strokeLinejoin="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function BoundaryLayersIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M11 2.75L19.25 7.33333L11 11.9167L2.75 7.33333L11 2.75Z"
        strokeWidth="1.65"
        strokeLinejoin="round"
        stroke="#34243D"
      />
      <path
        d="M2.75 11.918L11 16.5013L19.25 11.918"
        strokeWidth="1.65"
        strokeLinejoin="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function PrincipleIcon({ iconKey }: { iconKey: PrincipleIconKey }) {
  switch (iconKey) {
    case 'governance':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M11.6667 3.33203L16.6667 8.33203M9.16667 5.83203L14.1667 10.832M2.5 17.4987L9.16667 10.832M6.66667 8.33203L10.8333 4.16536L15.8333 9.16536L11.6667 13.332L6.66667 8.33203Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'data':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M5.83268 9.16797H14.166C15.0865 9.16797 15.8327 9.91416 15.8327 10.8346V15.8346C15.8327 16.7551 15.0865 17.5013 14.166 17.5013H5.83268C4.91221 17.5013 4.16602 16.7551 4.16602 15.8346V10.8346C4.16602 9.91416 4.91221 9.16797 5.83268 9.16797Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
          <path
            d="M6.66602 9.16667V5.83333C6.66602 4.94928 7.0172 4.10143 7.64233 3.47631C8.26745 2.85119 9.11529 2.5 9.99935 2.5C10.8834 2.5 11.7313 2.85119 12.3564 3.47631C12.9815 4.10143 13.3327 4.94928 13.3327 5.83333V9.16667"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'identity':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10.0007 12.5013C10.0007 14.3423 8.50827 15.8346 6.66732 15.8346C4.82637 15.8346 3.33398 14.3423 3.33398 12.5013C3.33398 10.6604 4.82637 9.16797 6.66732 9.16797C8.50827 9.16797 10.0007 10.6604 10.0007 12.5013Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            stroke="#E9DBB9"
          />
          <path
            d="M9.16797 10L16.668 2.5M14.168 5L16.668 7.5"
            strokeWidth="1.5"
            strokeLinecap="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'engineering':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M6.66667 5H13.3333C14.2538 5 15 5.74619 15 6.66667V13.3333C15 14.2538 14.2538 15 13.3333 15H6.66667C5.74619 15 5 14.2538 5 13.3333V6.66667C5 5.74619 5.74619 5 6.66667 5Z"
            strokeWidth="1.5"
            stroke="#E9DBB9"
          />
          <path
            d="M7.49935 1.66797V5.0013M12.4993 1.66797V5.0013M7.49935 15.0013V18.3346M12.4993 15.0013V18.3346M1.66602 7.5013H4.99935M1.66602 12.5013H4.99935M14.9993 7.5013H18.3327M14.9993 12.5013H18.3327"
            strokeWidth="1.5"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'third-parties':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M11.6673 4.16667C11.6673 5.08714 10.9211 5.83333 10.0007 5.83333C9.08018 5.83333 8.33398 5.08714 8.33398 4.16667C8.33398 3.24619 9.08018 2.5 10.0007 2.5C10.9211 2.5 11.6673 3.24619 11.6673 4.16667Z"
            strokeWidth="1.5"
            stroke="#E9DBB9"
          />
          <path
            d="M5.83333 15.8346C5.83333 16.7551 5.08714 17.5013 4.16667 17.5013C3.24619 17.5013 2.5 16.7551 2.5 15.8346C2.5 14.9142 3.24619 14.168 4.16667 14.168C5.08714 14.168 5.83333 14.9142 5.83333 15.8346Z"
            strokeWidth="1.5"
            stroke="#E9DBB9"
          />
          <path
            d="M17.4993 15.8346C17.4993 16.7551 16.7532 17.5013 15.8327 17.5013C14.9122 17.5013 14.166 16.7551 14.166 15.8346C14.166 14.9142 14.9122 14.168 15.8327 14.168C16.7532 14.168 17.4993 14.9142 17.4993 15.8346Z"
            strokeWidth="1.5"
            stroke="#E9DBB9"
          />
          <path
            d="M10 5.83203V9.9987M10 9.9987L5 14.582M10 9.9987L15 14.582"
            strokeWidth="1.5"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'resilience':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M16.6673 9.1677C16.5006 7.77388 15.8981 6.46826 14.9458 5.43693C13.9934 4.40561 12.7399 3.7012 11.3637 3.42413C9.98758 3.14705 8.55909 3.31144 7.28185 3.89386C6.00462 4.47628 4.94382 5.44702 4.25065 6.6677M3.33398 3.33437V6.6677H6.66732M3.33398 10.8344C3.50074 12.2282 4.10321 13.5338 5.05553 14.5651C6.00786 15.5965 7.26142 16.3009 8.63757 16.5779C10.0137 16.855 11.4422 16.6906 12.7194 16.1082C13.9967 15.5258 15.0575 14.5551 15.7507 13.3344M16.6673 16.6677V13.3344H13.334"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#E9DBB9"
          />
        </svg>
      );
    case 'ai':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
            strokeWidth="1.5"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
          <path
            d="M12.9173 7.08203L11.2507 11.2487L7.08398 12.9154L8.75065 8.7487L12.9173 7.08203Z"
            strokeWidth="1.5"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
        </svg>
      );
  }
}

export function ReadinessIcon({ type }: { type: 'vuln' | 'incident' }) {
  if (type === 'vuln') {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
        <path
          d="M16.4993 10.0846C16.4993 13.6285 13.6265 16.5013 10.0827 16.5013C6.53886 16.5013 3.66602 13.6285 3.66602 10.0846C3.66602 6.54081 6.53886 3.66797 10.0827 3.66797C13.6265 3.66797 16.4993 6.54081 16.4993 10.0846Z"
          strokeWidth="1.65"
          strokeLinecap="round"
          stroke="#D7C08F"
        />
        <path
          d="M18.3327 18.3346L14.666 14.668"
          strokeWidth="1.65"
          strokeLinecap="round"
          stroke="#D7C08F"
        />
      </svg>
    );
  }

  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M11.0007 2.75L20.1673 19.25H1.83398L11.0007 2.75Z"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D7C08F"
      />
      <path
        d="M11 9.16797V13.7513M11 16.5013H11.0092"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D7C08F"
      />
    </svg>
  );
}

export function EvidenceRequirementIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M3 15.75V3.75L9 2.25V15.75M9 6H15V15.75M1.5 15.75H16.5"
            strokeWidth="1.35"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M5.25 6H6.75M5.25 9H6.75M5.25 12H6.75M11.25 9H12.75M11.25 12H12.75"
            strokeWidth="1.35"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 1:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z"
            strokeWidth="1.35"
            stroke="#34243D"
          />
          <path
            d="M12.75 9C12.75 11.0711 11.0711 12.75 9 12.75C6.92893 12.75 5.25 11.0711 5.25 9C5.25 6.92893 6.92893 5.25 9 5.25C11.0711 5.25 12.75 6.92893 12.75 9Z"
            strokeWidth="1.35"
            stroke="#34243D"
          />
          <path
            d="M9 10.125C9.62132 10.125 10.125 9.62132 10.125 9C10.125 8.37868 9.62132 7.875 9 7.875C8.37868 7.875 7.875 8.37868 7.875 9C7.875 9.62132 8.37868 10.125 9 10.125Z"
            fill="#34243D"
            strokeWidth="1.35"
            stroke="#34243D"
          />
        </svg>
      );
    case 2:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M15 8.2482C14.8499 6.99376 14.3077 5.8187 13.4506 4.8905C12.5935 3.96231 11.4653 3.32835 10.2268 3.07898C8.98824 2.82961 7.7026 2.97756 6.55308 3.50174C5.40357 4.02592 4.44885 4.89958 3.825 5.9982M3 2.9982V5.9982H6M3 9.7482C3.15008 11.0026 3.6923 12.1777 4.54939 13.1059C5.40648 14.0341 6.5347 14.668 7.77323 14.9174C9.01176 15.1668 10.2974 15.0188 11.4469 14.4947C12.5964 13.9705 13.5512 13.0968 14.175 11.9982M15 14.9982V11.9982H12"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 3:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M9.375 6C9.375 7.44975 8.19975 8.625 6.75 8.625C5.30025 8.625 4.125 7.44975 4.125 6C4.125 4.55025 5.30025 3.375 6.75 3.375C8.19975 3.375 9.375 4.55025 9.375 6Z"
            strokeWidth="1.35"
            strokeLinecap="round"
            stroke="#34243D"
          />
          <path
            d="M1.875 15C2.475 12.375 4.5 11.25 6.75 11.25C9 11.25 11.025 12.375 11.625 15"
            strokeWidth="1.35"
            strokeLinecap="round"
            stroke="#34243D"
          />
          <path
            d="M12 3.375C12.6962 3.375 13.3639 3.65156 13.8562 4.14384C14.3484 4.63613 14.625 5.30381 14.625 6C14.625 6.69619 14.3484 7.36387 13.8562 7.85616C13.3639 8.34844 12.6962 8.625 12 8.625M13.875 11.25C15.075 11.7 15.825 12.75 16.125 14.25"
            strokeWidth="1.35"
            strokeLinecap="round"
            stroke="#34243D"
          />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z"
            strokeWidth="1.5"
            strokeLinecap="round"
            stroke="#34243D"
          />
          <path
            d="M4.19922 4.19922L13.7992 13.7992"
            strokeWidth="1.5"
            strokeLinecap="round"
            stroke="#34243D"
          />
        </svg>
      );
  }
}

export function ConcernsGoodIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M3.75 9.375L7.125 12.75L14.25 5.625"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1F6A43"
      />
    </svg>
  );
}

export function ConcernsBadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#9A3326"
      />
      <path
        d="M4.19922 4.19922L13.7992 13.7992"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#9A3326"
      />
    </svg>
  );
}

export function ConcernsAlertIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path
        d="M11.0007 2.75L20.1673 19.25H1.83398L11.0007 2.75Z"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D7C08F"
      />
      <path
        d="M11 9.16797V13.7513M11 16.5013H11.0092"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#D7C08F"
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
      aria-hidden="true"
      className={`inline-flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] transition-colors ${
        isOpen ? 'bg-[#34243D]' : 'bg-[#F7F3F8]'
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        className={`transition-transform duration-200 ${isOpen ? 'rotate-45' : ''}`}
      >
        <path
          d="M9 3.75V14.25M3.75 9H14.25"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke={isOpen ? '#FFFFFF' : '#34243D'}
        />
      </svg>
    </span>
  );
}

export type StatusPillTone =
  | 'green'
  | 'purple'
  | 'amber'
  | 'neutral'
  | 'white-purple'
  | 'white-neutral';

export function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: StatusPillTone;
}) {
  const styles: Record<
    StatusPillTone,
    { wrapper: string; text: string; dot: string; hollow?: boolean }
  > = {
    green: {
      wrapper: 'border-[#C5E5D2] bg-[#E3F3EA]',
      text: 'text-[#1F6A43]',
      dot: 'bg-[#1F6A43]',
    },
    purple: {
      wrapper: 'border-[#D9D1EF] bg-[#ECE8F6]',
      text: 'text-[#4A3A78]',
      dot: 'bg-[#4A3A78]',
    },
    'white-purple': {
      wrapper: 'border-[#D9D1EF] bg-white',
      text: 'text-[#4A3A78]',
      dot: 'bg-[#4A3A78]',
    },
    amber: {
      wrapper: 'border-[#E9D7B0] bg-[#F5ECD9]',
      text: 'text-[#6E5524]',
      dot: 'bg-[#6E5524]',
    },
    neutral: {
      wrapper: 'border-[#DCDBE0] bg-[#ECECEE]',
      text: 'text-[#4F4C55]',
      dot: 'border-2 border-[#4F4C55]',
      hollow: true,
    },
    'white-neutral': {
      wrapper: 'border-[#DCDBE0] bg-white',
      text: 'text-[#4F4C55]',
      dot: 'border-2 border-[#4F4C55]',
      hollow: true,
    },
  };

  const s = styles[tone];

  return (
    <span
      className={`inline-flex h-[28.25px] w-fit items-center gap-[8px] rounded-full border px-[12px] ${s.wrapper}`}
    >
      <span
        aria-hidden="true"
        className={`shrink-0 rounded-full ${
          s.hollow ? 'h-[8px] w-[8px]' : 'h-[7px] w-[7px]'
        } ${s.dot}`}
      />
      <span className={`whitespace-nowrap text-[12.5px] font-semibold leading-[1.3em] tracking-[0.01em] ${s.text}`}>
        {label}
      </span>
    </span>
  );
}
