import React from 'react';

interface IconProps {
  className?: string;
}

export function ArrowDownIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 3.75V14.25M13.5 9.75L9 14.25L4.5 9.75"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InfoCircleGoldIcon({ className = 'w-[15px] h-[15px]' }: IconProps) {
  return (
    <svg viewBox="0 0 15 15" fill="none" className={className} aria-hidden="true">
      <path
        d="M13.125 7.5C13.125 10.6066 10.6066 13.125 7.5 13.125C4.3934 13.125 1.875 10.6066 1.875 7.5C1.875 4.3934 4.3934 1.875 7.5 1.875C10.6066 1.875 13.125 4.3934 13.125 7.5Z"
        stroke="#D7C08F"
        strokeWidth={1.25}
        strokeLinecap="round"
      />
      <path
        d="M7.5 6.875V10M7.5 5H7.50625"
        stroke="#D7C08F"
        strokeWidth={1.25}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ShieldCheckGoldIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.0003 2.5L15.8337 5V9.16667C15.8337 13.3333 12.917 16.25 10.0003 17.5C7.08366 16.25 4.16699 13.3333 4.16699 9.16667V5L10.0003 2.5Z"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 10.0007L9.16667 11.6673L12.5 8.33398"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckSmallIcon({ className = 'w-[14px] h-[14px]' }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" fill="none" className={className} aria-hidden="true">
      <path
        d="M2.91699 7.29167L5.54199 9.91667L11.0837 4.375"
        stroke="currentColor"
        strokeWidth={1.28333}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BuildingIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.66634 19.25V4.58333L10.9997 2.75V19.25M10.9997 7.33333H18.333V19.25M1.83301 19.25H20.1663"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinejoin="round"
      />
      <path
        d="M6.41602 7.33398H8.24935M6.41602 11.0007H8.24935M6.41602 14.6673H8.24935M13.7493 11.0007H15.5827M13.7493 14.6673H15.5827"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DocumentLinesIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M5.5 2.75H12.8333L16.5 6.41667V19.25H5.5V2.75Z"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinejoin="round"
      />
      <path
        d="M12.8333 2.75V6.41667H16.5M8.25 11H13.75M8.25 14.6667H13.75"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LayersStackIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M11 2.75L19.25 7.33333L11 11.9167L2.75 7.33333L11 2.75Z"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinejoin="round"
      />
      <path
        d="M2.75 11.916L11 16.4993L19.25 11.916"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BalanceScalesIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.9993 3.66602V18.3327M5.49935 18.3327H16.4993M4.58268 7.33268H17.416M6.41602 7.33268L3.66602 12.8327C3.66602 13.562 3.95575 14.2615 4.47147 14.7772C4.9872 15.293 5.68667 15.5827 6.41602 15.5827C7.14536 15.5827 7.84483 15.293 8.36056 14.7772C8.87628 14.2615 9.16602 13.562 9.16602 12.8327L6.41602 7.33268ZM15.5827 7.33268L12.8327 12.8327C12.8327 13.562 13.1224 14.2615 13.6381 14.7772C14.1539 15.293 14.8533 15.5827 15.5827 15.5827C16.312 15.5827 17.0115 15.293 17.5272 14.7772C18.043 14.2615 18.3327 13.562 18.3327 12.8327L15.5827 7.33268Z"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NetworkNodesIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.8327 4.58333C12.8327 5.59586 12.0119 6.41667 10.9993 6.41667C9.98683 6.41667 9.16602 5.59586 9.16602 4.58333C9.16602 3.57081 9.98683 2.75 10.9993 2.75C12.0119 2.75 12.8327 3.57081 12.8327 4.58333Z"
        stroke="currentColor"
        strokeWidth={1.65}
      />
      <path
        d="M6.41667 17.4173C6.41667 18.4298 5.59586 19.2507 4.58333 19.2507C3.57081 19.2507 2.75 18.4298 2.75 17.4173C2.75 16.4048 3.57081 15.584 4.58333 15.584C5.59586 15.584 6.41667 16.4048 6.41667 17.4173Z"
        stroke="currentColor"
        strokeWidth={1.65}
      />
      <path
        d="M19.2507 17.4173C19.2507 18.4298 18.4298 19.2507 17.4173 19.2507C16.4048 19.2507 15.584 18.4298 15.584 17.4173C15.584 16.4048 16.4048 15.584 17.4173 15.584C18.4298 15.584 19.2507 16.4048 19.2507 17.4173Z"
        stroke="currentColor"
        strokeWidth={1.65}
      />
      <path
        d="M11 6.41602V10.9993M11 10.9993L5.5 16.041M11 10.9993L16.5 16.041"
        stroke="currentColor"
        strokeWidth={1.65}
      />
    </svg>
  );
}

export function CpuChipIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M7.33333 5.5H14.6667C15.6792 5.5 16.5 6.32081 16.5 7.33333V14.6667C16.5 15.6792 15.6792 16.5 14.6667 16.5H7.33333C6.32081 16.5 5.5 15.6792 5.5 14.6667V7.33333C5.5 6.32081 6.32081 5.5 7.33333 5.5Z"
        stroke="currentColor"
        strokeWidth={1.65}
      />
      <path
        d="M8.25065 1.83398V5.50065M13.7507 1.83398V5.50065M8.25065 16.5007V20.1673M13.7507 16.5007V20.1673M1.83398 8.25065H5.50065M1.83398 13.7507H5.50065M16.5007 8.25065H20.1673M16.5007 13.7507H20.1673"
        stroke="currentColor"
        strokeWidth={1.65}
      />
    </svg>
  );
}

export function MagnifierIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M16.4993 10.0827C16.4993 13.6265 13.6265 16.4993 10.0827 16.4993C6.53886 16.4993 3.66602 13.6265 3.66602 10.0827C3.66602 6.53886 6.53886 3.66602 10.0827 3.66602C13.6265 3.66602 16.4993 6.53886 16.4993 10.0827Z"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
      />
      <path
        d="M18.3327 18.3327L14.666 14.666"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TargetBullseyeIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M19.25 11C19.25 15.5563 15.5563 19.25 11 19.25C6.44365 19.25 2.75 15.5563 2.75 11C2.75 6.44365 6.44365 2.75 11 2.75C15.5563 2.75 19.25 6.44365 19.25 11Z"
        stroke="currentColor"
        strokeWidth={1.65}
      />
      <path
        d="M15.5827 10.9993C15.5827 13.5307 13.5307 15.5827 10.9993 15.5827C8.46804 15.5827 6.41602 13.5307 6.41602 10.9993C6.41602 8.46804 8.46804 6.41602 10.9993 6.41602C13.5307 6.41602 15.5827 8.46804 15.5827 10.9993Z"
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
}

export function GavelIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M10.5 3L15 7.5M8.25 5.25L12.75 9.75M2.25 15.75L8.25 9.75M6 7.5L9.75 3.75L14.25 8.25L10.5 12L6 7.5Z"
        stroke="currentColor"
        strokeWidth={1.35}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InfoCircleSmallIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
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
}

export function ChainLinkIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M9.16602 12.8325C9.5072 13.179 9.91387 13.4541 10.3624 13.6419C10.8109 13.8297 11.2923 13.9264 11.7785 13.9264C12.2648 13.9264 12.7461 13.8297 13.1946 13.6419C13.6432 13.4541 14.0498 13.179 14.391 12.8325L17.141 10.0825C17.8339 9.38965 18.2231 8.4499 18.2231 7.47002C18.2231 6.49015 17.8339 5.5504 17.141 4.85752C16.4481 4.16465 15.5084 3.77539 14.5285 3.77539C13.5486 3.77539 12.6089 4.16465 11.916 4.85752L10.9993 5.77419"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.8325 9.16613C12.4913 8.81969 12.0847 8.54456 11.6362 8.35677C11.1876 8.16898 10.7063 8.07227 10.22 8.07227C9.73378 8.07227 9.2524 8.16898 8.80389 8.35677C8.35538 8.54456 7.9487 8.81969 7.60752 9.16613L4.85752 11.9161C4.16465 12.609 3.77539 13.5488 3.77539 14.5286C3.77539 15.5085 4.16465 16.4483 4.85752 17.1411C5.5504 17.834 6.49015 18.2233 7.47002 18.2233C8.4499 18.2233 9.38965 17.834 10.0825 17.1411L10.9992 16.2245"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TriangleAlertIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M8.00065 2L14.6673 14H1.33398L8.00065 2Z"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 6.66602V9.99935M8 11.9993H8.00667"
        stroke="currentColor"
        strokeWidth={1.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BanCircleIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z"
        stroke="currentColor"
        strokeWidth={1.33333}
        strokeLinecap="round"
      />
      <path
        d="M3.73242 3.73242L12.2658 12.2658"
        stroke="currentColor"
        strokeWidth={1.33333}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CompassIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M19.25 11C19.25 15.5563 15.5563 19.25 11 19.25C6.44365 19.25 2.75 15.5563 2.75 11C2.75 6.44365 6.44365 2.75 11 2.75C15.5563 2.75 19.25 6.44365 19.25 11Z"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinejoin="round"
      />
      <path
        d="M14.2077 7.79102L12.3743 12.3743L7.79102 14.2077L9.62435 9.62435L14.2077 7.79102Z"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PencilEditIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.66602 18.334L7.33268 17.4173L17.416 7.33398L14.666 4.58398L4.58268 14.6673L3.66602 18.334Z"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.832 6.41797L15.582 9.16797"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckLargeIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.58398 11.4583L8.70898 15.5833L17.4173 6.875"
        stroke="currentColor"
        strokeWidth={2.01667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckMediumIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.33398 8.33333L6.33398 11.3333L12.6673 5"
        stroke="currentColor"
        strokeWidth={1.46667}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandshakeIcon({ className = 'w-[22px] h-[22px]' }: IconProps) {
  return (
    <svg viewBox="0 0 22 22" fill="none" className={className} aria-hidden="true">
      <path
        d="M1.83301 10.9993L6.41634 6.41602L10.083 8.24935L13.7497 6.41602L20.1663 10.9993"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.41602 6.41602V11.916L9.16602 14.666L10.9993 13.7493L12.8327 15.5827L15.5827 14.666L19.2493 10.9993"
        stroke="currentColor"
        strokeWidth={1.65}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlusIcon({ className = 'w-[18px] h-[18px]' }: IconProps) {
  return (
    <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
      <path
        d="M9 3.75V14.25M3.75 9H14.25"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CloseRotateIcon({ className = 'w-[26px] h-[26px]' }: IconProps) {
  return (
    <svg viewBox="0 0 26 26" fill="none" className={className} aria-hidden="true">
      <path
        d="M16.7914 9.20727L9.20857 16.7901M9.20857 9.20727L16.7914 16.7901"
        stroke="currentColor"
        strokeWidth={1.53199}
        strokeLinecap="round"
      />
    </svg>
  );
}
