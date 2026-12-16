import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { IMAGES } from "./data";
import { Icon } from "./icons";
import { Container } from "./ui";

const STOPS = [
  {
    eyebrow: "01 · Previous",
    title: "Portfolio Mandate",
    description: "What we build, own and scale",
    href: "/portfolio-mandate",
    image: `${IMAGES}/continue-portfolio-mandate.webp`,
  },
  {
    eyebrow: "02 · You're here",
    title: "Portfolio Admission Criteria",
    description: "How opportunities are assessed",
    href: null,
    image: `${IMAGES}/continue-admission-criteria.webp`,
  },
  {
    eyebrow: "03 · Next",
    title: "Building & Scaling Businesses",
    description: "How businesses grow with us",
    href: "/portfolio#building-and-scaling",
    image: `${IMAGES}/continue-building-scaling.webp`,
  },
  {
    eyebrow: "Portfolio",
    title: "Talvrin",
    description: "Our flagship business",
    href: "/portfolio/talvrin",
    image: `${IMAGES}/continue-talvrin.webp`,
  },
];

export function ContinueSection() {
  return (
    <section className="bg-white px-5 pb-24 pt-20 sm:px-8 lg:pt-24">
      <Container>
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-brand-ink sm:text-[1.75rem]">
            Continue through the Ownership Model
          </h2>
        </ScrollReveal>

        <nav aria-label="Ownership Model pages">
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STOPS.map((s, i) => {
              const current = s.href === null;
              const body: ReactNode = (
                <>
                  <div className="relative aspect-[286/150]">
                    <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 286px, 50vw" className="object-cover" />
                  </div>
                  <div className="relative px-5 pb-7 pt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-gold-deep">{s.eyebrow}</p>
                    {!current ? (
                      <Icon
                        name="arrowRight"
                        className="absolute right-5 top-5 h-4 w-4 text-brand-gold-deep transition-transform group-hover:translate-x-1"
                      />
                    ) : null}
                    <p className="mt-2 text-lg font-semibold leading-snug text-brand-ink">{s.title}</p>
                    <p className="mt-2 text-sm text-brand-ink/60">{s.description}</p>
                  </div>
                </>
              );
              const cardClass = cn(
                "group block h-full overflow-hidden rounded-xl bg-white transition-shadow",
                current
                  ? "border-2 border-brand-plum"
                  : "border border-brand-ink/10 hover:shadow-[0_18px_40px_-24px_rgba(52,36,61,0.5)]"
              );
              return (
                <ScrollReveal as="li" key={s.title} delay={0.06 * i}>
                  {s.href ? (
                    <Link href={s.href} className={cardClass}>
                      {body}
                    </Link>
                  ) : (
                    <div aria-current="page" className={cardClass}>
                      {body}
                    </div>
                  )}
                </ScrollReveal>
              );
            })}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
