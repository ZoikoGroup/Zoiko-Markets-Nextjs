import type { Metadata } from "next";
import {
  HeroSection,
  PersonaSection,
  AdmissionMeaningSection,
  CriteriaGridSection,
  CriteriaDetailSection,
  ReviewPathwaySection,
  PrepChecklistSection,
  ScenariosSection,
  EligibilityBoundarySection,
  NextStepsSection,
  FaqSection,
  NewsletterSection,
  ContinueSection,
} from "@/components/ownership-model";

export const metadata: Metadata = {
  title: "Portfolio Admission Criteria | Ownership Model | Zoiko Markets",
  description:
    "How Zoiko Markets assesses whether a business strengthens its focused markets portfolio: eight public criteria, from strategic fit to ownership clarity.",
};

export default function OwnershipModelPage() {
  return (
    <>
      <HeroSection />
      <PersonaSection />
      <AdmissionMeaningSection />
      <CriteriaGridSection />
      <CriteriaDetailSection />
      <ReviewPathwaySection />
      <PrepChecklistSection />
      <ScenariosSection />
      <EligibilityBoundarySection />
      <NextStepsSection />
      <FaqSection />
      <NewsletterSection />
      <ContinueSection />
    </>
  );
}
