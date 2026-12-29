"use client";

import { useState } from "react";

type RequestType = "barrier" | "format";

export function AccessibilityReportForm() {
  const [requestType, setRequestType] = useState<RequestType>("barrier");
  const [pageUrl, setPageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [assistiveTech, setAssistiveTech] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setErrorMsg("Please describe the problem or the format you need.");
      return;
    }
    setErrorMsg(null);

    const subject =
      requestType === "barrier"
        ? "Accessibility barrier report"
        : "Accessible format request";
    const lines = [
      `Request type: ${requestType === "barrier" ? "Report a barrier" : "Request another format"}`,
      pageUrl.trim() ? `Page address: ${pageUrl.trim()}` : null,
      "",
      description.trim(),
      assistiveTech.trim()
        ? `\nBrowser or assistive technology: ${assistiveTech.trim()}`
        : null,
    ].filter((l): l is string => l !== null);

    window.location.href = `mailto:accessibility@zoikomarkets.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <form
      id="a11y-form"
      aria-labelledby="rf-h"
      onSubmit={handleSubmit}
      className="flex flex-col gap-[17.4px] rounded-[18px] border border-[#E7E1E9] bg-[#FBF9F5] px-[24px] pt-[30px] pb-[24px]"
    >
      <h3
        id="rf-h"
        className="text-[18px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#1D1722]"
      >
        Prepare your message
      </h3>

      <fieldset className="flex flex-col gap-[8px]">
        <legend className="text-[15px] font-bold leading-[1.6] text-[#1D1722]">
          What do you need?{" "}
          <span className="text-[13.5px] font-medium text-[#6B6372]">
            (required)
          </span>
        </legend>

        <div className="flex flex-wrap gap-[12px]">
          <button
            type="button"
            suppressHydrationWarning
            aria-pressed={requestType === "barrier"}
            onClick={() => setRequestType("barrier")}
            className={`inline-flex h-[44px] cursor-pointer items-center gap-[13px] rounded-[12px] border pr-[18px] pl-[22px] text-[15px] font-semibold leading-[1.6] text-[#1D1722] transition-colors ${
              requestType === "barrier"
                ? "border-[#34243D] bg-[#F7F3F8]"
                : "border-[#E7E1E9] bg-white hover:border-[#B9B0BF]"
            }`}
          >
            <span
              className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border bg-white ${
                requestType === "barrier"
                  ? "border-[#34243D]"
                  : "border-[#767676]"
              }`}
            >
              {requestType === "barrier" && (
                <span className="h-[10.8px] w-[10.8px] rounded-full bg-[#34243D]" />
              )}
            </span>
            <span>Report a barrier</span>
          </button>

          <button
            type="button"
            suppressHydrationWarning
            aria-pressed={requestType === "format"}
            onClick={() => setRequestType("format")}
            className={`inline-flex h-[44px] cursor-pointer items-center gap-[13px] rounded-[12px] border pr-[18px] pl-[22px] text-[15px] font-semibold leading-[1.6] text-[#1D1722] transition-colors ${
              requestType === "format"
                ? "border-[#34243D] bg-[#F7F3F8]"
                : "border-[#E7E1E9] bg-white hover:border-[#B9B0BF]"
            }`}
          >
            <span
              className={`flex h-[18px] w-[18px] items-center justify-center rounded-full border bg-white ${
                requestType === "format"
                  ? "border-[#34243D]"
                  : "border-[#767676]"
              }`}
            >
              {requestType === "format" && (
                <span className="h-[10.8px] w-[10.8px] rounded-full bg-[#34243D]" />
              )}
            </span>
            <span>Request another format</span>
          </button>
        </div>
      </fieldset>

      <div className="flex flex-col gap-[6px]">
        <label
          htmlFor="rf-url"
          className="text-[15px] font-bold leading-[1.6] text-[#1D1722]"
        >
          Page address{" "}
          <span className="text-[13.5px] font-medium text-[#6B6372]">
            (optional)
          </span>
        </label>
        <input
          id="rf-url"
          type="text"
          suppressHydrationWarning
          value={pageUrl}
          onChange={(e) => setPageUrl(e.target.value)}
          className="h-[49.59px] w-full rounded-[12px] border border-[#B9B0BF] bg-white px-[14px] text-[15.5px] text-[#1D1722] focus:border-[#34243D] focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-[6px]">
        <label
          htmlFor="rf-msg"
          className="text-[15px] font-bold leading-[1.6] text-[#1D1722]"
        >
          Describe the problem or the format you need{" "}
          <span className="text-[13.5px] font-medium text-[#6B6372]">
            (required)
          </span>
        </label>
        <textarea
          id="rf-msg"
          suppressHydrationWarning
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errorMsg) setErrorMsg(null);
          }}
          className="h-[151.97px] w-full resize-y rounded-[12px] border border-[#B9B0BF] bg-white p-[14px] text-[15.5px] text-[#1D1722] focus:border-[#34243D] focus:outline-none"
        />
        {errorMsg && (
          <p role="alert" className="text-[13.5px] font-medium text-[#9B1C1C]">
            {errorMsg}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-[6px]">
        <label
          htmlFor="rf-at"
          className="text-[15px] font-bold leading-[1.6] text-[#1D1722]"
        >
          Browser or assistive technology{" "}
          <span className="text-[13.5px] font-medium text-[#6B6372]">
            (optional)
          </span>
        </label>
        <input
          id="rf-at"
          type="text"
          suppressHydrationWarning
          value={assistiveTech}
          onChange={(e) => setAssistiveTech(e.target.value)}
          className="h-[49.59px] w-full rounded-[12px] border border-[#B9B0BF] bg-white px-[14px] text-[15.5px] text-[#1D1722] focus:border-[#34243D] focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-[14px] pt-[0.6px]">
        <button
          type="submit"
          suppressHydrationWarning
          className="inline-flex h-[48px] cursor-pointer items-center justify-center rounded-full bg-[#34243D] px-[24px] text-[15.5px] font-semibold leading-[1.2] text-white shadow-[0px_12px_28px_-14px_rgba(52,36,61,0.75)] transition-colors hover:bg-[#150C1B]"
        >
          Open email draft
        </button>
      </div>

      <p className="text-[14px] leading-[23.8px] text-[#6B6372]">
        <span className="xl:block xl:whitespace-nowrap">
          This opens a pre-filled message in your email app, addressed to accessibility@zoikomarkets.com. Nothing
        </span>{" "}
        <span className="xl:block xl:whitespace-nowrap">
          is sent until you send it yourself.
        </span>
      </p>
    </form>
  );
}
