import type { ReactNode } from "react";

export type RdIconName =
  | "arrowRight"
  | "info"
  | "shieldCheck"
  | "target"
  | "key"
  | "link"
  | "refresh"
  | "users"
  | "warning"
  | "ban"
  | "check"
  | "plus"
  | "close";

const ICONS: Record<RdIconName, { viewBox: string; paths: ReactNode }> = {
  arrowRight: {
    viewBox: "0 0 18 18",
    paths: (
      <path
        d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  info: {
    viewBox: "0 0 16 16",
    paths: (
      <>
        <path
          d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z"
          stroke="currentColor"
          strokeWidth={1.33333}
          strokeLinecap="round"
        />
        <path
          d="M8 7.33398V10.6673M8 5.33398H8.00667"
          stroke="currentColor"
          strokeWidth={1.33333}
          strokeLinecap="round"
        />
      </>
    ),
  },
  shieldCheck: {
    viewBox: "0 0 22 22",
    paths: (
      <>
        <path
          d="M10.9997 2.75L17.4163 5.5V10.0833C17.4163 14.6667 14.208 17.875 10.9997 19.25C7.79134 17.875 4.58301 14.6667 4.58301 10.0833V5.5L10.9997 2.75Z"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.25 10.9993L10.0833 12.8327L13.75 9.16602"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  target: {
    viewBox: "0 0 24 24",
    paths: (
      <>
        <path
          d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
          stroke="currentColor"
          strokeWidth={1.8}
        />
        <path
          d="M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"
          stroke="currentColor"
          strokeWidth={1.8}
        />
        <path
          d="M12 13.5C12.8284 13.5 13.5 12.8284 13.5 12C13.5 11.1716 12.8284 10.5 12 10.5C11.1716 10.5 10.5 11.1716 10.5 12C10.5 12.8284 11.1716 13.5 12 13.5Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={1.8}
        />
      </>
    ),
  },
  key: {
    viewBox: "0 0 24 24",
    paths: (
      <>
        <path
          d="M12 15C12 17.2091 10.2091 19 8 19C5.79086 19 4 17.2091 4 15C4 12.7909 5.79086 11 8 11C10.2091 11 12 12.7909 12 15Z"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
        />
        <path
          d="M11 12L20 3M17 6L20 9"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      </>
    ),
  },
  link: {
    viewBox: "0 0 24 24",
    paths: (
      <>
        <path
          d="M10 13.9996C10.3722 14.3776 10.8158 14.6777 11.3051 14.8826C11.7944 15.0875 12.3196 15.193 12.85 15.193C13.3804 15.193 13.9056 15.0875 14.3949 14.8826C14.8842 14.6777 15.3278 14.3776 15.7 13.9996L18.7 10.9996C19.4559 10.2438 19.8805 9.21861 19.8805 8.14965C19.8805 7.08069 19.4559 6.05552 18.7 5.29965C17.9441 4.54378 16.919 4.11914 15.85 4.11914C14.781 4.11914 13.7559 4.54378 13 5.29965L12 6.29965"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.9996 9.99995C13.6275 9.62201 13.1838 9.32188 12.6945 9.11701C12.2052 8.91214 11.6801 8.80664 11.1496 8.80664C10.6192 8.80664 10.0941 8.91214 9.60478 9.11701C9.1155 9.32188 8.67185 9.62201 8.29965 9.99995L5.29965 13C4.54378 13.7558 4.11914 14.781 4.11914 15.85C4.11914 16.9189 4.54378 17.9441 5.29965 18.7C6.05552 19.4558 7.08069 19.8805 8.14965 19.8805C9.21861 19.8805 10.2438 19.4558 10.9996 18.7L11.9996 17.7"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  refresh: {
    viewBox: "0 0 24 24",
    paths: (
      <path
        d="M20 11.0009C19.7999 9.32826 19.0769 7.76152 17.9341 6.52393C16.7914 5.28634 15.2871 4.44106 13.6357 4.10856C11.9843 3.77607 10.2701 3.97334 8.73744 4.67224C7.20476 5.37115 5.9318 6.53603 5.1 8.00085M4 4.00085V8.00085H8M4 13.0009C4.20011 14.6734 4.92307 16.2402 6.06586 17.4778C7.20864 18.7154 8.71293 19.5606 10.3643 19.8931C12.0157 20.2256 13.7299 20.0284 15.2626 19.3295C16.7952 18.6306 18.0682 17.4657 18.9 16.0009M20 20.0009V16.0009H16"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  users: {
    viewBox: "0 0 18 18",
    paths: (
      <>
        <path
          d="M9.375 6C9.375 7.44975 8.19975 8.625 6.75 8.625C5.30025 8.625 4.125 7.44975 4.125 6C4.125 4.55025 5.30025 3.375 6.75 3.375C8.19975 3.375 9.375 4.55025 9.375 6Z"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
        />
        <path
          d="M1.875 15C2.475 12.375 4.5 11.25 6.75 11.25C9 11.25 11.025 12.375 11.625 15"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
        />
        <path
          d="M12 3.375C12.6962 3.375 13.3639 3.65156 13.8562 4.14384C14.3484 4.63613 14.625 5.30381 14.625 6C14.625 6.69619 14.3484 7.36387 13.8562 7.85616C13.3639 8.34844 12.6962 8.625 12 8.625M13.875 11.25C15.075 11.7 15.825 12.75 16.125 14.25"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
        />
      </>
    ),
  },
  warning: {
    viewBox: "0 0 18 18",
    paths: (
      <>
        <path
          d="M9 2.25L16.5 15.75H1.5L9 2.25Z"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 7.5V11.25M9 13.5H9.0075"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  ban: {
    viewBox: "0 0 18 18",
    paths: (
      <>
        <path
          d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <path
          d="M4.2002 4.19922L13.8002 13.7992"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </>
    ),
  },
  check: {
    viewBox: "0 0 16 16",
    paths: (
      <path
        d="M3.33301 8.33333L6.33301 11.3333L12.6663 5"
        stroke="currentColor"
        strokeWidth={1.46667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  plus: {
    viewBox: "0 0 18 18",
    paths: (
      <path
        d="M9 3.75V14.25M3.75 9H14.25"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    ),
  },
  close: {
    viewBox: "0 0 26 26",
    paths: (
      <path
        d="M16.7917 9.20797L9.20828 16.7914M9.20828 9.20797L16.7917 16.7914"
        stroke="currentColor"
        strokeWidth={1.53211}
        strokeLinecap="round"
      />
    ),
  },
};

export function RdIcon({ name, className }: { name: RdIconName; className?: string }) {
  const icon = ICONS[name];
  return (
    <svg viewBox={icon.viewBox} fill="none" aria-hidden className={className}>
      {icon.paths}
    </svg>
  );
}
