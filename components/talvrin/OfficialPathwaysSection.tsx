import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container } from "./ui";
import { ANCHORS, CORPORATE_LINKS, IMAGES, TALVRIN_LINKS } from "./data";

const PATHWAYS = [
  {
    source: "talvrin.com",
    title: "About Talvrin",
    body: "Vision, mission and boundaries",
    href: TALVRIN_LINKS.about,
    external: true,
    image: `${IMAGES}/pathway-about.webp`,
  },
  {
    source: "talvrin.com",
    title: "Product overview",
    body: "How the research works",
    href: TALVRIN_LINKS.product,
    external: true,
    image: `${IMAGES}/pathway-product-overview.webp`,
  },
  {
    source: "talvrin.com",
    title: "Talvrin FAQs",
    body: "Official answers",
    href: TALVRIN_LINKS.faqs,
    external: true,
    image: `${IMAGES}/pathway-faqs.webp`,
  },
  {
    source: "Zoiko Markets",
    title: "Portfolio Admission Criteria",
    body: "How opportunities are assessed",
    href: CORPORATE_LINKS.admissionCriteria,
    external: false,
    image: `${IMAGES}/pathway-admission-criteria.webp`,
  },
];

const CARD =
  "group relative block h-full overflow-hidden rounded-2xl border border-brand-ink/10 bg-white transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(52,36,61,0.5)]";

function CardLink({ href, external, children }: { href: string; external: boolean; children: ReactNode }) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={CARD}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={CARD}>
      {children}
    </Link>
  );
}

export function OfficialPathwaysSection() {
  return (
    <section id={ANCHORS.pathways} className="scroll-mt-24 bg-white px-5 pb-24 pt-10 sm:px-8 lg:pb-28">
      <Container>
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-brand-ink sm:text-[1.75rem]">Official pathways</h2>
        </ScrollReveal>

        <nav aria-label="Official pathways">
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PATHWAYS.map((p, i) => (
              <ScrollReveal as="li" key={p.title} delay={0.05 * i}>
                <CardLink href={p.href} external={p.external}>
                  <span className="relative block aspect-[286/150] overflow-hidden">
                    <Image
                      src={p.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 286px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </span>
                  <span className="relative block px-6 pb-6 pt-6">
                    <Icon
                      name={p.external ? "externalLink" : "arrowRight"}
                      className="absolute right-5 top-5 h-4 w-4 text-brand-gold-deep transition-transform group-hover:translate-x-0.5"
                    />
                    <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-brand-gold-deep">
                      {p.source}
                      {p.external ? <span aria-hidden>↗</span> : null}
                    </span>
                    <span className="mt-2 block text-lg font-semibold text-brand-ink">{p.title}</span>
                    <span className="mt-1.5 block text-[15px] text-brand-ink/60">{p.body}</span>
                  </span>
                </CardLink>
              </ScrollReveal>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
