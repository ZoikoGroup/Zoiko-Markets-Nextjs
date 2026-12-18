import type { Metadata } from "next";
import {
  HeroSection,
  StatusBannerSection,
  AudiencePathwaysSection,
  CategoriesSection,
  ValueExchangeSection,
  StrategicFitSection,
  ComparisonSection,
  AutonomySection,
  LifecycleSection,
  DiligenceGatesSection,
  EmptyWallSection,
  DecisionSection,
  InquirySection,
  FaqSection,
  RelatedPathwaysSection,
  PublicationSection,
} from "@/components/strategic-partnership";

export const metadata: Metadata = {
  title: "Strategic Partnerships | Our Approach | Zoiko Markets",
  description:
    "How Zoiko Markets explores data, technology, infrastructure, distribution and research relationships that strengthen its specialist markets portfolio.",
};

export default function StrategicPartnershipPage() {
  return (
    <div
      data-page="strategic-partnership"
      className="min-h-screen bg-white text-[#1D1722]"
    >
      <style>
        {
          "body:has([data-page='strategic-partnership']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"
        }
      </style>
      <HeroSection />
      <StatusBannerSection />
      <AudiencePathwaysSection />
      <CategoriesSection />
      <ValueExchangeSection />
      <StrategicFitSection />
      <ComparisonSection />
      <AutonomySection />
      <LifecycleSection />
      <DiligenceGatesSection />
      <EmptyWallSection />
      <DecisionSection />
      <InquirySection />
      <FaqSection />
      <RelatedPathwaysSection />
      <PublicationSection />
    </div>
  );
}
