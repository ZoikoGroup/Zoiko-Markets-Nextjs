import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES, LINKS } from "./data";

const ROUTES = [
  {
    title: "Strategic partnership",
    body: "For institutions exploring a long-term collaboration with Zoiko Markets.",
    cta: "Discuss a partnership",
    href: LINKS.strategicPartnerships,
    image: `${IMAGES}/partner-strategic-boardroom.webp`,
  },
  {
    title: "Technology partnership",
    body: "For data, infrastructure and workflow providers that could support the portfolio.",
    cta: "Propose an integration",
    href: LINKS.technologyPartnerships,
    image: `${IMAGES}/partner-technology-desk.webp`,
  },
  {
    title: "Portfolio opportunity",
    body: "For founders and owners of markets businesses that may fit our mandate.",
    cta: "Share an opportunity",
    href: LINKS.portfolioOpportunities,
    image: `${IMAGES}/partner-portfolio-opportunity.webp`,
  },
];

export function WorkWithUsSection() {
  return (
    <section id={ANCHORS.workWithUs} className={cn("scroll-mt-24 bg-surface-warm", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          wide
          eyebrow="Work with us"
          title="Choose how you would like to partner"
          description="Pick the route that fits. We'll ask only for what we need to respond. Please don't send confidential financial information."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {ROUTES.map((r, i) => (
            <ScrollReveal as="li" key={r.title} delay={0.06 * i}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-brand-ink/10 bg-white">
                <div className="relative aspect-[382/220] overflow-hidden">
                  <Image
                    src={r.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 382px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <span aria-hidden className="h-[3px] bg-gradient-to-r from-brand-gold to-brand-plum" />
                <div className="flex flex-1 flex-col px-7 pb-7 pt-8">
                  <h3 className="text-xl font-semibold text-brand-ink sm:text-[1.4rem]">{r.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-brand-ink/65">{r.body}</p>
                  <Link
                    href={r.href}
                    className="group/cta mt-6 inline-flex w-fit items-center gap-2.5 rounded-full bg-brand-plum px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_14px_30px_-12px_rgba(52,36,61,0.7)] transition-colors hover:bg-[#45304f]"
                  >
                    {r.cta}
                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
