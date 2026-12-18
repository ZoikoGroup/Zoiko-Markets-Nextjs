import type { Metadata } from "next";
import {
  HeroSection,
  AudiencePathwaysSection,
  LifecycleSection,
  ScreeningSection,
  SourceEvidenceSection,
  ResearchRecordSection,
  ChangeMonitoringSection,
  DataQualitySection,
  AiGovernanceSection,
  WorkflowHandoffSection,
  ScopeStatesSection,
  TalvrinSection,
  UseCasesSection,
  GovernanceExclusionsSection,
  FaqSection,
  PartnerPathwaySection,
  RelatedSection,
  PublicationLedgerSection,
} from "@/components/research-and-discovery";

export const metadata: Metadata = {
  title: "Research & Discovery | Focus Areas | Zoiko Markets",
  description:
    "The research, screening and discovery services Zoiko Markets seeks to build, own and scale, grounded in evidence, repeatability and governance.",
};

export default function ResearchAndDiscoveryPage() {
  return (
    <div className="bg-white text-[#1D1722]">
      <HeroSection />
      <AudiencePathwaysSection />
      <LifecycleSection />
      <ScreeningSection />
      <SourceEvidenceSection />
      <ResearchRecordSection />
      <ChangeMonitoringSection />
      <DataQualitySection />
      <AiGovernanceSection />
      <WorkflowHandoffSection />
      <ScopeStatesSection />
      <TalvrinSection />
      <UseCasesSection />
      <GovernanceExclusionsSection />
      <FaqSection />
      <PartnerPathwaySection />
      <RelatedSection />
      <PublicationLedgerSection />
    </div>
  );
}
