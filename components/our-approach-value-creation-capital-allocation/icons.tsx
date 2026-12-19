import type { PathKey } from './data';

export function ArrowIcon({
  color = '#34243D',
  size = 16,
  className,
}: {
  color?: string;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3.33203 8H12.6654M8.66536 12L12.6654 8L8.66536 4"
        strokeWidth="1.06667"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}

export function ScalesIcon({
  color = '#B4965A',
  size = 16,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M14.0013 4.66602V8.16602M14.0013 8.16602V23.3327M14.0013 8.16602H8.16797M14.0013 8.16602H19.8346M14.0013 23.3327H5.83464M14.0013 23.3327H22.168M8.16797 8.16602L4.66797 16.3327H11.668L8.16797 8.16602ZM19.8346 8.16602L16.3346 16.3327H23.3346L19.8346 8.16602Z"
        strokeWidth={size === 16 ? '1.86667' : '1.86667'}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}

export function InfoCircleIcon({
  color = '#8A6E35',
  className = 'w-5 h-5 shrink-0',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
      <path
        d="M10 9.16602V13.3327M10 6.66602H10.0083"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}

export function DecisionFlowIcon({ stepId }: { stepId: string }) {
  switch (stepId) {
    case '01':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path
            d="M29.75 17C29.75 24.0416 24.0416 29.75 17 29.75C9.95837 29.75 4.25 24.0416 4.25 17C4.25 9.95837 9.95837 4.25 17 4.25C24.0416 4.25 29.75 9.95837 29.75 17Z"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M21.9596 12.041L19.1263 19.1243L12.043 21.9577L14.8763 14.8743L21.9596 12.041Z"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case '02':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path
            d="M19.832 4.25H9.91536C9.16392 4.25 8.44325 4.54851 7.9119 5.07986C7.38054 5.61122 7.08203 6.33189 7.08203 7.08333V26.9167C7.08203 27.6681 7.38054 28.3888 7.9119 28.9201C8.44325 29.4515 9.16392 29.75 9.91536 29.75H24.082C24.8335 29.75 25.5541 29.4515 26.0855 28.9201C26.6169 28.3888 26.9154 27.6681 26.9154 26.9167V11.3333L19.832 4.25Z"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M19.8333 4.25V11.3333H26.9167M12.75 18.4167H21.25M12.75 24.0833H18.4167"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case '03':
      return <ScalesIcon color="#B4965A" size={34} />;
    case '04':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path
            d="M11.3346 26.9173C11.3346 28.4821 10.0661 29.7507 8.5013 29.7507C6.9365 29.7507 5.66797 28.4821 5.66797 26.9173C5.66797 25.3525 6.9365 24.084 8.5013 24.084C10.0661 24.084 11.3346 25.3525 11.3346 26.9173Z"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M28.3346 7.08333C28.3346 8.64814 27.0661 9.91667 25.5013 9.91667C23.9365 9.91667 22.668 8.64814 22.668 7.08333C22.668 5.51853 23.9365 4.25 25.5013 4.25C27.0661 4.25 28.3346 5.51853 28.3346 7.08333Z"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M11.332 26.916H22.6654C23.7925 26.916 24.8735 26.4682 25.6706 25.6712C26.4676 24.8742 26.9154 23.7932 26.9154 22.666C26.9154 21.5388 26.4676 20.4578 25.6706 19.6608C24.8735 18.8638 23.7925 18.416 22.6654 18.416H11.332C10.2049 18.416 9.12386 17.9682 8.32683 17.1712C7.5298 16.3742 7.08203 15.2932 7.08203 14.166C7.08203 13.0388 7.5298 11.9578 8.32683 11.1608C9.12386 10.3638 10.2049 9.91602 11.332 9.91602H22.6654"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case '05':
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path
            d="M2.83203 17.0007C2.83203 17.0007 7.79036 7.08398 16.9987 7.08398C26.207 7.08398 31.1654 17.0007 31.1654 17.0007C31.1654 17.0007 26.207 26.9173 16.9987 26.9173C7.79036 26.9173 2.83203 17.0007 2.83203 17.0007Z"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M21.25 17C21.25 19.3472 19.3472 21.25 17 21.25C14.6528 21.25 12.75 19.3472 12.75 17C12.75 14.6528 14.6528 12.75 17 12.75C19.3472 12.75 21.25 14.6528 21.25 17Z"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
  }
}

export function AllocationPathIcon({ pathKey }: { pathKey: PathKey }) {
  switch (pathKey) {
    case 'build':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 3.5L24.5 9.33333L14 15.1667L3.5 9.33333L14 3.5Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M3.5 15.166L14 20.9993L24.5 15.166"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'grow':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M4.66797 4.66602V23.3327H23.3346"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M9.33203 18.6673V14.0007M13.9987 18.6673V9.33398M18.6654 18.6673V11.6673"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'partner':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M8.1666 12.834V7.00065C8.1666 6.38181 8.41243 5.78832 8.85002 5.35074C9.2876 4.91315 9.8811 4.66732 10.4999 4.66732C11.1188 4.66732 11.7123 4.91315 12.1499 5.35074C12.5874 5.78832 12.8333 6.38181 12.8333 7.00065V12.834M12.8333 11.6673V4.66732C12.8333 4.04848 13.0791 3.45499 13.5167 3.0174C13.9543 2.57982 14.5478 2.33398 15.1666 2.33398C15.7854 2.33398 16.3789 2.57982 16.8165 3.0174C17.2541 3.45499 17.4999 4.04848 17.4999 4.66732V11.6673V7.00065C17.4999 6.38181 17.7458 5.78832 18.1834 5.35074C18.6209 4.91315 19.2144 4.66732 19.8333 4.66732C20.4521 4.66732 21.0456 4.91315 21.4832 5.35074C21.9208 5.78832 22.1666 6.38181 22.1666 7.00065V15.1673C22.1666 17.6427 21.1833 20.0166 19.4329 21.767C17.6826 23.5173 15.3086 24.5007 12.8333 24.5007H11.6666C10.2454 24.488 8.85206 24.1046 7.62438 23.3885C6.39671 22.6724 5.37719 21.6482 4.6666 20.4173L2.33327 16.334C2.02385 15.7925 1.94221 15.1503 2.1063 14.5486C2.2704 13.9469 2.66678 13.4351 3.20827 13.1257C3.74975 12.8162 4.39197 12.7346 4.99365 12.8987C5.59533 13.0628 6.10718 13.4592 6.4166 14.0007L8.1666 16.334"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'acquire':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M3.5 24.5H24.5M5.83333 24.5V9.33333L14 3.5L22.1667 9.33333V24.5"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M10.5 24.5007V17.5007H17.5V24.5007M10.5 12.834H10.5117M17.5 12.834H17.5117"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'hold':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M24.5 14C24.5 19.799 19.799 24.5 14 24.5C8.20101 24.5 3.5 19.799 3.5 14C3.5 8.20101 8.20101 3.5 14 3.5C19.799 3.5 24.5 8.20101 24.5 14Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M14 8.16602V13.9993L17.5 16.3327"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case 'defer':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M19.832 2.33398L24.4987 7.00065L19.832 11.6673"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M3.5 12.8333V10.5C3.5 9.57174 3.86875 8.6815 4.52513 8.02513C5.1815 7.36875 6.07174 7 7 7H24.5M8.16667 25.6667L3.5 21L8.16667 16.3333"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M24.5 15.166V17.4993C24.5 18.4276 24.1313 19.3178 23.4749 19.9742C22.8185 20.6306 21.9283 20.9993 21 20.9993H3.5"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case 'exit':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M5.83203 14H22.1654M15.1654 21L22.1654 14L15.1654 7"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#5F6863"
          />
        </svg>
      );
  }
}

export function AdmissionBranchBadgeSvg() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path
        d="M15 3.75V11.25M15 11.25L7.5 18.75V26.25M15 11.25L22.5 18.75V26.25"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#B4965A"
      />
    </svg>
  );
}

export function GuardrailIcon({
  name,
}: {
  name: 'regulatory' | 'conflicts' | 'liquidity' | 'concentration';
}) {
  switch (name) {
    case 'regulatory':
      return <ScalesIcon color="#34243D" size={28} />;
    case 'conflicts':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M13.9987 3.5L2.33203 23.3333H25.6654L13.9987 3.5Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M14 11.666V16.3327M14 19.8327H14.0117"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'liquidity':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M23.3346 13.9995C23.3367 15.8961 22.7608 17.7484 21.6837 19.3096C20.6067 20.8707 19.0796 22.0667 17.3058 22.7382C15.532 23.4097 13.5957 23.5249 11.7548 23.0684C9.91393 22.6118 8.25582 21.6053 7.00131 20.1828M4.66797 13.9995C4.66596 12.1029 5.24182 10.2506 6.31888 8.68945C7.39593 7.12829 8.92304 5.93231 10.6968 5.2608C12.4706 4.5893 14.4069 4.47413 16.2478 4.93065C18.0887 5.38716 19.7468 6.39369 21.0013 7.81617"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M21 3.5V8.16667H16.3333M7 24.5V19.8333H11.6667"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'concentration':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M24.5 14C24.5 19.799 19.799 24.5 14 24.5C8.20101 24.5 3.5 19.799 3.5 14C3.5 8.20101 8.20101 3.5 14 3.5C19.799 3.5 24.5 8.20101 24.5 14Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M19.8346 13.9993C19.8346 17.221 17.223 19.8327 14.0013 19.8327C10.7796 19.8327 8.16797 17.221 8.16797 13.9993C8.16797 10.7777 10.7796 8.16602 14.0013 8.16602C17.223 8.16602 19.8346 10.7777 19.8346 13.9993Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M15.75 14C15.75 14.9665 14.9665 15.75 14 15.75C13.0335 15.75 12.25 14.9665 12.25 14C12.25 13.0335 13.0335 12.25 14 12.25C14.9665 12.25 15.75 13.0335 15.75 14Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
  }
}

export function CapabilityIcon({
  name,
}: {
  name: 'tech' | 'data' | 'arch' | 'security' | 'commercial';
}) {
  switch (name) {
    case 'tech':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M6.66667 6.66732L2.5 10.0007L6.66667 13.334M13.3333 6.66732L17.5 10.0007L13.3333 13.334M11.6667 3.33398L8.33333 16.6673"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case 'data':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M16.6654 4.16602C16.6654 5.54673 13.6806 6.66602 9.9987 6.66602C6.3168 6.66602 3.33203 5.54673 3.33203 4.16602C3.33203 2.7853 6.3168 1.66602 9.9987 1.66602C13.6806 1.66602 16.6654 2.7853 16.6654 4.16602Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M3.33203 4.16602V15.8327C3.33203 17.2493 6.33203 18.3327 9.9987 18.3327C13.6654 18.3327 16.6654 17.2493 16.6654 15.8327V4.16602M3.33203 9.99935C3.33203 11.416 6.33203 12.4993 9.9987 12.4993C13.6654 12.4993 16.6654 11.416 16.6654 9.99935"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case 'arch':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M4.16667 3.33398H15.8333C16.7538 3.33398 17.5 4.08018 17.5 5.00065V7.50065C17.5 8.42113 16.7538 9.16732 15.8333 9.16732H4.16667C3.24619 9.16732 2.5 8.42113 2.5 7.50065V5.00065C2.5 4.08018 3.24619 3.33398 4.16667 3.33398Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M4.16667 10.834H15.8333C16.7538 10.834 17.5 11.5802 17.5 12.5007V15.0007C17.5 15.9211 16.7538 16.6673 15.8333 16.6673H4.16667C3.24619 16.6673 2.5 15.9211 2.5 15.0007V12.5007C2.5 11.5802 3.24619 10.834 4.16667 10.834Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M5.83203 6.25H5.84036M5.83203 13.75H5.84036"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case 'security':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M5.83464 9.16602H14.168C15.0884 9.16602 15.8346 9.91221 15.8346 10.8327V15.8327C15.8346 16.7532 15.0884 17.4993 14.168 17.4993H5.83464C4.91416 17.4993 4.16797 16.7532 4.16797 15.8327V10.8327C4.16797 9.91221 4.91416 9.16602 5.83464 9.16602Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M6.66797 9.16732V6.66732C6.66797 5.78326 7.01916 4.93542 7.64428 4.31029C8.2694 3.68517 9.11725 3.33398 10.0013 3.33398C10.8854 3.33398 11.7332 3.68517 12.3583 4.31029C12.9834 4.93542 13.3346 5.78326 13.3346 6.66732V9.16732"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case 'commercial':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M5.83329 9.16602V4.99935C5.83329 4.55732 6.00888 4.1334 6.32144 3.82084C6.634 3.50828 7.05793 3.33268 7.49995 3.33268C7.94198 3.33268 8.3659 3.50828 8.67846 3.82084C8.99103 4.1334 9.16662 4.55732 9.16662 4.99935V9.16602M9.16662 8.33268V3.33268C9.16662 2.89065 9.34222 2.46673 9.65478 2.15417C9.96734 1.84161 10.3913 1.66602 10.8333 1.66602C11.2753 1.66602 11.6992 1.84161 12.0118 2.15417C12.3244 2.46673 12.5 2.89065 12.5 3.33268V8.33268V4.99935C12.5 4.55732 12.6755 4.1334 12.9881 3.82084C13.3007 3.50828 13.7246 3.33268 14.1666 3.33268C14.6086 3.33268 15.0326 3.50828 15.3451 3.82084C15.6577 4.1334 15.8333 4.55732 15.8333 4.99935V10.8327C15.8333 12.6008 15.1309 14.2965 13.8807 15.5467C12.6304 16.797 10.9347 17.4993 9.16662 17.4993H8.33329C7.31813 17.4903 6.3229 17.2165 5.44599 16.705C4.56908 16.1934 3.84085 15.4619 3.33329 14.5827L1.66662 11.666C1.44561 11.2792 1.38729 10.8205 1.5045 10.3907C1.62171 9.96097 1.90485 9.59536 2.29162 9.37435C2.67839 9.15334 3.13712 9.09502 3.5669 9.21223C3.99667 9.32944 4.36227 9.61257 4.58329 9.99935L5.83329 11.666"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
  }
}

export function ReviewStepIcon({ stepId }: { stepId: string }) {
  switch (stepId) {
    case '1':
      return <DecisionFlowIcon stepId="05" />;
    case '2':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path
            d="M5.66797 5.66602V28.3327H28.3346"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M11.332 22.6673V17.0007M16.9987 22.6673V11.334M22.6654 22.6673V14.1673"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case '3':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path
            d="M7.08203 29.7493V5.66602H24.082L21.2487 11.3327L24.082 16.9993H7.08203"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case '4':
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path
            d="M29.75 16.9999C29.743 19.542 28.9761 22.0241 27.548 24.1272C26.1199 26.2303 24.0956 27.8585 21.7353 28.8027C19.3749 29.7468 16.7862 29.9638 14.3016 29.4257C11.817 28.8877 9.54999 27.6192 7.79167 25.7832M4.25 16.9999C4.25704 14.4577 5.02386 11.9757 6.452 9.87254C7.88013 7.76941 9.90436 6.14123 12.2647 5.19708C14.6251 4.25294 17.2138 4.03595 19.6984 4.57398C22.183 5.11201 24.45 6.3805 26.2083 8.21653"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M26.9154 2.83398V8.50065H21.2487M7.08203 31.1673V25.5007H12.7487"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case '5':
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <path
            d="M7.08203 17H26.9154M18.4154 25.5L26.9154 17L18.4154 8.5"
            strokeWidth="2.26667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
  }
}

export function PeachCrossIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 5L15 15M15 5L5 15"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#F2B9A0"
      />
    </svg>
  );
}
