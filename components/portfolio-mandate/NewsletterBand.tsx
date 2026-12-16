"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { Icon } from "./icons";
import { ScrollReveal } from "./ScrollReveal";
import { Container, SectionHeading } from "./ui";

/**
 * Dark "Corporate updates" sign-up band. Front-end only: it validates in the
 * browser and shows a confirmation, but sends nothing (no backend is wired up).
 */
export function NewsletterBand({
  title,
  description,
  backgroundImage,
}: {
  title: string;
  description: string;
  backgroundImage: string;
}) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="relative isolate overflow-hidden bg-[#221726] px-5 py-20 sm:px-8 lg:py-24">
      <Image src={backgroundImage} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-70" />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#221726]/90 via-[#221726]/75 to-[#221726]/40" />

      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <SectionHeading tone="dark" eyebrow="Corporate updates" title={title} description={description} />

        <ScrollReveal delay={0.1}>
          <form onSubmit={handleSubmit} onChange={() => setSubmitted(false)}>
            <div className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 p-1.5 pl-5 backdrop-blur-sm focus-within:border-white/50">
              <Icon name="mail" className="h-4 w-4 shrink-0 text-brand-gold" />
              <label htmlFor={`${id}-email`} className="sr-only">
                Work email
              </label>
              <input
                id={`${id}-email`}
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Work email"
                className="min-w-0 flex-1 bg-transparent py-3 text-base text-white outline-none placeholder:text-white/60"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-plum transition-colors hover:bg-brand-gold hover:text-brand-ink sm:text-base"
              >
                Subscribe
              </button>
            </div>

            <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-white/80">
              <input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4 shrink-0 accent-brand-gold" />
              <span>
                I agree to receive occasional corporate updates. See our{" "}
                <Link href="/privacy" className="text-brand-gold underline underline-offset-2 hover:text-white">
                  privacy notice
                </Link>
                .
              </span>
            </label>

            <p role="status" className="mt-3 min-h-5 text-sm text-brand-gold">
              {submitted ? "Thanks. Sign-up is a preview for now, so nothing was sent." : ""}
            </p>
          </form>
        </ScrollReveal>
      </Container>
    </section>
  );
}
