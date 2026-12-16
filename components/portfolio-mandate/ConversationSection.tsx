import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "./ScrollReveal";
import { Icon, type IconName } from "./icons";
import { Container, Eyebrow, Footnote } from "./ui";
import { ANCHORS, IMAGES } from "./data";

const ROUTES: { icon: IconName; title: string; description: string; cta: string; href: string }[] = [
  {
    icon: "handshake",
    title: "Strategic Partnerships",
    description: "For institutions, data and technology providers exploring collaboration.",
    cta: "Discuss a strategic partnership",
    href: "/contact#strategic-partnerships",
  },
  {
    icon: "building",
    title: "Portfolio / Acquisition Opportunities",
    description: "For founders and owners of markets businesses that may fit the mandate.",
    cta: "Share an opportunity",
    href: "/contact#portfolio-opportunities",
  },
];

export function ConversationSection() {
  return (
    <section id={ANCHORS.conversation} className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 lg:py-28">
      <Container>
        <ScrollReveal>
          <div className="relative isolate overflow-hidden rounded-3xl bg-[#1d1422] px-6 py-14 sm:px-14 sm:py-20">
            <Image src={`${IMAGES}/conversation-bg.webp`} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" className="-z-10 object-cover opacity-70" />
            <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#1d1422]/90 via-[#1d1422]/60 to-[#2a1d33]/85" />

            <Eyebrow tone="dark">Opportunities</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Start a conversation
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
              Choose the route that fits. Please send a short, high-level note and no confidential information.
            </p>

            <ul className="mt-10 grid gap-5 md:grid-cols-2">
              {ROUTES.map((r) => (
                <li key={r.title} className="rounded-2xl border border-white/15 bg-white/[0.07] p-8 backdrop-blur-md">
                  <span className="flex h-13 w-13 items-center justify-center rounded-xl bg-gradient-to-br from-[#d2b377] to-[#9b7c3f] text-[#2a1d33]">
                    <Icon name={r.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-white sm:text-[1.4rem]">{r.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-white/70">{r.description}</p>
                  <Link
                    href={r.href}
                    className="group mt-7 inline-flex items-center gap-2 rounded-full border border-brand-gold/80 bg-brand-plum px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_10px_30px_-8px_rgba(201,169,101,0.45)] transition-colors hover:bg-[#45304f]"
                  >
                    {r.cta}
                    <Icon name="arrowRight" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>

            <Footnote tone="dark" className="mt-8">
              An inquiry is not an application, offer or commitment from either side.
            </Footnote>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
