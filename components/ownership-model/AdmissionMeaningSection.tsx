import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { cn } from "@/lib/utils";
import { IMAGES } from "./data";
import { Icon } from "./icons";
import { Container, Eyebrow, SECTION_PADDING } from "./ui";

const COLUMNS = [
  {
    title: "It means",
    icon: "check" as const,
    image: `${IMAGES}/means-open-plan-office.webp`,
    alt: "An open-plan office with workstations",
    card: "border-[#4caf7d]/70 border-t-[#3f9f6c]",
    badge: "bg-[#e5f3eb] text-[#2f7d52]",
    dot: "bg-[#2f7d52]",
    items: [
      "A public set of principles we use to think about fit",
      "A starting point for a high-level conversation",
      "Review led by governance, with approval gates",
      "Evidence and regulatory feasibility come first",
    ],
  },
  {
    title: "It doesn't mean",
    icon: "x" as const,
    image: `${IMAGES}/doesnt-mean-misty-mountains.webp`,
    alt: "Mist rolling over forested mountains, in black and white",
    card: "border-[#e07a5f]/70 border-t-[#d4694c]",
    badge: "bg-[#fbe8e2] text-[#b9472b]",
    dot: "bg-[#b9472b]",
    items: [
      "An application, score or pass/fail result",
      "An offer, funding commitment or guarantee",
      "That an acquisition program is accepting submissions",
      "A complete or binding investment policy",
    ],
  },
];

export function AdmissionMeaningSection() {
  return (
    <section className={cn("bg-surface-warm", SECTION_PADDING)}>
      <Container>
        <ScrollReveal className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <div>
            <Eyebrow>Before you read on</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              What admission means, and what it doesn&apos;t
            </h2>
          </div>
          <p className="text-base leading-relaxed text-brand-ink/60 sm:text-lg lg:pb-1">
            The criteria are a transparent lens, not a scoring portal. They help start the right conversation.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {COLUMNS.map((col, i) => (
            <ScrollReveal key={col.title} delay={0.1 * i}>
              <article className={cn("h-full overflow-hidden rounded-2xl border border-t-4 bg-white", col.card)}>
                <div className="relative aspect-[586/220]">
                  <Image src={col.image} alt={col.alt} fill sizes="(min-width: 768px) 600px, 100vw" className="object-cover" />
                </div>
                <div className="px-6 py-8 sm:px-8">
                  <div className="flex items-center gap-3">
                    <span className={cn("flex h-9 w-9 items-center justify-center rounded-full", col.badge)}>
                      <Icon name={col.icon} className="h-4 w-4" strokeWidth={2.25} />
                    </span>
                    <h3 className="text-xl font-bold text-brand-ink sm:text-2xl">{col.title}</h3>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {col.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-base text-brand-ink/80">
                        <span aria-hidden className={cn("mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full", col.dot)} />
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
