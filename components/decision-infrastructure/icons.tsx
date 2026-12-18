import type { SVGProps } from "react";
import type { EvidenceFact, FrictionPoint } from "./data";

export function HeroCtaArrowIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path
        d="M9 3.75V14.25M13.5 9.75L9 14.25L4.5 9.75"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </svg>
  );
}

export function HeroShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path
        d="M9 2.25L14.25 4.5V8.25C14.25 12 11.625 14.625 9 15.75C6.375 14.625 3.75 12 3.75 8.25V4.5L9 2.25Z"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#7A6230"
      />
      <path
        d="M6.75 9L8.25 10.5L11.25 7.5"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#7A6230"
      />
    </svg>
  );
}

export function PillSourceLinkedIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path
        d="M6.66797 9.3331C6.9161 9.58506 7.21187 9.78515 7.53806 9.92173C7.86424 10.0583 8.21434 10.1286 8.56797 10.1286C8.9216 10.1286 9.27169 10.0583 9.59788 9.92173C9.92407 9.78515 10.2198 9.58506 10.468 9.3331L12.468 7.3331C12.9719 6.82919 13.255 6.14574 13.255 5.4331C13.255 4.72046 12.9719 4.03701 12.468 3.5331C11.9641 3.02919 11.2806 2.74609 10.568 2.74609C9.85533 2.74609 9.17188 3.02919 8.66797 3.5331L8.0013 4.19977"
        strokeWidth="1.20002"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#7A6230"
      />
      <path
        d="M9.3331 6.66663C9.08497 6.41468 8.7892 6.21458 8.46301 6.07801C8.13682 5.94143 7.78673 5.87109 7.4331 5.87109C7.07947 5.87109 6.72938 5.94143 6.40319 6.07801C6.077 6.21458 5.78123 6.41468 5.5331 6.66663L3.5331 8.66663C3.02919 9.17055 2.74609 9.854 2.74609 10.5666C2.74609 11.2793 3.02919 11.9627 3.5331 12.4666C4.03701 12.9705 4.72046 13.2536 5.4331 13.2536C6.14574 13.2536 6.82919 12.9705 7.3331 12.4666L7.99977 11.8"
        strokeWidth="1.20002"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#7A6230"
      />
    </svg>
  );
}

export function PillHumanReviewedIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path
        d="M8.33464 5.33333C8.33464 6.622 7.28997 7.66667 6.0013 7.66667C4.71264 7.66667 3.66797 6.622 3.66797 5.33333C3.66797 4.04467 4.71264 3 6.0013 3C7.28997 3 8.33464 4.04467 8.33464 5.33333Z"
        strokeWidth="1.20002"
        strokeLinecap="round"
        stroke="#7A6230"
      />
      <path
        d="M1.66797 13.3333C2.2013 11 4.0013 10 6.0013 10C8.0013 10 9.8013 11 10.3346 13.3333"
        strokeWidth="1.20002"
        strokeLinecap="round"
        stroke="#7A6230"
      />
      <path
        d="M10.668 3C11.2868 3 11.8803 3.24583 12.3179 3.68342C12.7555 4.121 13.0013 4.71449 13.0013 5.33333C13.0013 5.95217 12.7555 6.54566 12.3179 6.98325C11.8803 7.42083 11.2868 7.66667 10.668 7.66667M12.3346 10C13.4013 10.4 14.068 11.3333 14.3346 12.6667"
        strokeWidth="1.20002"
        strokeLinecap="round"
        stroke="#7A6230"
      />
    </svg>
  );
}

export function AudienceArrowWhiteIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path
        d="M3.33203 8H12.6654M8.66536 12L12.6654 8L8.66536 4"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </svg>
  );
}

export function FrictionIcon({ name }: { name: FrictionPoint["icon"] }) {
  if (name === "layers") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path
          d="M10 2.5L17.5 6.66667L10 10.8333L2.5 6.66667L10 2.5Z"
          strokeWidth="1.5"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path
          d="M2.5 10.834L10 15.0007L17.5 10.834"
          strokeWidth="1.5"
          strokeLinejoin="round"
          stroke="#34243D"
        />
      </svg>
    );
  }
  if (name === "link") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path
          d="M8.33594 11.6673C8.6461 11.9823 9.01581 12.2324 9.42355 12.4031C9.83128 12.5739 10.2689 12.6618 10.7109 12.6618C11.153 12.6618 11.5906 12.5739 11.9983 12.4031C12.4061 12.2324 12.7758 11.9823 13.0859 11.6673L15.5859 9.16735C16.2158 8.53746 16.5697 7.68315 16.5697 6.79235C16.5697 5.90155 16.2158 5.04724 15.5859 4.41735C14.956 3.78746 14.1017 3.43359 13.2109 3.43359C12.3201 3.43359 11.4658 3.78746 10.8359 4.41735L10.0026 5.25068"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path
          d="M11.6674 8.33427C11.3572 8.01932 10.9875 7.76921 10.5797 7.59848C10.172 7.42776 9.73439 7.33984 9.29235 7.33984C8.85032 7.33984 8.4127 7.42776 8.00496 7.59848C7.59722 7.76921 7.22751 8.01932 6.91735 8.33427L4.41735 10.8343C3.78746 11.4642 3.43359 12.3185 3.43359 13.2093C3.43359 14.1001 3.78746 14.9544 4.41735 15.5843C5.04724 16.2142 5.90155 16.568 6.79235 16.568C7.68315 16.568 8.53746 16.2142 9.16735 15.5843L10.0007 14.7509"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
      </svg>
    );
  }
  if (name === "cycle") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path
          d="M16.6654 9.16575C16.4986 7.77192 15.8961 6.46631 14.9438 5.43498C13.9915 4.40365 12.7379 3.69925 11.3618 3.42218C9.98563 3.1451 8.55714 3.30949 7.2799 3.89191C6.00266 4.47433 4.94186 5.44506 4.2487 6.66575M3.33203 3.33242V6.66575H6.66536M3.33203 10.8324C3.49879 12.2262 4.10126 13.5319 5.05358 14.5632C6.0059 15.5945 7.25947 16.2989 8.63562 16.576C10.0118 16.8531 11.4403 16.6887 12.7175 16.1063C13.9947 15.5238 15.0555 14.5531 15.7487 13.3324M16.6654 16.6657V13.3324H13.332"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
      </svg>
    );
  }
  if (name === "search") {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
        <path
          d="M14.9987 9.16732C14.9987 12.389 12.387 15.0007 9.16536 15.0007C5.9437 15.0007 3.33203 12.389 3.33203 9.16732C3.33203 5.94566 5.9437 3.33398 9.16536 3.33398C12.387 3.33398 14.9987 5.94566 14.9987 9.16732Z"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="#34243D"
        />
        <path
          d="M16.6654 16.6673L13.332 13.334"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="#34243D"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
      <path
        d="M10.4154 6.66667C10.4154 8.2775 9.10953 9.58333 7.4987 9.58333C5.88787 9.58333 4.58203 8.2775 4.58203 6.66667C4.58203 5.05584 5.88787 3.75 7.4987 3.75C9.10953 3.75 10.4154 5.05584 10.4154 6.66667Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#34243D"
      />
      <path
        d="M2.08203 16.6667C2.7487 13.75 4.9987 12.5 7.4987 12.5C9.9987 12.5 12.2487 13.75 12.9154 16.6667"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#34243D"
      />
      <path
        d="M13.332 3.75C14.1056 3.75 14.8474 4.05729 15.3944 4.60427C15.9414 5.15125 16.2487 5.89312 16.2487 6.66667C16.2487 7.44021 15.9414 8.18208 15.3944 8.72906C14.8474 9.27604 14.1056 9.58333 13.332 9.58333M15.4154 12.5C16.7487 13 17.582 14.1667 17.9154 15.8333"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function InfoCircleGoldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path
        d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z"
        strokeWidth="1.33333"
        strokeLinecap="round"
        stroke="#7A6230"
      />
      <path
        d="M8 7.33398V10.6673M8 5.33398H8.00667"
        strokeWidth="1.33333"
        strokeLinecap="round"
        stroke="#7A6230"
      />
    </svg>
  );
}

export function LifecycleStageIcon({ step }: { step: string }) {
  if (step === "1") {
    return (
      <svg width="22" height="22" viewBox="69.57 0 22 22" fill="none" aria-hidden>
        <path d="M75.0703 2.75H82.4046L86.0717 6.41667V19.25H75.0703V2.75Z" strokeWidth="1.65" strokeLinejoin="round" stroke="#7A6230" />
        <path d="M82.4042 2.75V6.41667H86.0713M77.8203 11H83.321M77.8203 14.6667H83.321" strokeWidth="1.65" strokeLinejoin="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (step === "2") {
    return (
      <svg width="22" height="22" viewBox="69.57 0 22 22" fill="none" aria-hidden>
        <path d="M80.5708 2.75L88.8213 7.33333L80.5708 11.9167L72.3203 7.33333L80.5708 2.75Z" strokeWidth="1.65" strokeLinejoin="round" stroke="#7A6230" />
        <path d="M72.3203 11.916L80.5708 16.4993L88.8213 11.916" strokeWidth="1.65" strokeLinejoin="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (step === "3") {
    return (
      <svg width="22" height="22" viewBox="69.57 0 22 22" fill="none" aria-hidden>
        <path d="M73.2383 3.66602V18.3327H87.9049M76.9049 14.666V10.9993M80.5716 14.666V7.33268M84.2383 14.666V9.16602" strokeWidth="1.65" strokeLinecap="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (step === "4") {
    return (
      <svg width="22" height="22" viewBox="69.57 0 22 22" fill="none" aria-hidden>
        <path d="M81.0299 7.33333C81.0299 9.10525 79.5935 10.5417 77.8216 10.5417C76.0497 10.5417 74.6133 9.10525 74.6133 7.33333C74.6133 5.56142 76.0497 4.125 77.8216 4.125C79.5935 4.125 81.0299 5.56142 81.0299 7.33333Z" strokeWidth="1.65" strokeLinecap="round" stroke="#7A6230" />
        <path d="M71.8633 18.3333C72.5966 15.125 75.0716 13.75 77.8216 13.75C80.5716 13.75 83.0466 15.125 83.7799 18.3333" strokeWidth="1.65" strokeLinecap="round" stroke="#7A6230" />
        <path d="M84.2383 4.125C85.0892 4.125 85.9052 4.46302 86.5069 5.0647C87.1086 5.66638 87.4466 6.48243 87.4466 7.33333C87.4466 8.18424 87.1086 9.00029 86.5069 9.60197C85.9052 10.2036 85.0892 10.5417 84.2383 10.5417M86.5299 13.75C87.9966 14.3 88.9133 15.5833 89.2799 17.4167" strokeWidth="1.65" strokeLinecap="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (step === "5") {
    return (
      <svg width="22" height="22" viewBox="69.57 0 22 22" fill="none" aria-hidden>
        <path d="M73.2383 18.334L76.9049 17.4173L86.9883 7.33398L84.2383 4.58398L74.1549 14.6673L73.2383 18.334Z" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
        <path d="M82.4062 6.41797L85.1563 9.16797" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
      </svg>
    );
  }
  if (step === "6") {
    return (
      <svg width="22" height="22" viewBox="69.57 0 22 22" fill="none" aria-hidden>
        <path d="M86.0716 10.0827C86.0716 13.6265 83.1988 16.4993 79.6549 16.4993C76.1111 16.4993 73.2383 13.6265 73.2383 10.0827C73.2383 6.53886 76.1111 3.66602 79.6549 3.66602C83.1988 3.66602 86.0716 6.53886 86.0716 10.0827Z" strokeWidth="1.65" strokeLinecap="round" stroke="#7A6230" />
        <path d="M87.9049 18.3327L84.2383 14.666" strokeWidth="1.65" strokeLinecap="round" stroke="#7A6230" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="69.57 0 22 22" fill="none" aria-hidden>
      <path d="M87.9049 10.0833C87.7215 8.55009 87.0588 7.11391 86.0112 5.97945C84.9637 4.84499 83.5848 4.07015 82.071 3.76537C80.5572 3.46059 78.9859 3.64141 77.5809 4.28208C76.176 4.92274 75.0091 5.99055 74.2466 7.3333M73.2383 3.66663V7.3333H76.9049M73.2383 11.9166C73.4217 13.4498 74.0844 14.886 75.132 16.0205C76.1795 17.1549 77.5585 17.9298 79.0722 18.2346C80.586 18.5393 82.1573 18.3585 83.5623 17.7179C84.9673 17.0772 86.1341 16.0094 86.8966 14.6666M87.9049 18.3333V14.6666H84.2383" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" stroke="#7A6230" />
    </svg>
  );
}

export function EvidenceFactIcon({ name }: { name: EvidenceFact["icon"] }) {
  if (name === "building") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M3.66536 19.25V4.58333L10.9987 2.75V19.25M10.9987 7.33333H18.332V19.25M1.83203 19.25H20.1654" strokeWidth="1.65" strokeLinejoin="round" stroke="#D7C08F" />
        <path d="M6.41406 7.33398H8.2474M6.41406 11.0007H8.2474M6.41406 14.6673H8.2474M13.7474 11.0007H15.5807M13.7474 14.6673H15.5807" strokeWidth="1.65" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "arrowDown") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M11 4.58398V17.4173M16.5 11.9173L11 17.4173L5.5 11.9173" strokeWidth="1.83333" strokeLinecap="round" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "layers") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M11 2.75L19.25 7.33333L11 11.9167L2.75 7.33333L11 2.75Z" strokeWidth="1.65" strokeLinejoin="round" stroke="#D7C08F" />
        <path d="M2.75 11.916L11 16.4993L19.25 11.916" strokeWidth="1.65" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "sun") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M13.75 11C13.75 12.5188 12.5188 13.75 11 13.75C9.48122 13.75 8.25 12.5188 8.25 11C8.25 9.48122 9.48122 8.25 11 8.25C12.5188 8.25 13.75 9.48122 13.75 11Z" strokeWidth="1.65" stroke="#D7C08F" />
        <path d="M10.9987 1.83398V4.58398M10.9987 17.4173V20.1673M1.83203 11.0007H4.58203M17.4154 11.0007H20.1654M4.49036 4.49232L6.41536 6.41732M15.582 15.584L17.507 17.509M4.49036 17.509L6.41536 15.584M15.582 6.41732L17.507 4.49232" strokeWidth="1.65" stroke="#D7C08F" />
      </svg>
    );
  }
  if (name === "doc") {
    return (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
        <path d="M5.5 2.75H12.8333L16.5 6.41667V19.25H5.5V2.75Z" strokeWidth="1.65" strokeLinejoin="round" stroke="#D7C08F" />
        <path d="M12.8333 2.75V6.41667H16.5M8.25 11H13.75M8.25 14.6667H13.75" strokeWidth="1.65" strokeLinejoin="round" stroke="#D7C08F" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
      <path d="M11.0013 13.7507C11.0013 15.7757 9.35968 17.4173 7.33464 17.4173C5.30959 17.4173 3.66797 15.7757 3.66797 13.7507C3.66797 11.7256 5.30959 10.084 7.33464 10.084C9.35968 10.084 11.0013 11.7256 11.0013 13.7507Z" strokeWidth="1.65" strokeLinecap="round" stroke="#D7C08F" />
      <path d="M10.0859 11L18.3359 2.75M15.5859 5.5L18.3359 8.25" strokeWidth="1.65" strokeLinecap="round" stroke="#D7C08F" />
    </svg>
  );
}

export function AiCheckDarkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path
        d="M3.33203 8.33333L6.33203 11.3333L12.6654 5"
        strokeWidth="1.46667"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#150C1B"
      />
    </svg>
  );
}

export function AiNeverIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden {...props}>
      <path
        d="M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C11.3137 2 14 4.68629 14 8Z"
        strokeWidth="1.33333"
        strokeLinecap="round"
        stroke="#9A3A22"
      />
      <path
        d="M3.73438 3.73242L12.2677 12.2658"
        strokeWidth="1.33333"
        strokeLinecap="round"
        stroke="#9A3A22"
      />
    </svg>
  );
}

export function AiBadgePeopleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path
        d="M9.375 6C9.375 7.44975 8.19975 8.625 6.75 8.625C5.30025 8.625 4.125 7.44975 4.125 6C4.125 4.55025 5.30025 3.375 6.75 3.375C8.19975 3.375 9.375 4.55025 9.375 6Z"
        strokeWidth="1.35"
        strokeLinecap="round"
        stroke="#7A6230"
      />
      <path
        d="M1.875 15C2.475 12.375 4.5 11.25 6.75 11.25C9 11.25 11.025 12.375 11.625 15"
        strokeWidth="1.35"
        strokeLinecap="round"
        stroke="#7A6230"
      />
      <path
        d="M12 3.375C12.6962 3.375 13.3639 3.65156 13.8562 4.14384C14.3484 4.63613 14.625 5.30381 14.625 6C14.625 6.69619 14.3484 7.36387 13.8562 7.85616C13.3639 8.34844 12.6962 8.625 12 8.625M13.875 11.25C15.075 11.7 15.825 12.75 16.125 14.25"
        strokeWidth="1.35"
        strokeLinecap="round"
        stroke="#7A6230"
      />
    </svg>
  );
}

export function ArrowRightDarkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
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

export function AlertTriangleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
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
    </svg>
  );
}

export function FaqOpenIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden {...props}>
      <path
        d="M16.7907 9.20797L9.20728 16.7914M9.20728 9.20797L16.7907 16.7914"
        strokeWidth="1.53211"
        strokeLinecap="round"
        stroke="white"
      />
    </svg>
  );
}

export function FaqClosedIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden {...props}>
      <path
        d="M9 3.75V14.25M3.75 9H14.25"
        strokeWidth="1.5"
        strokeLinecap="round"
        stroke="#34243D"
      />
    </svg>
  );
}
