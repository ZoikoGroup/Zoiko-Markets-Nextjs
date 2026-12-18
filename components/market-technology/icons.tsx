import type { SVGProps } from "react";

export function ArrowDownWhiteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path d="M9 3.75V14.25M13.5 9.75L9 14.25L4.5 9.75" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
    </svg>
  );
}

export function ArrowRightIcon({ color = "white", ...props }: SVGProps<SVGSVGElement> & { color?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path d="M3.75 9H14.25M9.75 13.5L14.25 9L9.75 4.5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke={color} />
    </svg>
  );
}

export function ShieldCheckDarkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden {...props}>
      <path d="M9.99935 2.5L15.8327 5V9.16667C15.8327 13.3333 12.916 16.25 9.99935 17.5C7.08268 16.25 4.16602 13.3333 4.16602 9.16667V5L9.99935 2.5Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      <path d="M7.5 10.0007L9.16667 11.6673L12.5 8.33398" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
    </svg>
  );
}

export function HeroPillIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path d="M1.5 9L5.25 5.25L8.25 6.75L11.25 5.25L16.5 9" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
      <path d="M5.25 5.25V9.75L7.5 12L9 11.25L10.5 12.75L12.75 12L15.75 9" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
    </svg>
  );
}

export function HeroLayersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path d="M9 2.25L15.75 6L9 9.75L2.25 6L9 2.25Z" strokeWidth="1.35" strokeLinejoin="round" stroke="#D7C08F" />
      <path d="M2.25 9.75L9 13.5L15.75 9.75" strokeWidth="1.35" strokeLinejoin="round" stroke="#D7C08F" />
    </svg>
  );
}

export function HeroParticipantIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path d="M9.375 6C9.375 7.44975 8.19975 8.625 6.75 8.625C5.30025 8.625 4.125 7.44975 4.125 6C4.125 4.55025 5.30025 3.375 6.75 3.375C8.19975 3.375 9.375 4.55025 9.375 6Z" strokeWidth="1.35" strokeLinecap="round" stroke="#D7C08F" />
      <path d="M1.875 15C2.475 12.375 4.5 11.25 6.75 11.25C9 11.25 11.025 12.375 11.625 15" strokeWidth="1.35" strokeLinecap="round" stroke="#D7C08F" />
      <path d="M12 3.375C12.6962 3.375 13.3639 3.65156 13.8562 4.14384C14.3484 4.63613 14.625 5.30381 14.625 6C14.625 6.69619 14.3484 7.36387 13.8562 7.85616C13.3639 8.34844 12.6962 8.625 12 8.625M13.875 11.25C15.075 11.7 15.825 12.75 16.125 14.25" strokeWidth="1.35" strokeLinecap="round" stroke="#D7C08F" />
    </svg>
  );
}

export function InfoCircleGold16(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z" strokeWidth="1.33333" strokeLinecap="round" stroke="#D7C08F" />
      <path d="M8 7.33398V10.6673M8 5.33398H8.00667" strokeWidth="1.33333" strokeLinecap="round" stroke="#D7C08F" />
    </svg>
  );
}

export function InfoCirclePesto16(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z" strokeWidth="1.33333" strokeLinecap="round" stroke="#7A6230" />
      <path d="M8 7.33398V10.6673M8 5.33398H8.00667" strokeWidth="1.33333" strokeLinecap="round" stroke="#7A6230" />
    </svg>
  );
}

export function InfoCirclePesto20(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden {...props}>
      <path d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z" strokeWidth="1.66667" strokeLinecap="round" stroke="#7A6230" />
      <path d="M10 9.16602V13.3327M10 6.66602H10.0083" strokeWidth="1.66667" strokeLinecap="round" stroke="#7A6230" />
    </svg>
  );
}

export function ValueIcon({ name }: { name: string }) {
  if (name === "context") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M9.16602 12.8325C9.5072 13.179 9.91387 13.4541 10.3624 13.6419C10.8109 13.8297 11.2923 13.9264 11.7785 13.9264C12.2648 13.9264 12.7461 13.8297 13.1946 13.6419C13.6432 13.4541 14.0498 13.179 14.391 12.8325L17.141 10.0825C17.8339 9.38965 18.2231 8.4499 18.2231 7.47002C18.2231 6.49015 17.8339 5.5504 17.141 4.85752C16.4481 4.16465 15.5084 3.77539 14.5285 3.77539C13.5486 3.77539 12.6089 4.16465 11.916 4.85752L10.9993 5.77419" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
        <path d="M12.8325 9.16613C12.4913 8.81969 12.0847 8.54456 11.6362 8.35677C11.1876 8.16898 10.7063 8.07227 10.22 8.07227C9.73378 8.07227 9.2524 8.16898 8.80389 8.35677C8.35538 8.54456 7.9487 8.81969 7.60752 9.16613L4.85752 11.9161C4.16465 12.609 3.77539 13.5488 3.77539 14.5286C3.77539 15.5085 4.16465 16.4483 4.85752 17.1411C5.5504 17.834 6.49015 18.2233 7.47002 18.2233C8.4499 18.2233 9.38965 17.834 10.0825 17.1411L10.9992 16.2245" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "tasks") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M18.3327 10.0833C18.1493 8.55009 17.4865 7.11391 16.439 5.97945C15.3914 4.84499 14.0125 4.07015 12.4987 3.76537C10.985 3.46059 9.41363 3.64141 8.00867 4.28208C6.60371 4.92274 5.43683 5.99055 4.67435 7.3333M3.66602 3.66663V7.3333H7.33268M3.66602 11.9166C3.84945 13.4498 4.51217 14.886 5.55972 16.0205C6.60727 17.1549 7.9862 17.9298 9.49996 18.2346C11.0137 18.5393 12.5851 18.3585 13.99 17.7179C15.395 17.0772 16.5619 16.0094 17.3243 14.6666M18.3327 18.3333V14.6666H14.666" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "workflow") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M13.75 11C13.75 12.5188 12.5188 13.75 11 13.75C9.48122 13.75 8.25 12.5188 8.25 11C8.25 9.48122 9.48122 8.25 11 8.25C12.5188 8.25 13.75 9.48122 13.75 11Z" strokeWidth="1.65" stroke="#D7C08F" />
        <path d="M11.0007 1.83398V4.58398M11.0007 17.4173V20.1673M1.83398 11.0007H4.58398M17.4173 11.0007H20.1673M4.49232 4.49232L6.41732 6.41732M15.584 15.584L17.509 17.509M4.49232 17.509L6.41732 15.584M15.584 6.41732L17.509 4.49232" strokeWidth="1.65" stroke="#D7C08F" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <path d="M3.66602 3.66602V18.3327H18.3327M7.33268 14.666V10.9993M10.9993 14.666V7.33268M14.666 14.666V9.16602" strokeWidth="1.65" strokeLinecap="round" stroke="#D7C08F" />
    </svg>
  );
}

export function WorkflowStepIcon({ num }: { num: string }) {
  if (num === "01") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" strokeWidth="1.8" strokeLinejoin="round" stroke="#34243D" />
        <path d="M10 8.5L15 12L10 15.5V8.5Z" strokeWidth="1.8" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  if (num === "02") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M18 11C18 14.866 14.866 18 11 18C7.13401 18 4 14.866 4 11C4 7.13401 7.13401 4 11 4C14.866 4 18 7.13401 18 11Z" strokeWidth="1.8" strokeLinecap="round" stroke="#34243D" />
        <path d="M20 20L16 16" strokeWidth="1.8" strokeLinecap="round" stroke="#34243D" />
      </svg>
    );
  }
  if (num === "03") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M12.5 8C12.5 9.933 10.933 11.5 9 11.5C7.067 11.5 5.5 9.933 5.5 8C5.5 6.067 7.067 4.5 9 4.5C10.933 4.5 12.5 6.067 12.5 8Z" strokeWidth="1.8" strokeLinecap="round" stroke="#34243D" />
        <path d="M2.5 20C3.3 16.5 6 15 9 15C12 15 14.7 16.5 15.5 20" strokeWidth="1.8" strokeLinecap="round" stroke="#34243D" />
        <path d="M16 4.5C16.9283 4.5 17.8185 4.86875 18.4749 5.52513C19.1313 6.1815 19.5 7.07174 19.5 8C19.5 8.92826 19.1313 9.8185 18.4749 10.4749C17.8185 11.1313 16.9283 11.5 16 11.5M18.5 15C20.1 15.6 21.1 17 21.5 19" strokeWidth="1.8" strokeLinecap="round" stroke="#34243D" />
      </svg>
    );
  }
  if (num === "04") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M2 12L7 7L11 9L15 7L22 12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
        <path d="M7 7V13L10 16L12 15L14 17L17 16L21 12" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (num === "05") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M6 3H14L18 7V21H6V3Z" strokeWidth="1.8" strokeLinejoin="round" stroke="#34243D" />
        <path d="M14 3V7H18M9 12H15M9 16H15" strokeWidth="1.8" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 3L22 21H2L12 3Z" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      <path d="M12 10V15M12 18H12.01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
    </svg>
  );
}

export function EvidenceIcon({ name }: { name: string }) {
  if (name === "source") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M5 2.5H11.6667L15 5.83333V17.5H5V2.5Z" strokeWidth="1.5" strokeLinejoin="round" stroke="#D7C08F" />
        <path d="M11.6667 2.5V5.83333H15M7.5 10H12.5M7.5 13.3333H12.5" strokeWidth="1.5" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "version") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M10 2.5L17.5 6.66667L10 10.8333L2.5 6.66667L10 2.5Z" strokeWidth="1.5" strokeLinejoin="round" stroke="#D7C08F" />
        <path d="M2.5 10.834L10 15.0007L17.5 10.834" strokeWidth="1.5" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "time") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M16.6673 9.16575C16.5006 7.77192 15.8981 6.46631 14.9458 5.43498C13.9934 4.40365 12.7399 3.69925 11.3637 3.42218C9.98758 3.1451 8.55909 3.30949 7.28185 3.89191C6.00462 4.47433 4.94382 5.44506 4.25065 6.66575M3.33398 3.33242V6.66575H6.66732M3.33398 10.8324C3.50074 12.2262 4.10321 13.5319 5.05553 14.5632C6.00786 15.5945 7.26142 16.2989 8.63757 16.576C10.0137 16.8531 11.4422 16.6887 12.7194 16.1063C13.9967 15.5238 15.0575 14.5531 15.7507 13.3324M16.6673 16.6657V13.3324H13.334" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "lineage") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path d="M11.6673 4.16667C11.6673 5.08714 10.9211 5.83333 10.0007 5.83333C9.08018 5.83333 8.33398 5.08714 8.33398 4.16667C8.33398 3.24619 9.08018 2.5 10.0007 2.5C10.9211 2.5 11.6673 3.24619 11.6673 4.16667Z" strokeWidth="1.5" stroke="#D7C08F" />
        <path d="M5.83333 15.8327C5.83333 16.7532 5.08714 17.4993 4.16667 17.4993C3.24619 17.4993 2.5 16.7532 2.5 15.8327C2.5 14.9122 3.24619 14.166 4.16667 14.166C5.08714 14.166 5.83333 14.9122 5.83333 15.8327Z" strokeWidth="1.5" stroke="#D7C08F" />
        <path d="M17.4993 15.8327C17.4993 16.7532 16.7532 17.4993 15.8327 17.4993C14.9122 17.4993 14.166 16.7532 14.166 15.8327C14.166 14.9122 14.9122 14.166 15.8327 14.166C16.7532 14.166 17.4993 14.9122 17.4993 15.8327Z" strokeWidth="1.5" stroke="#D7C08F" />
        <path d="M10 5.83398V10.0007M10 10.0007L5 14.584M10 10.0007L15 14.584" strokeWidth="1.5" stroke="#D7C08F" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path d="M3.33398 16.666L6.66732 15.8327L15.834 6.66602L13.334 4.16602L4.16732 13.3327L3.33398 16.666Z" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
      <path d="M11.668 5.83203L14.168 8.33203" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
    </svg>
  );
}

export function BanCircleIcon({
  size = 20,
  color = "#A1402A",
  ...props
}: SVGProps<SVGSVGElement> & { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden {...props}>
      <path d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z" strokeWidth="1.66667" strokeLinecap="round" stroke={color} />
      <path d="M4.66602 4.66602L15.3327 15.3327" strokeWidth="1.66667" strokeLinecap="round" stroke={color} />
    </svg>
  );
}

export function ControlIcon({ name }: { name: string }) {
  if (name === "roles") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M11.4577 7.33333C11.4577 9.10525 10.0213 10.5417 8.24935 10.5417C6.47744 10.5417 5.04102 9.10525 5.04102 7.33333C5.04102 5.56142 6.47744 4.125 8.24935 4.125C10.0213 4.125 11.4577 5.56142 11.4577 7.33333Z" strokeWidth="1.65" strokeLinecap="round" stroke="#34243D" />
        <path d="M2.29102 18.3333C3.02435 15.125 5.49935 13.75 8.24935 13.75C10.9993 13.75 13.4743 15.125 14.2077 18.3333" strokeWidth="1.65" strokeLinecap="round" stroke="#34243D" />
        <path d="M14.666 4.125C15.5169 4.125 16.333 4.46302 16.9347 5.0647C17.5363 5.66638 17.8743 6.48243 17.8743 7.33333C17.8743 8.18424 17.5363 9.00029 16.9347 9.60197C16.333 10.2036 15.5169 10.5417 14.666 10.5417M16.9577 13.75C18.4243 14.3 19.341 15.5833 19.7077 17.4167" strokeWidth="1.65" strokeLinecap="round" stroke="#34243D" />
      </svg>
    );
  }
  if (name === "approvals") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M4.58398 11.4583L8.70898 15.5833L17.4173 6.875" strokeWidth="2.01667" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  if (name === "events") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M5.5 2.75H12.8333L16.5 6.41667V19.25H5.5V2.75Z" strokeWidth="1.65" strokeLinejoin="round" stroke="#34243D" />
        <path d="M12.8333 2.75V6.41667H16.5M8.25 11H13.75M8.25 14.6667H13.75" strokeWidth="1.65" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  if (name === "segregation") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M10.9993 3.66602V18.3327M5.49935 18.3327H16.4993M4.58268 7.33268H17.416M6.41602 7.33268L3.66602 12.8327C3.66602 13.562 3.95575 14.2615 4.47147 14.7772C4.9872 15.293 5.68667 15.5827 6.41602 15.5827C7.14536 15.5827 7.84483 15.293 8.36056 14.7772C8.87628 14.2615 9.16602 13.562 9.16602 12.8327L6.41602 7.33268ZM15.5827 7.33268L12.8327 12.8327C12.8327 13.562 13.1224 14.2615 13.6381 14.7772C14.1539 15.293 14.8533 15.5827 15.5827 15.5827C16.312 15.5827 17.0115 15.293 17.5272 14.7772C18.043 14.2615 18.3327 13.562 18.3327 12.8327L15.5827 7.33268Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  if (name === "rollback") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M18.3327 10.0833C18.1493 8.55009 17.4865 7.11391 16.439 5.97945C15.3914 4.84499 14.0125 4.07015 12.4987 3.76537C10.985 3.46059 9.41363 3.64141 8.00867 4.28208C6.60371 4.92274 5.43683 5.99055 4.67435 7.3333M3.66602 3.66663V7.3333H7.33268M3.66602 11.9166C3.84945 13.4498 4.51217 14.886 5.55972 16.0205C6.60727 17.1549 7.9862 17.9298 9.49996 18.2346C11.0137 18.5393 12.5851 18.3585 13.99 17.7179C15.395 17.0772 16.5619 16.0094 17.3243 14.6666M18.3327 18.3333V14.6666H14.666" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <path d="M11.0007 2.75L20.1673 19.25H1.83398L11.0007 2.75Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      <path d="M11 9.16602V13.7493M11 16.4993H11.0092" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
    </svg>
  );
}

export function AiChipGoldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden {...props}>
      <path d="M5 3.75H10C10.6904 3.75 11.25 4.30964 11.25 5V10C11.25 10.6904 10.6904 11.25 10 11.25H5C4.30964 11.25 3.75 10.6904 3.75 10V5C3.75 4.30964 4.30964 3.75 5 3.75Z" strokeWidth="1.125" stroke="#D7C08F" />
      <path d="M5.625 1.25V3.75M9.375 1.25V3.75M5.625 11.25V13.75M9.375 11.25V13.75M1.25 5.625H3.75M1.25 9.375H3.75M11.25 5.625H13.75M11.25 9.375H13.75" strokeWidth="1.125" stroke="#D7C08F" />
    </svg>
  );
}

export function AiPillarIcon({ name }: { name: string }) {
  if (name === "human") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M1.83398 10.9993L6.41732 6.41602L10.084 8.24935L13.7507 6.41602L20.1673 10.9993" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        <path d="M6.41797 6.41602V11.916L9.16797 14.666L11.0013 13.7493L12.8346 15.5827L15.5846 14.666L19.2513 10.9993" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  if (name === "source") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M9.16602 12.8325C9.5072 13.179 9.91387 13.4541 10.3624 13.6419C10.8109 13.8297 11.2923 13.9264 11.7785 13.9264C12.2648 13.9264 12.7461 13.8297 13.1946 13.6419C13.6432 13.4541 14.0498 13.179 14.391 12.8325L17.141 10.0825C17.8339 9.38965 18.2231 8.4499 18.2231 7.47002C18.2231 6.49015 17.8339 5.5504 17.141 4.85752C16.4481 4.16465 15.5084 3.77539 14.5285 3.77539C13.5486 3.77539 12.6089 4.16465 11.916 4.85752L10.9993 5.77419" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        <path d="M12.8325 9.16613C12.4913 8.81969 12.0847 8.54456 11.6362 8.35677C11.1876 8.16898 10.7063 8.07227 10.22 8.07227C9.73378 8.07227 9.2524 8.16898 8.80389 8.35677C8.35538 8.54456 7.9487 8.81969 7.60752 9.16613L4.85752 11.9161C4.16465 12.609 3.77539 13.5488 3.77539 14.5286C3.77539 15.5085 4.16465 16.4483 4.85752 17.1411C5.5504 17.834 6.49015 18.2233 7.47002 18.2233C8.4499 18.2233 9.38965 17.834 10.0825 17.1411L10.9992 16.2245" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  if (name === "limits") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M11.0007 2.75L20.1673 19.25H1.83398L11.0007 2.75Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        <path d="M11 9.16602V13.7493M11 16.4993H11.0092" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <path d="M3.66602 18.334L7.33268 17.4173L17.416 7.33398L14.666 4.58398L4.58268 14.6673L3.66602 18.334Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      <path d="M12.832 6.41797L15.582 9.16797" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
    </svg>
  );
}

export function PortfolioCapIcon({ name }: { name: string }) {
  if (name === "evidence") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M16.4993 10.0827C16.4993 13.6265 13.6265 16.4993 10.0827 16.4993C6.53886 16.4993 3.66602 13.6265 3.66602 10.0827C3.66602 6.53886 6.53886 3.66602 10.0827 3.66602C13.6265 3.66602 16.4993 6.53886 16.4993 10.0827Z" strokeWidth="1.65" strokeLinecap="round" stroke="#7A6230" />
        <path d="M18.3327 18.3327L14.666 14.666" strokeWidth="1.65" strokeLinecap="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "gov") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M12.8333 3.66602L18.3333 9.16602M10.0833 6.41602L15.5833 11.916M2.75 19.2493L10.0833 11.916M7.33333 9.16602L11.9167 4.58268L17.4167 10.0827L12.8333 14.666L7.33333 9.16602Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "sec") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M11.0007 2.75L17.4173 5.5V10.0833C17.4173 14.6667 14.209 17.875 11.0007 19.25C7.79232 17.875 4.58398 14.6667 4.58398 10.0833V5.5L11.0007 2.75Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
        <path d="M8.25 10.9993L10.0833 12.8327L13.75 9.16602" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "opco") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M3.66732 19.25V4.58333L11.0007 2.75V19.25M11.0007 7.33333H18.334V19.25M1.83398 19.25H20.1673" strokeWidth="1.65" strokeLinejoin="round" stroke="#DDD3E3" />
        <path d="M6.41797 7.33398H8.2513M6.41797 11.0007H8.2513M6.41797 14.6673H8.2513M13.7513 11.0007H15.5846M13.7513 14.6673H15.5846" strokeWidth="1.65" strokeLinejoin="round" stroke="#DDD3E3" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <path d="M13.75 11C13.75 12.5188 12.5188 13.75 11 13.75C9.48122 13.75 8.25 12.5188 8.25 11C8.25 9.48122 9.48122 8.25 11 8.25C12.5188 8.25 13.75 9.48122 13.75 11Z" strokeWidth="1.65" stroke="#7A6230" />
      <path d="M11.0007 1.83398V4.58398M11.0007 17.4173V20.1673M1.83398 11.0007H4.58398M17.4173 11.0007H20.1673M4.49232 4.49232L6.41732 6.41732M15.584 15.584L17.509 17.509M4.49232 17.509L6.41732 15.584M15.584 6.41732L17.509 4.49232" strokeWidth="1.65" stroke="#7A6230" />
    </svg>
  );
}

export function DecisionIcon({ name }: { name: string }) {
  if (name === "fit") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M22.75 13C22.75 18.3848 18.3848 22.75 13 22.75C7.61522 22.75 3.25 18.3848 3.25 13C3.25 7.61522 7.61522 3.25 13 3.25C18.3848 3.25 22.75 7.61522 22.75 13Z" strokeWidth="1.95" stroke="#7A6230" />
        <path d="M18.4173 13.0007C18.4173 15.9922 15.9922 18.4173 13.0007 18.4173C10.0091 18.4173 7.58398 15.9922 7.58398 13.0007C7.58398 10.0091 10.0091 7.58398 13.0007 7.58398C15.9922 7.58398 18.4173 10.0091 18.4173 13.0007Z" strokeWidth="1.95" stroke="#7A6230" />
        <path d="M13 14.625C13.8975 14.625 14.625 13.8975 14.625 13C14.625 12.1025 13.8975 11.375 13 11.375C12.1025 11.375 11.375 12.1025 11.375 13C11.375 13.8975 12.1025 14.625 13 14.625Z" fill="#7A6230" strokeWidth="1.95" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "reg") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M15.1667 4.33398L21.6667 10.834M11.9167 7.58398L18.4167 14.084M3.25 22.7507L11.9167 14.084M8.66667 10.834L14.0833 5.41732L20.5833 11.9173L15.1667 17.334L8.66667 10.834Z" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "econ") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M4.33398 19.4993L10.834 12.9993L15.1673 17.3327L21.6673 8.66602" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
        <path d="M16.25 8.66602H21.6667V14.0827" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "ip") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M13.0007 16.2493C13.0007 18.6426 11.0606 20.5827 8.66732 20.5827C6.27408 20.5827 4.33398 18.6426 4.33398 16.2493C4.33398 13.8561 6.27408 11.916 8.66732 11.916C11.0606 11.916 13.0007 13.8561 13.0007 16.2493Z" strokeWidth="1.95" strokeLinecap="round" stroke="#7A6230" />
        <path d="M11.918 13L21.668 3.25M18.418 6.5L21.668 9.75" strokeWidth="1.95" strokeLinecap="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "tech") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M8.66667 6.5H17.3333C18.53 6.5 19.5 7.47005 19.5 8.66667V17.3333C19.5 18.53 18.53 19.5 17.3333 19.5H8.66667C7.47005 19.5 6.5 18.53 6.5 17.3333V8.66667C6.5 7.47005 7.47005 6.5 8.66667 6.5Z" strokeWidth="1.95" stroke="#7A6230" />
        <path d="M9.74935 2.16602V6.49935M16.2493 2.16602V6.49935M9.74935 19.4993V23.8327M16.2493 19.4993V23.8327M2.16602 9.74935H6.49935M2.16602 16.2493H6.49935M19.4993 9.74935H23.8327M19.4993 16.2493H23.8327" strokeWidth="1.95" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "synergy") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M15.1673 5.41667C15.1673 6.61328 14.1973 7.58333 13.0007 7.58333C11.804 7.58333 10.834 6.61328 10.834 5.41667C10.834 4.22005 11.804 3.25 13.0007 3.25C14.1973 3.25 15.1673 4.22005 15.1673 5.41667Z" strokeWidth="1.95" stroke="#7A6230" />
        <path d="M7.58333 20.5827C7.58333 21.7793 6.61328 22.7493 5.41667 22.7493C4.22005 22.7493 3.25 21.7793 3.25 20.5827C3.25 19.3861 4.22005 18.416 5.41667 18.416C6.61328 18.416 7.58333 19.3861 7.58333 20.5827Z" strokeWidth="1.95" stroke="#7A6230" />
        <path d="M22.7493 20.5827C22.7493 21.7793 21.7793 22.7493 20.5827 22.7493C19.3861 22.7493 18.416 21.7793 18.416 20.5827C18.416 19.3861 19.3861 18.416 20.5827 18.416C21.7793 18.416 22.7493 19.3861 22.7493 20.5827Z" strokeWidth="1.95" stroke="#7A6230" />
        <path d="M13 7.58398V13.0007M13 13.0007L6.5 18.959M13 13.0007L19.5 18.959" strokeWidth="1.95" stroke="#7A6230" />
      </svg>
    );
  }
  if (name === "risk") {
    return (
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
        <path d="M12.9993 3.25L23.8327 22.75H2.16602L12.9993 3.25Z" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
        <path d="M13 10.834V16.2507M13 19.5007H13.0108" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden>
      <path d="M4.33268 22.75V5.41667L12.9993 3.25V22.75M12.9993 8.66667H21.666V22.75M2.16602 22.75H23.8327" strokeWidth="1.95" strokeLinejoin="round" stroke="#7A6230" />
      <path d="M7.58203 8.66602H9.7487M7.58203 12.9993H9.7487M7.58203 17.3327H9.7487M16.2487 12.9993H18.4154M16.2487 17.3327H18.4154" strokeWidth="1.95" strokeLinejoin="round" stroke="#7A6230" />
    </svg>
  );
}

export function DarkCheck14Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden {...props}>
      <path d="M2.91602 7.29167L5.54102 9.91667L11.0827 4.375" strokeWidth="1.28333" strokeLinecap="round" strokeLinejoin="round" stroke="#150C1B" />
    </svg>
  );
}

export function WarnTriangleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path d="M9 2.25L16.5 15.75H1.5L9 2.25Z" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6A2C" />
      <path d="M9 7.5V11.25M9 13.5H9.0075" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" stroke="#8A6A2C" />
    </svg>
  );
}

export function FaqCloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden {...props}>
      <path d="M16.7914 9.20727L9.20857 16.7901M9.20857 9.20727L16.7914 16.7901" strokeWidth="1.53199" strokeLinecap="round" stroke="white" />
    </svg>
  );
}

export function FaqPlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path d="M9 3.75V14.25M3.75 9H14.25" strokeWidth="1.5" strokeLinecap="round" stroke="#34243D" />
    </svg>
  );
}
