import React from "react";

export function HeroBoundInfoIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_401_92)">
        <path
          d="M3.66683 19.25V4.58333L11.0002 2.75V19.25M11.0002 7.33333H18.3335V19.25M1.8335 19.25H20.1668"
          strokeWidth="1.65"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path
          d="M6.41699 7.33203H8.25033M6.41699 10.9987H8.25033M6.41699 14.6654H8.25033M13.7503 10.9987H15.5837M13.7503 14.6654H15.5837"
          strokeWidth="1.65"
          strokeLinejoin="round"
          stroke="#34243D"
        />
      </g>
      <defs>
        <clipPath id="clip0_401_92">
          <rect width="22" height="22" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function HeroArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_401_103)">
        <path
          d="M9 3.75V14.25M13.5 9.75L9 14.25L4.5 9.75"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_401_103">
          <rect width="18" height="18" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function TierArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4.5 3L7.5 6L4.5 9"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function NotSlashIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12.25 7C12.25 9.89949 9.89949 12.25 7 12.25C4.1005 12.25 1.75 9.89949 1.75 7C1.75 4.1005 4.1005 1.75 7 1.75C9.89949 1.75 12.25 4.1005 12.25 7Z"
        strokeWidth="1.4"
        stroke="#9A3326"
      />
      <path d="M3.2666 3.26562L10.7333 10.7323Z" fill="black" />
      <path
        d="M3.2666 3.26562L10.7333 10.7323"
        strokeWidth="1.4"
        stroke="#9A3326"
      />
    </svg>
  );
}

export function DomainIcon({
  index,
  strokeColor = "#150C1B",
}: {
  index: number;
  strokeColor?: string;
}) {
  switch (index) {
    case 0:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M9 3V15M4.5 15H13.5M3.75 6H14.25M5.25 6L3 10.5C3 11.0967 3.23705 11.669 3.65901 12.091C4.08097 12.5129 4.65326 12.75 5.25 12.75C5.84674 12.75 6.41903 12.5129 6.84099 12.091C7.26295 11.669 7.5 11.0967 7.5 10.5L5.25 6ZM12.75 6L10.5 10.5C10.5 11.0967 10.7371 11.669 11.159 12.091C11.581 12.5129 12.1533 12.75 12.75 12.75C13.3467 12.75 13.919 12.5129 14.341 12.091C14.7629 11.669 15 11.0967 15 10.5L12.75 6Z"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
        </svg>
      );
    case 1:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M9 2.25L14.25 4.5V8.25C14.25 12 11.625 14.625 9 15.75C6.375 14.625 3.75 12 3.75 8.25V4.5L9 2.25Z"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
          <path
            d="M6.75 9L8.25 10.5L11.25 7.5"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
        </svg>
      );
    case 2:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M9 2.25L15.75 6L9 9.75L2.25 6L9 2.25Z"
            strokeWidth="1.35"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
          <path
            d="M2.25 9.75L9 13.5L15.75 9.75"
            strokeWidth="1.35"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
        </svg>
      );
    case 3:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M6 4.5H12C12.8284 4.5 13.5 5.17157 13.5 6V12C13.5 12.8284 12.8284 13.5 12 13.5H6C5.17157 13.5 4.5 12.8284 4.5 12V6C4.5 5.17157 5.17157 4.5 6 4.5Z"
            strokeWidth="1.35"
            stroke={strokeColor}
          />
          <path
            d="M6.75 1.5V4.5M11.25 1.5V4.5M6.75 13.5V16.5M11.25 13.5V16.5M1.5 6.75H4.5M1.5 11.25H4.5M13.5 6.75H16.5M13.5 11.25H16.5"
            strokeWidth="1.35"
            stroke={strokeColor}
          />
        </svg>
      );
    case 4:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M4.5 2.25H10.5L13.5 5.25V15.75H4.5V2.25Z"
            strokeWidth="1.35"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
          <path
            d="M10.5 2.25V5.25H13.5M6.75 9H11.25M6.75 12H11.25"
            strokeWidth="1.35"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
        </svg>
      );
    case 5:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M10.5 3.75C10.5 4.57843 9.82843 5.25 9 5.25C8.17157 5.25 7.5 4.57843 7.5 3.75C7.5 2.92157 8.17157 2.25 9 2.25C9.82843 2.25 10.5 2.92157 10.5 3.75Z"
            strokeWidth="1.35"
            stroke={strokeColor}
          />
          <path
            d="M5.25 14.25C5.25 15.0784 4.57843 15.75 3.75 15.75C2.92157 15.75 2.25 15.0784 2.25 14.25C2.25 13.4216 2.92157 12.75 3.75 12.75C4.57843 12.75 5.25 13.4216 5.25 14.25Z"
            strokeWidth="1.35"
            stroke={strokeColor}
          />
          <path
            d="M15.75 14.25C15.75 15.0784 15.0784 15.75 14.25 15.75C13.4216 15.75 12.75 15.0784 12.75 14.25C12.75 13.4216 13.4216 12.75 14.25 12.75C15.0784 12.75 15.75 13.4216 15.75 14.25Z"
            strokeWidth="1.35"
            stroke={strokeColor}
          />
          <path
            d="M9 5.25V9M9 9L4.5 13.125M9 9L13.5 13.125"
            strokeWidth="1.35"
            stroke={strokeColor}
          />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path
            d="M3 13.5L7.5 9L10.5 12L15 6"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
          <path
            d="M11.25 6H15V9.75"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke={strokeColor}
          />
        </svg>
      );
  }
}

export function DetailCheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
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

export function DetailWarnIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_401_612)">
        <path
          d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="#9A3326"
        />
        <path
          d="M4.2002 4.19922L13.8002 13.7992"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="#9A3326"
        />
      </g>
      <defs>
        <clipPath id="clip0_401_612">
          <rect width="18" height="18" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function InquiryArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_401_747)">
        <path
          d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
      </g>
      <defs>
        <clipPath id="clip0_401_747">
          <rect width="18" height="18" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function InquiryWarnIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_401_759)">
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
      </g>
      <defs>
        <clipPath id="clip0_401_759">
          <rect width="18" height="18" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

export function FaqOpenIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_401_782)">
        <path
          d="M16.791 9.20933L9.208 16.7923M9.208 9.20933L16.791 16.7923"
          strokeWidth="1.53199"
          strokeLinecap="round"
          stroke="white"
        />
      </g>
      <defs>
        <clipPath id="clip0_401_782">
          <rect
            width="18.0001"
            height="18.0001"
            fill="white"
            transform="translate(12.9995) scale(1.02133) rotate(45)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export function FaqClosedIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_401_801)">
        <path
          d="M9 3.75V14.25M3.75 9H14.25"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="#34243D"
        />
      </g>
      <defs>
        <clipPath id="clip0_401_801">
          <rect width="18" height="18" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
