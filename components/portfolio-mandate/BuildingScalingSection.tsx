import Image from "next/image";
import { Button } from "./Button";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";
import { cn } from "@/lib/utils";
import { IMAGES } from "./data";

const ACTIONS: { icon: IconName; title: string; description: string }[] = [
  { icon: "home", title: "Build", description: "Create a new business from within." },
  { icon: "building", title: "Own", description: "Hold and govern for the long term." },
  { icon: "handshake", title: "Partner", description: "Work with others where it fits." },
  { icon: "bag", title: "Acquire", description: "Bring in an existing business." },
  { icon: "trendingUp", title: "Scale", description: "Grow once foundations are proven." },
  { icon: "exit", title: "Hold or exit", description: "Decide the right long-term path." },
];

export function BuildingScalingSection() {
  return (
    <section className={cn("bg-surface-lavender", SECTION_PADDING)}>
      <Container>
        <ScrollReveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Building &amp; scaling</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              Six ways a business can grow with us
            </h2>
          </div>
          <p className="text-base leading-relaxed text-brand-ink/60 sm:text-lg lg:pb-1">
            Possible strategic actions, not a sequence every business follows. Each requires its own approvals.
          </p>
        </ScrollReveal>

        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {ACTIONS.map((a, i) => (
            <ScrollReveal as="li" key={a.title} delay={0.05 * i}>
              <div className="flex h-full flex-col items-center rounded-xl border border-brand-ink/10 bg-white px-4 py-7 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-plum text-brand-gold">
                  <Icon name={a.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brand-ink sm:text-xl">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-ink/60">{a.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </ul>

        <ScrollReveal delay={0.1}>
          <div className="relative mt-10 flex min-h-[220px] flex-col justify-center gap-6 overflow-hidden rounded-2xl px-6 py-10 sm:px-10 lg:flex-row lg:items-center lg:justify-between">
            <Image src={`${IMAGES}/governance-banner-light-trails.webp`} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="object-cover" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#24172b] via-[#24172b]/85 to-[#24172b]/10" />
            <p className="relative max-w-lg text-2xl font-semibold leading-snug text-white sm:text-[1.75rem]">
              Every action passes through group governance first.
            </p>
            <Button
              href="/portfolio#building-and-scaling"
              tone="white"
              variant="solid"
              roundedClassName="rounded-full"
              className="relative self-start lg:self-auto"
            >
              Read Building &amp; Scaling Businesses
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
