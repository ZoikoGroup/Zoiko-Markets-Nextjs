import type { Metadata } from "next";
import {
  DecisionRightsSection,
  DomainsSection,
  EntityBoundarySection,
  EscalationSection,
  EvidenceStatesSection,
  FaqSection,
  HeroSection,
  InquirySection,
  LedgerSection,
  LifecycleSection,
  PrinciplesDetailSection,
  RelatedPagesSection,
} from "@/components/risk-and-oversight";

export const metadata: Metadata = {
  title: "Risk & Oversight | Governance | Zoiko Markets",
  description:
    "Explore Zoiko Markets portfolio-level governance principles for legal and regulatory fit, security and privacy, data governance, model risk, product claims, and escalation.",
};

export default function RiskAndOversightPage() {
  return (
    <div
      data-page="risk-and-oversight"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='risk-and-oversight']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main className="flex flex-col items-stretch">
        <HeroSection />
        <EntityBoundarySection />
        <DomainsSection />
        <LifecycleSection />
        <DecisionRightsSection />
        <PrinciplesDetailSection />
        <EscalationSection />
        <EvidenceStatesSection />
        <InquirySection />
        <FaqSection />
        <RelatedPagesSection />
        <LedgerSection />
      </main>
    </div>
  );
}
