import type { Metadata } from 'next';
import {
  AdmissionVsAllocationSection,
  AllocationCoversSection,
  CapitalCapabilitiesRightsSection,
  ContinueSection,
  DecisionFlowSection,
  DisciplineMattersSection,
  ExampleDecisionCardsSection,
  HeroSection,
  PhotoStripSection,
  QuestionsSection,
  ResponsibleAllocationSection,
  ReviewRevisitSection,
  RiskGuardrailsSection,
  SevenPathsSection,
  ThreeLensesSection,
  TopNoteBanner,
} from '@/components/our-approach-value-creation-capital-allocation';

export const metadata: Metadata = {
  title: 'Capital Allocation | Our Approach | Zoiko Markets',
  description:
    'Zoiko Markets directs capital and strategic resources toward businesses and capabilities with strong strategic fit, risk-adjusted economics and evidence of customer value.',
};

export default function OurApproachValueCreationCapitalAllocationPage() {
  return (
    <div
      data-page="our-approach-value-creation-capital-allocation"
      className="min-h-screen bg-[#F7F8F3] text-[#1F2925]"
    >
      <style>
        {
          "body:has([data-page='our-approach-value-creation-capital-allocation']) > header { border-bottom-width: 1px; border-bottom-color: #DCDED9; }"
        }
      </style>
      <HeroSection />
      <TopNoteBanner />
      <AllocationCoversSection />
      <ThreeLensesSection />
      <DecisionFlowSection />
      <SevenPathsSection />
      <AdmissionVsAllocationSection />
      <RiskGuardrailsSection />
      <CapitalCapabilitiesRightsSection />
      <ExampleDecisionCardsSection />
      <ReviewRevisitSection />
      <ResponsibleAllocationSection />
      <DisciplineMattersSection />
      <PhotoStripSection />
      <QuestionsSection />
      <ContinueSection />
    </div>
  );
}
