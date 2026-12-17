import type { Metadata } from "next";
import {
  HeroSection,
  AudienceNavSection,
  ProblemMapSection,
  PillarsSection,
  SourceRightsSection,
  NormalizationSection,
  IdentityResolutionSection,
  ProvenanceSection,
  QualityCorrectionsSection,
  TemporalSemanticsSection,
  DerivedAnalyticsSection,
  EntitlementsSection,
  DeliveryConceptsSection,
  TalvrinSection,
  GovernanceSection,
  UseCasesSection,
  FaqSection,
  PartnerConversionSection,
  RelatedAndTrustSection,
} from "@/components/financial-data";

export const metadata: Metadata = {
  title: "Financial Data | Focus Areas | Zoiko Markets",
  description:
    "Financial data infrastructure makes market information easier to use by organizing source records, normalizing formats, retaining provenance and enabling governed analytics.",
};

export default function FinancialDataPage() {
  return (
    <div data-page="financial-data" className="bg-white text-[#1D1722]">
      <style>{"body:has([data-page='financial-data']) > header { border-bottom-width: 0; }"}</style>
      <HeroSection />
      <AudienceNavSection />
      <ProblemMapSection />
      <PillarsSection />
      <SourceRightsSection />
      <NormalizationSection />
      <IdentityResolutionSection />
      <ProvenanceSection />
      <QualityCorrectionsSection />
      <TemporalSemanticsSection />
      <DerivedAnalyticsSection />
      <EntitlementsSection />
      <DeliveryConceptsSection />
      <TalvrinSection />
      <GovernanceSection />
      <UseCasesSection />
      <FaqSection />
      <PartnerConversionSection />
      <RelatedAndTrustSection />
    </div>
  );
}
