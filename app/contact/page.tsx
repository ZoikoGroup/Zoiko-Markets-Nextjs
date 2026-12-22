import type { Metadata } from "next";
import {
  ContactFaqSection,
  ContactHeroSection,
  EnquiryWorkflowSection,
  PublishingLedgerSection,
  RelatedPagesSection,
  ScopeExclusionsSection,
} from "@/components/contact";

export const metadata: Metadata = {
  title: "Contact | Zoiko Markets",
  description:
    "Discuss a strategic opportunity, corporate question, or other enquiry with the appropriate Zoiko Markets team.",
};

export default function ContactPage() {
  return (
    <div data-page="contact" className="min-h-screen bg-white text-[#1D1722]">
      <style>
        {
          "body:has([data-page='contact']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <ContactHeroSection />
      <EnquiryWorkflowSection scopeBand={<ScopeExclusionsSection />} />
      <ContactFaqSection />
      <RelatedPagesSection />
      <PublishingLedgerSection />
    </div>
  );
}
