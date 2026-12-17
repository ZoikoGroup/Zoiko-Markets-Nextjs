import { NewsletterBand } from "./NewsletterBand";
import { IMAGES } from "./data";

export function NewsletterSection() {
  return (
    <NewsletterBand
      title="Occasional updates from Zoiko Markets"
      description="Dated notes when portfolio status changes. No marketing spam, and you can unsubscribe at any time."
      backgroundImage={`${IMAGES}/newsletter-bg.webp`}
    />
  );
}
