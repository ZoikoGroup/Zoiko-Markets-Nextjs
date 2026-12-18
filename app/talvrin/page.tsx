import type { Metadata } from "next";
import {
  HeroSection,
  FlagshipIdentitySection,
  ProblemSection,
  WorkflowSection,
  EvidenceChainSection,
  SourceInspectionSection,
  ChangeMonitoringSection,
  CoverageSection,
  AiAssistanceSection,
  FindYourPathSection,
  RolesSection,
  TrustBoundariesSection,
  ExploreCtaSection,
  TalkToUsSection,
  FaqSection,
  OfficialPathwaysSection,
} from "@/components/talvrin";

export const metadata: Metadata = {
  title: "Talvrin | Flagship Business | Zoiko Markets",
  description:
    "Talvrin is the evidence-first public-markets research and monitoring brand of Zoiko Markets, connecting research questions to inspectable sources and changes over time.",
};

export default function TalvrinPage() {
  return (
    <>
      <HeroSection />
      <FlagshipIdentitySection />
      <ProblemSection />
      <WorkflowSection />
      <EvidenceChainSection />
      <SourceInspectionSection />
      <ChangeMonitoringSection />
      <CoverageSection />
      <AiAssistanceSection />
      <FindYourPathSection />
      <RolesSection />
      <TrustBoundariesSection />
      <ExploreCtaSection />
      <TalkToUsSection />
      <FaqSection />
      <OfficialPathwaysSection />
    </>
  );
}
