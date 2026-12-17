import type { Metadata } from "next";
import {
  CapabilityTaxonomySection,
  ConnectivityMattersSection,
  ControlAndOperatingPrinciplesSection,
  DirectAnswersSection,
  EcosystemSection,
  EntitlementBoundariesSection,
  HeroSection,
  MandateVsAvailabilitySection,
  PlateASection,
  ProvenanceSection,
  RationaleSection,
  ReferenceArchitectureSection,
  RegulatoryBoundariesAndDataRightsSection,
  RelatedFocusAreasNavSection,
  RelatedResourcesSection,
  ResilienceSection,
  StrategicPartnershipsBanner,
} from "@/components/focus-areas-infrastructure-market-infrastructure";

export const metadata: Metadata = {
  title: "Market Infrastructure | Focus Areas | Zoiko Markets",
  description:
    "Zoiko Markets focuses on the infrastructure that helps market participants, systems, venues and data work together with clearer accountability and traceability.",
};

export default function FocusAreasMarketInfrastructurePage() {
  return (
    <div
      data-page="focus-areas-infrastructure-market-infrastructure"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {
          "body:has([data-page='focus-areas-infrastructure-market-infrastructure']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>

      <HeroSection />
      <PlateASection />
      <MandateVsAvailabilitySection />
      <EcosystemSection />
      <ConnectivityMattersSection />
      <CapabilityTaxonomySection />
      <ReferenceArchitectureSection />
      <EntitlementBoundariesSection />
      <ProvenanceSection />
      <ResilienceSection />
      <ControlAndOperatingPrinciplesSection />
      <RegulatoryBoundariesAndDataRightsSection />
      <RationaleSection />
      <RelatedFocusAreasNavSection />
      <StrategicPartnershipsBanner />
      <DirectAnswersSection />
      <RelatedResourcesSection />
    </div>
  );
}
