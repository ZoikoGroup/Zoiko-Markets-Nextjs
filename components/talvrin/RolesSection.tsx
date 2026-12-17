import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Container, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { ANCHORS, IMAGES } from "./data";

const ROLES = [
  {
    label: "Product brand",
    name: "Talvrin",
    items: ["Research and monitoring activity", "Its own official website, talvrin.com", "Sign-in and support for Talvrin users"],
    image: `${IMAGES}/roles-talvrin.webp`,
    border: "border-brand-gold",
  },
  {
    label: "Holding company",
    name: "Zoiko Markets",
    items: ["Ownership, capital and governance", "Corporate partnerships and contact", "This corporate portfolio page"],
    image: `${IMAGES}/roles-zoiko-markets.webp`,
    border: "border-brand-plum",
  },
];

export function RolesSection() {
  return (
    <section id={ANCHORS.roles} className={cn("scroll-mt-24 bg-surface-warm", SECTION_PADDING)}>
      <Container>
        <SectionHeading centered wide eyebrow="Roles" title="Talvrin and Zoiko Markets do different jobs" />

        <div className="relative mt-14 grid gap-10 md:grid-cols-2 md:gap-24">
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 z-10 hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-plum text-sm font-semibold text-[#e6d5ae] md:flex"
          >
            vs
          </span>

          {ROLES.map((r, i) => (
            <ScrollReveal key={r.name} delay={0.08 * i}>
              <article
                className={cn("h-full overflow-hidden rounded-2xl border border-t-4 bg-white", r.border)}
              >
                <div className="relative aspect-[550/200]">
                  <Image src={r.image} alt="" fill sizes="(min-width: 768px) 550px, 100vw" className="object-cover" />
                </div>
                <div className="p-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-gold">{r.label}</p>
                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-brand-plum">{r.name}</h3>
                  <ul className="mt-5 space-y-3">
                    {r.items.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-[15px] text-brand-ink/80">
                        <span aria-hidden className="h-2.5 w-2.5 shrink-0 rotate-45 rounded-[2px] bg-brand-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
