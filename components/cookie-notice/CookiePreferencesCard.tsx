"use client";

import { useState } from "react";

export function CookiePreferencesCard() {
  const [allowAnalytics, setAllowAnalytics] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const persistChoice = (analyticsValue: boolean, statusText: string) => {
    setAllowAnalytics(analyticsValue);
    try {
      const val = encodeURIComponent(
        JSON.stringify({ necessary: true, analytics: analyticsValue }),
      );
      document.cookie = `zm_consent=${val}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore cookie write errors in restricted contexts
    }
    setSavedNotice(statusText);
    setTimeout(() => setSavedNotice(null), 3000);
  };

  return (
    <form
      id="cookie-prefs"
      onSubmit={(e) => {
        e.preventDefault();
        persistChoice(
          allowAnalytics,
          allowAnalytics ? "Preferences saved: analytics enabled." : "Preferences saved: strictly necessary only.",
        );
      }}
      className="mt-[4px] overflow-hidden rounded-[18px] border border-[#E7E1E9]"
    >
      {/* Strictly necessary row */}
      <div className="flex flex-col justify-between gap-[12px] px-[22px] py-[18px] sm:flex-row sm:items-center">
        <div className="flex flex-col gap-[2px]">
          <strong className="text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
            Strictly necessary
          </strong>
          <span className="text-[15px] leading-[1.7] text-[#4B4452]">
            Needed for security and to remember your choices.
          </span>
        </div>

        <span className="shrink-0 text-[13.5px] font-semibold leading-[1.6] text-[#6B6372]">
          Always on
        </span>
      </div>

      {/* Analytics toggle row */}
      <div className="flex flex-col justify-between gap-[12px] border-t border-[#E7E1E9] px-[22px] py-[18px] sm:flex-row sm:items-center">
        <div className="flex flex-col gap-[2px]">
          <strong className="text-[16.5px] font-bold leading-[1.6] text-[#1D1722]">
            Analytics
          </strong>
          <span className="text-[15px] leading-[1.7] text-[#4B4452]">
            Google Analytics cookies that help us improve the website.
          </span>
        </div>

        <button
          type="button"
          role="switch"
          suppressHydrationWarning
          aria-checked={allowAnalytics}
          onClick={() => setAllowAnalytics((prev) => !prev)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-[10px] py-[8px]"
        >
          <span
            className={`relative inline-flex h-[28px] w-[48px] items-center rounded-full p-[3px] transition-colors ${
              allowAnalytics ? "bg-[#34243D]" : "bg-[#C9C2CD]"
            }`}
          >
            <span
              className={`inline-block h-[22px] w-[22px] rounded-full bg-white shadow-[0px_1px_3px_0px_rgba(0,0,0,0.25)] transition-transform ${
                allowAnalytics ? "translate-x-[20px]" : "translate-x-0"
              }`}
            />
          </span>
          <span className="text-[14px] font-semibold leading-[22.4px] text-[#1D1722]">
            Allow analytics
          </span>
        </button>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center gap-[10px] border-t border-[#E7E1E9] bg-[#FBF9F5] px-[22px] py-[18px]">
        <button
          type="submit"
          suppressHydrationWarning
          className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#34243D] px-[24px] text-[15.5px] font-semibold leading-[1.2] text-white shadow-[0px_12px_28px_-14px_rgba(52,36,61,0.75)] transition-colors hover:bg-[#150C1B]"
        >
          Save my choices
        </button>

        <button
          type="button"
          suppressHydrationWarning
          onClick={() =>
            persistChoice(true, "Accepted all cookies.")
          }
          className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#34243D] px-[24px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-white"
        >
          Accept all
        </button>

        <button
          type="button"
          suppressHydrationWarning
          onClick={() =>
            persistChoice(false, "Rejected optional analytics cookies.")
          }
          className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full border border-[#34243D] px-[24px] text-[15.5px] font-semibold leading-[1.2] text-[#34243D] transition-colors hover:bg-white"
        >
          Reject optional
        </button>

        {savedNotice && (
          <span
            role="status"
            className="ml-auto text-[13.5px] font-semibold text-[#1F6A43]"
          >
            {savedNotice}
          </span>
        )}
      </div>
    </form>
  );
}
