import type { Metadata } from "next";
import {
  HeroSection,
  DisclaimerStrip,
  MandateThesisSection,
  MandateAreasSection,
  AreaDetailSection,
  CategoryStatusSection,
  TalvrinSection,
  GovernanceSection,
  AdmissionPreviewSection,
  BuildingScalingSection,
  FindYourPathSection,
  ConversationSection,
  FaqSection,
  NewsletterSection,
  ContinueSection,
} from "@/components/portfolio-mandate";

export const metadata: Metadata = {
  title: "Portfolio Mandate | Ownership Model | Zoiko Markets",
  description:
    "The six strategic mandate areas where Zoiko Markets builds, owns, governs and scales markets-focused businesses, and where each area's boundaries sit.",
};

export default function PortfolioMandatePage() {
  return (
    <>
      <HeroSection />
      <DisclaimerStrip />
      <MandateThesisSection />
      <MandateAreasSection />
      <AreaDetailSection />
      <CategoryStatusSection />
      <TalvrinSection />
      <GovernanceSection />
      <AdmissionPreviewSection />
      <BuildingScalingSection />
      <FindYourPathSection />
      <ConversationSection />
      <FaqSection />
      <NewsletterSection />
      <ContinueSection />
    </>
  );
}
