import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon } from "./icons";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const PATHS = [
  {
    eyebrow: "Founder or operator",
    question: "Does my business fit the mandate?",
    cta: "Compare the six areas",
    href: `#${ANCHORS.areas}`,
    image: `${IMAGES}/path-founder-operator.webp`,
  },
  {
    eyebrow: "Strategic data partner",
    question: "Which data and infrastructure themes matter?",
    cta: "See areas 02 and 04",
    href: "#area-02",
    image: `${IMAGES}/path-strategic-data-partner.webp`,
  },
  {
    eyebrow: "Institutional buyer",
    question: "What is relevant to us now?",
    cta: "Start with Talvrin",
    href: "/portfolio/talvrin",
    image: `${IMAGES}/path-institutional-buyer.webp`,
  },
  {
    eyebrow: "Research or technology team",
    question: "Where could we collaborate?",
    cta: "See areas 03 and 06",
    href: "#area-03",
    image: `${IMAGES}/path-research-technology-team.webp`,
  },
];

export function FindYourPathSection() {
  return (
    <section className={cn("bg-white", SECTION_PADDING)}>
      <Container>
        <SectionHeading centered eyebrow="Find your path" title="Start where you are" />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PATHS.map((p, i) => (
            <ScrollReveal as="li" key={p.eyebrow} delay={0.06 * i}>
              <Link
                href={p.href}
                className="group relative flex aspect-[285/380] flex-col justify-end overflow-hidden rounded-2xl p-6 shadow-[0_24px_50px_-28px_rgba(42,29,51,0.8)]"
              >
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 285px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2a1d33]/40 to-[#24172b]/95" />
                <span className="relative text-xs font-semibold uppercase tracking-[0.16em] text-[#e6d5ae]">{p.eyebrow}</span>
                <span className="relative mt-3 text-xl font-semibold leading-snug text-white sm:text-[1.35rem]">{p.question}</span>
                <span className="relative mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#e6d5ae]">
                  {p.cta}
                  <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
