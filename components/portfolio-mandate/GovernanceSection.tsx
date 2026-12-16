import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Footnote, SECTION_PADDING, SectionHeading } from "./ui";
import { cn } from "@/lib/utils";
import { IMAGES } from "./data";

const RESPONSIBILITIES: { icon: IconName; title: string; description: string }[] = [
  { icon: "compass", title: "Portfolio stewardship", description: "A clear mandate and long-term owner for each business." },
  { icon: "database", title: "Capital allocation", description: "Deliberate choices about where to build, acquire or hold back." },
  { icon: "shieldCheck", title: "Governance and risk oversight", description: "Group-level oversight of controls, conduct and risk." },
  { icon: "network", title: "Shared strategic infrastructure", description: "Common capabilities businesses can draw on, where approved." },
  { icon: "trendingUp", title: "Enterprise-value creation", description: "Building durable businesses over the long term." },
];

export function GovernanceSection() {
  return (
    <section className={cn("relative isolate overflow-hidden bg-gradient-to-br from-[#1d1422] via-[#221828] to-[#2c2131]", SECTION_PADDING)}>
      {/* Designer-supplied soft white haze (20% opacity) that lifts the right-hand side. */}
      <Image
        src={`${IMAGES}/white-haze-overlay.webp`}
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover [mask-image:linear-gradient(to_right,transparent_30%,black)] opacity-40"
      />
      <Container>
        <SectionHeading
          tone="dark"
          eyebrow="Ownership & governance"
          title="How ownership is governed"
          description="Five responsibilities Zoiko Markets holds at the portfolio level."
        />

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {RESPONSIBILITIES.map((r, i) => (
            <ScrollReveal as="li" key={r.title} delay={0.06 * i}>
              <div className="h-full rounded-xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#d2b377] to-[#9b7c3f] text-[#2a1d33]">
                  <Icon name={r.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-[17px] font-semibold leading-snug text-white">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{r.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </ul>

        <Footnote tone="dark" className="mt-8">
          Zoiko Markets is not a broker-dealer, investment adviser, exchange, bank, custodian or execution service. No
          authorization for any regulated activity is implied.
        </Footnote>
      </Container>
    </section>
  );
}
