"use client";

import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./icons";

const TOPICS = [
  "Portfolio / acquisition opportunity",
  "Strategic partnership",
  "General corporate inquiry",
];

const MAX_CONTEXT = 500;

const fieldClass =
  "mt-2 block w-full rounded-lg border border-brand-ink/15 bg-white px-4 py-3 text-base text-brand-ink outline-none transition-colors placeholder:text-brand-ink/40 focus:border-brand-plum focus:ring-2 focus:ring-brand-plum/15";

/**
 * Front-end-only preview of the inquiry form. It validates in the browser and
 * shows a confirmation, but deliberately sends nothing (no backend is wired up).
 */
export function InquiryForm() {
  const id = useId();
  const [context, setContext] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  const field = (name: string) => `${id}-${name}`;

  return (
    <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)} className="space-y-5">
      <p className="flex items-start gap-2.5 rounded-lg bg-[#fbf3e3] px-4 py-3 text-sm text-[#6d5527]">
        <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
        Preview: this form isn&apos;t connected yet, so nothing will be sent.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <label htmlFor={field("name")} className="block text-sm font-semibold text-brand-ink">
          Full name
          <input id={field("name")} name="name" type="text" autoComplete="name" required className={fieldClass} />
        </label>
        <label htmlFor={field("email")} className="block text-sm font-semibold text-brand-ink">
          Work email
          <input id={field("email")} name="email" type="email" autoComplete="email" required className={fieldClass} />
        </label>
        <label htmlFor={field("org")} className="block text-sm font-semibold text-brand-ink">
          Organization
          <input id={field("org")} name="organization" type="text" autoComplete="organization" required className={fieldClass} />
        </label>
        <label htmlFor={field("role")} className="block text-sm font-semibold text-brand-ink">
          Your role
          <input id={field("role")} name="role" type="text" autoComplete="organization-title" className={fieldClass} />
        </label>
      </div>

      <label htmlFor={field("topic")} className="block text-sm font-semibold text-brand-ink">
        Topic
        <select id={field("topic")} name="topic" required defaultValue="" className={cn(fieldClass, "appearance-auto")}>
          <option value="" disabled>
            Choose a topic
          </option>
          {TOPICS.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>

      <label htmlFor={field("context")} className="block text-sm font-semibold text-brand-ink">
        Brief, high-level context{" "}
        <span className="font-normal text-brand-ink/50">(optional, {MAX_CONTEXT} characters max)</span>
        <textarea
          id={field("context")}
          name="context"
          rows={4}
          maxLength={MAX_CONTEXT}
          value={context}
          onChange={(e) => setContext(e.target.value)}
          aria-describedby={field("context-count")}
          className={cn(fieldClass, "resize-y")}
        />
        <span id={field("context-count")} className="mt-1 block text-right text-xs font-normal text-brand-ink/50">
          {context.length}/{MAX_CONTEXT}
        </span>
      </label>

      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-plum px-6 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-12px_rgba(52,36,61,0.7)] transition-colors hover:bg-[#45304f]"
      >
        Send inquiry
        <Icon name="arrowRight" className="h-4 w-4" />
      </button>

      <p role="status" className="min-h-5 text-center text-sm text-[#2f7d52]">
        {submitted ? "Thanks. This is a preview, so your inquiry wasn't sent anywhere." : ""}
      </p>
    </form>
  );
}
