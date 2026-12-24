import type { Metadata } from "next";
import {
  AdmissionVsAllocationSection,
  AllocationChoicesSection,
  CapitalAllocationFaqSection,
  CapitalAllocationHeroSection,
  CapitalAndCapabilitiesSection,
  CapitalDisciplineSection,
  DecisionFlowSection,
  DecisionLensesSection,
  DisclosuresStripSection,
  EvidenceRequirementsSection,
  GuardrailsSection,
  PortfolioValueSection,
  PublishingLedgerSection,
  QualifiedConversionSection,
  RelatedPathwaysSection,
  ReviewAndExitSection,
  RightsMatrixSection,
  SyntheticExamplesSection,
  VerificationStripSection,
} from "@/components/capital-allocation";

export const metadata: Metadata = {
  title: "Capital Allocation | Our Approach | Zoiko Markets",
  description:
    "Zoiko Markets directs capital and strategic resources toward businesses and capabilities with strong strategic fit, risk-adjusted economics and evidence of customer value.",
};

export default function CapitalAllocationPage() {
  return (
    <div
      data-page="capital-allocation"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='capital-allocation']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <CapitalAllocationHeroSection />
      <VerificationStripSection />
      <CapitalDisciplineSection />
      <DecisionLensesSection />
      <DecisionFlowSection />
      <AllocationChoicesSection />
      <AdmissionVsAllocationSection />
      <GuardrailsSection />
      <EvidenceRequirementsSection />
      <CapitalAndCapabilitiesSection />
      <RightsMatrixSection />
      <SyntheticExamplesSection />
      <ReviewAndExitSection />
      <PortfolioValueSection />
      <DisclosuresStripSection />
      <QualifiedConversionSection />
      <CapitalAllocationFaqSection />
      <RelatedPathwaysSection />
      <PublishingLedgerSection />
    </div>
  );
}
