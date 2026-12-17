import Image from "next/image";
import { ScrollReveal } from "./ScrollReveal";
import { ExternalLink, PILL_GHOST, PILL_PRIMARY } from "./ui";
import { IMAGES, TALVRIN_LINKS } from "./data";

export function ExploreCtaSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#221726] px-5 py-24 sm:px-8 lg:py-32">
      <Image src={`${IMAGES}/cta-bg-library.webp`} alt="" fill sizes="100vw" className="-z-10 object-cover" />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_70%_at_50%_45%,rgba(34,23,38,0.35),rgba(34,23,38,0.85))]"
      />

      <ScrollReveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
          See the evidence.
          <br />
          Understand the model.
          <br />
          <span className="bg-gradient-to-r from-[#ecd9ad] via-[#c9a965] to-[#9b7c3f] bg-clip-text text-transparent">
            Explore Talvrin.
          </span>
        </h2>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ExternalLink href={TALVRIN_LINKS.home} className={PILL_PRIMARY}>
            Explore Talvrin
          </ExternalLink>
          <ExternalLink href={TALVRIN_LINKS.howItWorks} className={PILL_GHOST}>
            How Talvrin works
          </ExternalLink>
        </div>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/55">
          Opens the official site, talvrin.com. Research and market intelligence only: no trade execution, portfolio
          management, stock tips or investment recommendations.
        </p>
      </ScrollReveal>
    </section>
  );
}
