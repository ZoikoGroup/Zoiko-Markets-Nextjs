import type { Metadata } from 'next';
import {
  HeroSection,
  OnPageNavBar,
  ShortAnswerSection,
  WhatAdjacentMeansSection,
  InclusionTestSection,
  CandidateAreasSection,
  CoreVsAdjacentSection,
  IllustrativeExamplesSection,
  ValueAndAudiencesSection,
  AdmissionJourneySection,
  ResponsibilityModelSection,
  TrustBoundariesSection,
  StatusAndEvidenceSection,
  PathwaysSection,
  FaqSection,
  RelatedAndUpdatesSection,
} from '@/components/focus-areas-infrastructure-adjacent-market-services';

export const metadata: Metadata = {
  title: 'Adjacent Market Services | Infrastructure | Focus Areas | Zoiko Markets',
  description:
    'Selective services that strengthen the markets portfolio by connecting specialist information, workflows and operating infrastructure.',
};

export default function FocusAreasInfrastructureAdjacentMarketServicesPage() {
  return (
    <div
      data-page="focus-areas-infrastructure-adjacent-market-services"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {"body:has([data-page='focus-areas-infrastructure-adjacent-market-services']) > header { border-bottom-width: 1px; border-bottom-color: #E7E1E9; }"}
      </style>
      <HeroSection />
      <OnPageNavBar />
      <ShortAnswerSection />
      <WhatAdjacentMeansSection />
      <InclusionTestSection />
      <CandidateAreasSection />
      <CoreVsAdjacentSection />
      <IllustrativeExamplesSection />
      <ValueAndAudiencesSection />
      <AdmissionJourneySection />
      <ResponsibilityModelSection />
      <TrustBoundariesSection />
      <StatusAndEvidenceSection />
      <PathwaysSection />
      <FaqSection />
      <RelatedAndUpdatesSection />
    </div>
  );
}
