import type {
  CentralIconKey,
  DecentralIconKey,
  EscalationIconKey,
} from './data';

export function ArrowDownIcon({
  className = 'w-4 h-4',
  color = '#34243D',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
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

export function InfoCircleIcon({
  color = '#B4965A',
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

export function PrinciplePointIcon({ type }: { type: 'check' | 'cross' }) {
  if (type === 'check') {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4.16797 10.0007L8.33464 14.1673L16.668 5.83398"
          strokeWidth="1.33333"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
      </svg>
    );
  }
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 5L15 15M15 5L5 15"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#9A3E1C"
      />
    </svg>
  );
}

export function PrincipleBalanceScaleSvg() {
  return (
    <svg
      width="70"
      height="140"
      viewBox="0 0 70 140"
      fill="none"
      aria-hidden="true"
    >
      <path d="M35 10V130" strokeWidth="2" stroke="#B4965A" />
      <path d="M10 40H60" strokeWidth="2" stroke="#1F2925" />
      <path
        d="M10 47C13.866 47 17 43.866 17 40C17 36.134 13.866 33 10 33C6.13401 33 3 36.134 3 40C3 43.866 6.13401 47 10 47Z"
        fill="#34243D"
      />
      <path
        d="M60 47C63.866 47 67 43.866 67 40C67 36.134 63.866 33 60 33C56.134 33 53 36.134 53 40C53 43.866 56.134 47 60 47Z"
        fill="#B4965A"
      />
      <path d="M20 130H50" strokeWidth="2" stroke="#1F2925" />
      <path
        d="M34.2833 79.1051V70.6676H35.7151V79.1051H34.2833ZM30.7805 75.6023V74.1705H39.218V75.6023H30.7805Z"
        fill="#8A6E35"
      />
    </svg>
  );
}

export function CentralizedIcon({ name }: { name: CentralIconKey }) {
  switch (name) {
    case 'capital':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M12.5 5.83398C12.5 7.2147 10.2614 8.33398 7.5 8.33398C4.73858 8.33398 2.5 7.2147 2.5 5.83398C2.5 4.45327 4.73858 3.33398 7.5 3.33398C10.2614 3.33398 12.5 4.45327 12.5 5.83398Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M2.5 5.83398V10.0007C2.5 11.4173 4.75 12.5007 7.5 12.5007C10.25 12.5007 12.5 11.4173 12.5 10.0007V5.83398"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M12.5 9.16602C15.25 9.16602 17.5 10.2493 17.5 11.666V14.9993C17.5 16.416 15.25 17.4993 12.5 17.4993C9.75 17.4993 7.5 16.416 7.5 14.9993V13.3327"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'governance':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M9.9987 2.5L3.33203 5V10C3.33203 14.1667 6.2487 16.6667 9.9987 17.5C13.7487 16.6667 16.6654 14.1667 16.6654 10V5L9.9987 2.5Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'platforms':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 2.5L17.5 6.66667L10 10.8333L2.5 6.66667L10 2.5Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M2.5 10.834L10 15.0007L17.5 10.834"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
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
            stroke="#34243D"
          />
          <path
            d="M3.33203 4.16602V15.8327C3.33203 17.2493 6.33203 18.3327 9.9987 18.3327C13.6654 18.3327 16.6654 17.2493 16.6654 15.8327V4.16602M3.33203 9.99935C3.33203 11.416 6.33203 12.4993 9.9987 12.4993C13.6654 12.4993 16.6654 11.416 16.6654 9.99935"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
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
            stroke="#34243D"
          />
          <path
            d="M6.66797 9.16732V6.66732C6.66797 5.78326 7.01916 4.93542 7.64428 4.31029C8.2694 3.68517 9.11725 3.33398 10.0013 3.33398C10.8854 3.33398 11.7332 3.68517 12.3583 4.31029C12.9834 4.93542 13.3346 5.78326 13.3346 6.66732V9.16732"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'architecture':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M4.16667 3.33398H15.8333C16.7538 3.33398 17.5 4.08018 17.5 5.00065V7.50065C17.5 8.42113 16.7538 9.16732 15.8333 9.16732H4.16667C3.24619 9.16732 2.5 8.42113 2.5 7.50065V5.00065C2.5 4.08018 3.24619 3.33398 4.16667 3.33398Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M4.16667 10.834H15.8333C16.7538 10.834 17.5 11.5802 17.5 12.5007V15.0007C17.5 15.9211 16.7538 16.6673 15.8333 16.6673H4.16667C3.24619 16.6673 2.5 15.9211 2.5 15.0007V12.5007C2.5 11.5802 3.24619 10.834 4.16667 10.834Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
          <path
            d="M5.83203 6.25H5.84036M5.83203 13.75H5.84036"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
    case 'standards':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M4.16797 17.5007V3.33398H14.168L12.5013 6.66732L14.168 10.0007H4.16797"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#34243D"
          />
        </svg>
      );
  }
}

export function DecentralizedIcon({ name }: { name: DecentralIconKey }) {
  switch (name) {
    case 'customer':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10.4154 6.66667C10.4154 8.2775 9.10953 9.58333 7.4987 9.58333C5.88787 9.58333 4.58203 8.2775 4.58203 6.66667C4.58203 5.05584 5.88787 3.75 7.4987 3.75C9.10953 3.75 10.4154 5.05584 10.4154 6.66667Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
          <path
            d="M1.66797 16.6673C1.66797 15.1202 2.28255 13.6365 3.37651 12.5425C4.47047 11.4486 5.95421 10.834 7.5013 10.834C9.0484 10.834 10.5321 11.4486 11.6261 12.5425C12.7201 13.6365 13.3346 15.1202 13.3346 16.6673"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
          <path
            d="M13.332 3.75C14.1056 3.75 14.8474 4.05729 15.3944 4.60427C15.9414 5.15125 16.2487 5.89312 16.2487 6.66667C16.2487 7.44021 15.9414 8.18208 15.3944 8.72906C14.8474 9.27604 14.1056 9.58333 13.332 9.58333M18.332 16.6667C18.3306 15.4116 17.9244 14.1905 17.1737 13.1847C16.4231 12.1788 15.3681 11.4419 14.1654 11.0833"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
        </svg>
      );
    case 'category':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
          <path
            d="M14.1654 10.0007C14.1654 12.3018 12.2999 14.1673 9.9987 14.1673C7.69751 14.1673 5.83203 12.3018 5.83203 10.0007C5.83203 7.69946 7.69751 5.83398 9.9987 5.83398C12.2999 5.83398 14.1654 7.69946 14.1654 10.0007Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
          <path
            d="M11.25 10C11.25 10.6904 10.6904 11.25 10 11.25C9.30964 11.25 8.75 10.6904 8.75 10C8.75 9.30964 9.30964 8.75 10 8.75C10.6904 8.75 11.25 9.30964 11.25 10Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
        </svg>
      );
    case 'product':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M7.49888 15.0001H12.4989M8.33221 17.5001H11.6655M9.99888 2.50007C8.98104 2.49473 7.98582 2.80016 7.1462 3.37554C6.30658 3.95093 5.66257 4.76885 5.30022 5.72002C4.93787 6.67119 4.87444 7.7103 5.11842 8.69848C5.36239 9.68666 5.90214 10.5768 6.66555 11.2501C7.24888 11.8334 7.49888 12.5001 7.49888 13.3334H12.4989C12.4989 12.5001 12.7489 11.8334 13.3322 11.2501C14.0956 10.5768 14.6354 9.68666 14.8793 8.69848C15.1233 7.7103 15.0599 6.67119 14.6975 5.72002C14.3352 4.76885 13.6912 3.95093 12.8516 3.37554C12.0119 2.80016 11.0167 2.49473 9.99888 2.50007Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
        </svg>
      );
    case 'execution':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10.832 1.66602L3.33203 11.666H9.16536L8.33203 18.3327L15.832 8.33268H9.9987L10.832 1.66602Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
        </svg>
      );
    case 'speed':
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10.0013 17.4993C10.0013 17.4993 4.16797 12.3327 4.16797 7.49935C4.16797 5.95225 4.78255 4.46852 5.87651 3.37456C6.97047 2.2806 8.45421 1.66602 10.0013 1.66602C11.5484 1.66602 13.0321 2.2806 14.1261 3.37456C15.2201 4.46852 15.8346 5.95225 15.8346 7.49935C15.8346 12.3327 10.0013 17.4993 10.0013 17.4993Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
          <path
            d="M12.0846 7.49935C12.0846 8.64994 11.1519 9.58268 10.0013 9.58268C8.85071 9.58268 7.91797 8.64994 7.91797 7.49935C7.91797 6.34876 8.85071 5.41602 10.0013 5.41602C11.1519 5.41602 12.0846 6.34876 12.0846 7.49935Z"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
        </svg>
      );
  }
}

export function EscalationIcon({ name }: { name: EscalationIconKey }) {
  switch (name) {
    case 'regulatory':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14.0013 4.66602V8.16602M14.0013 8.16602V23.3327M14.0013 8.16602H8.16797M14.0013 8.16602H19.8346M14.0013 23.3327H5.83464M14.0013 23.3327H22.168M8.16797 8.16602L4.66797 16.3327H11.668L8.16797 8.16602ZM19.8346 8.16602L16.3346 16.3327H23.3346L19.8346 8.16602Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#9A3E1C"
          />
        </svg>
      );
    case 'security':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14.0013 3.5L4.66797 7V14C4.66797 19.8333 8.7513 23.3333 14.0013 24.5C19.2513 23.3333 23.3346 19.8333 23.3346 14V7L14.0013 3.5Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#9A3E1C"
          />
        </svg>
      );
    case 'capital':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M17.5 8.16602C17.5 10.099 14.366 11.666 10.5 11.666C6.63401 11.666 3.5 10.099 3.5 8.16602C3.5 6.23302 6.63401 4.66602 10.5 4.66602C14.366 4.66602 17.5 6.23302 17.5 8.16602Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#9A3E1C"
          />
          <path
            d="M3.5 8.16602V13.9993C3.5 15.9827 6.65 17.4993 10.5 17.4993C14.35 17.4993 17.5 15.9827 17.5 13.9993V8.16602"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#9A3E1C"
          />
          <path
            d="M17.5 12.834C21.35 12.834 24.5 14.3507 24.5 16.334V21.0007C24.5 22.984 21.35 24.5007 17.5 24.5007C13.65 24.5007 10.5 22.984 10.5 21.0007V18.6673"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#9A3E1C"
          />
        </svg>
      );
    case 'mandate':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M5.83203 24.4993V4.66602H19.832L17.4987 9.33268L19.832 13.9993H5.83203"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#9A3E1C"
          />
        </svg>
      );
  }
}

export function LocalMarketIcon({
  name,
}: {
  name: 'customer' | 'product' | 'jurisdiction';
}) {
  switch (name) {
    case 'customer':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M11.4596 7.33333C11.4596 9.10525 10.0232 10.5417 8.2513 10.5417C6.47939 10.5417 5.04297 9.10525 5.04297 7.33333C5.04297 5.56142 6.47939 4.125 8.2513 4.125C10.0232 4.125 11.4596 5.56142 11.4596 7.33333Z"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
          <path
            d="M1.83203 18.3327C1.83203 16.6309 2.50807 14.9988 3.71143 13.7954C4.91479 12.5921 6.54689 11.916 8.2487 11.916C9.9505 11.916 11.5826 12.5921 12.786 13.7954C13.9893 14.9988 14.6654 16.6309 14.6654 18.3327"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
          <path
            d="M14.668 4.125C15.5189 4.125 16.3349 4.46302 16.9366 5.0647C17.5383 5.66638 17.8763 6.48243 17.8763 7.33333C17.8763 8.18424 17.5383 9.00029 16.9366 9.60197C16.3349 10.2036 15.5189 10.5417 14.668 10.5417M20.168 18.3333C20.1664 16.9528 19.7195 15.6096 18.8938 14.5031C18.0681 13.3967 16.9076 12.5861 15.5846 12.1917"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
        </svg>
      );
    case 'product':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M8.2515 16.5001H13.7515M9.16817 19.2501H12.8348M11.0015 2.75008C9.88188 2.7442 8.78713 3.08018 7.86355 3.7131C6.93998 4.34602 6.23156 5.24574 5.83297 6.29203C5.43439 7.33831 5.36462 8.48133 5.63299 9.56832C5.90136 10.6553 6.49509 11.6345 7.33484 12.3751C7.9765 13.0167 8.2515 13.7501 8.2515 14.6667H13.7515C13.7515 13.7501 14.0265 13.0167 14.6682 12.3751C15.5079 11.6345 16.1016 10.6553 16.37 9.56832C16.6384 8.48133 16.5686 7.33831 16.17 6.29203C15.7714 5.24574 15.063 4.34602 14.1394 3.7131C13.2159 3.08018 12.1211 2.7442 11.0015 2.75008Z"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
        </svg>
      );
    case 'jurisdiction':
      return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M11.0013 3.66602V6.41602M11.0013 6.41602V18.3327M11.0013 6.41602H6.41797M11.0013 6.41602H15.5846M11.0013 18.3327H4.58464M11.0013 18.3327H17.418M6.41797 6.41602L3.66797 12.8327H9.16797L6.41797 6.41602ZM15.5846 6.41602L12.8346 12.8327H18.3346L15.5846 6.41602Z"
            strokeWidth="1.46667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#8A6E35"
          />
        </svg>
      );
  }
}

export function GreenCheckIcon() {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden="true">
      <path
        d="M3.75 10L7.5 13.75L15 6.25"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#2F5A3F"
      />
    </svg>
  );
}

export function PlumShieldIcon() {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden="true">
      <path
        d="M9 3.25L3 5.5V10C3 13.75 5.625 16 9 16.75C12.375 16 15 13.75 15 10V5.5L9 3.25Z"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#34243D"
      />
    </svg>
  );
}

export function EvidenceIcon({ name }: { name: 'truth' | 'ownership' | 'history' }) {
  switch (name) {
    case 'truth':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M23.3346 5.83398C23.3346 7.76698 19.156 9.33398 14.0013 9.33398C8.84664 9.33398 4.66797 7.76698 4.66797 5.83398C4.66797 3.90099 8.84664 2.33398 14.0013 2.33398C19.156 2.33398 23.3346 3.90099 23.3346 5.83398Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M4.66797 5.83398V22.1673C4.66797 24.1507 8.86797 25.6673 14.0013 25.6673C19.1346 25.6673 23.3346 24.1507 23.3346 22.1673V5.83398M4.66797 14.0007C4.66797 15.984 8.86797 17.5007 14.0013 17.5007C19.1346 17.5007 23.3346 15.984 23.3346 14.0007"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case 'ownership':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M18.6654 9.33268C18.6654 11.91 16.576 13.9993 13.9987 13.9993C11.4214 13.9993 9.33203 11.91 9.33203 9.33268C9.33203 6.75535 11.4214 4.66602 13.9987 4.66602C16.576 4.66602 18.6654 6.75535 18.6654 9.33268Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M4.66797 24.4993C4.66797 22.024 5.6513 19.65 7.40164 17.8997C9.15198 16.1493 11.5259 15.166 14.0013 15.166C16.4767 15.166 18.8506 16.1493 20.601 17.8997C22.3513 19.65 23.3346 22.024 23.3346 24.4993"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
    case 'history':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M16.332 3.5H8.16536C7.54653 3.5 6.95303 3.74583 6.51545 4.18342C6.07786 4.621 5.83203 5.21449 5.83203 5.83333V22.1667C5.83203 22.7855 6.07786 23.379 6.51545 23.8166C6.95303 24.2542 7.54653 24.5 8.16536 24.5H19.832C20.4509 24.5 21.0444 24.2542 21.4819 23.8166C21.9195 23.379 22.1654 22.7855 22.1654 22.1667V9.33333L16.332 3.5Z"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
          <path
            d="M16.3333 3.5V9.33333H22.1667M10.5 15.1667H17.5M10.5 19.8333H15.1667"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
            stroke="#B4965A"
          />
        </svg>
      );
  }
}

export function RelatedArrowIcon({ className = 'w-5 h-5 shrink-0' }: { className?: string }) {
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
        d="M4.16797 10H15.8346M10.8346 15L15.8346 10L10.8346 5"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#1F2925"
      />
    </svg>
  );
}
