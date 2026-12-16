import { FaqSplit, type FaqItem } from "./FaqSplit";
import { IMAGES } from "./data";

const FAQS: FaqItem[] = [
  {
    question: "What does the Portfolio Mandate cover?",
    answer:
      "Six areas: market intelligence, financial data, trading and workflow technology, market connectivity, transaction-enablement infrastructure, and research and discovery services.",
  },
  {
    question: "Are all six categories live businesses?",
    answer:
      "No. Each is a strategic mandate area. None is, by itself, a launched business, and a business is only shown as live once it's verified.",
  },
  {
    question: "What is Talvrin's status?",
    answer:
      "Talvrin is the confirmed flagship brand and a trading name of Zoiko Markets. It's a concept being built, starting with UK gilts and US Treasuries, and isn't offered as a live product.",
  },
  {
    question: "Who decides what joins the portfolio?",
    answer:
      "Group governance. Every build, partnership or acquisition passes through approval gates, guided by the published Portfolio Admission Criteria.",
  },
  {
    question: "Does Zoiko Markets provide regulated financial services?",
    answer:
      "No. Zoiko Markets is not a broker-dealer, investment adviser, exchange, bank, custodian or execution service, and no authorization for any regulated activity is implied.",
  },
  {
    question: "Could my business be acquired?",
    answer:
      "Possibly, if it fits the mandate and the admission criteria. A conversation is not an offer or a commitment from either side. Start with Share an opportunity.",
  },
  {
    question: "How can we collaborate?",
    answer:
      "Choose Discuss a strategic partnership. Partnerships suit institutions, data and technology providers where collaboration fits better than ownership.",
  },
];

export function FaqSection() {
  return (
    <FaqSplit
      title="Questions about the mandate"
      description="Direct answers about what the mandate covers, and what it doesn't."
      image={`${IMAGES}/faq-presentation.webp`}
      imageAlt="An audience watching a presentation in a meeting room"
      faqs={FAQS}
    />
  );
}
