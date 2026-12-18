import type { Metadata } from "next";
import {
  HeroSection,
  CriteriaIndexSection,
  CriteriaNavBar,
  CriteriaDetailSections,
  EvaluationPhilosophySection,
  DecisionOutcomesSection,
  DecisionRightsSection,
  EvidenceGovernanceSection,
  FitExamplesSection,
  ProspectivePartnersSection,
  RelatedPathsSection,
  FaqSection,
  PublicationSection,
} from "@/components/admission-criteria";

export const metadata: Metadata = {
  title: "Portfolio Admission Criteria | Our Approach | Zoiko Markets",
  description:
    "How Zoiko Markets assesses whether a specialist market business strengthens its focused portfolio mandate: eight public criteria informed by case-by-case human judgment.",
};

export default function AdmissionCriteriaPage() {
  return (
    <div
      data-page="admission-criteria"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='admission-criteria']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroSection />
      <CriteriaIndexSection />
      <CriteriaNavBar />
      <CriteriaDetailSections />
      <EvaluationPhilosophySection />
      <DecisionOutcomesSection />
      <DecisionRightsSection />
      <EvidenceGovernanceSection />
      <FitExamplesSection />
      <ProspectivePartnersSection />
      <RelatedPathsSection />
      <FaqSection />
      <PublicationSection />
    </div>
  );
}
