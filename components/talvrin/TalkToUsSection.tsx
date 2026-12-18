import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, CORPORATE_LINKS, IMAGES } from "./data";

const ROUTES = [
  {
    eyebrow: "Strategic partners and source owners",
    title: "Strategic Partnerships",
    body: "Data, infrastructure or distribution cooperation, through Zoiko Markets.",
    cta: "Explore partnerships",
    href: CORPORATE_LINKS.partnerships,
    image: `${IMAGES}/contact-partnerships-bridge.webp`,
  },
  {
    eyebrow: "Analysts, journalists and others",
    title: "Corporate contact",
    body: "Factual questions about Zoiko Markets and the Talvrin brand.",
    cta: "Contact Zoiko Markets",
    href: CORPORATE_LINKS.corporateContact,
    image: `${IMAGES}/contact-corporate-city.webp`,
  },
];

export function TalkToUsSection() {
  return (
    <section id={ANCHORS.contact} className={cn("scroll-mt-24 bg-white", SECTION_PADDING)}>
      <Container>
        <SectionHeading
          centered
          eyebrow="Talk to us"
          title="Business and press conversations"
          description="Choose the purpose that fits. Please keep first contact high-level, with no confidential documents."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {ROUTES.map((r, i) => (
            <ScrollReveal as="li" key={r.title} delay={0.08 * i}>
              <Link
                href={r.href}
                className="group grid h-full overflow-hidden rounded-2xl border border-brand-ink/10 bg-white transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(52,36,61,0.5)] sm:grid-cols-[264px_1fr]"
              >
                <div className="relative aspect-[264/240] sm:aspect-auto">
                  <Image
                    src={r.image}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 264px, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-7">
                  <span className="text-xs font-semibold uppercase leading-relaxed tracking-[0.16em] text-brand-gold-deep">
                    {r.eyebrow}
                  </span>
                  <span className="mt-3 text-xl font-semibold text-brand-ink sm:text-[1.4rem]">{r.title}</span>
                  <span className="mt-2 text-[15px] leading-relaxed text-brand-ink/65">{r.body}</span>
                  <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-brand-plum">
                    {r.cta}
                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
