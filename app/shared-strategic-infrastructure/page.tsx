import type { Metadata } from "next";
import {
  AdoptionPathSection,
  AvailabilityTaxonomySection,
  CapabilityDirectorySection,
  CentralizedDecentralizedRightsSection,
  CommercialBoundariesSection,
  ConditionalCtaSection,
  ExampleScenariosSection,
  PublishingLedgerSection,
  RegulatoryBoundariesBandSection,
  RelatedPathwaysSection,
  RiskRollbackSection,
  SevenCapabilityAreasSection,
  SsiFaqSection,
  SsiHeroSection,
  WhySharingCreatesLeverageSection,
} from "@/components/shared-strategic-infrastructure";

export const metadata: Metadata = {
  title: "Shared Strategic Infrastructure | Our Approach | Zoiko Markets",
  description:
    "Reusable capabilities that help specialist market businesses focus on their customers and products while keeping responsibilities and risks clear.",
};

export default function SharedStrategicInfrastructurePage() {
  return (
    <div
      data-page="shared-strategic-infrastructure"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='shared-strategic-infrastructure']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <SsiHeroSection />
      <AvailabilityTaxonomySection />
      <WhySharingCreatesLeverageSection />
      <CapabilityDirectorySection />
      <SevenCapabilityAreasSection />
      <CentralizedDecentralizedRightsSection />
      <AdoptionPathSection />
      <CommercialBoundariesSection />
      <ExampleScenariosSection />
      <RiskRollbackSection />
      <RegulatoryBoundariesBandSection />
      <ConditionalCtaSection />
      <SsiFaqSection />
      <RelatedPathwaysSection />
      <PublishingLedgerSection />
    </div>
  );
}
