import { FaqSplit, type FaqItem } from "./FaqSplit";
import { IMAGES } from "./data";

const FAQS: FaqItem[] = [
  {
    question: "What is portfolio admission?",
    answer:
      "It's how Zoiko Markets thinks about whether a business could strengthen its focused markets portfolio, using eight public criteria.",
  },
  {
    question: "Is this an application?",
    answer:
      "No. Nothing on this page is submitted, scored or ranked. The criteria are published so that any conversation can start from a shared understanding.",
  },
  {
    question: "What happens after I get in touch?",
    answer:
      "Corporate Development reads your note and, if there may be a fit, suggests a short high-level conversation. Most conversations end at that stage, and that's expected.",
  },
  {
    question: "How can we partner instead?",
    answer:
      "Choose Strategic Partnerships under Next steps. Partnerships cover data, technology and institutional collaboration where ownership isn't the right model.",
  },
  {
    question: "Do you publish thresholds or scoring?",
    answer:
      "No. The criteria are a qualitative lens. We don't publish hurdle rates, valuation thresholds or scoring weights.",
  },
  {
    question: "Is Zoiko Markets a regulated financial adviser?",
    answer:
      "No. Zoiko Markets is a specialist holding company within Zoiko Financial Group Inc. It is not an investment adviser, broker-dealer, exchange, bank or custodian.",
  },
];

export function FaqSection() {
  return (
    <FaqSplit
      title="Questions about admission"
      description="Answer-first, with nothing hidden."
      image={`${IMAGES}/faq-working-session.webp`}
      imageAlt="Two people taking notes during a working session"
      faqs={FAQS}
    />
  );
}
