import React from "react";

export function ButtonArrowIcon({ className = "w-4 h-4 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.33301 8H12.6663M8.66634 4L12.6663 8L8.66634 12"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RelatedArrowIcon({ className = "w-5 h-5 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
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

export function FoundationIcon({ id, className = "w-7 h-7" }: { id: string; className?: string }) {
  switch (id) {
    case "control":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M13.9993 3.5L4.66602 7V14C4.66602 19.8333 8.74935 23.3333 13.9993 24.5C19.2493 23.3333 23.3327 19.8333 23.3327 14V7L13.9993 3.5Z"
            stroke="#F7F8F3"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "orchestration":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.25 3.5H9.91667C10.8832 3.5 11.6667 4.2835 11.6667 5.25V8.75C11.6667 9.7165 10.8832 10.5 9.91667 10.5H5.25C4.2835 10.5 3.5 9.7165 3.5 8.75V5.25C3.5 4.2835 4.2835 3.5 5.25 3.5Z"
            stroke="#1F2925"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M18.084 17.5H22.7507C23.7171 17.5 24.5007 18.2835 24.5007 19.25V22.75C24.5007 23.7165 23.7171 24.5 22.7507 24.5H18.084C17.1175 24.5 16.334 23.7165 16.334 22.75V19.25C16.334 18.2835 17.1175 17.5 18.084 17.5Z"
            stroke="#1F2925"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.58398 10.5V15.1667C7.58398 16.0949 7.95273 16.9852 8.60911 17.6415C9.26549 18.2979 10.1557 18.6667 11.084 18.6667H16.334"
            stroke="#1F2925"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "integration":
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M10.5 2.33398V9.33398M17.5 2.33398V9.33398M7 9.33398H21V14.0007C21 15.8572 20.2625 17.6376 18.9497 18.9504C17.637 20.2632 15.8565 21.0007 14 21.0007C12.1435 21.0007 10.363 20.2632 9.05025 18.9504C7.7375 17.6376 7 15.8572 7 14.0007V9.33398Z"
            stroke="#F7F8F3"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 21V25.6667"
            stroke="#F7F8F3"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "evidence":
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M16.334 3.5H8.16732C7.54848 3.5 6.95499 3.74583 6.5174 4.18342C6.07982 4.621 5.83398 5.21449 5.83398 5.83333V22.1667C5.83398 22.7855 6.07982 23.379 6.5174 23.8166C6.95499 24.2542 7.54848 24.5 8.16732 24.5H19.834C20.4528 24.5 21.0463 24.2542 21.4839 23.8166C21.9215 23.379 22.1673 22.7855 22.1673 22.1667V9.33333L16.334 3.5Z"
            stroke="#1F2925"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16.3333 3.5V9.33333H22.1667M10.5 15.1667H17.5M10.5 19.8333H15.1667"
            stroke="#1F2925"
            strokeWidth="1.86667"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function ScopeRestrictionIcon({ className = "w-5 h-5 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <path
        d="M17.5 10C17.5 14.1421 14.1421 17.5 10 17.5C5.85786 17.5 2.5 14.1421 2.5 10C2.5 5.85786 5.85786 2.5 10 2.5C14.1421 2.5 17.5 5.85786 17.5 10Z"
        stroke="#9A3E1C"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.66602 4.66602L15.3327 15.3327"
        stroke="#9A3E1C"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PatternDiagram({ id }: { id: string }) {
  switch (id) {
    case "rule-checks":
      return (
        <svg viewBox="0 0 270 80" fill="none" className="w-[270px] max-w-full h-[80px]" aria-hidden="true">
          <path d="M35 25H75V55H35V25Z" strokeWidth="1.4" stroke="#34243D" />
          <path d="M75 40H105" strokeWidth="1.4" stroke="#34243D" />
          <path d="M105 20L135 40L105 60V20Z" strokeWidth="1.4" stroke="#34243D" />
          <path d="M135 40H165" strokeWidth="1.4" stroke="#34243D" />
          <path d="M165 25H205V55H165V25Z" strokeWidth="1.4" stroke="#34243D" />
          <path d="M180 40L185 45L195 35" strokeWidth="1.4" stroke="#B4965A" />
        </svg>
      );
    case "sequencing":
      return (
        <svg viewBox="0 0 246 80" fill="none" className="w-[246px] max-w-full h-[80px]" aria-hidden="true">
          {[1, 2, 3, 4].map((step, i) => {
            const x = 22.6 + i * 52;
            return (
              <g key={step}>
                <rect x={x} y={28} width={36} height={24} stroke="#34243D" strokeWidth="1.4" />
                <text
                  x={x + 18}
                  y={44}
                  textAnchor="middle"
                  fill="#34243D"
                  fontSize="10"
                  fontFamily="Inter, sans-serif"
                >
                  {step}
                </text>
                {i < 3 && (
                  <line x1={x + 36} y1={40} x2={x + 52} y2={40} stroke="#B4965A" strokeWidth="1.4" />
                )}
              </g>
            );
          })}
        </svg>
      );
    case "handoffs":
      return (
        <svg viewBox="0 0 246 80" fill="none" className="w-[246px] max-w-full h-[80px]" aria-hidden="true">
          <rect x="34.6" y="22" width="36" height="36" stroke="#34243D" strokeWidth="1.4" />
          <text x="52.6" y="43" textAnchor="middle" fill="#34243D" fontSize="9" fontFamily="Inter, sans-serif">
            FROM
          </text>
          <line x1="70.6" y1="40" x2="174.6" y2="40" stroke="#B4965A" strokeWidth="1.4" />
          <polyline
            points="164.6,34 174.6,40 164.6,46"
            stroke="#B4965A"
            strokeWidth="1.4"
            fill="none"
          />
          <rect x="174.6" y="22" width="36" height="36" stroke="#34243D" strokeWidth="1.4" />
          <text x="192.6" y="43" textAnchor="middle" fill="#34243D" fontSize="9" fontFamily="Inter, sans-serif">
            TO
          </text>
        </svg>
      );
    case "separation":
    default:
      return (
        <svg viewBox="0 0 246 80" fill="none" className="w-[246px] max-w-full h-[80px]" aria-hidden="true">
          <path
            d="M84.5996 30C84.5996 36.6274 79.227 42 72.5996 42C65.9722 42 60.5996 36.6274 60.5996 30C60.5996 23.3726 65.9722 18 72.5996 18C79.227 18 84.5996 23.3726 84.5996 30Z"
            strokeWidth="1.4"
            stroke="#34243D"
          />
          <path
            d="M52.5996 70C52.5996 65.2261 54.7067 60.6477 58.4575 57.2721C62.2082 53.8964 67.2953 52 72.5996 52C77.9039 52 82.991 53.8964 86.7417 57.2721C90.4925 60.6477 92.5996 65.2261 92.5996 70"
            strokeWidth="1.4"
            stroke="#34243D"
          />
          <path
            d="M184.6 30C184.6 36.6274 179.227 42 172.6 42C165.972 42 160.6 36.6274 160.6 30C160.6 23.3726 165.972 18 172.6 18C179.227 18 184.6 23.3726 184.6 30Z"
            strokeWidth="1.4"
            stroke="#34243D"
          />
          <path
            d="M152.6 70C152.6 65.2261 154.707 60.6477 158.457 57.2721C162.208 53.8964 167.295 52 172.6 52C177.904 52 182.991 53.8964 186.742 57.2721C190.492 60.6477 192.6 65.2261 192.6 70"
            strokeWidth="1.4"
            stroke="#34243D"
          />
          <path
            d="M122.6 10V12M122.6 74V72M122.6 16V20M122.6 24V28M122.6 32V36M122.6 40V44M122.6 48V52M122.6 56V60M122.6 64V68"
            strokeWidth="1.4"
            stroke="#B4965A"
          />
        </svg>
      );
  }
}

export function LedgerNoteIcon({ className = "w-4 h-5 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 20" fill="none" className={className} aria-hidden="true">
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

export function IntegrationFeatureIcon({ id, className = "w-[30px] h-12 shrink-0" }: { id: string; className?: string }) {
  switch (id) {
    case "connectors":
      return (
        <svg viewBox="0 0 30 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.25 3.98828V15.9508M18.75 3.98828V15.9508M7.5 15.9508H22.5V23.9258C22.5 27.0984 21.7098 30.1411 20.3033 32.3845C18.8968 34.628 16.9891 35.8883 15 35.8883C13.0109 35.8883 11.1032 34.628 9.6967 32.3845C8.29018 30.1411 7.5 27.0984 7.5 23.9258V15.9508Z"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M15 35.8867V43.8617" stroke="#B4965A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "gateway":
      return (
        <svg viewBox="0 0 30 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M6.25 7.97461H23.75C25.1307 7.97461 26.25 9.75987 26.25 11.9621V17.9434C26.25 20.1456 25.1307 21.9309 23.75 21.9309H6.25C4.86929 21.9309 3.75 20.1456 3.75 17.9434V11.9621C3.75 9.75987 4.86929 7.97461 6.25 7.97461Z"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.25 25.918H23.75C25.1307 25.918 26.25 27.7032 26.25 29.9055V35.8867C26.25 38.089 25.1307 39.8742 23.75 39.8742H6.25C4.86929 39.8742 3.75 38.089 3.75 35.8867V29.9055C3.75 27.7032 4.86929 25.918 6.25 25.918Z"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M8.75 14.9531H8.7625M8.75 32.8969H8.7625" stroke="#B4965A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "mapping":
      return (
        <svg viewBox="0 0 30 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.625 5.98047H10.625C11.6605 5.98047 12.5 7.31942 12.5 8.97109V14.9523C12.5 16.604 11.6605 17.943 10.625 17.943H5.625C4.58947 17.943 3.75 16.604 3.75 14.9523V8.97109C3.75 7.31942 4.58947 5.98047 5.625 5.98047Z"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.375 29.9062H24.375C25.4105 29.9062 26.25 31.2452 26.25 32.8969V38.8781C26.25 40.5298 25.4105 41.8687 24.375 41.8687H19.375C18.3395 41.8687 17.5 40.5298 17.5 38.8781V32.8969C17.5 31.2452 18.3395 29.9062 19.375 29.9062Z"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.125 17.9434V25.9184C8.125 27.5047 8.52009 29.026 9.22335 30.1477C9.92661 31.2694 10.8804 31.8996 11.875 31.8996H17.5"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "fallback":
    default:
      return (
        <svg viewBox="0 0 30 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 37.882C10 40.0843 8.88071 41.8695 7.5 41.8695C6.11929 41.8695 5 40.0843 5 37.882C5 35.6798 6.11929 33.8945 7.5 33.8945C8.88071 33.8945 10 35.6798 10 37.882Z"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M25 9.96797C25 12.1702 23.8807 13.9555 22.5 13.9555C21.1193 13.9555 20 12.1702 20 9.96797C20 7.76573 21.1193 5.98047 22.5 5.98047C23.8807 5.98047 25 7.76573 25 9.96797Z"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 37.882H20C20.9946 37.882 21.9484 37.2519 22.6517 36.1302C23.3549 35.0085 23.75 33.4871 23.75 31.9008C23.75 30.3145 23.3549 28.7931 22.6517 27.6714C21.9484 26.5497 20.9946 25.9195 20 25.9195H10C9.00544 25.9195 8.05161 25.2894 7.34835 24.1677C6.64509 23.046 6.25 21.5246 6.25 19.9383C6.25 18.352 6.64509 16.8306 7.34835 15.7089C8.05161 14.5872 9.00544 13.957 10 13.957H20"
            stroke="#B4965A"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function CheckTickIcon({ className = "w-[17px] h-[17px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 17 17" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.1875 9.03125L6.90625 12.75L13.8125 4.25"
        stroke="white"
        strokeWidth="2.125"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ExceptionIcon({ id }: { id: string }) {
  const pathById: Record<string, React.ReactNode> = {
    reject: (
      <>
        <path
          d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path d="M5.59961 5.59961L18.3996 18.3996" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </>
    ),
    hold: (
      <>
        <path
          d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path d="M12 7V12L15 14" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </>
    ),
    duplicate: (
      <>
        <path
          d="M10 8H18C19.1046 8 20 8.89543 20 10V18C20 19.1046 19.1046 20 18 20H10C8.89543 20 8 19.1046 8 18V10C8 8.89543 8.89543 8 10 8Z"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path
          d="M16 8V5C16 4.73478 15.8946 4.48043 15.7071 4.29289C15.5196 4.10536 15.2652 4 15 4H5C4.73478 4 4.48043 4.10536 4.29289 4.29289C4.10536 4.48043 4 4.73478 4 5V15C4 15.2652 4.10536 15.5196 4.29289 15.7071C4.48043 15.8946 4.73478 16 5 16H8"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
      </>
    ),
    timeout: (
      <path
        d="M6 2H7M7 2H17M7 2V6L12 12M17 2H18M17 2V6L12 12M6 22H7M7 22H17M7 22V18L12 12M17 22H18M17 22V18L12 12"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#34243D"
      />
    ),
    reversal: (
      <>
        <path
          d="M21 12.0005C20.995 13.795 20.4537 15.547 19.4456 17.0315C18.4376 18.5161 17.0087 19.6654 15.3426 20.3319C13.6764 20.9983 11.8491 21.1515 10.0953 20.7717C8.34143 20.3919 6.74117 19.4965 5.5 18.2005M3 12.0005C3.00497 10.206 3.54626 8.45398 4.55435 6.96942C5.56245 5.48487 6.99131 4.33556 8.65745 3.6691C10.3236 3.00265 12.1509 2.84948 13.9047 3.22927C15.6586 3.60906 17.2588 4.50446 18.5 5.80048"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path d="M19 2V6H15M5 22V18H9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </>
    ),
    mismatch: (
      <>
        <path d="M12 3L2 20H22L12 3Z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
        <path d="M12 10V14M12 17H12.01" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </>
    ),
    manual: (
      <>
        <path
          d="M15 6C15 7.65685 13.6569 9 12 9C10.3431 9 9 7.65685 9 6C9 4.34315 10.3431 3 12 3C13.6569 3 15 4.34315 15 6Z"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path d="M12 9V12M12 12V16M12 12H7M12 12H17M12 16L8 21M12 16L16 21" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </>
    ),
    escalation: (
      <path d="M5 21V4H17L15 8L17 12H5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
    ),
  };

  return (
    <svg viewBox="0 0 240 32" fill="none" className="w-[240px] max-w-full h-8 shrink-0" aria-hidden="true">
      {pathById[id]}
    </svg>
  );
}

export function GovernanceMainIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <path
        d="M13.9993 4.66602V8.16602M13.9993 8.16602V23.3327M13.9993 8.16602H8.16602M13.9993 8.16602H19.8327M13.9993 23.3327H5.83268M13.9993 23.3327H22.166M8.16602 8.16602L4.66602 16.3327H11.666L8.16602 8.16602ZM19.8327 8.16602L16.3327 16.3327H23.3327L19.8327 8.16602Z"
        stroke="#B4965A"
        strokeWidth="1.86667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GovernanceRowIcon({ id, className = "w-5 h-5 shrink-0" }: { id: string; className?: string }) {
  switch (id) {
    case "legal":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M2.5 17.5H17.5M4.16667 17.5V6.66667L10 2.5L15.8333 6.66667V17.5"
            stroke="#B4965A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 17.4993V12.4993H12.5V17.4993M7.5 9.16602H7.50833M12.5 9.16602H12.5083"
            stroke="#B4965A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "language":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.666 2.5H5.83268C5.39065 2.5 4.96673 2.67559 4.65417 2.98816C4.34161 3.30072 4.16602 3.72464 4.16602 4.16667V15.8333C4.16602 16.2754 4.34161 16.6993 4.65417 17.0118C4.96673 17.3244 5.39065 17.5 5.83268 17.5H14.166C14.608 17.5 15.032 17.3244 15.3445 17.0118C15.6571 16.6993 15.8327 16.2754 15.8327 15.8333V6.66667L11.666 2.5Z"
            stroke="#B4965A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M11.6667 2.5V6.66667H15.8333M7.5 10.8333H12.5M7.5 14.1667H10.8333" stroke="#B4965A" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "licensing":
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.6667 10.8333L5 17.5L2.5 15L9.16667 8.33333M10.8333 5L15 9.16667L8.33333 2.5M2.5 17.5H9.16667"
            stroke="#B4965A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "human":
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
          <path
            d="M12.5 5C12.5 6.38071 11.3807 7.5 10 7.5C8.61929 7.5 7.5 6.38071 7.5 5C7.5 3.61929 8.61929 2.5 10 2.5C11.3807 2.5 12.5 3.61929 12.5 5Z"
            stroke="#B4965A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10.0007 7.5V10M10.0007 10V13.3333M10.0007 10H5.83398M10.0007 10H14.1673M10.0007 13.3333L6.66732 17.5M10.0007 13.3333L13.334 17.5"
            stroke="#B4965A"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function PrincipleIcon({ id }: { id: string }) {
  const pathById: Record<string, React.ReactNode> = {
    privilege: (
      <>
        <path
          d="M7 11H17C18.1046 11 19 11.8954 19 13V19C19 20.1046 18.1046 21 17 21H7C5.89543 21 5 20.1046 5 19V13C5 11.8954 5.89543 11 7 11Z"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path
          d="M8 11V8C8 6.93913 8.42143 5.92172 9.17157 5.17157C9.92172 4.42143 10.9391 4 12 4C13.0609 4 14.0783 4.42143 14.8284 5.17157C15.5786 5.92172 16 6.93913 16 8V11"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
      </>
    ),
    tamper: (
      <path d="M12 3L4 6V12C4 17 7.5 20 12 21C16.5 20 20 17 20 12V6L12 3Z" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
    ),
    retention: (
      <>
        <path
          d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path d="M12 7V12L15 14" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </>
    ),
    logging: (
      <>
        <path
          d="M14 3H7C6.46957 3 5.96086 3.21071 5.58579 3.58579C5.21071 3.96086 5 4.46957 5 5V19C5 19.5304 5.21071 20.0391 5.58579 20.4142C5.96086 20.7893 6.46957 21 7 21H17C17.5304 21 18.0391 20.7893 18.4142 20.4142C18.7893 20.0391 19 19.5304 19 19V8L14 3Z"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path d="M14 3V8H19M9 13H15M9 17H13" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </>
    ),
    segregation: (
      <path d="M12 3V9M12 9L6 15V21M12 9L18 15V21" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
    ),
    recovery: (
      <>
        <path
          d="M21 12.0005C20.995 13.795 20.4537 15.547 19.4456 17.0315C18.4376 18.5161 17.0087 19.6654 15.3426 20.3319C13.6764 20.9983 11.8491 21.1515 10.0953 20.7717C8.34143 20.3919 6.74117 19.4965 5.5 18.2005M3 12.0005C3.00497 10.206 3.54626 8.45398 4.55435 6.96942C5.56245 5.48487 6.99131 4.33556 8.65745 3.6691C10.3236 3.00265 12.1509 2.84948 13.9047 3.22927C15.6586 3.60906 17.2588 4.50446 18.5 5.80048"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          stroke="#34243D"
        />
        <path d="M19 2V6H15M5 22V18H9" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" stroke="#34243D" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 268 32" fill="none" className="w-[268px] max-w-full h-8 shrink-0" aria-hidden="true">
      {pathById[id]}
    </svg>
  );
}
