import type { SVGProps } from "react";

export type MiIconName =
  | "arrowDown"
  | "arrowRight"
  | "shieldCheck"
  | "info"
  | "triangleWarn"
  | "chevronLeft"
  | "plus"
  | "close"
  | "aiCheck"
  | "aiBan"
  | "key"
  | "users"
  | "target"
  | "refresh"
  | "ban"
  | "link"
  | "provDoc"
  | "provSearch"
  | "provMethod"
  | "provUsers"
  | "provLayers";

export function MiIcon({
  name,
  className,
  ...props
}: { name: MiIconName } & SVGProps<SVGSVGElement>) {
  const common = {
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
    className,
    ...props,
  };

  switch (name) {
    case "arrowDown":
      return (
        <svg viewBox="0 0 18 18" {...common}>
          <path
            d="M9 3.75V14.25M13.5 9.75L9 14.25L4.5 9.75"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "arrowRight":
      return (
        <svg viewBox="0 0 16 16" {...common}>
          <path
            d="M3.33301 8H12.6663M8.66634 12L12.6663 8L8.66634 4"
            stroke="currentColor"
            strokeWidth={1.33333}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "shieldCheck":
      return (
        <svg viewBox="0 0 16 16" {...common}>
          <path
            d="M7.99967 2L12.6663 4V7.33333C12.6663 10.6667 10.333 13 7.99967 14C5.66634 13 3.33301 10.6667 3.33301 7.33333V4L7.99967 2Z"
            stroke="currentColor"
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 7.99935L7.33333 9.33268L10 6.66602"
            stroke="currentColor"
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "info":
      return (
        <svg viewBox="0 0 16 16" {...common}>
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
        </svg>
      );
    case "triangleWarn":
      return (
        <svg viewBox="0 0 18 18" {...common}>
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
        </svg>
      );
    case "chevronLeft":
      return (
        <svg viewBox="0 0 16 16" {...common}>
          <path
            d="M10 4L6 8L10 12"
            stroke="currentColor"
            strokeWidth={1.33333}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "plus":
      return (
        <svg viewBox="0 0 18 18" {...common}>
          <path
            d="M9 3.75V14.25M3.75 9H14.25"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
          />
        </svg>
      );
    case "close":
      return (
        <svg viewBox="0 0 26 26" {...common}>
          <path
            d="M16.7917 9.20797L9.20828 16.7914M9.20828 9.20797L16.7917 16.7914"
            stroke="currentColor"
            strokeWidth={1.53211}
            strokeLinecap="round"
          />
        </svg>
      );
    case "aiCheck":
      return (
        <svg viewBox="0 0 16 16" {...common}>
          <path
            d="M3.33301 8.33333L6.33301 11.3333L12.6663 5"
            stroke="currentColor"
            strokeWidth={1.46667}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "aiBan":
      return (
        <svg viewBox="0 0 16 16" {...common}>
          <path
            d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z"
            stroke="currentColor"
            strokeWidth={1.33333}
            strokeLinecap="round"
          />
          <path
            d="M3.7334 3.73242L12.2667 12.2658"
            stroke="currentColor"
            strokeWidth={1.33333}
            strokeLinecap="round"
          />
        </svg>
      );
    case "key":
      return (
        <svg viewBox="0 0 22 22" {...common}>
          <path
            d="M11.0003 13.7507C11.0003 15.7757 9.3587 17.4173 7.33366 17.4173C5.30861 17.4173 3.66699 15.7757 3.66699 13.7507C3.66699 11.7256 5.30861 10.084 7.33366 10.084C9.3587 10.084 11.0003 11.7256 11.0003 13.7507Z"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
          />
          <path
            d="M10.084 11L18.334 2.75M15.584 5.5L18.334 8.25"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
          />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 22 22" {...common}>
          <path
            d="M11.4587 7.33333C11.4587 9.10525 10.0222 10.5417 8.25033 10.5417C6.47841 10.5417 5.04199 9.10525 5.04199 7.33333C5.04199 5.56142 6.47841 4.125 8.25033 4.125C10.0222 4.125 11.4587 5.56142 11.4587 7.33333Z"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
          />
          <path
            d="M2.29199 18.3333C3.02533 15.125 5.50033 13.75 8.25033 13.75C11.0003 13.75 13.4753 15.125 14.2087 18.3333"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
          />
          <path
            d="M14.667 4.125C15.5179 4.125 16.3339 4.46302 16.9356 5.0647C17.5373 5.66638 17.8753 6.48243 17.8753 7.33333C17.8753 8.18424 17.5373 9.00029 16.9356 9.60197C16.3339 10.2036 15.5179 10.5417 14.667 10.5417M16.9587 13.75C18.4253 14.3 19.342 15.5833 19.7087 17.4167"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
          />
        </svg>
      );
    case "target":
      return (
        <svg viewBox="0 0 22 22" {...common}>
          <path
            d="M19.25 11C19.25 15.5563 15.5563 19.25 11 19.25C6.44365 19.25 2.75 15.5563 2.75 11C2.75 6.44365 6.44365 2.75 11 2.75C15.5563 2.75 19.25 6.44365 19.25 11Z"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <path
            d="M15.5837 10.9993C15.5837 13.5307 13.5316 15.5827 11.0003 15.5827C8.46902 15.5827 6.41699 13.5307 6.41699 10.9993C6.41699 8.46804 8.46902 6.41602 11.0003 6.41602C13.5316 6.41602 15.5837 8.46804 15.5837 10.9993Z"
            stroke="currentColor"
            strokeWidth={1.65}
          />
          <path
            d="M11 12.375C11.7594 12.375 12.375 11.7594 12.375 11C12.375 10.2406 11.7594 9.625 11 9.625C10.2406 9.625 9.625 10.2406 9.625 11C9.625 11.7594 10.2406 12.375 11 12.375Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth={1.65}
          />
        </svg>
      );
    case "refresh":
      return (
        <svg viewBox="0 0 22 22" {...common}>
          <path
            d="M18.3337 10.0833C18.1502 8.55009 17.4875 7.11391 16.44 5.97945C15.3924 4.84499 14.0135 4.07015 12.4997 3.76537C10.986 3.46059 9.41461 3.64141 8.00965 4.28208C6.60469 4.92274 5.43781 5.99055 4.67533 7.3333M3.66699 3.66663V7.3333H7.33366M3.66699 11.9166C3.85042 13.4498 4.51314 14.886 5.5607 16.0205C6.60825 17.1549 7.98718 17.9298 9.50094 18.2346C11.0147 18.5393 12.586 18.3585 13.991 17.7179C15.396 17.0772 16.5628 16.0094 17.3253 14.6666M18.3337 18.3333V14.6666H14.667"
            stroke="currentColor"
            strokeWidth={1.65}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ban":
      return (
        <svg viewBox="0 0 22 22" {...common}>
          <path
            d="M19.25 11C19.25 15.5563 15.5563 19.25 11 19.25C6.44365 19.25 2.75 15.5563 2.75 11C2.75 6.44365 6.44365 2.75 11 2.75C15.5563 2.75 19.25 6.44365 19.25 11Z"
            stroke="currentColor"
            strokeWidth={1.83333}
            strokeLinecap="round"
          />
          <path
            d="M5.13379 5.13281L16.8671 16.8661"
            stroke="currentColor"
            strokeWidth={1.83333}
            strokeLinecap="round"
          />
        </svg>
      );
    case "link":
      return (
        <svg viewBox="0 0 22 22" {...common}>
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
        </svg>
      );
    case "provDoc":
      return (
        <svg viewBox="0 0 18 18" {...common}>
          <path
            d="M4.5 2.25H10.5L13.5 5.25V15.75H4.5V2.25Z"
            stroke="currentColor"
            strokeWidth={1.35}
            strokeLinejoin="round"
          />
          <path
            d="M10.5 2.25V5.25H13.5M6.75 9H11.25M6.75 12H11.25"
            stroke="currentColor"
            strokeWidth={1.35}
            strokeLinejoin="round"
          />
        </svg>
      );
    case "provSearch":
      return (
        <svg viewBox="0 0 18 18" {...common}>
          <path
            d="M13.5 8.25C13.5 11.1495 11.1495 13.5 8.25 13.5C5.35051 13.5 3 11.1495 3 8.25C3 5.35051 5.35051 3 8.25 3C11.1495 3 13.5 5.35051 13.5 8.25Z"
            stroke="currentColor"
            strokeWidth={1.35}
            strokeLinecap="round"
          />
          <path
            d="M15 15L12 12"
            stroke="currentColor"
            strokeWidth={1.35}
            strokeLinecap="round"
          />
        </svg>
      );
    case "provMethod":
      return (
        <svg viewBox="0 0 18 18" {...common}>
          <path
            d="M11.25 9C11.25 10.2426 10.2426 11.25 9 11.25C7.75736 11.25 6.75 10.2426 6.75 9C6.75 7.75736 7.75736 6.75 9 6.75C10.2426 6.75 11.25 7.75736 11.25 9Z"
            stroke="currentColor"
            strokeWidth={1.35}
          />
          <path
            d="M9 1.5V3.75M9 14.25V16.5M1.5 9H3.75M14.25 9H16.5M3.675 3.675L5.25 5.25M12.75 12.75L14.325 14.325M3.675 14.325L5.25 12.75M12.75 5.25L14.325 3.675"
            stroke="currentColor"
            strokeWidth={1.35}
          />
        </svg>
      );
    case "provUsers":
      return (
        <svg viewBox="0 0 18 18" {...common}>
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
        </svg>
      );
    case "provLayers":
      return (
        <svg viewBox="0 0 18 18" {...common}>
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
        </svg>
      );
  }
}
