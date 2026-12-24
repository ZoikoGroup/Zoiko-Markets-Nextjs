import React, { useId } from "react";
import type {
  HeroEmphasizesItem,
  MatrixRowItem,
  RiskDomainItem,
  TrustDocumentCard,
} from "./data";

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
      <path
        d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function HeroInfoIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <path
        d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#D7C08F"
      />
      <path
        d="M9 8.25V12M9 6H9.0075"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#D7C08F"
      />
    </svg>
  );
}

export function HeroApproachIcon({ type }: { type: HeroEmphasizesItem["key"] }) {
  switch (type) {
    case "legal":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M9 3V15M4.5 15H13.5M3.75 6H14.25M5.25 6L3 10.5C3 11.0967 3.23705 11.669 3.65901 12.091C4.08097 12.5129 4.65326 12.75 5.25 12.75C5.84674 12.75 6.41903 12.5129 6.84099 12.091C7.26295 11.669 7.5 11.0967 7.5 10.5L5.25 6ZM12.75 6L10.5 10.5C10.5 11.0967 10.7371 11.669 11.159 12.091C11.581 12.5129 12.1533 12.75 12.75 12.75C13.3467 12.75 13.919 12.5129 14.341 12.091C14.7629 11.669 15 11.0967 15 10.5L12.75 6Z"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
        </svg>
      );
    case "privacy":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M1.5 9C1.5 9 4.125 3.75 9 3.75C13.875 3.75 16.5 9 16.5 9C16.5 9 13.875 14.25 9 14.25C4.125 14.25 1.5 9 1.5 9Z"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
          <path
            d="M11.25 9C11.25 10.2426 10.2426 11.25 9 11.25C7.75736 11.25 6.75 10.2426 6.75 9C6.75 7.75736 7.75736 6.75 9 6.75C10.2426 6.75 11.25 7.75736 11.25 9Z"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
        </svg>
      );
    case "security":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M9 2.25L14.25 4.5V8.25C14.25 12 11.625 14.625 9 15.75C6.375 14.625 3.75 12 3.75 8.25V4.5L9 2.25Z"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
          <path
            d="M6.75 9L8.25 10.5L11.25 7.5"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
        </svg>
      );
    case "evidence":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M13.5 8.25C13.5 11.1495 11.1495 13.5 8.25 13.5C5.35051 13.5 3 11.1495 3 8.25C3 5.35051 5.35051 3 8.25 3C11.1495 3 13.5 5.35051 13.5 8.25Z"
            strokeWidth="1.35"
            strokeLinecap="round"
            stroke="#150C1B"
          />
          <path d="M15 15L12 12" strokeWidth="1.35" strokeLinecap="round" stroke="#150C1B" />
        </svg>
      );
    case "model":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M6 4.5H12C12.8284 4.5 13.5 5.17157 13.5 6V12C13.5 12.8284 12.8284 13.5 12 13.5H6C5.17157 13.5 4.5 12.8284 4.5 12V6C4.5 5.17157 5.17157 4.5 6 4.5Z"
            strokeWidth="1.35"
            stroke="#150C1B"
          />
          <path
            d="M6.75 1.5V4.5M11.25 1.5V4.5M6.75 13.5V16.5M11.25 13.5V16.5M1.5 6.75H4.5M1.5 11.25H4.5M13.5 6.75H16.5M13.5 11.25H16.5"
            strokeWidth="1.35"
            stroke="#150C1B"
          />
        </svg>
      );
    case "strategic":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z"
            strokeWidth="1.35"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
          <path
            d="M11.625 6.375L10.125 10.125L6.375 11.625L7.875 7.875L11.625 6.375Z"
            strokeWidth="1.35"
            strokeLinejoin="round"
            stroke="#150C1B"
          />
        </svg>
      );
  }
}

export function AudienceIcon({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? "#150C1B" : "#34243D";
  switch (id) {
    case "inst":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M3 15.75V3.75L9 2.25V15.75M9 6H15V15.75M1.5 15.75H16.5" strokeWidth="1.35" strokeLinejoin="round" stroke={stroke} />
          <path d="M5.25 6H6.75M5.25 9H6.75M5.25 12H6.75M11.25 9H12.75M11.25 12H12.75" strokeWidth="1.35" strokeLinejoin="round" stroke={stroke} />
        </svg>
      );
    case "found":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M15.75 9C15.75 12.7279 12.7279 15.75 9 15.75C5.27208 15.75 2.25 12.7279 2.25 9C2.25 5.27208 5.27208 2.25 9 2.25C12.7279 2.25 15.75 5.27208 15.75 9Z" strokeWidth="1.35" stroke={stroke} />
          <path d="M12.75 9C12.75 11.0711 11.0711 12.75 9 12.75C6.92893 12.75 5.25 11.0711 5.25 9C5.25 6.92893 6.92893 5.25 9 5.25C11.0711 5.25 12.75 6.92893 12.75 9Z" strokeWidth="1.35" stroke={stroke} />
          <path d="M9 10.125C9.62132 10.125 10.125 9.62132 10.125 9C10.125 8.37868 9.62132 7.875 9 7.875C8.37868 7.875 7.875 8.37868 7.875 9C7.875 9.62132 8.37868 10.125 9 10.125Z" fill={stroke} strokeWidth="1.35" stroke={stroke} />
        </svg>
      );
    case "tech":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M6 4.5H12C12.8284 4.5 13.5 5.17157 13.5 6V12C13.5 12.8284 12.8284 13.5 12 13.5H6C5.17157 13.5 4.5 12.8284 4.5 12V6C4.5 5.17157 5.17157 4.5 6 4.5Z" strokeWidth="1.35" stroke={stroke} />
          <path d="M6.75 1.5V4.5M11.25 1.5V4.5M6.75 13.5V16.5M11.25 13.5V16.5M1.5 6.75H4.5M1.5 11.25H4.5M13.5 6.75H16.5M13.5 11.25H16.5" strokeWidth="1.35" stroke={stroke} />
        </svg>
      );
    case "legal":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M10.5 3L15 7.5M8.25 5.25L12.75 9.75M2.25 15.75L8.25 9.75M6 7.5L9.75 3.75L14.25 8.25L10.5 12L6 7.5Z" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke={stroke} />
        </svg>
      );
    case "media":
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M3 15L6 14.25L14.25 6L12 3.75L3.75 12L3 15Z" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke={stroke} />
          <path d="M10.5 5.25L12.75 7.5" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke={stroke} />
        </svg>
      );
    case "op":
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M9.375 6C9.375 7.44975 8.19975 8.625 6.75 8.625C5.30025 8.625 4.125 7.44975 4.125 6C4.125 4.55025 5.30025 3.375 6.75 3.375C8.19975 3.375 9.375 4.55025 9.375 6Z" strokeWidth="1.35" strokeLinecap="round" stroke={stroke} />
          <path d="M1.875 15C2.475 12.375 4.5 11.25 6.75 11.25C9 11.25 11.025 12.375 11.625 15" strokeWidth="1.35" strokeLinecap="round" stroke={stroke} />
          <path d="M12 3.375C12.6962 3.375 13.3639 3.65156 13.8562 4.14384C14.3484 4.63613 14.625 5.30381 14.625 6C14.625 6.69619 14.3484 7.36387 13.8562 7.85616C13.3639 8.34844 12.6962 8.625 12 8.625M13.875 11.25C15.075 11.7 15.825 12.75 16.125 14.25" strokeWidth="1.35" strokeLinecap="round" stroke={stroke} />
        </svg>
      );
  }
}

export function ArrowSmIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0" aria-hidden="true">
      <path d="M3.33301 8H12.6663M8.66634 12L12.6663 8L8.66634 4" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
    </svg>
  );
}

export function RiskDomainIcon({ itemKey }: { itemKey: RiskDomainItem["key"] }) {
  switch (itemKey) {
    case "legal":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M11.0003 3.66797V18.3346M5.50033 18.3346H16.5003M4.58366 7.33464H17.417M6.41699 7.33464L3.66699 12.8346C3.66699 13.564 3.95672 14.2635 4.47245 14.7792C4.98817 15.2949 5.68765 15.5846 6.41699 15.5846C7.14634 15.5846 7.84581 15.2949 8.36154 14.7792C8.87726 14.2635 9.16699 13.564 9.16699 12.8346L6.41699 7.33464ZM15.5837 7.33464L12.8337 12.8346C12.8337 13.564 13.1234 14.2635 13.6391 14.7792C14.1548 15.2949 14.8543 15.5846 15.5837 15.5846C16.313 15.5846 17.0125 15.2949 17.5282 14.7792C18.0439 14.2635 18.3337 13.564 18.3337 12.8346L15.5837 7.33464Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
    case "security":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M10.9997 2.75L17.4163 5.5V10.0833C17.4163 14.6667 14.208 17.875 10.9997 19.25C7.79134 17.875 4.58301 14.6667 4.58301 10.0833V5.5L10.9997 2.75Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
          <path d="M8.25 11.0013L10.0833 12.8346L13.75 9.16797" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
    case "privacy":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M1.83301 10.9987C1.83301 10.9987 5.04134 4.58203 10.9997 4.58203C16.958 4.58203 20.1663 10.9987 20.1663 10.9987C20.1663 10.9987 16.958 17.4154 10.9997 17.4154C5.04134 17.4154 1.83301 10.9987 1.83301 10.9987Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
          <path d="M13.75 11C13.75 12.5188 12.5188 13.75 11 13.75C9.48122 13.75 8.25 12.5188 8.25 11C8.25 9.48122 9.48122 8.25 11 8.25C12.5188 8.25 13.75 9.48122 13.75 11Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
    case "data":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M11 2.75L19.25 7.33333L11 11.9167L2.75 7.33333L11 2.75Z" strokeWidth="1.65" strokeLinejoin="round" stroke="#E9DBB9" />
          <path d="M2.75 11.918L11 16.5013L19.25 11.918" strokeWidth="1.65" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
    case "model":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M7.33333 5.5H14.6667C15.6792 5.5 16.5 6.32081 16.5 7.33333V14.6667C16.5 15.6792 15.6792 16.5 14.6667 16.5H7.33333C6.32081 16.5 5.5 15.6792 5.5 14.6667V7.33333C5.5 6.32081 6.32081 5.5 7.33333 5.5Z" strokeWidth="1.65" stroke="#E9DBB9" />
          <path d="M8.24967 1.83203V5.4987M13.7497 1.83203V5.4987M8.24967 16.4987V20.1654M13.7497 16.4987V20.1654M1.83301 8.2487H5.49967M1.83301 13.7487H5.49967M16.4997 8.2487H20.1663M16.4997 13.7487H20.1663" strokeWidth="1.65" stroke="#E9DBB9" />
        </svg>
      );
    case "resilience":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M18.3337 10.0833C18.1502 8.55009 17.4875 7.11391 16.44 5.97945C15.3924 4.84499 14.0135 4.07015 12.4997 3.76537C10.986 3.46059 9.41461 3.64141 8.00965 4.28208C6.60469 4.92274 5.43781 5.99055 4.67533 7.3333M3.66699 3.66663V7.3333H7.33366M3.66699 11.9166C3.85042 13.4498 4.51314 14.886 5.5607 16.0205C6.60825 17.1549 7.98718 17.9298 9.50094 18.2346C11.0147 18.5393 12.586 18.3585 13.991 17.7179C15.396 17.0772 16.5628 16.0094 17.3253 14.6666M18.3337 18.3333V14.6666H14.667" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
    case "commercial":
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M3.66699 16.4987L9.16699 10.9987L12.8337 14.6654L18.3337 7.33203" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
          <path d="M13.75 7.33203H18.3333V11.9154" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
  }
}

export function BoundaryXIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0" aria-hidden="true">
      <path d="M12.25 7C12.25 9.89949 9.89949 12.25 7 12.25C4.1005 12.25 1.75 9.89949 1.75 7C1.75 4.1005 4.1005 1.75 7 1.75C9.89949 1.75 12.25 4.1005 12.25 7Z" strokeWidth="1.4" stroke="#9A3326" />
      <path d="M3.2666 3.26562L10.7333 10.7323" strokeWidth="1.4" stroke="#9A3326" />
    </svg>
  );
}

export function MatrixSliderSvg({ cx, tone }: Pick<MatrixRowItem, "cx" | "tone">) {
  const uid = useId().replace(/:/g, "");
  const gradId = `mx-grad-${uid}`;
  const dotFill = tone === "plum" ? "#34243D" : tone === "gold" ? "#B4965A" : "#150C1B";
  const ringStroke = tone === "plum" ? "#34243D" : tone === "gold" ? "#B4965A" : "#150C1B";

  return (
    <svg
      width="552"
      height="49"
      viewBox="0 0 552 49"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      aria-hidden="true"
    >
      <path
        opacity="0.35"
        d="M0 24C0 22.3431 1.34315 21 3 21H549C550.657 21 552 22.3431 552 24V24C552 25.6569 550.657 27 549 27H3.00002C1.34316 27 0 25.6569 0 24V24Z"
        fill={`url(#${gradId})`}
      />
      <circle cx={cx} cy={24} r={13} stroke={ringStroke} strokeWidth={2} opacity="0.2" />
      <circle cx={cx} cy={24} r={10} fill={dotFill} stroke="#FFFFFF" strokeWidth={3.5} />
      <defs>
        <linearGradient id={gradId} x1="0" y1="24" x2="552" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#34243D" />
          <stop offset="0.5" stopColor="#DDD3E3" />
          <stop offset="1" stopColor="#E9DBB9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function MatrixWarnIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0" aria-hidden="true">
      <path d="M10.0003 2.5L18.3337 17.5H1.66699L10.0003 2.5Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
      <path d="M10 8.33203V12.4987M10 14.9987H10.0083" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
    </svg>
  );
}

export function DocumentCardIcon({ itemKey }: { itemKey: TrustDocumentCard["key"] }) {
  switch (itemKey) {
    case "legal":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M14 4L20 10M11 7L17 13M3 21L11 13M8 10L13 5L19 11L14 16L8 10Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
    case "privacy":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M2 12C2 12 5.5 5 12 5C18.5 5 22 12 22 12C22 12 18.5 19 12 19C5.5 19 2 12 2 12Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
          <path d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
    case "security":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M12 3L19 6V11C19 16 15.5 19.5 12 21C8.5 19.5 5 16 5 11V6L12 3Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
          <path d="M9 12L11 14L15 10" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
    case "accessibility":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M2 12L7 7L11 9L15 7L22 12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
          <path d="M7 7V13L10 16L12 15L14 17L17 16L21 12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#E9DBB9" />
        </svg>
      );
  }
}

export function InquiryWarnIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0" aria-hidden="true">
      <path d="M9 2.25L16.5 15.75H1.5L9 2.25Z" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6A2C" />
      <path d="M9 7.5V11.25M9 13.5H9.0075" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6A2C" />
    </svg>
  );
}

export function FaqToggleBadge({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[17px] transition-colors ${
        isOpen ? "bg-[#34243D]" : "bg-[#F7F3F8]"
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
        aria-hidden="true"
      >
        <path
          d="M9 3.75V14.25M3.75 9H14.25"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke={isOpen ? "#FFFFFF" : "#34243D"}
        />
      </svg>
    </span>
  );
}
