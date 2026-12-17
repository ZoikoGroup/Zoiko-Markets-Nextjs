import React from "react";

export function EntitlementIcon({ title }: { title: string }) {
  switch (title) {
    case "Tenant":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M10 2.5L17.5 6.66667L10 10.8333L2.5 6.66667L10 2.5Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M2.5 10.834L10 15.0007L17.5 10.834" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Role":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M13.3327 6.66732C13.3327 8.50827 11.8403 10.0007 9.99935 10.0007C8.1584 10.0007 6.66602 8.50827 6.66602 6.66732C6.66602 4.82637 8.1584 3.33398 9.99935 3.33398C11.8403 3.33398 13.3327 4.82637 13.3327 6.66732Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M3.33398 17.5007C3.33398 15.7325 4.03636 14.0368 5.28661 12.7866C6.53685 11.5364 8.23254 10.834 10.0007 10.834C11.7688 10.834 13.4645 11.5364 14.7147 12.7866C15.9649 14.0368 16.6673 15.7325 16.6673 17.5007" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Legal entity":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M2.5 17.5H17.5M4.16667 17.5V6.66667L10 2.5L15.8333 6.66667V17.5" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M7.5 17.4993V12.4993H12.5V17.4993M7.5 9.16602H7.50833M12.5 9.16602H12.5083" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Venue permissions":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M6.66732 15.8327C6.66732 16.7532 5.92113 17.4993 5.00065 17.4993C4.08018 17.4993 3.33398 16.7532 3.33398 15.8327C3.33398 14.9122 4.08018 14.166 5.00065 14.166C5.92113 14.166 6.66732 14.9122 6.66732 15.8327Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M16.6673 4.16667C16.6673 5.08714 15.9211 5.83333 15.0007 5.83333C14.0802 5.83333 13.334 5.08714 13.334 4.16667C13.334 3.24619 14.0802 2.5 15.0007 2.5C15.9211 2.5 16.6673 3.24619 16.6673 4.16667Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M6.66602 15.834H13.3327C13.9957 15.834 14.6316 15.5706 15.1004 15.1018C15.5693 14.6329 15.8327 13.997 15.8327 13.334C15.8327 12.6709 15.5693 12.0351 15.1004 11.5662C14.6316 11.0974 13.9957 10.834 13.3327 10.834H6.66602C6.00297 10.834 5.36709 10.5706 4.89825 10.1018C4.42941 9.63291 4.16602 8.99703 4.16602 8.33398C4.16602 7.67094 4.42941 7.03506 4.89825 6.56622C5.36709 6.09738 6.00297 5.83398 6.66602 5.83398H13.3327" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Data rights":
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M5.83268 9.16602H14.166C15.0865 9.16602 15.8327 9.91221 15.8327 10.8327V15.8327C15.8327 16.7532 15.0865 17.4993 14.166 17.4993H5.83268C4.91221 17.4993 4.16602 16.7532 4.16602 15.8327V10.8327C4.16602 9.91221 4.91221 9.16602 5.83268 9.16602Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M6.66602 9.16732V6.66732C6.66602 5.78326 7.0172 4.93542 7.64233 4.31029C8.26745 3.68517 9.11529 3.33398 9.99935 3.33398C10.8834 3.33398 11.7313 3.68517 12.3564 4.31029C12.9815 4.93542 13.3327 5.78326 13.3327 6.66732V9.16732" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
  }
}

export function EntitlementInfoIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
      <path d="M10 9.16602V13.3327M10 6.66602H10.0083" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
    </svg>
  );
}

export function ProvenanceIcon({ title }: { title: string }) {
  switch (title) {
    case "Origin":
      return (
        <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
          <path d="M4.58398 19.2493V3.66602H15.584L13.7507 7.33268L15.584 10.9993H4.58398" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Received":
      return (
        <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
          <path d="M4.58333 4.58398H17.4167C18.4292 4.58398 19.25 5.4048 19.25 6.41732V15.584C19.25 16.5965 18.4292 17.4173 17.4167 17.4173H4.58333C3.57081 17.4173 2.75 16.5965 2.75 15.584V6.41732C2.75 5.4048 3.57081 4.58398 4.58333 4.58398Z" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M2.75 6.41602L11 11.916L19.25 6.41602" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Validated":
      return (
        <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
          <path d="M4.58398 10.9993L9.16732 15.5827L18.334 6.41602" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Processed":
      return (
        <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
          <path d="M18.3327 10.9993C18.3343 12.4896 17.8818 13.9449 17.0356 15.1715C16.1893 16.3981 14.9894 17.3378 13.5957 17.8655C12.202 18.3931 10.6807 18.4836 9.23426 18.1249C7.78785 17.7662 6.48504 16.9753 5.49935 15.8577M3.66602 10.9993C3.66444 9.50911 4.1169 8.05377 4.96316 6.82715C5.80941 5.60052 7.00929 4.66082 8.40298 4.13321C9.79668 3.6056 11.318 3.51511 12.7645 3.8738C14.2109 4.23249 15.5137 5.02333 16.4994 6.141" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M16.5 2.75V6.41667H12.8333M5.5 19.25V15.5833H9.16667" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Disputed":
      return (
        <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
          <path d="M11.0007 2.75L1.83398 18.3333H20.1673L11.0007 2.75Z" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#9A3E1C" />
          <path d="M11 9.16602V12.8327M11 15.5827H11.0092" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#9A3E1C" />
        </svg>
      );
    case "Revoked":
    default:
      return (
        <svg viewBox="0 0 22 22" fill="none" className="w-[22px] h-[22px]" aria-hidden="true">
          <path d="M19.25 11C19.25 15.5563 15.5563 19.25 11 19.25C6.44365 19.25 2.75 15.5563 2.75 11C2.75 6.44365 6.44365 2.75 11 2.75C15.5563 2.75 19.25 6.44365 19.25 11Z" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#9A3E1C" />
          <path d="M5.13281 5.13281L16.8661 16.8661" strokeWidth="1.46667" strokeLinecap="round" strokeLinejoin="round" stroke="#9A3E1C" />
        </svg>
      );
  }
}

export function ResilienceIcon({ mode }: { mode: string }) {
  switch (mode) {
    case "Outage":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M4.66602 4.66602L15.3327 15.3327" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
    case "Staleness":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M10 5.83398V10.0007L12.5 11.6673" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
    case "Duplicate":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M8.33268 6.66602H14.9993C15.9198 6.66602 16.666 7.41221 16.666 8.33268V14.9993C16.666 15.9198 15.9198 16.666 14.9993 16.666H8.33268C7.41221 16.666 6.66602 15.9198 6.66602 14.9993V8.33268C6.66602 7.41221 7.41221 6.66602 8.33268 6.66602Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M13.334 6.66732V4.16732C13.334 3.9463 13.2462 3.73434 13.0899 3.57806C12.9336 3.42178 12.7217 3.33398 12.5007 3.33398H4.16732C3.9463 3.33398 3.73434 3.42178 3.57806 3.57806C3.42178 3.73434 3.33398 3.9463 3.33398 4.16732V12.5007C3.33398 12.7217 3.42178 12.9336 3.57806 13.0899C3.73434 13.2462 3.9463 13.334 4.16732 13.334H6.66732" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
    case "Replay":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M17.5 10.0007C17.4959 11.4961 17.0448 12.9561 16.2047 14.1933C15.3646 15.4304 14.1739 16.3882 12.7855 16.9435C11.397 17.4989 9.87424 17.6266 8.41272 17.3101C6.95119 16.9936 5.61764 16.2474 4.58333 15.1674M2.5 10.0007C2.50414 8.50533 2.95521 7.04531 3.79529 5.80818C4.63537 4.57105 5.8261 3.61329 7.21454 3.05791C8.60299 2.50253 10.1258 2.37489 11.5873 2.69138C13.0488 3.00787 14.3824 3.75404 15.4167 4.83406" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M15.8327 1.66602V4.99935H12.4993M4.16602 18.3327V14.9993H7.49935" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
    case "Mismatch":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M9.99935 2.5L1.66602 16.6667H18.3327L9.99935 2.5Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M10 8.33398V11.6673M10 14.1673H10.0083" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
    case "Revocation":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M5 1.66602H5.83333M5.83333 1.66602H14.1667M5.83333 1.66602V4.99935L10 9.99935M14.1667 1.66602H15M14.1667 1.66602V4.99935L10 9.99935M5 18.3327H5.83333M5.83333 18.3327H14.1667M5.83333 18.3327V14.9993L10 9.99935M14.1667 18.3327H15M14.1667 18.3327V14.9993L10 9.99935" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
    case "Fallback":
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M6.66732 15.8327C6.66732 16.7532 5.92113 17.4993 5.00065 17.4993C4.08018 17.4993 3.33398 16.7532 3.33398 15.8327C3.33398 14.9122 4.08018 14.166 5.00065 14.166C5.92113 14.166 6.66732 14.9122 6.66732 15.8327Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M16.6673 4.16667C16.6673 5.08714 15.9211 5.83333 15.0007 5.83333C14.0802 5.83333 13.334 5.08714 13.334 4.16667C13.334 3.24619 14.0802 2.5 15.0007 2.5C15.9211 2.5 16.6673 3.24619 16.6673 4.16667Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M6.66602 15.834H13.3327C13.9957 15.834 14.6316 15.5706 15.1004 15.1018C15.5693 14.6329 15.8327 13.997 15.8327 13.334C15.8327 12.6709 15.5693 12.0351 15.1004 11.5662C14.6316 11.0974 13.9957 10.834 13.3327 10.834H6.66602C6.00297 10.834 5.36709 10.5706 4.89825 10.1018C4.42941 9.63291 4.16602 8.99703 4.16602 8.33398C4.16602 7.67094 4.42941 7.03506 4.89825 6.56622C5.36709 6.09738 6.00297 5.83398 6.66602 5.83398H13.3327" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
  }
}

export function PrincipleSmallIcon({ title }: { title: string }) {
  switch (title) {
    case "Oversight model":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M1.66602 9.99935C1.66602 9.99935 4.58268 4.16602 9.99935 4.16602C15.416 4.16602 18.3327 9.99935 18.3327 9.99935C18.3327 9.99935 15.416 15.8327 9.99935 15.8327C4.58268 15.8327 1.66602 9.99935 1.66602 9.99935Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
          <path d="M12.5 10C12.5 11.3807 11.3807 12.5 10 12.5C8.61929 12.5 7.5 11.3807 7.5 10C7.5 8.61929 8.61929 7.5 10 7.5C11.3807 7.5 12.5 8.61929 12.5 10Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
        </svg>
      );
    case "Source responsibility":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M13.3327 6.66732C13.3327 8.50827 11.8403 10.0007 9.99935 10.0007C8.1584 10.0007 6.66602 8.50827 6.66602 6.66732C6.66602 4.82637 8.1584 3.33398 9.99935 3.33398C11.8403 3.33398 13.3327 4.82637 13.3327 6.66732Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
          <path d="M3.33398 17.5007C3.33398 15.7325 4.03636 14.0368 5.28661 12.7866C6.53685 11.5364 8.23254 10.834 10.0007 10.834C11.7688 10.834 13.4645 11.5364 14.7147 12.7866C15.9649 14.0368 16.6673 15.7325 16.6673 17.5007" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
        </svg>
      );
    case "Change control":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M11.666 2.5H5.83268C5.39065 2.5 4.96673 2.67559 4.65417 2.98816C4.34161 3.30072 4.16602 3.72464 4.16602 4.16667V15.8333C4.16602 16.2754 4.34161 16.6993 4.65417 17.0118C4.96673 17.3244 5.39065 17.5 5.83268 17.5H14.166C14.608 17.5 15.032 17.3244 15.3445 17.0118C15.6571 16.6993 15.8327 16.2754 15.8327 15.8333V6.66667L11.666 2.5Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
          <path d="M11.6667 2.5V6.66667H15.8333M7.5 10.8333H12.5M7.5 14.1667H10.8333" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
        </svg>
      );
    case "Auditability":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M15.0007 9.16732C15.0007 12.389 12.389 15.0007 9.16732 15.0007C5.94566 15.0007 3.33398 12.389 3.33398 9.16732C3.33398 5.94566 5.94566 3.33398 9.16732 3.33398C12.389 3.33398 15.0007 5.94566 15.0007 9.16732Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
          <path d="M16.6667 16.6667L13.75 13.75" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
        </svg>
      );
    case "Separation of ownership":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M10 2.5V7.5M10 7.5L5 12.5V17.5M10 7.5L15 12.5V17.5" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
        </svg>
      );
    case "Accountable hand-offs":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M5.83329 9.16602V4.99935C5.83329 4.55732 6.00888 4.1334 6.32144 3.82084C6.634 3.50828 7.05793 3.33268 7.49995 3.33268C7.94198 3.33268 8.3659 3.50828 8.67846 3.82084C8.99103 4.1334 9.16662 4.55732 9.16662 4.99935V9.16602M9.16662 8.33268V3.33268C9.16662 2.89065 9.34222 2.46673 9.65478 2.15417C9.96734 1.84161 10.3913 1.66602 10.8333 1.66602C11.2753 1.66602 11.6992 1.84161 12.0118 2.15417C12.3244 2.46673 12.5 2.89065 12.5 3.33268V8.33268V4.99935C12.5 4.55732 12.6755 4.1334 12.9881 3.82084C13.3007 3.50828 13.7246 3.33268 14.1666 3.33268C14.6086 3.33268 15.0326 3.50828 15.3451 3.82084C15.6577 4.1334 15.8333 4.55732 15.8333 4.99935V10.8327C15.8333 12.6008 15.1309 14.2965 13.8807 15.5467C12.6304 16.797 10.9347 17.4993 9.16662 17.4993H8.33329C7.31813 17.4903 6.3229 17.2165 5.44599 16.705C4.56908 16.1934 3.84085 15.4619 3.33329 14.5827L1.66662 11.666C1.44561 11.2792 1.38729 10.8205 1.5045 10.3907C1.62171 9.96097 1.90485 9.59536 2.29162 9.37435C2.67839 9.15334 3.13712 9.09502 3.5669 9.21223C3.99667 9.32944 4.36227 9.61257 4.58329 9.99935L5.83329 11.666" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
        </svg>
      );
    case "Measurable observability":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M2.5 9.99935H5.83333L8.33333 4.16602L11.6667 15.8327L14.1667 9.99935H17.5" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
        </svg>
      );
    case "Human override":
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M12.5 5C12.5 6.38071 11.3807 7.5 10 7.5C8.61929 7.5 7.5 6.38071 7.5 5C7.5 3.61929 8.61929 2.5 10 2.5C11.3807 2.5 12.5 3.61929 12.5 5Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
          <path d="M10.0007 7.5V10M10.0007 10V13.3333M10.0007 10H5.83398M10.0007 10H14.1673M10.0007 13.3333L6.66732 17.5M10.0007 13.3333L13.334 17.5" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6E35" />
        </svg>
      );
  }
}

export function DataRightIcon({ title }: { title: string }) {
  switch (title) {
    case "Attribution":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M2.5 10V3.33333C2.5 3.11232 2.5878 2.90036 2.74408 2.74408C2.90036 2.5878 3.11232 2.5 3.33333 2.5H10L17.5 10L10 17.5L2.5 10Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M7.91602 6.66602C7.91602 7.35637 7.35637 7.91602 6.66602 7.91602C5.97566 7.91602 5.41602 7.35637 5.41602 6.66602C5.41602 5.97566 5.97566 5.41602 6.66602 5.41602C7.35637 5.41602 7.91602 5.97566 7.91602 6.66602Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
    case "Redistribution":
      return <ResilienceIcon mode="Fallback" />;
    case "Access scope":
      return (
        <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
          <path d="M5.83268 9.16602H14.166C15.0865 9.16602 15.8327 9.91221 15.8327 10.8327V15.8327C15.8327 16.7532 15.0865 17.4993 14.166 17.4993H5.83268C4.91221 17.4993 4.16602 16.7532 4.16602 15.8327V10.8327C4.16602 9.91221 4.91221 9.16602 5.83268 9.16602Z" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
          <path d="M6.66602 9.16732V6.66732C6.66602 5.78326 7.0172 4.93542 7.64233 4.31029C8.26745 3.68517 9.11529 3.33398 9.99935 3.33398C10.8834 3.33398 11.7313 3.68517 12.3564 4.31029C12.9815 4.93542 13.3327 5.78326 13.3327 6.66732V9.16732" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" stroke="#B4965A" />
        </svg>
      );
    case "Expiry":
      return <ResilienceIcon mode="Revocation" />;
    case "Correction":
    default:
      return <ResilienceIcon mode="Replay" />;
  }
}

export function RelatedFocusIcon({ title }: { title: string }) {
  switch (title) {
    case "Market Connectivity":
      return (
        <svg viewBox="0 0 26 26" fill="none" className="w-[26px] h-[26px]" aria-hidden="true">
          <path d="M8.66732 20.5827C8.66732 21.7793 7.69727 22.7493 6.50065 22.7493C5.30403 22.7493 4.33398 21.7793 4.33398 20.5827C4.33398 19.3861 5.30403 18.416 6.50065 18.416C7.69727 18.416 8.66732 19.3861 8.66732 20.5827Z" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M21.6673 5.41667C21.6673 6.61328 20.6973 7.58333 19.5007 7.58333C18.304 7.58333 17.334 6.61328 17.334 5.41667C17.334 4.22005 18.304 3.25 19.5007 3.25C20.6973 3.25 21.6673 4.22005 21.6673 5.41667Z" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M8.66602 20.584H17.3327C18.1946 20.584 19.0213 20.2416 19.6308 19.6321C20.2403 19.0226 20.5827 18.1959 20.5827 17.334C20.5827 16.472 20.2403 15.6454 19.6308 15.0359C19.0213 14.4264 18.1946 14.084 17.3327 14.084H8.66602C7.80406 14.084 6.97741 13.7416 6.36792 13.1321C5.75843 12.5226 5.41602 11.6959 5.41602 10.834C5.41602 9.97203 5.75843 9.14538 6.36792 8.53589C6.97741 7.92639 7.80406 7.58398 8.66602 7.58398H17.3327" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Financial Data":
      return (
        <svg viewBox="0 0 26 26" fill="none" className="w-[26px] h-[26px]" aria-hidden="true">
          <path d="M21.6673 5.41602C21.6673 7.21094 17.7871 8.66602 13.0007 8.66602C8.21418 8.66602 4.33398 7.21094 4.33398 5.41602C4.33398 3.62109 8.21418 2.16602 13.0007 2.16602C17.7871 2.16602 21.6673 3.62109 21.6673 5.41602Z" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M4.33398 5.41602V20.5827C4.33398 22.4243 8.23398 23.8327 13.0007 23.8327C17.7673 23.8327 21.6673 22.4243 21.6673 20.5827V5.41602M4.33398 12.9993C4.33398 14.841 8.23398 16.2493 13.0007 16.2493C17.7673 16.2493 21.6673 14.841 21.6673 12.9993" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Decision Infrastructure":
      return (
        <svg viewBox="0 0 26 26" fill="none" className="w-[26px] h-[26px]" aria-hidden="true">
          <path d="M22.75 13C22.75 18.3848 18.3848 22.75 13 22.75C7.61522 22.75 3.25 18.3848 3.25 13C3.25 7.61522 7.61522 3.25 13 3.25C18.3848 3.25 22.75 7.61522 22.75 13Z" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M18.4173 13.0007C18.4173 15.9922 15.9922 18.4173 13.0007 18.4173C10.0091 18.4173 7.58398 15.9922 7.58398 13.0007C7.58398 10.0091 10.0091 7.58398 13.0007 7.58398C15.9922 7.58398 18.4173 10.0091 18.4173 13.0007Z" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M14.625 13C14.625 13.8975 13.8975 14.625 13 14.625C12.1025 14.625 11.375 13.8975 11.375 13C11.375 12.1025 12.1025 11.375 13 11.375C13.8975 11.375 14.625 12.1025 14.625 13Z" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
    case "Talvrin":
    default:
      return (
        <svg viewBox="0 0 26 26" fill="none" className="w-[26px] h-[26px]" aria-hidden="true">
          <path d="M4.33398 4.33398V21.6673H21.6673" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
          <path d="M8.66602 17.3327V12.9993M12.9993 17.3327V8.66602M17.3327 17.3327V10.8327" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        </svg>
      );
  }
}
