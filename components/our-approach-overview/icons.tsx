import React from 'react';

export function ArrowRightWhiteIcon({ className = 'h-4 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.33398 8H12.6673M8.66732 12L12.6673 8L8.66732 4"
        stroke="white"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightGoldIcon({ className = 'h-[15px] w-[15px] shrink-0' }: { className?: string }) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.125 7.5H11.875M8.125 11.25L11.875 7.5L8.125 3.75"
        stroke="#B4965A"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightCardIcon({ className = 'h-5 w-[15px] shrink-0' }: { className?: string }) {
  return (
    <svg width="15" height="20" viewBox="0 0 15 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.125 10H11.875M8.125 13.75L11.875 10L8.125 6.25"
        stroke="#1F2925"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightLinkIcon({ className = 'h-5 w-5 shrink-0' }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M4.16602 10H15.8327M10.8327 15L15.8327 10L10.8327 5"
        stroke="#1F2925"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowRightPlumIcon({ className = 'h-4 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.33398 8H12.6673M8.66732 12L12.6673 8L8.66732 4"
        stroke="#34243D"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function InfoCircleIcon({ className = 'h-5 w-5 shrink-0' }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
        stroke="#8A6E35"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 9.16602V13.3327M10 6.66602H10.0083"
        stroke="#8A6E35"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CardFootnoteInfoIcon({ className = 'h-5 w-4 shrink-0' }: { className?: string }) {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 10C14 13.3137 11.3137 16 8 16C4.68629 16 2 13.3137 2 10C2 6.68629 4.68629 4 8 4C11.3137 4 14 6.68629 14 10Z"
        stroke="#8A6E35"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8 9.33398V12.6673M8 7.33398H8.00667"
        stroke="#8A6E35"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DoctrineCheckIcon({ className = 'h-5 w-[18px] shrink-0' }: { className?: string }) {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.75 10L7.5 13.75L15 6.25"
        stroke="#B4965A"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FunctionIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M19.25 11C19.25 15.5563 15.5563 19.25 11 19.25C6.44365 19.25 2.75 15.5563 2.75 11C2.75 6.44365 6.44365 2.75 11 2.75C15.5563 2.75 19.25 6.44365 19.25 11Z"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.2077 7.79102L12.3743 12.3743L7.79102 14.2077L9.62435 9.62435L14.2077 7.79102Z"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M13.75 6.41602C13.75 7.9348 11.2876 9.16602 8.25 9.16602C5.21243 9.16602 2.75 7.9348 2.75 6.41602C2.75 4.89723 5.21243 3.66602 8.25 3.66602C11.2876 3.66602 13.75 4.89723 13.75 6.41602Z"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2.75 6.41602V10.9993C2.75 12.5577 5.225 13.7493 8.25 13.7493C11.275 13.7493 13.75 12.5577 13.75 10.9993V6.41602"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.75 10.084C16.775 10.084 19.25 11.2757 19.25 12.834V16.5007C19.25 18.059 16.775 19.2507 13.75 19.2507C10.725 19.2507 8.25 18.059 8.25 16.5007V14.6673"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M10.9993 2.75L3.66602 5.5V11C3.66602 15.5833 6.87435 18.3333 10.9993 19.25C15.1243 18.3333 18.3327 15.5833 18.3327 11V5.5L10.9993 2.75Z"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 3:
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M11 2.75L19.25 7.33333L11 11.9167L2.75 7.33333L11 2.75Z"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2.75 11.916L11 16.4993L19.25 11.916"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M3.66602 3.66602V18.3327H18.3327"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.33398 14.6673V11.0007M11.0007 14.6673V7.33398M14.6673 14.6673V9.16732"
            stroke="#34243D"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function LeverIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M22.75 13C22.75 18.3848 18.3848 22.75 13 22.75C7.61522 22.75 3.25 18.3848 3.25 13C3.25 7.61522 7.61522 3.25 13 3.25C18.3848 3.25 22.75 7.61522 22.75 13Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.4173 13.0007C18.4173 15.9922 15.9922 18.4173 13.0007 18.4173C10.0091 18.4173 7.58398 15.9922 7.58398 13.0007C7.58398 10.0091 10.0091 7.58398 13.0007 7.58398C15.9922 7.58398 18.4173 10.0091 18.4173 13.0007Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14.625 13C14.625 13.8975 13.8975 14.625 13 14.625C12.1025 14.625 11.375 13.8975 11.375 13C11.375 12.1025 12.1025 11.375 13 11.375C13.8975 11.375 14.625 12.1025 14.625 13Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M8.66732 20.5827C8.66732 21.7793 7.69727 22.7493 6.50065 22.7493C5.30403 22.7493 4.33398 21.7793 4.33398 20.5827C4.33398 19.3861 5.30403 18.416 6.50065 18.416C7.69727 18.416 8.66732 19.3861 8.66732 20.5827Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21.6673 5.41667C21.6673 6.61328 20.6973 7.58333 19.5007 7.58333C18.304 7.58333 17.334 6.61328 17.334 5.41667C17.334 4.22005 18.304 3.25 19.5007 3.25C20.6973 3.25 21.6673 4.22005 21.6673 5.41667Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.66602 20.584H17.3327C18.1946 20.584 19.0213 20.2416 19.6308 19.6321C20.2403 19.0226 20.5827 18.1959 20.5827 17.334C20.5827 16.472 20.2403 15.6454 19.6308 15.0359C19.0213 14.4264 18.1946 14.084 17.3327 14.084H8.66602C7.80406 14.084 6.97741 13.7416 6.36792 13.1321C5.75843 12.5226 5.41602 11.6959 5.41602 10.834C5.41602 9.97203 5.75843 9.14538 6.36792 8.53589C6.97741 7.92639 7.80406 7.58398 8.66602 7.58398H17.3327"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 2:
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M16.25 7.58398C16.25 9.37891 13.3399 10.834 9.75 10.834C6.16015 10.834 3.25 9.37891 3.25 7.58398C3.25 5.78906 6.16015 4.33398 9.75 4.33398C13.3399 4.33398 16.25 5.78906 16.25 7.58398Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3.25 7.58398V13.0007C3.25 14.8423 6.175 16.2507 9.75 16.2507C13.325 16.2507 16.25 14.8423 16.25 13.0007V7.58398"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.25 11.916C19.825 11.916 22.75 13.3243 22.75 15.166V19.4993C22.75 21.341 19.825 22.7493 16.25 22.7493C12.675 22.7493 9.75 21.341 9.75 19.4993V17.3327"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 3:
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M13.0007 3.25L4.33398 6.5V13C4.33398 18.4167 8.12565 21.6667 13.0007 22.75C17.8757 21.6667 21.6673 18.4167 21.6673 13V6.5L13.0007 3.25Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 4:
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M7.58327 11.916V6.49935C7.58327 5.92471 7.81155 5.37361 8.21787 4.96728C8.6242 4.56096 9.1753 4.33268 9.74994 4.33268C10.3246 4.33268 10.8757 4.56096 11.282 4.96728C11.6883 5.37361 11.9166 5.92471 11.9166 6.49935V11.916M11.9166 10.8327V4.33268C11.9166 3.75805 12.1449 3.20695 12.5512 2.80062C12.9575 2.39429 13.5086 2.16602 14.0833 2.16602C14.6579 2.16602 15.209 2.39429 15.6153 2.80062C16.0217 3.20695 16.2499 3.75805 16.2499 4.33268V10.8327V6.49935C16.2499 5.92471 16.4782 5.37361 16.8845 4.96728C17.2909 4.56096 17.842 4.33268 18.4166 4.33268C18.9912 4.33268 19.5423 4.56096 19.9487 4.96728C20.355 5.37361 20.5833 5.92471 20.5833 6.49935V14.0827C20.5833 16.3812 19.6702 18.5856 18.0449 20.2109C16.4196 21.8363 14.2152 22.7493 11.9166 22.7493H10.8333C9.51356 22.7376 8.21977 22.3816 7.07978 21.7166C5.9398 21.0517 4.9931 20.1007 4.33327 18.9577L2.16661 15.166C1.87929 14.6632 1.80348 14.0669 1.95585 13.5082C2.10822 12.9495 2.4763 12.4742 2.97911 12.1868C3.48191 11.8995 4.07826 11.8237 4.63696 11.9761C5.19567 12.1285 5.67096 12.4965 5.95827 12.9993L7.58327 15.166"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
          <path
            d="M4.875 3.25H9.20833C10.1058 3.25 10.8333 3.97754 10.8333 4.875V8.125C10.8333 9.02246 10.1058 9.75 9.20833 9.75H4.875C3.97754 9.75 3.25 9.02246 3.25 8.125V4.875C3.25 3.97754 3.97754 3.25 4.875 3.25Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.791 16.25H21.1243C22.0218 16.25 22.7493 16.9775 22.7493 17.875V21.125C22.7493 22.0225 22.0218 22.75 21.1243 22.75H16.791C15.8936 22.75 15.166 22.0225 15.166 21.125V17.875C15.166 16.9775 15.8936 16.25 16.791 16.25Z"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.04102 9.75V14.0833C7.04102 14.9453 7.38343 15.7719 7.99292 16.3814C8.60241 16.9909 9.42906 17.3333 10.291 17.3333H15.166"
            stroke="#34243D"
            strokeWidth="1.73333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function CtaBgEmblem({ className = '' }: { className?: string }) {
  return (
    <svg width="520" height="520" viewBox="0 0 520 520" fill="none" className={className} aria-hidden="true">
      <g opacity="0.18">
        <path d="M78 78H442V442H78V78Z" stroke="#B4965A" strokeWidth="1.3" />
        <path d="M128.164 78.543L441.459 128.164L391.838 441.458L78.5432 391.838L128.164 78.543Z" stroke="#B4965A" strokeWidth="1.3" />
        <path d="M173.197 89.6387L430.363 173.197L346.805 430.363L89.6391 346.804L173.197 89.6387Z" stroke="#B4965A" strokeWidth="1.3" />
        <path d="M211.143 109.629L410.372 211.141L308.86 410.37L109.63 308.858L211.143 109.629Z" stroke="#B4965A" strokeWidth="1.3" />
        <path d="M240.443 136.523L383.478 240.444L279.557 383.478L136.523 279.558L240.443 136.523Z" stroke="#B4965A" strokeWidth="1.3" />
        <path d="M260 168.076L351.924 260L260 351.924L168.076 260L260 168.076Z" stroke="#B4965A" strokeWidth="1.3" />
        <path d="M269.203 201.893L318.107 269.203L250.797 318.107L201.893 250.796L269.203 201.893Z" stroke="#B4965A" strokeWidth="1.3" />
      </g>
    </svg>
  );
}
