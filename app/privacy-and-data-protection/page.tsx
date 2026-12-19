import type { Metadata } from "next";
import {
  BoundaryBandSection,
  ChoiceAndConsentSection,
  CookiesSection,
  DataLifecycleSection,
  FaqSection,
  HeroSection,
  IncidentsSection,
  NextStepsSection,
  PrivacyEngineeringSection,
  PublicationSection,
  PurposesSection,
  QuickStatusSection,
  RelatedTrustSection,
  ResponsibilityBoundarySection,
  RetentionSection,
  RightsSection,
  SharingAndTransfersSection,
  TransparencyRegisterSection,
  TruthCoverageSection,
} from "@/components/privacy-and-data-protection";

export const metadata: Metadata = {
  title: "Privacy & Data Protection | Governance & Trust | Zoiko Markets",
  description:
    "Explore how privacy responsibilities should be defined across corporate interactions, operating companies and approved services at Zoiko Markets.",
};

export default function PrivacyAndDataProtectionPage() {
  return (
    <div
      data-page="privacy-and-data-protection"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='privacy-and-data-protection']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroSection />
      <QuickStatusSection />
      <TruthCoverageSection />
      <ResponsibilityBoundarySection />
      <DataLifecycleSection />
      <PurposesSection />
      <ChoiceAndConsentSection />
      <RightsSection />
      <CookiesSection />
      <RetentionSection />
      <SharingAndTransfersSection />
      <PrivacyEngineeringSection />
      <IncidentsSection />
      <TransparencyRegisterSection />
      <BoundaryBandSection />
      <NextStepsSection />
      <FaqSection />
      <RelatedTrustSection />
      <PublicationSection />
    </div>
  );
}
