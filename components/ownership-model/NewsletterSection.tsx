import { NewsletterBand } from "./NewsletterBand";
import { IMAGES } from "./data";

export function NewsletterSection() {
  return (
    <NewsletterBand
      title="Hear when the framework changes"
      description="Occasional, dated notes about the ownership model and portfolio. Unsubscribe at any time."
      backgroundImage={`${IMAGES}/newsletter-bg.webp`}
    />
  );
}
