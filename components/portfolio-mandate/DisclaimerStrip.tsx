import { Icon } from "./icons";
import { Container } from "./ui";

export function DisclaimerStrip() {
  return (
    <section aria-label="Important notice" className="bg-[#e9dab6] px-5 py-5 sm:px-8">
      <Container>
        <p className="flex items-start gap-3 text-sm leading-relaxed text-brand-ink sm:text-[15px]">
          <Icon name="shieldCheck" className="mt-0.5 h-4 w-4 shrink-0" />
          This page describes Zoiko Markets&apos; ownership strategy. It is not investment advice, an offer to invest, a
          request for securities transactions, or evidence of regulated services.
        </p>
      </Container>
    </section>
  );
}
