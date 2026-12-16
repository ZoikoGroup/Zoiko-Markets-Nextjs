import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container } from "./ui";

const LINKS: { icon: IconName; title: string; description: string; href: string }[] = [
  { icon: "layers", title: "Portfolio Overview", description: "Structure and status", href: "/portfolio" },
  { icon: "compass", title: "Talvrin", description: "Flagship business", href: "/portfolio/talvrin" },
  { icon: "check", title: "Portfolio Admission Criteria", description: "How we assess fit", href: "/ownership-model" },
  {
    icon: "trendingUp",
    title: "Building & Scaling Businesses",
    description: "Growth methods",
    href: "/portfolio#building-and-scaling",
  },
  { icon: "handshake", title: "Strategic Partnerships", description: "Collaborate with us", href: "/contact#strategic-partnerships" },
  {
    icon: "building",
    title: "Portfolio / Acquisition Opportunities",
    description: "For founders and owners",
    href: "/contact#portfolio-opportunities",
  },
];

export function ContinueSection() {
  return (
    <section className="bg-white px-5 pb-24 pt-20 sm:px-8 lg:pt-24">
      <Container>
        <ScrollReveal>
          <h2 className="text-2xl font-bold tracking-tight text-brand-ink sm:text-[1.75rem]">Continue exploring</h2>
        </ScrollReveal>

        <nav aria-label="Related pages">
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LINKS.map((l, i) => (
              <ScrollReveal as="li" key={l.title} delay={0.05 * i}>
                <Link
                  href={l.href}
                  className="group relative block h-full rounded-xl border border-brand-ink/10 bg-white p-6 transition-shadow hover:shadow-[0_18px_40px_-24px_rgba(52,36,61,0.5)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-lavender text-brand-plum">
                    <Icon name={l.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <Icon
                    name="arrowRight"
                    className="absolute right-6 top-6 h-4 w-4 text-brand-gold-deep transition-transform group-hover:translate-x-1"
                  />
                  <span className="mt-5 block text-lg font-semibold text-brand-ink">{l.title}</span>
                  <span className="mt-1.5 block text-sm text-brand-ink/60">{l.description}</span>
                </Link>
              </ScrollReveal>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
