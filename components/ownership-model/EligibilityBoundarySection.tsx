import { ScrollReveal } from "./ScrollReveal";
import { ANCHORS } from "./data";
import { Icon } from "./icons";
import { Container } from "./ui";

export function EligibilityBoundarySection() {
  return (
    <section id={ANCHORS.eligibility} className="scroll-mt-24 bg-[#33243c] px-5 py-12 sm:px-8 lg:py-12">
      <Container>
        <ScrollReveal className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#c9a965] to-[#9b7c3f] text-brand-plum shadow-[0_10px_24px_-10px_rgba(0,0,0,0.6)] sm:h-[60px] sm:w-[60px]">
            <Icon name="shieldCheck" className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-white">Eligibility boundary</h2>
            <p className="mt-2 max-w-4xl text-base leading-relaxed text-white/80">
              This page is not an offer, solicitation or application. Zoiko Markets is a specialist holding company
              within Zoiko Financial Group Inc. It is not an investment adviser, broker-dealer, exchange, bank or
              custodian, and nothing here implies any regulated activity.
            </p>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
