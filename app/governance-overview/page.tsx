import type { Metadata } from "next";
import {
  AdmissionSection,
  AudiencePathsSection,
  BoundariesSection,
  DecisionMatrixSection,
  DecisionRecordsSection,
  DocumentsSection,
  FaqSection,
  HeroSection,
  InquirySection,
  LifecycleSection,
  PillarsSection,
  PublishingStatusSection,
  QuickAnswerSection,
  RelatedGovernanceSection,
  ResponsibleTechSection,
  RiskDomainsSection,
} from "@/components/governance-overview";

export const metadata: Metadata = {
  title: "Governance Overview | Governance | Zoiko Markets",
  description:
    "Explore how Zoiko Markets approaches governance, risk oversight, capital allocation, active ownership pillars, and corporate boundaries.",
};

export default function GovernanceOverviewPage() {
  return (
    <div
      data-page="governance-overview"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='governance-overview']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <main>
        <HeroSection />
        <AudiencePathsSection />
        <QuickAnswerSection />
        <PillarsSection />
        <LifecycleSection />
        <AdmissionSection />
        <RiskDomainsSection />
        <BoundariesSection />
        <ResponsibleTechSection />
        <DecisionMatrixSection />
        <DecisionRecordsSection />
        <DocumentsSection />
        <InquirySection />
        <FaqSection />
        <RelatedGovernanceSection />
        <PublishingStatusSection />
      </main>
    </div>
  );
}
