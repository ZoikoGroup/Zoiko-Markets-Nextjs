import { NewsletterBand } from "./NewsletterBand";
import { IMAGES } from "./data";

export function NewsletterSection() {
  return (
    <NewsletterBand
      title="Follow how the portfolio develops"
      description="Occasional, dated notes when a mandate area or brand changes status. Unsubscribe at any time."
      backgroundImage={`${IMAGES}/newsletter-bg.webp`}
    />
  );
}
