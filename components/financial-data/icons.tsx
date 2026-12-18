import type { ReactNode } from "react";

export type FdIconName =
  | "arrowDown"
  | "arrowRight"
  | "shieldCheck"
  | "info"
  | "key"
  | "cpu"
  | "search"
  | "gavel"
  | "handshake"
  | "building"
  | "plus"
  | "refresh"
  | "warning"
  | "target"
  | "layers"
  | "link"
  | "cube";

const ICONS: Record<FdIconName, { viewBox: string; paths: ReactNode }> = {
  arrowDown: {
    viewBox: "0 0 18 18",
    paths: (
      <path
        d="M9 3.75V14.25M13.5 9.75L9 14.25L4.5 9.75"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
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
  shieldCheck: {
    viewBox: "0 0 16 16",
    paths: (
      <>
        <path
          d="M7.99967 2L12.6663 4V7.33333C12.6663 10.6667 10.333 13 7.99967 14C5.66634 13 3.33301 10.6667 3.33301 7.33333V4L7.99967 2Z"
          stroke="currentColor"
          strokeWidth={1.20002}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6 7.99935L7.33333 9.33268L10 6.66602"
          stroke="currentColor"
          strokeWidth={1.20002}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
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
  cpu: {
    viewBox: "0 0 24 24",
    paths: (
      <>
        <path
          d="M8 6H16C17.1046 6 18 6.89543 18 8V16C18 17.1046 17.1046 18 16 18H8C6.89543 18 6 17.1046 6 16V8C6 6.89543 6.89543 6 8 6Z"
          stroke="currentColor"
          strokeWidth={1.8}
        />
        <path
          d="M9 2V6M15 2V6M9 18V22M15 18V22M2 9H6M2 15H6M18 9H22M18 15H22"
          stroke="currentColor"
          strokeWidth={1.8}
        />
      </>
    ),
  },
  search: {
    viewBox: "0 0 24 24",
    paths: (
      <>
        <path
          d="M18 11C18 14.866 14.866 18 11 18C7.13401 18 4 14.866 4 11C4 7.13401 7.13401 4 11 4C14.866 4 18 7.13401 18 11Z"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
        />
        <path
          d="M20 20L16 16"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
        />
      </>
    ),
  },
  gavel: {
    viewBox: "0 0 24 24",
    paths: (
      <path
        d="M14 4L20 10M11 7L17 13M3 21L11 13M8 10L13 5L19 11L14 16L8 10Z"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  handshake: {
    viewBox: "0 0 24 24",
    paths: (
      <>
        <path
          d="M2 12L7 7L11 9L15 7L22 12"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 7V13L10 16L12 15L14 17L17 16L21 12"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  building: {
    viewBox: "0 0 24 24",
    paths: (
      <>
        <path
          d="M4 21V5L12 3V21M12 8H20V21M2 21H22"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        <path
          d="M7 8H9M7 12H9M7 16H9M15 12H17M15 16H17"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </>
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
  refresh: {
    viewBox: "0 0 22 22",
    paths: (
      <path
        d="M18.3337 10.0833C18.1502 8.55009 17.4875 7.11391 16.44 5.97945C15.3924 4.84499 14.0135 4.07015 12.4997 3.76537C10.986 3.46059 9.41461 3.64141 8.00965 4.28208C6.60469 4.92274 5.43781 5.99055 4.67533 7.3333M3.66699 3.66663V7.3333H7.33366M3.66699 11.9166C3.85042 13.4498 4.51314 14.886 5.5607 16.0205C6.60825 17.1549 7.98718 17.9298 9.50094 18.2346C11.0147 18.5393 12.586 18.3585 13.991 17.7179C15.396 17.0772 16.5628 16.0094 17.3253 14.6666M18.3337 18.3333V14.6666H14.667"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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
  target: {
    viewBox: "0 0 18 18",
    paths: (
      <>
        <path
          d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z"
          stroke="currentColor"
          strokeWidth={1.35}
        />
        <path
          d="M12.75 9C12.75 11.0711 11.0711 12.75 9 12.75C6.92893 12.75 5.25 11.0711 5.25 9C5.25 6.92893 6.92893 5.25 9 5.25C11.0711 5.25 12.75 6.92893 12.75 9Z"
          stroke="currentColor"
          strokeWidth={1.35}
        />
        <path
          d="M9 10.125C9.62132 10.125 10.125 9.62132 10.125 9C10.125 8.37868 9.62132 7.875 9 7.875C8.37868 7.875 7.875 8.37868 7.875 9C7.875 9.62132 8.37868 10.125 9 10.125Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={1.35}
        />
      </>
    ),
  },
  layers: {
    viewBox: "0 0 18 18",
    paths: (
      <>
        <path
          d="M9 2.25L15.75 6L9 9.75L2.25 6L9 2.25Z"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinejoin="round"
        />
        <path
          d="M2.25 9.75L9 13.5L15.75 9.75"
          stroke="currentColor"
          strokeWidth={1.35}
          strokeLinejoin="round"
        />
      </>
    ),
  },
  link: {
    viewBox: "0 0 22 22",
    paths: (
      <>
        <path
          d="M9.16699 12.8325C9.50817 13.179 9.91485 13.4541 10.3634 13.6419C10.8119 13.8297 11.2933 13.9264 11.7795 13.9264C12.2657 13.9264 12.7471 13.8297 13.1956 13.6419C13.6441 13.4541 14.0508 13.179 14.392 12.8325L17.142 10.0825C17.8349 9.38965 18.2241 8.4499 18.2241 7.47002C18.2241 6.49015 17.8349 5.5504 17.142 4.85752C16.4491 4.16465 15.5094 3.77539 14.5295 3.77539C13.5496 3.77539 12.6099 4.16465 11.917 4.85752L11.0003 5.77419"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.8335 9.16613C12.4923 8.81969 12.0856 8.54456 11.6371 8.35677C11.1886 8.16898 10.7072 8.07227 10.221 8.07227C9.73476 8.07227 9.25338 8.16898 8.80487 8.35677C8.35636 8.54456 7.94968 8.81969 7.6085 9.16613L4.8585 11.9161C4.16562 12.609 3.77637 13.5488 3.77637 14.5286C3.77637 15.5085 4.16562 16.4483 4.8585 17.1411C5.55138 17.834 6.49112 18.2233 7.471 18.2233C8.45088 18.2233 9.39062 17.834 10.0835 17.1411L11.0002 16.2245"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  cube: {
    viewBox: "0 0 22 22",
    paths: (
      <>
        <path
          d="M2.75 6.41667L11 2.75L19.25 6.41667V15.5833L11 19.25L2.75 15.5833V6.41667Z"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinejoin="round"
        />
        <path
          d="M2.75 6.41602L11 10.0827M11 10.0827L19.25 6.41602M11 10.0827V19.2493"
          stroke="currentColor"
          strokeWidth={1.65}
          strokeLinejoin="round"
        />
      </>
    ),
  },
};

export function FdIcon({ name, className }: { name: FdIconName; className?: string }) {
  const icon = ICONS[name];
  return (
    <svg viewBox={icon.viewBox} fill="none" aria-hidden className={className}>
      {icon.paths}
    </svg>
  );
}
