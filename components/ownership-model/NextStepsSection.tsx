import Image from "next/image";
import { Button } from "./Button";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";
import { Icon } from "./icons";
import { InquiryForm } from "./InquiryForm";
import { Container, Eyebrow, SECTION_PADDING, SectionHeading } from "./ui";

const ROUTES = [
  {
    eyebrow: "Collaborate",
    title: "Strategic Partnerships",
    description: "For data, technology and institutional partners where collaboration fits better than ownership.",
    cta: "Explore partnerships",
    href: "/contact#strategic-partnerships",
    image: `${IMAGES}/next-step-partnerships.webp`,
    alt: "A bridge over a river at dusk",
    variant: "solid" as const,
    highlighted: false,
  },
  {
    eyebrow: "Ownership",
    title: "Portfolio / Acquisition Opportunities",
    description: "For founders and owners whose business may fit the mandate and the eight criteria.",
    cta: "Explore opportunities",
    href: "/contact#portfolio-opportunities",
    image: `${IMAGES}/next-step-acquisitions.webp`,
    alt: "Two people in conversation in a bright meeting space",
    variant: "solid" as const,
    highlighted: true,
  },
  {
    eyebrow: "Anything else",
    title: "General corporate contact",
    description: "For questions that don't fit either route, including press and research inquiries.",
    cta: "Contact us",
    href: "/contact",
    image: `${IMAGES}/next-step-general-contact.webp`,
    alt: "A city skyline at night, in black and white",
    variant: "outline" as const,
    highlighted: false,
  },
];

const ASSURANCES = ["No attachments", "No automated decision", "No commitment either way"];

export function NextStepsSection() {
  return (
    <section id={ANCHORS.nextSteps} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          eyebrow="Next steps"
          title="Choose the right conversation"
          description="If ownership doesn't seem like the right model, a partnership might be. If neither fits, general contact is always open."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {ROUTES.map((r, i) => (
            <ScrollReveal as="li" key={r.title} delay={0.08 * i}>
              <article
                className={cn(
                  "flex h-full flex-col overflow-hidden rounded-2xl bg-white",
                  r.highlighted
                    ? "border-2 border-brand-gold shadow-[0_24px_50px_-30px_rgba(139,107,46,0.6)]"
                    : "border border-brand-ink/10"
                )}
              >
                <div className="relative aspect-[382/200]">
                  <Image src={r.image} alt={r.alt} fill sizes="(min-width: 768px) 382px, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col px-6 pb-7 pt-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold-deep">{r.eyebrow}</p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-brand-ink sm:text-[1.35rem]">{r.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-brand-ink/70">{r.description}</p>
                  <div className="mt-7">
                    <Button
                      href={r.href}
                      tone="plum"
                      variant={r.variant}
                      showArrow={r.variant === "solid"}
                      roundedClassName="rounded-full"
                      className={r.variant === "solid" ? "shadow-[0_14px_30px_-12px_rgba(52,36,61,0.7)]" : undefined}
                    >
                      {r.cta}
                    </Button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </ul>

        <ScrollReveal delay={0.1}>
          <div
            id={ANCHORS.inquiry}
            className="mt-12 grid scroll-mt-24 gap-10 rounded-3xl border border-brand-ink/5 bg-surface-lavender px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16"
          >
            <div>
              <Eyebrow>High-level inquiry</Eyebrow>
              <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-brand-ink">
                Tell us briefly about your business
              </h3>
              <p className="mt-4 text-base leading-relaxed text-brand-ink/70">
                Only the basics. Please don&apos;t include confidential, financial or personal information about
                others, and don&apos;t attach documents.
              </p>
              <ul className="mt-6 space-y-3">
                {ASSURANCES.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-[15px] font-semibold text-brand-ink">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-plum text-white">
                      <Icon name="check" className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
            <InquiryForm />
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
