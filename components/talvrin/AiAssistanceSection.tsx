import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow } from "./ui";
import { ANCHORS, IMAGES } from "./data";

const PRINCIPLES: { icon: IconName; title: string; body: string }[] = [
  { icon: "sparkles", title: "AI assists", body: "With search, summarizing and comparing sources." },
  { icon: "fileText", title: "The source is authoritative", body: "The original stays open to inspect." },
  { icon: "user", title: "People decide", body: "Human judgment makes the final call." },
];

export function AiAssistanceSection() {
  return (
    <section id={ANCHORS.ai} className="scroll-mt-24 bg-white px-5 pb-20 sm:px-8 lg:pb-28">
      <Container>
        <ScrollReveal className="grid overflow-hidden rounded-3xl border border-brand-ink/10 bg-surface-lavender lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative min-h-[280px] lg:min-h-[546px]">
            <Image
              src={`${IMAGES}/ai-dim-workstation.webp`}
              alt="A workstation with two monitors in a dim room"
              fill
              sizes="(min-width: 1024px) 510px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-8 sm:p-14">
            <Eyebrow>AI assistance</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-brand-ink sm:text-4xl lg:text-[2.75rem]">
              AI helps you find. The source decides.
            </h2>

            <ul className="mt-9 grid gap-4 sm:grid-cols-3">
              {PRINCIPLES.map((p) => (
                <li key={p.title} className="rounded-2xl border border-brand-ink/10 bg-white p-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-plum text-brand-gold">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-base font-semibold leading-snug text-brand-ink">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-ink/65">{p.body}</p>
                </li>
              ))}
            </ul>

            <p className="mt-5 flex items-start gap-2.5 rounded-xl bg-[#faf1e1] px-5 py-4 text-[15px] text-[#6b5122]">
              <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
              If an AI-generated summary is ever in doubt, go back to the underlying source.
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
