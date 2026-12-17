import type { Metadata } from "next";
import {
  AdoptionAndMandateSection,
  DesignPrinciplesSection,
  DirectAnswersSection,
  EntitlementChecksSection,
  EvidenceLedgerSection,
  ExceptionsAndRecoverySection,
  FourFoundationsBar,
  GovernanceBoundariesSection,
  HeroSection,
  IntegrationSection,
  PartnerPathwaysBanner,
  PatternsSection,
  ReconciliationAndRecordsSection,
  RelatedFocusAreasSection,
  RolesAndResponsibilitiesSection,
  ScopeAndAvailabilitySection,
  TransactionStatusSemanticsSection,
  ValueChainSection,
} from "@/components/transaction-enablement-infrastructure";

export const metadata: Metadata = {
  title: "Transaction-Enablement Infrastructure | Focus Areas | Zoiko Markets",
  description:
    "Explore how governed controls, orchestration, integration and evidence can support complex financial workflows. A Zoiko Markets strategic portfolio focus — not a public execution or settlement service.",
};

export default function TransactionEnablementInfrastructurePage() {
  return (
    <div
      data-page="transaction-enablement-infrastructure"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {
          "body:has([data-page='transaction-enablement-infrastructure']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>

      <HeroSection />
      <FourFoundationsBar />
      <ScopeAndAvailabilitySection />
      <ValueChainSection />
      <RolesAndResponsibilitiesSection />
      <PatternsSection />
      <EvidenceLedgerSection />
      <IntegrationSection />
      <EntitlementChecksSection />
      <ExceptionsAndRecoverySection />
      <TransactionStatusSemanticsSection />
      <ReconciliationAndRecordsSection />
      <GovernanceBoundariesSection />
      <DesignPrinciplesSection />
      <AdoptionAndMandateSection />
      <PartnerPathwaysBanner />
      <DirectAnswersSection />
      <RelatedFocusAreasSection />
    </div>
  );
}
